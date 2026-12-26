package com.pvlm.ironmilitia;

import java.io.*;
import java.net.*;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.*;
import java.util.concurrent.CopyOnWriteArrayList;

/**
 * Offline Phone-to-Phone LAN Server (RFC 6455 WebSocket + HTTP /room probe + Subnet UDP Beacon).
 * Works on Android Personal Hotspot (Mobile Data OFF, no Wi-Fi router) and standard Wi-Fi LAN.
 */
public class LanServer {
    public interface DiscoveryCallback {
        void onRoomFound(String jsonPayload);
    }

    private static final int UDP_PORT = 7778;
    private volatile boolean running = false;
    private ServerSocket serverSocket;
    private final List<Socket> clients = new CopyOnWriteArrayList<>();
    private volatile String roomJson = "";

    public static String getLocalIpv4() {
        String best = null;
        int bestScore = -1;
        try {
            Enumeration<NetworkInterface> ifaces = NetworkInterface.getNetworkInterfaces();
            while (ifaces != null && ifaces.hasMoreElements()) {
                NetworkInterface iface = ifaces.nextElement();
                if (!iface.isUp() || iface.isLoopback()) continue;
                String name = iface.getName() == null ? "" : iface.getName().toLowerCase(Locale.US);
                if (name.startsWith("rmnet") || name.startsWith("ccmni") || name.startsWith("dummy") || name.startsWith("tun")) continue;
                int baseScore = 10;
                if (name.startsWith("ap") || name.startsWith("swlan")) baseScore = 100; // Android Hotspot AP
                else if (name.startsWith("wlan")) baseScore = 80;                      // Wi-Fi
                else if (name.startsWith("p2p")) baseScore = 60;                       // Wi-Fi Direct
                else if (name.startsWith("eth")) baseScore = 50;

                Enumeration<InetAddress> addrs = iface.getInetAddresses();
                while (addrs.hasMoreElements()) {
                    InetAddress addr = addrs.nextElement();
                    if (addr instanceof Inet4Address && !addr.isLoopbackAddress()) {
                        String ip = addr.getHostAddress();
                        int score = baseScore + (ip.startsWith("192.168.") ? 15 : (ip.startsWith("10.") ? 10 : 0));
                        if (score > bestScore) {
                            bestScore = score;
                            best = ip;
                        }
                    }
                }
            }
        } catch (Exception ignored) {}
        return best != null ? best : "192.168.43.1";
    }

    private static List<InetAddress> getBroadcastAddresses() {
        Set<InetAddress> set = new LinkedHashSet<>();
        try {
            Enumeration<NetworkInterface> ifaces = NetworkInterface.getNetworkInterfaces();
            while (ifaces != null && ifaces.hasMoreElements()) {
                NetworkInterface iface = ifaces.nextElement();
                if (!iface.isUp() || iface.isLoopback()) continue;
                for (InterfaceAddress ia : iface.getInterfaceAddresses()) {
                    InetAddress b = ia.getBroadcast();
                    if (b instanceof Inet4Address) set.add(b);
                }
            }
        } catch (Exception ignored) {}
        try { set.add(InetAddress.getByName("255.255.255.255")); } catch (Exception ignored) {}
        return new ArrayList<>(set);
    }

    public synchronized String start(String roomName, String map, String mode, int port) {
        stop();
        String ip = getLocalIpv4();
        roomJson = "{\"name\":\"" + esc(roomName) + "\",\"map\":\"" + esc(map) +
                "\",\"mode\":\"" + esc(mode) + "\",\"url\":\"ws://" + ip + ":" + port + "/ws\"}";
        running = true;

        // TCP WebSocket + HTTP /room Accept Thread
        new Thread(() -> {
            try {
                serverSocket = new ServerSocket();
                serverSocket.setReuseAddress(true);
                serverSocket.bind(new InetSocketAddress("0.0.0.0", port));
                while (running) {
                    Socket sock = serverSocket.accept();
                    sock.setTcpNoDelay(true);
                    new Thread(() -> handleClient(sock), "lan-ws-client").start();
                }
            } catch (Exception ignored) {}
        }, "lan-ws-accept").start();

        // Multi-Subnet UDP Discovery Beacon Thread
        new Thread(() -> {
            byte[] data = roomJson.getBytes(StandardCharsets.UTF_8);
            try (DatagramSocket udp = new DatagramSocket()) {
                udp.setBroadcast(true);
                while (running) {
                    for (InetAddress bcast : getBroadcastAddresses()) {
                        try {
                            udp.send(new DatagramPacket(data, data.length, bcast, UDP_PORT));
                        } catch (Exception ignored) {}
                    }
                    Thread.sleep(900);
                }
            } catch (Exception ignored) {}
        }, "lan-udp-beacon").start();

        return ip;
    }

    public synchronized void stop() {
        running = false;
        try { if (serverSocket != null) serverSocket.close(); } catch (Exception ignored) {}
        for (Socket s : clients) { try { s.close(); } catch (Exception ignored) {} }
        clients.clear();
    }

    public static void scanRoomsAsync(DiscoveryCallback cb) {
        Set<String> seen = Collections.synchronizedSet(new HashSet<>());

        // 1. Direct TCP Gateway Probe (works on Android Hotspot even when UDP broadcast is blocked!)
        new Thread(() -> {
            Set<String> candidates = new LinkedHashSet<>();
            String myIp = getLocalIpv4();
            int lastDot = myIp.lastIndexOf('.');
            if (lastDot > 0) {
                String prefix = myIp.substring(0, lastDot + 1);
                candidates.add(prefix + "1");
                candidates.add(prefix + "43");
            }
            candidates.add("192.168.43.1");
            candidates.add("192.168.137.1");
            candidates.add("192.168.1.1");
            candidates.add("192.168.0.1");
            candidates.add("10.0.0.1");
            candidates.add("172.20.10.1");

            for (String host : candidates) {
                new Thread(() -> probeHttpRoom(host, 7777, seen, cb), "lan-probe").start();
            }
        }, "lan-tcp-scan").start();

        // 2. UDP Broadcast Discovery Listener
        new Thread(() -> {
            try (DatagramSocket udp = new DatagramSocket(null)) {
                udp.setReuseAddress(true);
                udp.bind(new InetSocketAddress(UDP_PORT));
                udp.setSoTimeout(2400);
                byte[] buf = new byte[1024];
                long end = System.currentTimeMillis() + 2500;
                while (System.currentTimeMillis() < end) {
                    DatagramPacket pkt = new DatagramPacket(buf, buf.length);
                    udp.receive(pkt);
                    String msg = new String(pkt.getData(), 0, pkt.getLength(), StandardCharsets.UTF_8).trim();
                    if (msg.startsWith("{") && msg.endsWith("}") && seen.add(msg)) {
                        cb.onRoomFound(msg);
                    }
                }
            } catch (Exception ignored) {}
        }, "lan-udp-scan").start();
    }

    private static void probeHttpRoom(String host, int port, Set<String> seen, DiscoveryCallback cb) {
        try (Socket s = new Socket()) {
            s.connect(new InetSocketAddress(host, port), 350);
            s.setSoTimeout(400);
            OutputStream out = s.getOutputStream();
            out.write(("GET /room HTTP/1.1\r\nHost: " + host + "\r\nConnection: close\r\n\r\n").getBytes(StandardCharsets.UTF_8));
            out.flush();
            ByteArrayOutputStream baos = new ByteArrayOutputStream();
            byte[] buf = new byte[512];
            int n;
            while ((n = s.getInputStream().read(buf)) != -1) {
                baos.write(buf, 0, n);
                if (baos.size() > 2048) break;
            }
            String resp = baos.toString("UTF-8");
            int idx = resp.indexOf("\r\n\r\n");
            if (idx > 0) {
                String body = resp.substring(idx + 4).trim();
                if (body.startsWith("{") && body.endsWith("}") && seen.add(body)) {
                    cb.onRoomFound(body);
                }
            }
        } catch (Exception ignored) {}
    }

    private void handleClient(Socket sock) {
        try {
            InputStream in = sock.getInputStream();
            OutputStream out = sock.getOutputStream();
            String headerBlock = readHttpHeaders(in);
            if (headerBlock == null) { sock.close(); return; }

            String[] lines = headerBlock.split("\r\n");
            String firstLine = lines.length > 0 ? lines[0] : "";
            String key = null;
            for (String line : lines) {
                if (line.toLowerCase(Locale.US).startsWith("sec-websocket-key:")) {
                    key = line.substring(18).trim();
                }
            }

            // Plain HTTP /room discovery probe (Hotspot fallback when UDP is blocked)
            if (key == null) {
                if (firstLine.startsWith("GET /room")) {
                    byte[] body = roomJson.getBytes(StandardCharsets.UTF_8);
                    String httpResp = "HTTP/1.1 200 OK\r\nContent-Type: application/json\r\nAccess-Control-Allow-Origin: *\r\nContent-Length: " + body.length + "\r\nConnection: close\r\n\r\n";
                    out.write(httpResp.getBytes(StandardCharsets.UTF_8));
                    out.write(body);
                    out.flush();
                }
                sock.close();
                return;
            }

            String accept = Base64.getEncoder().encodeToString(
                    MessageDigest.getInstance("SHA-1")
                            .digest((key + "258EAFA5-E914-47DA-95CA-C5AB0DC85B11").getBytes(StandardCharsets.UTF_8)));
            String resp = "HTTP/1.1 101 Switching Protocols\r\n" +
                    "Upgrade: websocket\r\nConnection: Upgrade\r\n" +
                    "Sec-WebSocket-Accept: " + accept + "\r\n\r\n";
            out.write(resp.getBytes(StandardCharsets.UTF_8));
            out.flush();
            clients.add(sock);

            while (running && !sock.isClosed()) {
                String msg = readWsTextFrame(in, out);
                if (msg == null) break;
                if (!msg.isEmpty()) broadcast(msg, sock);
            }
        } catch (Exception ignored) {
        } finally {
            clients.remove(sock);
            try { sock.close(); } catch (Exception ignored) {}
        }
    }

    /** Byte-exact HTTP header reader (never over-reads into WebSocket frame bytes). */
    private static String readHttpHeaders(InputStream in) throws IOException {
        ByteArrayOutputStream buf = new ByteArrayOutputStream();
        int b, matched = 0;
        while ((b = in.read()) != -1) {
            buf.write(b);
            if (buf.size() > 8192) return null;
            if ((matched == 0 || matched == 2) && b == '\r') matched++;
            else if ((matched == 1 || matched == 3) && b == '\n') matched++;
            else matched = (b == '\r') ? 1 : 0;
            if (matched == 4) return buf.toString("UTF-8");
        }
        return null;
    }

    private void broadcast(String text, Socket sender) {
        byte[] payload = text.getBytes(StandardCharsets.UTF_8);
        byte[] frame = buildWsTextFrame(payload);
        for (Socket c : clients) {
            if (c == sender || c.isClosed()) continue;
            try {
                synchronized (c) {
                    c.getOutputStream().write(frame);
                    c.getOutputStream().flush();
                }
            } catch (Exception e) {
                clients.remove(c);
            }
        }
    }

    private static String readWsTextFrame(InputStream in, OutputStream out) throws IOException {
        int b1 = in.read();
        if (b1 == -1) return null;
        int opcode = b1 & 0x0F;
        if (opcode == 8) return null; // Close
        int b2 = in.read();
        if (b2 == -1) return null;
        boolean masked = (b2 & 0x80) != 0;
        long len = b2 & 0x7F;
        if (len == 126) len = ((in.read() & 0xFF) << 8) | (in.read() & 0xFF);
        else if (len == 127) {
            len = 0;
            for (int i = 0; i < 8; i++) len = (len << 8) | (in.read() & 0xFF);
        }
        if (len > 65536) return null;
        byte[] mask = new byte[4];
        if (masked && readFully(in, mask) < 4) return null;
        byte[] data = new byte[(int) len];
        if (readFully(in, data) < len) return null;
        if (masked) {
            for (int i = 0; i < data.length; i++) data[i] ^= mask[i % 4];
        }
        if (opcode == 9) { // Ping -> Pong
            out.write(0x8A);
            out.write(data.length < 126 ? data.length : 0);
            if (data.length < 126) out.write(data);
            out.flush();
            return "";
        }
        if (opcode != 1) return "";
        return new String(data, StandardCharsets.UTF_8);
    }

    private static int readFully(InputStream in, byte[] buf) throws IOException {
        int off = 0;
        while (off < buf.length) {
            int r = in.read(buf, off, buf.length - off);
            if (r == -1) break;
            off += r;
        }
        return off;
    }

    private static byte[] buildWsTextFrame(byte[] payload) {
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        out.write(0x81);
        if (payload.length < 126) {
            out.write(payload.length);
        } else {
            out.write(126);
            out.write((payload.length >> 8) & 0xFF);
            out.write(payload.length & 0xFF);
        }
        out.write(payload, 0, payload.length);
        return out.toByteArray();
    }

    private static String esc(String s) {
        return s == null ? "" : s.replace("\\", "").replace("\"", "");
    }
}

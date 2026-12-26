package main

import (
	"bufio"
	"crypto/sha1"
	"embed"
	"encoding/base64"
	"encoding/binary"
	"encoding/json"
	"flag"
	"fmt"
	"io"
	"io/fs"
	"net"
	"net/http"
	"os/exec"
	"runtime"
	"sync"
)

//go:embed web/*
var webFiles embed.FS

type wsClient struct {
	conn net.Conn
	mu   sync.Mutex
}

var (
	clientsMu sync.Mutex
	clients   = map[*wsClient]bool{}
)

func getLocalIP() string {
	ifaces, err := net.Interfaces()
	if err != nil {
		return "127.0.0.1"
	}
	for _, iface := range ifaces {
		if iface.Flags&net.FlagUp == 0 || iface.Flags&net.FlagLoopback != 0 {
			continue
		}
		addrs, _ := iface.Addrs()
		for _, a := range addrs {
			if ipnet, ok := a.(*net.IPNet); ok && ipnet.IP.To4() != nil {
				return ipnet.IP.String()
			}
		}
	}
	return "127.0.0.1"
}

func openBrowser(url string) {
	var cmd *exec.Cmd
	switch runtime.GOOS {
	case "windows":
		cmd = exec.Command("rundll32", "url.dll,FileProtocolHandler", url)
	case "darwin":
		cmd = exec.Command("open", url)
	default:
		cmd = exec.Command("xdg-open", url)
	}
	_ = cmd.Start()
}

func buildFrame(payload []byte) []byte {
	var head []byte
	head = append(head, 0x81)
	n := len(payload)
	if n < 126 {
		head = append(head, byte(n))
	} else {
		head = append(head, 126, byte(n>>8), byte(n&0xFF))
	}
	return append(head, payload...)
}

func readFrame(r *bufio.Reader) ([]byte, error) {
	b1, err := r.ReadByte()
	if err != nil {
		return nil, err
	}
	if b1&0x0F == 8 {
		return nil, io.EOF
	}
	b2, err := r.ReadByte()
	if err != nil {
		return nil, err
	}
	masked := (b2 & 0x80) != 0
	length := uint64(b2 & 0x7F)
	if length == 126 {
		var ext uint16
		if err := binary.Read(r, binary.BigEndian, &ext); err != nil {
			return nil, err
		}
		length = uint64(ext)
	} else if length == 127 {
		if err := binary.Read(r, binary.BigEndian, &length); err != nil {
			return nil, err
		}
	}
	if length > 65536 {
		return nil, io.EOF
	}
	var mask [4]byte
	if masked {
		if _, err := io.ReadFull(r, mask[:]); err != nil {
			return nil, err
		}
	}
	data := make([]byte, length)
	if _, err := io.ReadFull(r, data); err != nil {
		return nil, err
	}
	if masked {
		for i := range data {
			data[i] ^= mask[i%4]
		}
	}
	return data, nil
}

func handleWS(w http.ResponseWriter, r *http.Request) {
	key := r.Header.Get("Sec-WebSocket-Key")
	if key == "" {
		http.Error(w, "Missing Sec-WebSocket-Key", http.StatusBadRequest)
		return
	}
	hj, ok := w.(http.Hijacker)
	if !ok {
		http.Error(w, "Hijack unsupported", http.StatusInternalServerError)
		return
	}
	conn, rw, err := hj.Hijack()
	if err != nil {
		return
	}
	h := sha1.Sum([]byte(key + "258EAFA5-E914-47DA-95CA-C5AB0DC85B11"))
	accept := base64.StdEncoding.EncodeToString(h[:])
	_, _ = rw.WriteString("HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: " + accept + "\r\n\r\n")
	_ = rw.Flush()

	c := &wsClient{conn: conn}
	clientsMu.Lock()
	clients[c] = true
	clientsMu.Unlock()

	defer func() {
		clientsMu.Lock()
		delete(clients, c)
		clientsMu.Unlock()
		_ = conn.Close()
	}()

	for {
		msg, err := readFrame(rw.Reader)
		if err != nil {
			return
		}
		frame := buildFrame(msg)
		clientsMu.Lock()
		for peer := range clients {
			if peer == c {
				continue
			}
			peer.mu.Lock()
			_, _ = peer.conn.Write(frame)
			peer.mu.Unlock()
		}
		clientsMu.Unlock()
	}
}

func main() {
	port := flag.Int("port", 7777, "HTTP/LAN WebSocket port")
	noOpen := flag.Bool("no-open", false, "Do not auto-open browser")
	flag.Parse()

	sub, err := fs.Sub(webFiles, "web")
	if err != nil {
		panic(err)
	}
	ip := getLocalIP()

	mux := http.NewServeMux()
	mux.HandleFunc("/ws", handleWS)
	mux.HandleFunc("/api/lan/rooms", func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "application/json")
		_ = json.NewEncoder(w).Encode([]map[string]string{{
			"name": "DESKTOP LAN HOST",
			"map":  "outpost",
			"mode": "deathmatch",
			"url":  fmt.Sprintf("ws://%s:%d/ws", ip, *port),
		}})
	})
	mux.Handle("/", http.FileServer(http.FS(sub)))

	ln, err := net.Listen("tcp", fmt.Sprintf("0.0.0.0:%d", *port))
	if err != nil {
		ln, err = net.Listen("tcp", "0.0.0.0:0")
		if err != nil {
			panic(err)
		}
		*port = ln.Addr().(*net.TCPAddr).Port
	}

	localURL := fmt.Sprintf("http://127.0.0.1:%d/", *port)
	fmt.Printf("PLASMA MILITIA LAN SERVER\n")
	fmt.Printf("Local Play: %s\n", localURL)
	fmt.Printf("LAN Join:   http://%s:%d/  (WS: ws://%s:%d/ws)\n", ip, *port, ip, *port)

	if !*noOpen {
		openBrowser(localURL)
	}
	_ = http.Serve(ln, mux)
}

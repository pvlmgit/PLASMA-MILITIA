package com.pvlm.ironmilitia;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.Context;
import android.graphics.Color;
import android.os.Build;
import android.os.Bundle;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

public class MainActivity extends Activity {
    private WebView webView;
    private final LanServer lanServer = new LanServer();
    private Vibrator vibrator;

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        vibrator = (Vibrator) getSystemService(Context.VIBRATOR_SERVICE);

        webView = new WebView(this);
        webView.setBackgroundColor(Color.parseColor("#0c1015"));
        setContentView(webView);

        WebSettings s = webView.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setAllowFileAccess(true);
        s.setAllowFileAccessFromFileURLs(true);
        s.setAllowUniversalAccessFromFileURLs(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setSupportZoom(false);
        s.setBuiltInZoomControls(false);
        s.setDisplayZoomControls(false);

        webView.setWebViewClient(new WebViewClient());
        webView.setWebChromeClient(new WebChromeClient());
        webView.addJavascriptInterface(new AndroidLanBridge(), "AndroidLAN");
        webView.addJavascriptInterface(new AndroidHapticsBridge(), "AndroidHaptics");
        webView.loadUrl("file:///android_asset/www/play.html");

        applyImmersiveFullscreen();
    }

    private void applyImmersiveFullscreen() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            getWindow().setDecorFitsSystemWindows(false);
            WindowInsetsController ctrl = getWindow().getInsetsController();
            if (ctrl != null) {
                ctrl.hide(WindowInsets.Type.statusBars() | WindowInsets.Type.navigationBars());
                ctrl.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
            }
        } else {
            @SuppressWarnings("deprecation")
            int flags = View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                    | View.SYSTEM_UI_FLAG_FULLSCREEN
                    | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                    | View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                    | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
                    | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN;
            getWindow().getDecorView().setSystemUiVisibility(flags);
        }
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) applyImmersiveFullscreen();
    }

    @SuppressWarnings("deprecation")
    @Override
    public void onBackPressed() {
        if (webView != null) {
            webView.evaluateJavascript("window.__handleBackButton && window.__handleBackButton()", val -> {
                if (!"true".equals(val)) {
                    runOnUiThread(MainActivity.super::onBackPressed);
                }
            });
        } else {
            super.onBackPressed();
        }
    }

    @Override
    protected void onDestroy() {
        lanServer.stop();
        super.onDestroy();
    }

    private class AndroidLanBridge {
        @JavascriptInterface
        public String getLocalIp() {
            return LanServer.getLocalIpv4();
        }

        @JavascriptInterface
        public String startHost(String roomName, String map, String mode, int port) {
            return lanServer.start(roomName, map, mode, port);
        }

        @JavascriptInterface
        public void stopHost() {
            lanServer.stop();
        }

        @JavascriptInterface
        public void scanRooms() {
            android.net.wifi.WifiManager.MulticastLock lock = null;
            try {
                android.net.wifi.WifiManager wm = (android.net.wifi.WifiManager) getApplicationContext().getSystemService(Context.WIFI_SERVICE);
                if (wm != null) {
                    lock = wm.createMulticastLock("iron_militia_lan");
                    lock.setReferenceCounted(true);
                    lock.acquire();
                }
            } catch (Exception ignored) {}
            final android.net.wifi.WifiManager.MulticastLock finalLock = lock;
            LanServer.scanRoomsAsync(json -> runOnUiThread(() -> {
                String safe = json.replace("\\", "\\\\").replace("'", "\\'");
                webView.evaluateJavascript("window.__onLanRoomDiscovered && window.__onLanRoomDiscovered('" + safe + "')", null);
            }));
            if (finalLock != null) {
                new android.os.Handler(getMainLooper()).postDelayed(() -> {
                    try { if (finalLock.isHeld()) finalLock.release(); } catch (Exception ignored) {}
                }, 2800);
            }
        }
    }

    private class AndroidHapticsBridge {
        @JavascriptInterface
        public void vibrate(int ms, int amplitude) {
            if (vibrator == null || !vibrator.hasVibrator()) return;
            try {
                int amp = Math.max(1, Math.min(255, amplitude));
                vibrator.vibrate(VibrationEffect.createOneShot(Math.max(1, ms), amp));
            } catch (Exception ignored) {}
        }

        @JavascriptInterface
        public void vibratePattern(String csv) {
            if (vibrator == null || !vibrator.hasVibrator() || csv == null) return;
            try {
                String[] parts = csv.split(",");
                long[] timings = new long[parts.length + 1];
                timings[0] = 0;
                for (int i = 0; i < parts.length; i++) {
                    timings[i + 1] = Math.max(1, Long.parseLong(parts[i].trim()));
                }
                vibrator.vibrate(VibrationEffect.createWaveform(timings, -1));
            } catch (Exception ignored) {}
        }
    }
}

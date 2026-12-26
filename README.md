# IRON MILITIA — LAN Arena (Multi-Platform Release)

Original 2D tactical jetpack arena shooter built on a shared 60Hz fixed-timestep rigid-body physics engine with zero external CDN or asset dependencies. Runs 100% offline and over local Wi-Fi / Mobile Hotspot LAN.

## Release Artifacts (`dist/`)

| Platform | Path | Size | Notes |
| --- | --- | --- | --- |
| **Android Release APK** | `dist/android/iron-militia-release.apk` | ~40 KB | Signed (`com.pvlm.ironmilitia`), Android 8.0+ (`minSdk 26`, `targetSdk 35`), landscape fullscreen, embedded LAN WebSocket + UDP discovery |
| **Android Debug APK** | `dist/android/iron-militia-debug.apk` | ~46 KB | Debuggable (`com.pvlm.ironmilitia.debug`) |
| **Web Build (Browser)** | `dist/web/` (`index.html`, `style.css`, `game.js`) | ~88 KB | Chrome, Edge, Firefox, Android Chrome; 60 FPS Canvas + Web Audio + Gamepad + Multi-Touch + `localStorage` |
| **Linux Executable** | `dist/linux/iron-militia-linux-amd64` | ~5.8 MB | Static ELF x86-64 binary with embedded game + LAN WebSocket server |
| **Windows Executable** | `dist/windows/iron-militia-windows-amd64.exe` | ~6.0 MB | PE32+ x86-64 binary with embedded game + LAN WebSocket server |

## Android APK Installation

1. Transfer `dist/android/iron-militia-release.apk` (or `iron-militia-debug.apk`) to an Android 8.0+ device.
2. Enable **Install unknown apps** for your file manager or browser when prompted.
3. Tap the APK to install and launch **Iron Militia** (opens fullscreen in landscape).
4. **ADB install**:
   ```bash
   adb install -r dist/android/iron-militia-release.apk
   ```
5. **LAN Play (Phone-as-Host)**: Connect all phones to the same Wi-Fi or one phone's Mobile Hotspot. One player taps **LAN MULTIPLAYER -> Create & Host LAN Room**; others tap **Scan** (UDP port `7778`) or enter the host IP (`ws://<host-ip>:7777/ws`).

## Build Instructions

- **Web**: Source is in `web/` (no bundler needed); copy to `dist/web/`.
- **Android APKs**:
  ```bash
  cp -r web/* android/app/src/main/assets/www/
  cd android && gradle --no-daemon assembleDebug assembleRelease
  ```
- **Linux & Windows Desktop Executables**:
  ```bash
  cp -r web/* desktop/web/
  cd desktop
  GOOS=linux GOARCH=amd64 CGO_ENABLED=0 go build -ldflags="-s -w" -o ../dist/linux/iron-militia-linux-amd64 .
  GOOS=windows GOARCH=amd64 CGO_ENABLED=0 go build -ldflags="-s -w" -o ../dist/windows/iron-militia-windows-amd64.exe .
  ```

## Deployment Instructions

- **Temporary Preview (Cloudflare Quick Tunnel)**:
  ```bash
  python3 -m http.server 8082 --bind 127.0.0.1 --directory dist/web &
  cloudflared tunnel --url http://127.0.0.1:8082
  ```
- **Persistent Static Hosting**: Upload `dist/web/` directly to **Cloudflare Pages** (`wrangler pages deploy dist/web`) or **GitHub Pages**.

## Asset Credits

- All visuals (vector helmet icon, splash screen, 2D tactical cartoon soldiers, parallax stages, weapons, projectiles, particles) are 100% original procedural Canvas/SVG/Android VectorDrawable assets.
- All sound effects are 100% original procedural Web Audio API synthesis (zero third-party audio files).

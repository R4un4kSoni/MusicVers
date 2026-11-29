<div align="center">

# 🎧 MusicVers

**A beautiful local-first music player for desktop and browser.**

[![Live web app](https://img.shields.io/badge/Live-Web%20App-7C5CFC?style=for-the-badge)](https://r4un4ksoni.github.io/MusicVers/)
[![Windows release](https://img.shields.io/badge/Download-Windows%20v1.1.3-0EA5E9?style=for-the-badge)](https://github.com/R4un4kSoni/MusicVers/releases/tag/v1.1.3)
[![Linux release](https://img.shields.io/badge/Download-Linux%20AppImage-7C5CFC?style=for-the-badge)](https://github.com/R4un4kSoni/MusicVers/releases/tag/v1.1.3)
[![Docs](https://img.shields.io/badge/Docs-Guides-111827?style=for-the-badge)](docs/WEB-GUIDE.md)

Built with **Python**, **pywebview**, **VLC** and a glassy SPA called **MusicVers**.

</div>

---

## Why MusicVers?

- 🌊 **Cinematic interface** — floating island navigation, animated hero shelves, glass player and ambient colours.
- 🔎 **Smart discovery** — JioSaavn-first search with iTunes metadata fallback, artist pages, albums and full-length playback.
- 📚 **Library that stays yours** — likes, playlists, saved albums, local folders and recently played, all stored locally.
- 🎤 **Interactive lyrics** — word-synced reading with a plain mode for selecting exact excerpts.
- ✂️ **PARTS** — save named lyric snippets, preview them instantly, replay or remove them from Library.
- 🌙 **Light + dark** — polished themes with a smooth flip animation.
- 🪟 **Desktop or browser** — the same UI runs through pywebview or as a static GitHub Pages app.

---

## Quick links

| I want to… | Go here |
| --- | --- |
| Try it instantly | [Open the web app](https://r4un4ksoni.github.io/MusicVers/) |
| Get the Windows app | [Download v1.1.3](https://github.com/R4un4kSoni/MusicVers/releases/tag/v1.1.3) |
| Get the Linux app | [Download AppImage](https://github.com/R4un4kSoni/MusicVers/releases/tag/v1.1.3) |
| Run from source | [Quick start](#quick-start) |
| Understand the web build | [Web guide](docs/WEB-GUIDE.md) |
| Build the Windows app | [Build guide](docs/BUILD-WINDOWS.md) |
| Use the Linux app | [Linux guide](docs/LINUX-GUIDE.md) |

---

## Screenshots

<div align="center">

| | | |
| :---: | :---: | :---: |
| <a href="docs/screenshots/01-home.webp"><img src="docs/screenshots/01-home.png" width="280" alt="Home"></a><br>**Home** | <a href="docs/screenshots/03-discover.webp"><img src="docs/screenshots/03-discover.png" width="280" alt="Discover"></a><br>**Discover** | <a href="docs/screenshots/06-library.webp"><img src="docs/screenshots/06-library.png" width="280" alt="Library"></a><br>**Library** |
| <a href="docs/screenshots/04-artist.webp"><img src="docs/screenshots/04-artist.png" width="280" alt="Artist"></a><br>**Artist** | <a href="docs/screenshots/10-island.webp"><img src="docs/screenshots/10-island.webp" width="280" alt="Island"></a><br>**Island menu** | <a href="docs/screenshots/11-queue.webp"><img src="docs/screenshots/11-queue.webp" width="280" alt="Queue"></a><br>**Queue** |

</div>

---

## Quick start

```bash
python -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
pip install -r requirements.txt
python main.py
```

The desktop window opens directly in **MusicVers**. Playback uses VLC, settings live locally, and the UI talks to Python through pywebview's `js_api` bridge.

To work on the interface without launching VLC, open `f-3/index.html` in a browser. Preview mode uses a bundled demo catalogue while keeping likes, playlists and themes in `localStorage`.

---

## Launch options

`main.py` picks the interface from `NEONWAVE_UI`. No environment variable means **MusicVers**.

| Command | Interface |
| --- | --- |
| `python main.py` | **MusicVers** (`f-3/index.html`) |
| `python f-3/main.py` | Standalone MusicVers launcher |
| `NEONWAVE_UI=v2 python main.py` | Earlier `frontend_v2` |
| `NEONWAVE_UI=old python main.py` | Original `frontend` |

---

## Highlights

### Discover

A centred search bar with recent searches and clean result sections: **Songs**, **Artists** and **Albums**. Artist rows include a top matching song for context, and long result lists can be loaded more without duplicates.

### Library

Tabs for **Liked**, **Saved**, **Playlists** and **PARTS**. Create named playlists, pick custom covers, scan a local music folder, save albums, and manage saved lyric parts.

### PARTS

Open synced lyrics, tap words across one or more lines, then use **Preview** or **Save**. Choose a custom name, hear only that range, and find it later under Library → **PARTS**. While selecting, effects like zoom and blur are disabled so the lyric is easy to read.

### Player

Play/pause, previous/next, shuffle, repeat, seek, volume, queue drawer, like, add to queue and a full-screen **Flow State**. The microphone button opens interactive lyrics; tapping a line seeks to that moment.

### Themes

Toggle light/dark from the header or Account. The choice is persisted through the Python settings store and mirrored for browser preview.

---

## Project map

```text
.
├── main.py                  default launcher + legacy UI overrides
├── backend/                 pywebview API, VLC player, SQLite, settings
├── f-3/                     default MusicVers SPA
│   ├── index.html
│   ├── css/
│   └── js/
├── docs/                    browser build + GitHub Pages + guides
│   ├── index.html
│   ├── css/
│   ├── js/
│   ├── WEB-GUIDE.md
│   ├── WINDOWS-GUIDE.md
│   ├── LINUX-GUIDE.md
│   └── BUILD-WINDOWS.md
├── frontend/                original interface (preserved)
├── frontend_v2/             earlier interface (preserved)
└── packaging/windows/       Windows build recipe
```

The frontend never imports Python directly. Calls are wrapped by `f-3/js/api.js`, which normalises backend responses and provides safe preview fallbacks.

---

## Desktop releases

The prebuilt **v1.1.3** release is on [GitHub Releases](https://github.com/R4un4kSoni/MusicVers/releases/tag/v1.1.3):

### Windows

- `MusicVers.exe` — single-file 64-bit app.
- `MusicVers-v1.1.3-windows.zip` — app, guide and dependency list.

Install **64-bit VLC** first. A first-run SmartScreen warning is expected because the build is not code-signed. See the [Windows guide](docs/WINDOWS-GUIDE.md) for details.

### Linux

- `MusicVers-v1.1.3-x86_64.AppImage` — portable 64-bit AppImage built on Ubuntu 22.04.

Make it executable and run it directly, or use `--appimage-extract-and-run` on systems without FUSE. See the [Linux guide](docs/LINUX-GUIDE.md) for details.

---

## Privacy notes

- Desktop settings and library data live in `data/`; the Windows build uses `%APPDATA%\MusicVers\` and the Linux AppImage uses the XDG data directory (`~/.local/share/MusicVers/` by default).
- The web app has no login or server-side account store — data stays in your browser.
- Streaming uses JioSaavn's public, unofficial API and needs an internet connection. Local files play directly.
- Profile pictures, playlist covers and saved parts are stored locally and are never uploaded by this app.
- Music remains the property of its respective rights holders. Use it for personal listening.

---

## Need help?

| Issue | Fix |
| --- | --- |
| No audio in the desktop app | Install 64-bit VLC and check the pywebview console. |
| Search shows only demo songs | Check your connection; JioSaavn's unofficial API may be unavailable. |
| Theme resets in browser preview | Use `python main.py` for persistent desktop settings. |
| Want an older UI | Use `NEONWAVE_UI=v2` or `NEONWAVE_UI=old`. |

More details: [Web guide](docs/WEB-GUIDE.md) · [Windows guide](docs/WINDOWS-GUIDE.md) · [Build guide](docs/BUILD-WINDOWS.md) · [Third-party notices](docs/THIRD-PARTY-NOTICES.md)

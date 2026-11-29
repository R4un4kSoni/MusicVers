# MusicVers v1.1.3 — Linux guide

The Linux AppImage gives you the same MusicVers v1.1.3 desktop experience as the
Windows build, including the full-screen PC vinyl view. It is attached to the
existing [v1.1.3 release](https://github.com/R4un4kSoni/MusicVers/releases/tag/v1.1.3).

## Download

1. Open the [v1.1.3 release](https://github.com/R4un4kSoni/MusicVers/releases/tag/v1.1.3).
2. Download `MusicVers-v1.1.3-x86_64.AppImage`.
3. Move it to a folder you can write to, such as your home folder or `~/Downloads`.

## Run

Most desktop environments let you right-click the AppImage and choose
**Allow Launching** or **Run**. From a terminal:

```bash
cd ~/Downloads
chmod +x MusicVers-v1.1.3-x86_64.AppImage
./MusicVers-v1.1.3-x86_64.AppImage
```

If your distribution does not have FUSE available, run the bundled copy directly:

```bash
./MusicVers-v1.1.3-x86_64.AppImage --appimage-extract-and-run
```

The AppImage bundles the desktop app and VLC plugins. If audio does not work,
install your distribution's VLC package and restart MusicVers.

## Storage

MusicVers keeps settings, library data and downloads outside the AppImage, so you
can replace the AppImage without losing your music data. On Linux the app data is
stored under `~/.local/share/MusicVers/` (or the matching XDG data directory).

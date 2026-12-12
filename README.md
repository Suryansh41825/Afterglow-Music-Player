# Afterglow — your listening room

Afterglow is a standalone music player built with HTML, CSS, and vanilla JavaScript. It plays local audio files through the HTML5 Audio API. The sample catalog illustrates the layout; no recordings are included. There’s no account, build step, CDN, or API key.

## Run locally

1. Keep the entire `music-player/` folder together.
2. Double-click `index.html` or drag it into your browser.
3. Select **Open audio** and choose one or more audio files you own or have permission to play. Press **Play mix** to start. Files never leave your device. After refreshing, reselect your files to restore playback; the browser saves the catalog and playlist information, not the audio.

If your browser limits storage for `file://` pages, run an optional static server from the `music-player/` directory and visit [http://localhost:8000](http://localhost:8000):

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Favorites, playlists, listening history, and volume are saved in that browser’s LocalStorage. These settings don’t sync across browsers or between the direct file and server URLs. The first visit starts with a small demo history and two example playlists you can edit or delete.

For quick imports, use filenames like `Artist - Title.mp3`. The four sample covers serve as visual groups for local files. To configure a permanent local catalog with custom artwork instead:

1. Copy a browser-compatible audio file (MP3 is a good default) into `assets/songs/` and a square cover into `assets/images/`. Use music and art you own or have permission to share.
2. Open `script.js`. Add an entry to `albums` for the cover and album information, then add an entry to `songs` for each track. Use unique, stable IDs so saved playlists still work after editing titles or moving files.

```js
// In the albums array:
{ id: 'after-hours', name: 'After Hours', artist: 'My Artist', image: 'assets/images/after-hours.webp' },

// In the songs array:
{ id: 'midnight-walk', title: 'Midnight Walk', album: 'after-hours', duration: 184, file: 'assets/songs/midnight-walk.mp3' },
```

Use an explicit `file` path for every permanent entry. `assets/songs/` is ignored by Git so local audio stays private. `duration` is an optional estimate in seconds used before the player reads the file metadata. A track inherits its album’s artist and cover unless you set `artist` or `image` on the track itself. Reload the page: the song will be searchable, selectable from Trending Songs, and available under its album in **Featured albums → View all**.

## Controls and credits

- Press `/` to jump to Search. Select a track to play it, or use **Play all** to start a collection.
- Use a track’s **…** menu to add it to a playlist or move it to the front of **Up next**. Open a playlist to rename it, add or remove tracks, or delete it.
- Repeat cycles through **off → all → one**. On mobile, open **Queue** to find shuffle, repeat, mute, and volume.
- Image sources are in [artwork credits](assets/images/CREDITS.md). Manrope and Space Grotesk are bundled under their [font licenses](assets/fonts/).

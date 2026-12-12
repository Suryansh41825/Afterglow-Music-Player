(() => {
  'use strict';

  // Catalog: give every song and album a stable, unique ID. Paths are relative to index.html.
  const albums = [
    { id: 'low-orbit', name: 'Low Orbit', artist: 'Glass Atlas', image: 'assets/images/low-orbit.webp' },
    { id: 'soft-focus', name: 'Soft Focus', artist: 'Juniper Lane', image: 'assets/images/soft-focus.webp' },
    { id: 'blue-hour', name: 'Blue Hour', artist: 'The Tidelands', image: 'assets/images/blue-hour.webp' },
    { id: 'evergreen', name: 'Evergreen', artist: 'Fieldwork', image: 'assets/images/evergreen.webp' },
  ];
  // These examples illustrate the interface only; no recordings are bundled.
  const previewSongs = [
    { id: 'weightless', title: 'Weightless', album: 'low-orbit', duration: 117 },
    { id: 'heat-haze', title: 'Heat Haze', album: 'soft-focus', duration: 112 },
    { id: 'night-swim', title: 'Night Swim', album: 'blue-hour', duration: 120 },
    { id: 'moss-signal', title: 'Moss Signal', album: 'evergreen', duration: 109 },
    { id: 'slow-motion', title: 'Slow Motion', album: 'low-orbit', duration: 120 },
    { id: 'golden-static', title: 'Golden Static', album: 'soft-focus', duration: 115 },
    { id: 'tidal-loop', title: 'Tidal Loop', album: 'blue-hour', duration: 132 },
    { id: 'fern-light', title: 'Fern Light', album: 'evergreen', duration: 110 },
  ];
  // Optional permanent catalog entries use explicit local file paths.
  const songs = [];
  const savedFiles = (() => {
    try {
      const entries = JSON.parse(localStorage.getItem('afterglow.files'));
      return Array.isArray(entries) ? entries.filter(item => typeof item?.id === 'string' && item.id.startsWith('local:')) : [];
    } catch { return []; }
  })();
  let preview = !songs.length && !savedFiles.length;
  const catalog = preview ? previewSongs : [...songs, ...savedFiles];
  const albumById = new Map(albums.map(album => [album.id, album]));
  const songById = new Map(catalog.map(song => {
    const album = albumById.get(song.album);
    return [song.id, {
      ...song, albumName: album?.name || 'Singles', artist: song.artist || album?.artist || 'Unknown artist',
      image: song.image || album?.image || 'assets/images/fallback.svg',
      file: song.file || null,
    }];
  }));
  const allIds = [...songById.keys()];
  const mixIds = allIds.slice(0, 6);
  const mixName = 'Afterglow Selects';
  const starterLists = [
    { id: 'night-drive', name: 'Night Drive', tracks: ['weightless', 'night-swim', 'slow-motion'] },
    { id: 'quiet-hours', name: 'Quiet Hours', tracks: ['heat-haze', 'moss-signal', 'fern-light'] },
  ];

  const shapes = {
    home: '<path d="m3 10 9-7 9 7v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 21v-7h6v7"/>',
    search: '<circle cx="10.8" cy="10.8" r="6.7"/><path d="m16 16 4.3 4.3"/>',
    library: '<path d="M4 5v14M9 5v14m5-13 5 13"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    x: '<path d="m6 6 12 12M18 6 6 18"/>',
    heart: '<path d="M20.8 5.8a5.4 5.4 0 0 0-7.6 0L12 7l-1.2-1.2a5.4 5.4 0 0 0-7.6 7.6l1.2 1.2L12 22l7.6-7.4 1.2-1.2a5.4 5.4 0 0 0 0-7.6Z" transform="translate(0 -1)"/>',
    'heart-filled': '<path fill="currentColor" d="M20.8 5.8a5.4 5.4 0 0 0-7.6 0L12 7l-1.2-1.2a5.4 5.4 0 0 0-7.6 7.6l1.2 1.2L12 22l7.6-7.4 1.2-1.2a5.4 5.4 0 0 0 0-7.6Z" transform="translate(0 -1)"/>',
    disc: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5"/><path d="M6.5 11a5.5 5.5 0 0 1 4.5-4.5M17.5 13a5.5 5.5 0 0 1-4.5 4.5"/>',
    headphones: '<path d="M4 13v-2a8 8 0 0 1 16 0v2M4 13h2a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-3a2 2 0 0 1 1-2Zm16 0h-2a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-1-2Z"/>',
    wave: '<path d="M5 9v6"/><path d="M12 4v16"/><path d="M19 7v10"/>',
    play: '<path fill="currentColor" stroke-width="1.4" d="M7 4.7a.5.5 0 0 1 .8-.4l12 7.3a.5.5 0 0 1 0 .8l-12 7.3a.5.5 0 0 1-.8-.4Z"/>',
    pause: '<rect x="6" y="4" width="4" height="16" rx="1" fill="currentColor" stroke="none"/><rect x="14" y="4" width="4" height="16" rx="1" fill="currentColor" stroke="none"/>',
    previous: '<path fill="currentColor" stroke-width="1.4" d="m18 5-10 7 10 7z"/><path d="M5 5v14"/>',
    next: '<path fill="currentColor" stroke-width="1.4" d="m6 5 10 7-10 7z"/><path d="M19 5v14"/>',
    shuffle: '<path d="M3 7h2c4 0 5 10 10 10h6m-3-3 3 3-3 3M3 17h2c1.5 0 2.6-1.3 3.7-3m3.5-4.9C13 8 14 7 15 7h6m-3-3 3 3-3 3"/>',
    repeat: '<path d="m17 2 4 4-4 4M21 6H7a4 4 0 0 0-4 4v2m4 10-4-4 4-4m-4 4h14a4 4 0 0 0 4-4v-2"/>',
    'repeat-one': '<path d="m17 2 4 4-4 4M21 6H7a4 4 0 0 0-4 4v2m4 10-4-4 4-4m-4 4h14a4 4 0 0 0 4-4v-2m-10-2 1-1v6"/>',
    volume: '<path d="M11 4 6 8H3v8h3l5 4zM15 9a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12"/>',
    mute: '<path d="M11 4 6 8H3v8h3l5 4zM16 9l5 6m0-6-5 6"/>',
    queue: '<path d="M4 6h16M4 11h16M4 16h9"/><path fill="currentColor" stroke-width="1" d="m16 14 5 3.5-5 3.5Z"/>',
    'arrow-up': '<path d="M6 18 18 6M8 6h10v10"/>',
    more: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
    time: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    music: '<path d="M8 17V6l12-3v11M8 17a3 2.5 0 1 1-6 0 3 2.5 0 0 1 6 0Zm12-3a3 2.5 0 1 1-6 0 3 2.5 0 0 1 6 0Z"/>',
    edit: '<path d="m14 6 4 4M4 20l4.5-1 12-12-4-4-12 12z"/>',
    trash: '<path d="M4 7h16M6 7l1 13h10l1-13M9 7V4h6v3m-5 4v5m4-5v5"/>',
  };
  const icon = name => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${shapes[name] || ''}</svg>`;
  const $ = (selector, parent = document) => parent.querySelector(selector);
  const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];
  const clean = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const art = (src, className = '') => `<img class="${className}" src="${clean(src)}" alt="" decoding="async">`;
  const count = (n, word = 'track') => `${n} ${word}${n === 1 ? '' : 's'}`;
  const time = seconds => {
    const whole = Math.max(0, Math.floor(Number.isFinite(seconds) ? seconds : 0));
    return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`;
  };
  const empty = (title, copy, symbol = 'music') => `<div class="empty-state">${icon(symbol)}<strong>${clean(title)}</strong><p>${clean(copy)}</p></div>`;
  const iconButton = (action, symbol, label, attrs = '') => `<button type="button" class="icon-button" data-action="${action}" aria-label="${clean(label)}" title="${clean(label)}" ${attrs}>${icon(symbol)}</button>`;
  const button = (action, symbol, label, className = 'secondary-button', attrs = '') => `<button type="button" class="${className}" data-action="${action}" ${attrs}>${icon(symbol)}${clean(label)}</button>`;
  const usable = ids => [...new Set((Array.isArray(ids) ? ids : []).filter(id => songById.has(id)))];
  const large = matchMedia('(min-width: 1001px)');
  const phone = matchMedia('(max-width: 680px)');
  const app = $('#app');
  const main = $('#main-content');
  const audio = $('#audio');
  const seek = $('#seek');
  const search = $('#search-input');
  const dialog = $('#dialog');
  const storeKey = 'afterglow.player.v1';
  const memory = (() => {
    try { return JSON.parse(localStorage.getItem(storeKey)) || {}; }
    catch { return {}; }
  })();
  const lists = Array.isArray(memory.playlists) ? memory.playlists : starterLists;
  const state = {
    favorites: new Set(usable(memory.favorites ?? ['night-swim', 'moss-signal'])),
    recent: usable(memory.recent ?? ['weightless', 'heat-haze', 'night-swim']),
    playlists: lists.filter(list => list && typeof list.id === 'string' && typeof list.name === 'string').map(list => ({ ...list, tracks: usable(list.tracks) })),
    view: 'home', viewId: '', query: '', queueOpen: large.matches,
    current: allIds[0], source: mixName, context: mixIds, upcoming: mixIds.slice(1).map(id => ({ id })), history: [],
    shuffle: false, repeat: 0, isPlaying: false, audioError: '', attempt: 0,
    volume: typeof memory.volume === 'number' ? Math.min(1, Math.max(0, memory.volume)) : .75,
  };
  let displayedTracks = allIds;
  let displayedSource = 'Trending songs';
  let toastTimer;
  let dialogRestore;
  let localAudioUrl;
  let seekJob;
  const measured = new Map();
  const findPlaylist = id => state.playlists.find(list => list.id === id);
  const durationFor = song => measured.get(song.id) ?? song.duration ?? 0;
  const playing = () => songById.get(state.current);

  function persist() {
    // Playback still works if storage is unavailable (e.g. private browsing or file restrictions).
    try {
      localStorage.setItem(storeKey, JSON.stringify({
        favorites: [...state.favorites], playlists: state.playlists, recent: state.recent, volume: state.volume,
      }));
      return true;
    } catch { return false; }
  }

  function notify(message, isError = false) {
    const toast = $('#toast');
    clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.toggle('is-error', isError);
    toast.hidden = false;
    toastTimer = setTimeout(() => { toast.hidden = true; }, 3600);
  }

  function saveNotice(message) {
    notify(persist() ? message : `${message} Local storage is unavailable; changes last for this session.`, false);
  }

  document.addEventListener('error', event => {
    const img = event.target;
    if (img instanceof HTMLImageElement && !img.dataset.fallback) {
      img.dataset.fallback = 'true';
      img.src = 'assets/images/fallback.svg';
    }
  }, true);

  function playlistTile(list) {
    const first = list.tracks.length ? songById.get(list.tracks[0]) : null;
    return `<button type="button" class="library-item" data-action="playlist-view" data-id="${clean(list.id)}">
      ${first ? art(first.image, 'library-tile') : `<span class="library-tile">${icon('music')}</span>`}
      <span class="item-text"><strong>${clean(list.name)}</strong><small>${count(list.tracks.length)}</small></span>
    </button>`;
  }

  function renderSidebar() {
    $('#liked-count').textContent = count(state.favorites.size);
    $('#sidebar-playlists').innerHTML = state.playlists.map(playlistTile).join('');
    updateNavigation();
  }

  function sectionHeading(title, subtitle = '', link = '') {
    return `<div class="section-header"><div><h2>${title}</h2>${subtitle ? `<p>${subtitle}</p>` : ''}</div>${link}</div>`;
  }

  const sectionLink = (action, label) => button(action, 'arrow-up', label, 'section-link');

  function trackList(ids) {
    if (!ids.length) return empty('No tracks here yet', 'Find a track you like and add it to this collection.');
    return `<div class="track-list">${ids.map((id, index) => {
      const song = songById.get(id);
      return `<div class="track-row" data-track="${clean(id)}">
        <button type="button" class="track-select" data-action="track" data-id="${clean(id)}" aria-label="Play ${clean(song.title)} by ${clean(song.artist)}">
          <span class="track-number" data-track-indicator aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>
          ${art(song.image)}<span class="item-text"><strong>${clean(song.title)}</strong><small>${clean(song.artist)}</small></span>
        </button>
        <span class="track-album">${clean(song.albumName)}</span><span class="track-time">${time(durationFor(song))}</span>
        ${iconButton('like', 'heart', 'Like song', `data-id="${clean(id)}"`)}
        ${iconButton('song-options', 'more', `Options for ${song.title}`, `data-id="${clean(id)}"`)}
      </div>`;
    }).join('')}</div>`;
  }

  function recentCard(id) {
    const song = songById.get(id);
    return `<button type="button" class="recent-card" data-action="recent-track" data-id="${clean(id)}" data-track="${clean(id)}" aria-label="Play ${clean(song.title)} by ${clean(song.artist)}">
      ${art(song.image)}<span class="item-text"><strong>${clean(song.title)}</strong><small>${clean(song.artist)}</small></span><span class="recent-icon" data-track-indicator>${icon('play')}</span>
    </button>`;
  }

  function albumCard(album) {
    return `<button type="button" class="album-card" data-action="album-view" data-id="${clean(album.id)}" aria-label="Open ${clean(album.name)} by ${clean(album.artist)}">
      <span class="album-media">${art(album.image)}<span class="album-open">${icon('arrow-up')}</span></span>
      <span class="item-text"><strong>${clean(album.name)}</strong><small>${clean(album.artist)}</small></span>
    </button>`;
  }

  function homeView() {
    displayedTracks = allIds;
    displayedSource = 'Trending songs';
    const rings = [49, 65, 83, 103, 125, 149, 175].map((r, i) => `<circle cx="190" cy="190" r="${r}" fill="none" stroke="currentColor" stroke-width=".65" ${i === 4 ? 'stroke-dasharray="2 5"' : ''}/>`).join('');
    return `<section class="hero" aria-labelledby="welcome-heading">
      <div class="hero-photo" aria-hidden="true"></div>
      <svg class="hero-rings" viewBox="0 0 380 380" aria-hidden="true">${rings}<circle cx="339" cy="190" r="3" fill="currentColor"/><path d="M181 190h18m-9-9v18" stroke="currentColor" stroke-width="1"/></svg>
      <div class="hero-content"><div class="eyebrow hero-kicker"><span></span> The Afterglow Mix</div>
        <h1 id="welcome-heading">Find your<br><span>frequency.</span></h1>
        <p>${preview ? 'Preview catalog · Open your own audio to listen.' : 'Your music, right here on your device.'}</p>
        ${playing()?.file ? button('play-mix', 'play', 'Play mix', 'pill') : button('open-files', 'plus', 'Choose audio files', 'pill')}
      </div><div class="hero-index" aria-hidden="true">VOL. 01</div>
    </section>
    <section class="home-section" aria-label="Recently played">
      ${sectionHeading('Recently played', '', sectionLink('recent-view', 'View history'))}
      ${state.recent.length ? `<div class="recent-grid">${state.recent.slice(0, 3).map(recentCard).join('')}</div>` : empty('Nothing played yet', 'Start listening and your history will appear here.', 'time')}
    </section>
    <section class="home-section" aria-label="Featured albums">
      ${sectionHeading('Featured albums', 'Four sounds to get lost in.', sectionLink('albums-view', 'View all'))}
      <div class="album-grid">${albums.slice(0, 4).map(albumCard).join('')}</div>
    </section>
    <section class="home-section" aria-label="Trending songs">
      ${sectionHeading('Trending songs', 'On rotation in the listening room.')}${trackList(allIds)}
    </section>`;
  }

  function viewHeader(label, title, description, actions = '', image = '') {
    return `<header class="view-header"><div${image ? ' class="album-view"' : ''}>${image ? art(image) : ''}<div>
      <p class="eyebrow">${clean(label)}</p><h1>${clean(title)}</h1><p>${clean(description)}</p>
      </div></div>${actions ? `<div class="view-actions">${actions}</div>` : ''}</header>`;
  }

  function collectionView(label, title, description, ids, actions = '', image = '', emptyMessage = '') {
    displayedTracks = ids;
    displayedSource = title;
    const play = ids.length ? button('play-collection', 'play', 'Play all', 'pill') : '';
    return `${viewHeader(label, title, description, play + actions, image)}
      <div class="view-body">${!ids.length && emptyMessage ? empty('No tracks yet', emptyMessage) : trackList(ids)}</div>`;
  }

  function renderMain(keepFocus = true) {
    const active = document.activeElement;
    const info = keepFocus && main.contains(active) ? [active.dataset.action, active.dataset.id] : null;
    const position = main.scrollTop;
    switch (state.view) {
      case 'search': {
        const q = state.query.trim().toLowerCase();
        const matches = allIds.filter(id => {
          const song = songById.get(id);
          return `${song.title} ${song.artist}`.toLowerCase().includes(q);
        });
        displayedTracks = matches;
        displayedSource = 'Search results';
        main.innerHTML = `${viewHeader('Discover', 'Search', q ? `${count(matches.length, 'result')} for “${state.query.trim()}”` : 'Explore the catalog by title or artist.')}
          <div class="view-body">${matches.length ? trackList(matches) : empty('No matches found', 'Try a different song title or artist name.', 'search')}</div>`;
        break;
      }
      case 'library':
        main.innerHTML = `${viewHeader('Your collection', 'Your library', `${count(state.playlists.length, 'playlist')} · ${count(state.favorites.size)} liked`, button('new-playlist', 'plus', 'Create playlist', 'pill'))}
          <div class="view-body library-grid"><button type="button" class="library-item" data-action="liked"><span class="library-tile liked-tile">${icon('heart-filled')}</span><span class="item-text"><strong>Liked Songs</strong><small>${count(state.favorites.size)}</small></span></button>${state.playlists.map(playlistTile).join('')}</div>`;
        break;
      case 'liked':
        main.innerHTML = collectionView('Your library', 'Liked Songs', count(state.favorites.size), [...state.favorites], '', '', 'Use the heart on any track to save it here.');
        break;
      case 'playlist': {
        const list = findPlaylist(state.viewId);
        if (!list) { state.view = 'library'; return renderMain(keepFocus); }
        const actions = button('edit-tracks', 'plus', 'Edit tracks') + button('edit-playlist', 'edit', 'Rename') + iconButton('delete-playlist', 'trash', 'Delete playlist');
        main.innerHTML = collectionView('Playlist', list.name, count(list.tracks.length), list.tracks, actions, '', 'Use Edit tracks to build this playlist.');
        break;
      }
      case 'album': {
        const album = albumById.get(state.viewId);
        if (!album) { state.view = 'albums'; return renderMain(keepFocus); }
        const ids = allIds.filter(id => songById.get(id).album === album.id);
        main.innerHTML = collectionView('Album', album.name, `${album.artist} · ${count(ids.length)}`, ids, '', album.image);
        break;
      }
      case 'albums':
        main.innerHTML = `${viewHeader('Discover', 'Featured albums', 'Explore records from the Afterglow catalog.')}<div class="view-body album-grid">${albums.map(albumCard).join('')}</div>`;
        break;
      case 'recent':
        main.innerHTML = collectionView('Listening history', 'Recently played', `${count(state.recent.length)} in your listening history`, state.recent, '', '', 'Play something and it’ll show up here.');
        break;
      default:
        main.innerHTML = homeView();
    }
    main.scrollTop = keepFocus ? position : 0;
    syncIndicators();
    if (info?.[0]) {
      $$('[data-action]', main).find(el => el.dataset.action === info[0] && el.dataset.id === info[1])?.focus({ preventScroll: true });
    }
  }

  function updateNavigation() {
    $$('nav [data-action]').forEach(el => {
      const action = el.dataset.action;
      if (action === 'queue' || action === 'new-playlist') return;
      const target = action === 'playlist-view' ? 'playlist' : action;
      const libraryGroup = el.closest('.mobile-nav') && target === 'library' && ['liked', 'playlist'].includes(state.view);
      const isCurrent = libraryGroup || (target === state.view && (target !== 'playlist' || state.viewId === el.dataset.id));
      if (isCurrent) el.setAttribute('aria-current', 'page');
      else el.removeAttribute('aria-current');
    });
  }

  function navigate(view, id = '', focusMain = true) {
    if (!large.matches && state.queueOpen) setQueue(false);
    state.view = view;
    state.viewId = id;
    if (view !== 'search') { state.query = ''; search.value = ''; }
    $('.search-clear').hidden = !search.value;
    renderMain(false);
    updateNavigation();
    if (focusMain) main.focus({ preventScroll: true });
  }

  function setQueue(open) {
    state.queueOpen = open;
    app.classList.toggle('queue-closed', !open);
    $('#queue-panel').hidden = !open;
    $('.workspace').inert = open && phone.matches;
    $$('[data-action="queue"]').forEach(el => {
      if (!el.closest('.room-header')) el.setAttribute('aria-expanded', String(open));
      el.classList.toggle('is-on', open);
    });
  }

  function syncLikes() {
    $$('[data-action="like"], [data-action="like-current"]').forEach(el => {
      const id = el.dataset.id || state.current;
      const liked = state.favorites.has(id);
      const label = `${liked ? 'Unlike' : 'Like'} ${songById.get(id)?.title || 'song'}`;
      el.classList.toggle('is-on', liked);
      el.setAttribute('aria-pressed', String(liked));
      el.setAttribute('aria-label', label);
      el.title = label;
      el.innerHTML = icon(liked ? 'heart-filled' : 'heart');
    });
  }

  function syncIndicators() {
    $$('.track-number').forEach(el => {
      if (!el.dataset.index) el.dataset.index = el.textContent;
    });
    $$('[data-track]', main).forEach(el => {
      const active = el.dataset.track === state.current;
      el.classList.toggle('is-current', active);
      const indicator = $('[data-track-indicator]', el);
      const select = el.matches('button') ? el : $('.track-select', el);
      const song = songById.get(el.dataset.track);
      if (active) select.setAttribute('aria-current', 'true');
      else select.removeAttribute('aria-current');
      select.setAttribute('aria-label', `${active && state.isPlaying ? 'Pause' : 'Play'} ${song.title} by ${song.artist}`);
      indicator.classList.toggle('is-animated', active && state.isPlaying);
      indicator.innerHTML = active ? icon('wave') : indicator.dataset.index || icon('play');
    });
    const mix = $('[data-action="play-mix"]');
    if (mix) {
      const active = state.source === mixName && state.isPlaying;
      mix.innerHTML = `${icon(active ? 'pause' : 'play')}${active ? 'Pause mix' : 'Play mix'}`;
    }
    syncLikes();
  }

  function renderQueue() {
    if ($('#queue-source').textContent !== state.source) $('#queue-source').textContent = state.source;
    $('#queue-count').textContent = count(state.upcoming.length);
    $('#queue-list').innerHTML = state.upcoming.length ? state.upcoming.map(({ id, manual }, i) => {
      const song = songById.get(id);
      return `<button type="button" class="queue-track" data-action="queue-track" data-index="${i}" aria-label="Play ${clean(song.title)} from queue">
        ${art(song.image)}<span class="item-text"><strong>${clean(song.title)}</strong><small>${clean(song.artist)}${manual ? ' · Queued' : ''}</small></span><span class="track-time">${time(durationFor(song))}</span>
      </button>`;
    }).join('') : '<p class="queue-empty">You’ve reached the end of the queue.</p>';
  }

  function syncTrack() {
    const song = playing();
    if (!song) return;
    $('#room-title').textContent = $('#player-title').textContent = song.title;
    $('#room-artist').textContent = $('#player-artist').textContent = song.artist;
    ['#room-cover', '#player-cover'].forEach(selector => {
      const cover = $(selector);
      delete cover.dataset.fallback;
      cover.src = song.image;
      if (selector === '#room-cover') cover.alt = `${song.albumName} cover artwork`;
    });
    syncIndicators();
    renderQueue();
    syncProgress();
  }

  function syncTransport() {
    const play = $('[data-action="toggle-play"]');
    const label = state.isPlaying ? 'Pause' : 'Play';
    play.setAttribute('aria-label', label);
    play.title = label;
    play.innerHTML = icon(state.isPlaying ? 'pause' : 'play');
    $$('[data-action="shuffle"]').forEach(el => {
      el.classList.toggle('is-on', state.shuffle);
      el.setAttribute('aria-pressed', String(state.shuffle));
    });
    $$('[data-action="repeat"]').forEach(el => {
      const text = ['Repeat off', 'Repeat all', 'Repeat one'][state.repeat];
      el.classList.toggle('is-on', state.repeat > 0);
      el.setAttribute('aria-label', text);
      el.setAttribute('aria-pressed', String(state.repeat > 0));
      el.title = text;
      el.innerHTML = icon(state.repeat === 2 ? 'repeat-one' : 'repeat');
    });
    syncIndicators();
  }

  function syncProgress() {
    const available = Number.isFinite(audio.duration) && audio.duration > 0 && !state.audioError;
    const elapsed = available && seekJob ? seekJob.ratio * audio.duration : audio.currentTime || 0;
    const total = available ? audio.duration : (playing() ? durationFor(playing()) : 0);
    seek.disabled = !available;
    const ratio = available ? Math.min(1, Math.max(0, elapsed / total)) : 0;
    seek.value = Math.round(ratio * 1000);
    seek.style.setProperty('--fill', `${ratio * 100}%`);
    seek.setAttribute('aria-valuetext', `${time(elapsed)} of ${time(total)}`);
    $('#time-current').textContent = time(elapsed);
    $('#time-total').textContent = time(total);
    const roomClock = $('#room-clock');
    if (roomClock) roomClock.textContent = `${time(elapsed)} / ${time(total)}`;
  }

  function audioProblem(message) {
    if (state.audioError === message) return;
    state.audioError = message;
    const status = $('#playback-error');
    status.textContent = message;
    status.hidden = !message;
    if (message) notify(message, true);
    syncProgress();
  }

  // File access lasts only for this page. Keep metadata, never audio bytes, in storage.
  const filePicker = $('#audio-files');
  function chooseFiles() {
    showDialog('Open local audio', `<p class="dialog-copy">Choose recordings you own or have permission to play. Audio stays on this device. Reopen the same files after refreshing to reconnect them to your playlists.</p>
      <div class="form-actions">${button('close-dialog', 'x', 'Cancel')}${button('pick-files', 'plus', 'Choose files', 'pill')}</div>`, '[data-action="pick-files"]');
  }

  filePicker.addEventListener('change', () => {
    const files = [...filePicker.files];
    filePicker.value = '';
    if (!files.length) return;
    if (preview) {
      preview = false;
      songById.clear();
      allIds.length = 0;
      state.favorites.clear();
      state.recent = [];
      state.playlists.forEach(list => { list.tracks = []; });
    }
    const selected = [];
    for (const file of files) {
      const id = `local:${file.size}:${file.name}`;
      const existing = songById.get(id);
      if (!existing) {
        const parts = file.name.replace(/\.[^.]+$/, '').split(' - ');
        const artist = parts.length > 1 ? parts.shift() : 'Local audio';
        const album = albums[allIds.length % albums.length];
        const entry = { id, artist, title: parts.join(' - '), album: album.id };
        savedFiles.push(entry);
        allIds.push(id);
        songById.set(id, { ...entry, albumName: album.name, image: album.image });
      }
      const track = songById.get(id);
      if (!track.file) track.file = URL.createObjectURL(file);
      selected.push(id);
    }
    try { localStorage.setItem('afterglow.files', JSON.stringify(savedFiles)); }
    catch { notify('File names could not be saved for the next visit.', true); }
    mixIds.splice(0, mixIds.length, ...allIds.filter(id => songById.get(id).file));
    const first = selected.includes(state.current) ? state.current : selected[0];
    state.context = [first, ...mixIds.filter(id => id !== first)];
    state.source = mixName;
    state.history = [];
    state.upcoming = state.context.slice(1).map(id => ({ id }));
    state.current = first;
    renderSidebar();
    navigate('home');
    loadTrack(first, false);
    persist();
  });

  // Keep one Audio element and ignore stale play promises when the listener skips quickly.
  async function startAudio() {
    if (!playing()?.file) return chooseFiles();
    const attempt = ++state.attempt;
    if (state.audioError) { audioProblem(''); audio.load(); }
    try { await audio.play(); }
    catch (error) {
      if (attempt !== state.attempt || error.name === 'AbortError') return;
      if (error.name === 'NotAllowedError') notify('Press Play to start listening.', true);
      else audioProblem('This track couldn’t be loaded. Try another song or check the audio file.');
    }
  }

  function loadTrack(id, autoplay = true) {
    const song = songById.get(id);
    if (!song) return;
    ++state.attempt;
    seekJob?.controller.abort();
    seekJob = null;
    audio.pause();
    state.current = id;
    state.isPlaying = false;
    audioProblem('');
    if (song.file) audio.src = song.file;
    else { audio.removeAttribute('src'); audio.load(); }
    if (localAudioUrl) { URL.revokeObjectURL(localAudioUrl); localAudioUrl = null; }
    syncTrack();
    syncTransport();
    if (autoplay) startAudio();
  }

  function togglePlay() {
    if (!audio.paused) { ++state.attempt; audio.pause(); }
    else startAudio();
  }

  function shuffled(items) {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // Build the upcoming list once per selection. Manual adds take priority over the collection.
  function playContext(id, ids, source) {
    const context = usable(ids);
    if (!context.includes(id)) return;
    const manual = state.upcoming.filter(item => item.manual);
    state.context = context;
    state.source = source;
    state.history = [];
    const remaining = state.shuffle ? shuffled(context.filter(item => item !== id)) : context.slice(context.indexOf(id) + 1);
    state.upcoming = [...manual, ...remaining.filter(item => !manual.some(entry => entry.id === item)).map(item => ({ id: item }))];
    loadTrack(id);
  }

  function jumpToQueue(index) {
    const selected = state.upcoming[index];
    if (!selected) return;
    state.upcoming.splice(0, index + 1);
    if (state.current) state.history.push(state.current);
    loadTrack(selected.id);
  }

  function goNext(automatic = false) {
    if (automatic && state.repeat === 2) { audio.currentTime = 0; startAudio(); return; }
    if (!state.upcoming.length && state.repeat === 1 && state.context.length) {
      const ids = state.shuffle ? shuffled(state.context) : [...state.context];
      if (ids.length > 1 && state.shuffle && ids[0] === state.current) ids.push(ids.shift());
      state.history = [];
      state.upcoming = ids.map(id => ({ id }));
    }
    if (state.upcoming.length) jumpToQueue(0);
    else if (!automatic) notify('That’s the end of this queue.');
  }

  function goPrevious() {
    if (audio.currentTime > 3) { audio.currentTime = 0; syncProgress(); return; }
    const id = state.history.pop();
    if (id) {
      state.upcoming.unshift({ id: state.current });
      loadTrack(id);
    } else if (state.context.indexOf(state.current) > 0 && !state.shuffle) {
      const previous = state.context[state.context.indexOf(state.current) - 1];
      const remaining = state.upcoming.filter(item => item.manual || item.id !== state.current);
      state.upcoming = [{ id: state.current }, ...remaining];
      loadTrack(previous);
    } else if (Number.isFinite(audio.duration)) { audio.currentTime = 0; syncProgress(); }
  }

  function toggleShuffle() {
    state.shuffle = !state.shuffle;
    const manual = state.upcoming.filter(item => item.manual);
    const exclude = new Set([...state.history, state.current, ...manual.map(item => item.id)]);
    const regular = state.shuffle
      ? shuffled(state.context.filter(id => !exclude.has(id))).map(id => ({ id }))
      : state.upcoming.filter(item => !item.manual).sort((a, b) => state.context.indexOf(a.id) - state.context.indexOf(b.id));
    state.upcoming = [...manual, ...regular];
    renderQueue();
    syncTransport();
    notify(state.shuffle ? 'Shuffle on.' : 'Shuffle off.');
  }

  function syncVolume() {
    $$('[data-volume]').forEach(el => {
      el.value = audio.muted ? 0 : audio.volume;
      el.style.setProperty('--fill', `${Number(el.value) * 100}%`);
    });
    $$('[data-action="mute"]').forEach(el => {
      const silent = audio.muted || audio.volume === 0;
      el.innerHTML = icon(silent ? 'mute' : 'volume');
      el.title = silent ? 'Unmute' : 'Mute';
      el.setAttribute('aria-label', el.title);
    });
  }

  function toggleFavorite(id) {
    const song = songById.get(id);
    if (!song) return;
    const remove = state.favorites.has(id);
    if (remove) state.favorites.delete(id);
    else state.favorites.add(id);
    renderSidebar();
    if (['liked', 'library'].includes(state.view)) renderMain();
    syncLikes();
    saveNotice(remove ? `Removed “${song.title}” from Liked Songs.` : `Added “${song.title}” to Liked Songs.`);
  }

  function showDialog(title, content, autofocus = 'button') {
    if (!dialog.open) dialogRestore = document.activeElement;
    dialog.innerHTML = `<div class="dialog-heading"><h2 id="dialog-title">${clean(title)}</h2>${iconButton('close-dialog', 'x', 'Close dialog')}</div>${content}`;
    if (!dialog.open) dialog.showModal();
    $(autofocus, dialog)?.focus();
  }

  function playlistForm(list = null, addId = '') {
    showDialog(list ? 'Rename playlist' : 'Create playlist', `<form class="dialog-form" data-form="playlist" data-id="${clean(list?.id)}" data-song="${clean(addId)}">
      <label>Playlist name<input name="name" maxlength="60" required placeholder="e.g. Midnight Frequencies" value="${clean(list?.name)}"></label>
      <div class="form-actions">${button('close-dialog', 'x', 'Cancel')}<button class="pill" type="submit">${list ? 'Save name' : 'Create playlist'}</button></div>
    </form>`, '[name="name"]');
  }

  function playlistTrackForm(list) {
    if (!list) return;
    showDialog('Edit playlist tracks', `<p class="dialog-copy">Choose the songs for “${clean(list.name)}”.</p>
      <form class="dialog-form" data-form="tracks" data-id="${clean(list.id)}"><fieldset class="dialog-tracks" aria-label="Choose tracks">
        ${allIds.map(id => {
          const song = songById.get(id);
          return `<label><input type="checkbox" name="track" value="${clean(id)}" ${list.tracks.includes(id) ? 'checked' : ''}>${art(song.image)}<span class="item-text"><strong>${clean(song.title)}</strong><small>${clean(song.artist)}</small></span></label>`;
        }).join('')}
      </fieldset><div class="form-actions">${button('close-dialog', 'x', 'Cancel')}<button class="pill" type="submit">Save tracks</button></div></form>`, '[name="track"]');
  }

  function deletePrompt(list) {
    if (!list) return;
    showDialog('Delete playlist?', `<p class="dialog-copy">“${clean(list.name)}” will be removed from your library. The songs will stay in your catalog.</p>
      <form data-form="delete" data-id="${clean(list.id)}" class="form-actions">${button('close-dialog', 'x', 'Cancel')}<button class="danger-button" type="submit">${icon('trash')}Delete playlist</button></form>`, '[data-action="close-dialog"]');
  }

  function trackOptions(id) {
    const song = songById.get(id);
    if (!song) return;
    const list = state.view === 'playlist' ? findPlaylist(state.viewId) : null;
    const songAttr = `data-id="${clean(id)}"`;
    showDialog(song.title, `<p class="dialog-copy">${clean(song.artist)} · ${clean(song.albumName)}</p>
      <div class="dialog-song-actions">${button('add-queue', 'queue', 'Add to queue', 'secondary-button', songAttr)}
        ${list ? button('remove-track', 'trash', 'Remove from this playlist', 'secondary-button', songAttr) : ''}
      </div>
      <form class="dialog-form" data-form="add" data-id="${clean(id)}">
        <label>Add to a playlist<select name="playlist" required><option value="">Select a playlist</option>${state.playlists.map(item => `<option value="${clean(item.id)}">${clean(item.name)}${item.tracks.includes(id) ? ' (already added)' : ''}</option>`).join('')}</select></label>
        <div class="form-actions">${button('new-playlist', 'plus', 'New playlist', 'secondary-button', `data-song="${clean(id)}"`)}<button class="pill" type="submit" ${state.playlists.length ? '' : 'disabled'}>Add song</button></div>
      </form>`, '[data-action="add-queue"]');
  }

  dialog.addEventListener('submit', event => {
    const form = event.target;
    if (!(form instanceof HTMLFormElement)) return;
    event.preventDefault();
    const data = new FormData(form);
    const list = findPlaylist(form.dataset.id);
    switch (form.dataset.form) {
      case 'playlist': {
        const name = String(data.get('name') || '').trim();
        if (!name) {
          const input = form.elements.namedItem('name');
          input.setCustomValidity('Enter a name for the playlist.');
          input.reportValidity();
          input.addEventListener('input', () => input.setCustomValidity(''), { once: true });
          return;
        }
        if (list) {
          list.name = name;
          dialog.close();
          saveNotice(`Renamed playlist to “${name}”.`);
          renderMain();
        } else {
          const id = `playlist-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
          const tracks = usable([form.dataset.song]);
          state.playlists.push({ id, name, tracks });
          dialog.close();
          saveNotice(`Created “${name}”.`);
          navigate('playlist', id);
        }
        break;
      }
      case 'tracks': {
        if (!list) return;
        const checked = new Set(usable(data.getAll('track')));
        list.tracks = [...list.tracks.filter(id => checked.has(id)), ...[...checked].filter(id => !list.tracks.includes(id))];
        dialog.close();
        saveNotice(`Updated “${list.name}”.`);
        renderMain();
        break;
      }
      case 'delete':
        if (!list) return;
        state.playlists = state.playlists.filter(item => item !== list);
        dialog.close();
        saveNotice(`Deleted “${list.name}”.`);
        navigate('library');
        break;
      case 'add': {
        const target = findPlaylist(data.get('playlist'));
        const id = form.dataset.id;
        if (!target || !songById.has(id)) return;
        dialog.close();
        if (target.tracks.includes(id)) { notify(`That track is already in “${target.name}”.`); return; }
        target.tracks.push(id);
        saveNotice(`Added to “${target.name}”.`);
        if (state.view === 'playlist' || state.view === 'library') renderMain();
        break;
      }
      default: return;
    }
    renderSidebar();
  });

  dialog.addEventListener('close', () => {
    if (document.activeElement === document.body && dialogRestore?.isConnected) dialogRestore.focus({ preventScroll: true });
  });

  function startSelection(id, ids, source) {
    if (id === state.current && (state.isPlaying || state.source === source)) togglePlay();
    else playContext(id, ids, source);
  }

  // Delegate actions so controls in dynamic lists and dialogs need no individual listeners.
  document.addEventListener('click', event => {
    const control = event.target.closest('[data-action]');
    if (!control || control.disabled) return;
    const { action, id, song } = control.dataset;
    switch (action) {
      case 'open-files': chooseFiles(); break;
      case 'pick-files': dialog.close(); filePicker.click(); break;
      case 'home': case 'library': case 'liked': navigate(action); break;
      case 'recent-view': navigate('recent'); break;
      case 'albums-view': navigate('albums'); break;
      case 'album-view': navigate('album', id); break;
      case 'playlist-view': navigate('playlist', id); break;
      case 'search': navigate('search', '', false); search.focus(); break;
      case 'clear-search': search.value = ''; search.dispatchEvent(new Event('input')); search.focus(); break;
      case 'track': startSelection(id, displayedTracks, displayedSource); break;
      case 'recent-track': startSelection(id, [...state.recent], 'Recently played'); break;
      case 'queue-track': jumpToQueue(Number(control.dataset.index)); break;
      case 'toggle-play': togglePlay(); break;
      case 'next': goNext(); break;
      case 'previous': goPrevious(); break;
      case 'shuffle': toggleShuffle(); break;
      case 'repeat':
        state.repeat = (state.repeat + 1) % 3;
        syncTransport();
        notify(['Repeat off.', 'Repeating the collection.', 'Repeating the current song.'][state.repeat]);
        break;
      case 'mute':
        if (audio.volume === 0) { audio.volume = .75; audio.muted = false; }
        else audio.muted = !audio.muted;
        break;
      case 'queue': {
        const wasOpen = state.queueOpen;
        setQueue(!wasOpen);
        if (!wasOpen && !large.matches) $('.room-header button').focus();
        if (wasOpen && control.closest('.room-header')) (phone.matches ? $('.mobile-nav [data-action="queue"]') : $('.queue-toggle')).focus();
        break;
      }
      case 'play-mix':
        if (state.source === mixName && !audio.ended) togglePlay();
        else playContext(mixIds[0], mixIds, mixName);
        break;
      case 'play-collection':
        if (displayedTracks.length) playContext(displayedTracks[0], displayedTracks, displayedSource);
        break;
      case 'like': toggleFavorite(id); break;
      case 'like-current': toggleFavorite(state.current); break;
      case 'song-options': trackOptions(id); break;
      case 'close-dialog': dialog.close(); break;
      case 'new-playlist': playlistForm(null, song); break;
      case 'edit-playlist': playlistForm(findPlaylist(state.viewId)); break;
      case 'edit-tracks': playlistTrackForm(findPlaylist(state.viewId)); break;
      case 'delete-playlist': deletePrompt(findPlaylist(state.viewId)); break;
      case 'remove-track': {
        const list = findPlaylist(state.viewId);
        if (!list) break;
        list.tracks = list.tracks.filter(item => item !== id);
        dialog.close();
        renderSidebar();
        renderMain();
        saveNotice(`Removed from “${list.name}”.`);
        break;
      }
      case 'add-queue':
        if (!songById.has(id)) break;
        dialog.close();
        if (state.upcoming.some(item => item.manual && item.id === id)) { notify('That song is already added to the queue.'); break; }
        const featured = [...state.upcoming.filter(item => item.manual), { id, manual: true }];
        state.upcoming = [...featured, ...state.upcoming.filter(item => !item.manual && item.id !== id)];
        renderQueue();
        notify(`Added “${songById.get(id).title}” to the queue.`);
        break;
    }
  });

  search.addEventListener('input', () => {
    state.query = search.value;
    if (state.view !== 'search') navigate('search', '', false);
    else { renderMain(false); $('.search-clear').hidden = !search.value; }
  });
  $('#search-form').addEventListener('submit', event => {
    event.preventDefault();
    if (state.view !== 'search') navigate('search');
    else main.focus();
  });
  document.addEventListener('keydown', event => {
    if (dialog.open || event.altKey || event.ctrlKey || event.metaKey || event.target.matches('input, textarea, select, [contenteditable]')) return;
    if (event.key === '/') { event.preventDefault(); navigate('search', '', false); search.focus(); }
    if (event.key === 'Escape' && state.queueOpen && !large.matches) {
      setQueue(false);
      (phone.matches ? $('.mobile-nav [data-action="queue"]') : $('.queue-toggle')).focus();
    }
  });

  // Most hosts support byte ranges. On a basic static server, buffer the track once on
  // the first seek so browsers can still seek; direct file:// playback stays native.
  seek.addEventListener('input', async () => {
    if (!Number.isFinite(audio.duration) || audio.duration <= 0) return;
    const ratio = Number(seek.value) / 1000;
    if (seekJob) { seekJob.ratio = ratio; return; }
    if (!/^https?:$/.test(location.protocol) || localAudioUrl || (audio.seekable.length && audio.seekable.end(0) > 0)) {
      audio.currentTime = ratio * audio.duration;
      syncProgress();
      return;
    }
    const job = { ratio, controller: new AbortController() };
    seekJob = job;
    try {
      const { signal } = job.controller;
      const response = await fetch(playing().file, { signal });
      if (!response.ok) throw new Error('Audio download failed');
      const bytes = await response.blob();
      if (signal.aborted) return;
      const resume = !audio.paused;
      localAudioUrl = URL.createObjectURL(bytes);
      audio.addEventListener('loadedmetadata', () => {
        audio.currentTime = job.ratio * audio.duration;
        seekJob = null;
        syncProgress();
      }, { once: true, signal });
      audio.src = localAudioUrl;
      if (resume) startAudio();
    } catch (error) {
      if (error.name === 'AbortError' || seekJob !== job) return;
      seekJob = null;
      notify('Couldn’t seek in this track. You can keep listening from here.', true);
      syncProgress();
    }
  });
  audio.addEventListener('timeupdate', syncProgress);
  audio.addEventListener('durationchange', () => {
    if (playing() && Number.isFinite(audio.duration)) {
      measured.set(state.current, audio.duration);
      $$('[data-track]', main).forEach(row => {
        const label = $('.track-time', row);
        if (label && row.dataset.track === state.current) label.textContent = time(audio.duration);
      });
    }
    syncProgress();
  });
  audio.addEventListener('playing', () => {
    state.isPlaying = true;
    if (state.recent[0] !== state.current) {
      state.recent = [state.current, ...state.recent.filter(id => id !== state.current)].slice(0, 30);
      persist();
      if (['home', 'recent'].includes(state.view)) renderMain();
    }
    syncTransport();
  });
  audio.addEventListener('pause', () => { state.isPlaying = false; syncTransport(); });
  audio.addEventListener('ended', () => { state.isPlaying = false; syncTransport(); goNext(true); });
  audio.addEventListener('error', () => {
    state.isPlaying = false;
    syncTransport();
    audioProblem('This track couldn’t be loaded. Try another song or check the audio file.');
  });
  audio.addEventListener('volumechange', () => {
    if (state.volume !== audio.volume) { state.volume = audio.volume; persist(); }
    syncVolume();
  });
  document.addEventListener('input', event => {
    if (!event.target.matches('[data-volume]')) return;
    audio.volume = Number(event.target.value);
    audio.muted = false;
    syncVolume();
  });
  large.addEventListener('change', () => setQueue(large.matches));
  phone.addEventListener('change', () => setQueue(state.queueOpen));

  $$('.app [data-icon]').forEach(el => { el.innerHTML = icon(el.dataset.icon); });
  $('.room-mobile-controls').innerHTML = `${iconButton('shuffle', 'shuffle', 'Shuffle')}${iconButton('repeat', 'repeat', 'Repeat off')}
    ${iconButton('mute', 'volume', 'Mute')}<input type="range" class="slider volume" data-volume min="0" max="1" step="0.01" aria-label="Volume"><span id="room-clock" class="track-time"></span>`;
  audio.volume = state.volume;
  syncVolume();
  renderSidebar();
  renderMain(false);
  setQueue(state.queueOpen);
  if (state.current) loadTrack(state.current, false);
})();

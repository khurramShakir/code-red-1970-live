// Code Red: 1970 — Auto-Updating Offline-Capable Service Worker
// Every `npm run build` stamps a fresh BUILD_VERSION so installed apps on
// iPad, Android, Windows PC & Chromebook automatically receive GitHub updates!
const BUILD_VERSION = '20270101045544';
const CACHE_NAME = `ra1970-pwa-${BUILD_VERSION}`;

/**
 * Pictures, models, sounds and hashed program files, kept over updates. Each one is stored under its address and the
 * hash of its content (`?h=`), so an update loads only what has really changed, and a changed file is never served old.
 * GitHub Pages can't tell that: after every publish it calls every file new.
 */
const FILES = 'ra1970-files';
/** The list of all files and their hashes. The build writes it and names it in index.html (filesListPlugin in vite.config.ts). */
const LIST_KEY = './files-list';

const CORE_SHELL = ['./', './index.html', './manifest.webmanifest'];

self.addEventListener('install', (event) => {
  // Activate immediately so new GitHub releases take effect on the very next open
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_SHELL).catch(() => {}))
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        // Versions before the lasting store kept everything in one that went with each update. What is in there is
        // taken over file by file, so the last of them stays until the next update.
        keys.includes(FILES)
          ? Promise.all(keys.filter((k) => k.startsWith('ra1970-pwa-') && k !== CACHE_NAME).map((k) => caches.delete(k)))
          : undefined
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

const inScope = (path) => new URL(path, self.registration.scope).href;

/** File name to hash, of the page that was opened last. Pages of the version before it get their files from the network if they changed. */
let list = null;

const currentList = () =>
  (list ??= (async () => {
    const store = await caches.open(FILES);
    const kept = await store.match(inScope(LIST_KEY), { ignoreSearch: true });
    if (kept) return kept.json();
    // The page was opened before this service worker ran
    const page = await (await caches.open(CACHE_NAME)).match('./index.html');
    return (page && (await listOf(await page.text()))?.files) || {};
  })().catch(() => {
    list = null; // tried again with the next file
    return {};
  }));

/** The list that this page names, and whether it is another one than before. Null if it names none or it can't be had. */
async function listOf(html) {
  const name = /<meta name="files-list" content="([^"]+)"/.exec(html)?.[1];
  if (!name) return null;
  const store = await caches.open(FILES);
  const key = `${inScope(LIST_KEY)}?of=${name}`;
  const kept = await store.match(key);
  if (kept) return { files: await kept.json(), isNew: false };
  const res = await fetch(inScope(name)).catch(() => null);
  if (!res?.ok) return null;
  const files = await res.clone().json();
  await store.delete(inScope(LIST_KEY), { ignoreSearch: true });
  await store.put(key, res);
  return { files, isNew: true };
}

/** Throws away what the present version no longer has. */
async function tidy(files) {
  const store = await caches.open(FILES);
  for (const req of await store.keys()) {
    const url = new URL(req.url);
    if (!req.url.startsWith(self.registration.scope)) continue; // of another copy of the game on the same server
    if (nameOf(url) !== nameOf(new URL(inScope(LIST_KEY))) && files[nameOf(url)] !== url.searchParams.get('h')) await store.delete(req);
  }
}

const nameOf = (url) => decodeURIComponent(url.pathname.slice(new URL(self.registration.scope).pathname.length));

async function hasContent(res, hash) {
  const sum = new Uint8Array(await crypto.subtle.digest('SHA-256', await res.arrayBuffer()));
  return Array.from(sum.subarray(0, 8), (v) => v.toString(16).padStart(2, '0')).join('') === hash;
}

/** A file of the list. `later` keeps the service worker awake for the storing. */
async function getFile(req, name, hash, later) {
  const store = await caches.open(FILES);
  const key = `${inScope(encodeURI(name))}?h=${hash}`;
  const kept = await store.match(key);
  if (kept) return kept;

  const ways = [
    // Stored by the version before the lasting store
    () => caches.match(req, { ignoreVary: true }),
    // The browser may still have it from before this service worker ran
    () => fetch(req.url, { signal: req.signal }),
    // That was an older copy. With the hash in the address nobody on the way can answer with one
    () => fetch(key, { signal: req.signal }),
  ];
  let res;
  for (const way of ways) {
    const got = await way().catch(() => null);
    if (!got) continue;
    res = got;
    if (got.status !== 200 || !(await hasContent(got.clone(), hash).catch(() => false))) continue;
    later(store.put(key, got.clone()).catch(() => {})); // no room left: it is loaded again the next time
    break;
  }
  return res ?? Response.error();
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  // Only handle same-origin requests (keeps external links/APIs untouched)
  if (url.origin !== self.location.origin) return;

  const isNavigation = req.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('.html');
  const isCodeBundle = url.pathname.endsWith('.js') || url.pathname.endsWith('.css') || url.pathname.endsWith('.webmanifest');

  if (isNavigation) {
    // NETWORK-FIRST: whoever is online always gets the newest build at once
    event.respondWith(
      fetch(req, { cache: 'no-cache' })
        .then(async (res) => {
          if (res && res.ok) {
            const copy = res.clone();
            // From here on the files of this page are given out. It asks for them only after it has arrived
            const next = await listOf(await res.clone().text()).catch(() => null);
            if (next) list = Promise.resolve(next.files);
            event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {}));
            if (next?.isNew) event.waitUntil(tidy(next.files).catch(() => {}));
          }
          return res;
        })
        .catch(() => caches.match(req).then((hit) => hit || caches.match('./index.html')))
    );
    return;
  }

  // Parts of a file (sound and film players ask like that) can't be stored
  if (req.headers.has('range')) return;

  event.respondWith(
    currentList().then((files) => {
      const name = nameOf(url);
      const hash = Object.hasOwn(files, name) ? files[name] : null;
      if (hash) return getFile(req, name, hash, (work) => event.waitUntil(work));
      return isCodeBundle ? networkFirst(req) : fetch(req).catch(() => caches.match(req).then((hit) => hit ?? Response.error()));
    })
  );
});

/** Program files that the list does not know: those of an older page that is still open. */
function networkFirst(req) {
  return fetch(req, { cache: 'no-cache' })
    .then((res) => {
      if (res && res.ok) {
        const copy = res.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
      }
      return res;
    })
    .catch(() => caches.match(req).then((hit) => hit ?? Response.error()));
}

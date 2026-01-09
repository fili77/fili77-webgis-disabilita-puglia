// Service Worker per WebGIS Disabilità Puglia
// Versione cache - aggiornare quando si modificano i file
const CACHE_VERSION = 'webgis-puglia-v2.0';
const CACHE_NAME = `${CACHE_VERSION}`;

// File da mettere in cache per funzionamento offline
const FILES_TO_CACHE = [
  '/',
  '/index.html',
  '/manifest.json',
  '/logo.png',
  '/favicon.ico',

  // Icone PWA
  '/icons/icon-72x72.png',
  '/icons/icon-96x96.png',
  '/icons/icon-128x128.png',
  '/icons/icon-144x144.png',
  '/icons/icon-152x152.png',
  '/icons/icon-192x192.png',
  '/icons/icon-384x384.png',
  '/icons/icon-512x512.png',

  // Dati GeoJSON
  '/data/geojson/comuni_puglia_webgis.geojson',

  // Dati JSON - Capitolo 1
  '/data/json/CAP1_dataset_comunale.json',

  // Dati JSON - Capitolo 2
  '/data/json/CAP2_residenza.json',
  '/data/json/CAP2_servizi.json',
  '/data/json/CAP2_province.json',
  '/data/json/CAP2_ambiti.json',
  '/data/json/CAP2_flussi.json',
  '/data/json/CAP2_fruizione.json',
  '/data/json/CAP2_tab_eta_cond.json',
  '/data/json/CAP2_tab_isee_cond.json',
  '/data/json/CAP2_tab_nucleo_disab.json',
  '/data/json/CAP2_tab_valore_isee.json',

  // Dati JSON - Capitolo 3
  '/data/json/CAP3_comuni_cluster.json',
  '/data/json/CAP3_mappa_3_4_6_cluster_LISA.json',
  '/data/json/CAP3_mappa_3_4_4_episodi.json',
  '/data/json/CAP3_mappa_3_4_5_tasso.json',
  '/data/json/CAP3_mappa_3_4_7_confronto_DOM_TER.json',
  '/data/json/CAP3_mappa_3_4_9_pvalue_LISA.json',
  '/data/json/CAP3_mappa_3_5_6_cluster_DBSCAN.json',
  '/data/json/CAP3_mappa_3_5_9_cluster_ClustGeo.json',
  '/data/json/CAP3_mappa_3_5_12_confronto_clustering.json',
  '/data/json/CAP3_clustgeo_profili.json',
  '/data/json/CAP3_clustgeo_province.json',
  '/data/json/CAP3_policy_raccomandazioni.json',
  '/data/json/CAP3_cluster_vs_media.json',
  '/data/json/CAP3_confronto_salento.json',
  '/data/json/CAP3_contingenza.json',
  '/data/json/CAP3_dbscan_profili.json',
  '/data/json/CAP3_grid_search_dbscan.json',
  '/data/json/CAP3_lisa_clusters.json',
  '/data/json/CAP3_moran_stats.json',
  '/data/json/CAP3_validazione_clustering.json',

  // Dati JSON - Capitolo 4
  '/data/json/dati_comunali.json',
  '/data/json/CAP4_mappa_IAS.json',
  '/data/json/CAP4_mappa_IAS_quartili.json',
  '/data/json/CAP4_mappa_ILB.json',
  '/data/json/CAP4_mappa_tipologie.json',
  '/data/json/CAP4_mappa_GAP.json',
  '/data/json/CAP4_mappa_priorita.json',
  '/data/json/dati_tipologie.json',
  '/data/json/statistiche_sintesi.json',
  '/data/json/dati_province.json',

  // Dati JSON - Capitolo 5
  '/data/json/capitolo5_cluster_bivariati.json',
  '/data/json/CAP5_mappa_cluster_bivariati.json'
];

// URL esterni da NON mettere in cache (tile maps)
const EXTERNAL_URLS = [
  'tile.openstreetmap.org',
  'tiles.stadiamaps.com',
  'unpkg.com',
  'cdn.jsdelivr.net'
];

// Installazione del Service Worker
self.addEventListener('install', (event) => {
  console.log('[ServiceWorker] Installazione in corso...');

  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('[ServiceWorker] Cache aperta, aggiunta file...');
        // Aggiungi i file uno per volta per gestire errori
        return Promise.allSettled(
          FILES_TO_CACHE.map(url =>
            cache.add(url).catch(err => {
              console.warn(`[ServiceWorker] Impossibile cachare: ${url}`, err);
            })
          )
        );
      })
      .then(() => {
        console.log('[ServiceWorker] Installazione completata');
        return self.skipWaiting();
      })
  );
});

// Attivazione del Service Worker
self.addEventListener('activate', (event) => {
  console.log('[ServiceWorker] Attivazione in corso...');

  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          // Elimina cache vecchie
          if (cacheName !== CACHE_NAME) {
            console.log('[ServiceWorker] Eliminazione cache vecchia:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => {
      console.log('[ServiceWorker] Attivazione completata');
      return self.clients.claim();
    })
  );
});

// Intercettazione delle richieste
self.addEventListener('fetch', (event) => {
  const requestUrl = new URL(event.request.url);

  // Non intercettare richieste a URL esterni (mappe, CDN)
  const isExternal = EXTERNAL_URLS.some(domain => requestUrl.hostname.includes(domain));

  if (isExternal) {
    // Per risorse esterne, usa network-first con fallback
    event.respondWith(
      fetch(event.request)
        .catch(() => {
          // Se offline e richiesta tile map, restituisci placeholder
          if (requestUrl.pathname.includes('.png') && requestUrl.hostname.includes('tile')) {
            return new Response('', { status: 503, statusText: 'Offline - Map tiles not available' });
          }
          return caches.match(event.request);
        })
    );
    return;
  }

  // Per risorse locali, usa cache-first
  event.respondWith(
    caches.match(event.request)
      .then((cachedResponse) => {
        if (cachedResponse) {
          // Trovato in cache, restituisci
          return cachedResponse;
        }

        // Non in cache, prova dalla rete
        return fetch(event.request)
          .then((networkResponse) => {
            // Se risposta valida, aggiungi alla cache
            if (networkResponse && networkResponse.status === 200) {
              const responseClone = networkResponse.clone();
              caches.open(CACHE_NAME)
                .then((cache) => {
                  cache.put(event.request, responseClone);
                });
            }
            return networkResponse;
          })
          .catch(() => {
            // Offline e non in cache
            console.warn('[ServiceWorker] Risorsa non disponibile offline:', event.request.url);

            // Se è una pagina HTML, restituisci index.html
            if (event.request.headers.get('accept').includes('text/html')) {
              return caches.match('/index.html');
            }

            return new Response('Risorsa non disponibile offline', {
              status: 503,
              statusText: 'Service Unavailable'
            });
          });
      })
  );
});

// Gestione messaggi dal client
self.addEventListener('message', (event) => {
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
  }

  if (event.data === 'clearCache') {
    caches.delete(CACHE_NAME).then(() => {
      console.log('[ServiceWorker] Cache eliminata');
    });
  }
});

// Notifica quando disponibile aggiornamento
self.addEventListener('controllerchange', () => {
  console.log('[ServiceWorker] Controller cambiato, nuova versione attiva');
});

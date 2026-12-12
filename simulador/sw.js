/* Simulator service worker. Caches the app's own files so it can work
   offline after the first visit. */
"use strict";

var CACHE_NAME = "bebras-sim-v4";
var CORE_ASSETS = [
  "./",
  "./index.html",
  "./editor.html",
  "./desarrolladores.html",
  "./manifest.webmanifest",
  "./css/styles.css",
  "./data/categories.js",
  "./data/questions.js",
  "./data/questions-custom.js",
  "./data/desarrolladores.js",
  "./js/engine.js",
  "./js/storage.js",
  "./js/app.js",
  "./js/editor.js",
  "./js/desarrolladores.js",
  "./assets/icon.svg",
  "./assets/icon-192.png",
  "./assets/icon-512.png",
  "./assets/avatares/avatar-generic.svg",
  "./assets/avatares/avatar-1.svg",
  "./assets/avatares/avatar-2.svg",
  "./assets/avatares/avatar-3.svg"
];

function offlineResponse() {
  return new Response("Sin conexión. Abre la aplicación de nuevo cuando tengas internet.", {
    status: 503,
    statusText: "Service Unavailable",
    headers: { "Content-Type": "text/plain; charset=utf-8" }
  });
}

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      /* Each file is attempted separately: if an optional one is missing
         (for example, a PNG icon), installation is not canceled. */
      return Promise.all(
        CORE_ASSETS.map(function (url) {
          return fetch(url, { cache: "reload" }).then(function (response) {
            if (!response || !response.ok) {
              return null;
            }
            return cache.put(url, response);
          }).catch(function () {
            return null;
          });
        })
      );
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (names) {
      return Promise.all(
        names.map(function (name) {
          if (name !== CACHE_NAME) {
            return caches.delete(name);
          }
          return null;
        })
      );
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener("fetch", function (event) {
  var request = event.request;

  /* Non-GET requests and partial (Range) requests pass through untouched. */
  if (request.method !== "GET" || request.headers.has("range")) {
    return;
  }

  var url;
  try {
    url = new URL(request.url);
  } catch (error) {
    return;
  }
  if (url.origin !== self.location.origin) {
    return;
  }

  event.respondWith(
    fetch(request).then(function (response) {
      if (response && response.ok && response.type === "basic") {
        var copy = response.clone();
        caches.open(CACHE_NAME).then(function (cache) {
          cache.put(request, copy).catch(function () {
            /* Ignore: the response is still delivered even if it cannot be cached. */
          });
        });
      }
      return response;
    }).catch(function () {
      return caches.match(request).then(function (cached) {
        if (cached) {
          return cached;
        }
        if (request.mode === "navigate") {
          return caches.match("./index.html").then(function (fallback) {
            return fallback || offlineResponse();
          });
        }
        return offlineResponse();
      });
    })
  );
});

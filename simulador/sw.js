/* Simulator service worker. Caches the app's own files so it can work
   offline after the first visit. */
"use strict";

importScripts("data/version.js");
var CACHE_NAME = "bebras-sim-v" + (self.BEBRAS_APP_VERSION || "6");
var CORE_ASSETS = [
  "./",
  "./index.html",
  "./editor.html",
  "./desarrolladores.html",
  "./manifest.webmanifest",
  "./css/styles.css",
  "./data/version.js",
  "./data/categories.js",
  "./data/questions.js",
  "./data/questions-custom/all.js",
  "./data/questions-custom/superpeques.js",
  "./data/questions-custom/peques.js",
  "./data/questions-custom/benjamin.js",
  "./data/questions-custom/cadetes.js",
  "./data/questions-custom/junior.js",
  "./data/questions-custom/senior.js",
  "./data/questions-custom/superpeques-peques.js",
  "./data/questions-custom/cadetes-junior.js",
  "./data/questions-custom/junior-senior.js",
  "./data/questions-custom/peques-benjamin-cadetes-junior.js",
  "./data/questions-custom/superpeques-peques-benjamin-cadetes.js",
  "./data/questions-custom/cadetes-junior-senior.js",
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
  "./assets/avatares/avatar-3.svg",
  "./assets/avatares/luis-valido.svg",
  "./assets/avatares/sofia-valdes.svg",
  "./assets/avatares/gerardo-almira.svg",
  "./assets/avatares/ai-opencode.svg",
  "./assets/avatares/ai-deepseek.svg",
  "./assets/avatares/ai-big-pickle.svg",
  "./assets/avatares/ada-lovelace.jpg",
  "./assets/avatares/alan-turing.jpg",
  "./assets/avatares/grace-hopper.jpg",
  "./assets/avatares/john-von-neumann.jpg",
  "./assets/avatares/claude-shannon.jpg",
  "./assets/avatares/donald-knuth.jpg",
  "./assets/avatares/edsger-dijkstra.jpg",
  "./assets/avatares/emmy-noether.jpg",
  "./assets/avatares/carl-friedrich-gauss.jpg",
  "./assets/avatares/leonhard-euler.jpg"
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

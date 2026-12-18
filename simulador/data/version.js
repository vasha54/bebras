/* Versión visible del simulador.
   Actualiza este valor (formato MAYOR.MENOR.PARCHE) con cada cambio
   significativo. La vista principal lo muestra y el service worker lo usa
   para nombrar su caché. */
(function (root) {
  "use strict";
  root.BEBRAS_APP_VERSION = "1.1.2";
})(typeof window !== "undefined" ? window : self);

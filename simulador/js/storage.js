/* Local storage with safeguards. If localStorage is unavailable,
   the app keeps working with an in-memory copy for the current session. */
(function (root) {
  "use strict";

  var SESSION_KEY = "bebras.sim.session.v1";
  var CUSTOM_KEY = "bebras.sim.customQuestions.v1";
  var memorySession = null;
  var memoryCustom = [];
  var availability = null;

  function isAvailable() {
    if (availability !== null) {
      return availability;
    }
    try {
      var testKey = "__bebras_storage_test__";
      root.localStorage.setItem(testKey, "1");
      root.localStorage.removeItem(testKey);
      availability = true;
    } catch (error) {
      availability = false;
    }
    return availability;
  }

  function clone(value) {
    if (value === null || value === undefined) {
      return value;
    }
    try {
      return JSON.parse(JSON.stringify(value));
    } catch (error) {
      return null;
    }
  }

  function readJson(key, fallback) {
    if (!isAvailable()) {
      return clone(fallback);
    }
    try {
      var raw = root.localStorage.getItem(key);
      if (raw === null) {
        return clone(fallback);
      }
      return JSON.parse(raw);
    } catch (error) {
      try {
        root.localStorage.removeItem(key);
      } catch (removeError) {
        /* Ignore: storage is unavailable. */
      }
      return clone(fallback);
    }
  }

  function writeJson(key, value) {
    if (!isAvailable()) {
      return false;
    }
    try {
      root.localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      availability = false;
      return false;
    }
  }

  function getSession() {
    var session = isAvailable() ? readJson(SESSION_KEY, null) : clone(memorySession);
    if (!session || typeof session !== "object" || Array.isArray(session)) {
      if (isAvailable() && session !== null) {
        clearSession();
      }
      return null;
    }
    return clone(session);
  }

  function saveSession(session) {
    if (!session || typeof session !== "object" || Array.isArray(session)) {
      return false;
    }
    memorySession = clone(session);
    return writeJson(SESSION_KEY, session);
  }

  function clearSession() {
    memorySession = null;
    if (isAvailable()) {
      try {
        root.localStorage.removeItem(SESSION_KEY);
      } catch (error) {
        /* Ignore. */
      }
    }
  }

  function getCustomQuestions() {
    var list = isAvailable() ? readJson(CUSTOM_KEY, []) : clone(memoryCustom);
    if (!Array.isArray(list)) {
      if (isAvailable()) {
        try {
          root.localStorage.removeItem(CUSTOM_KEY);
        } catch (error) {
          /* Ignore. */
        }
      }
      return [];
    }
    return clone(list) || [];
  }

  function saveCustomQuestions(list) {
    if (!Array.isArray(list)) {
      return false;
    }
    memoryCustom = clone(list) || [];
    return writeJson(CUSTOM_KEY, list);
  }

  root.BebrasStorage = {
    isAvailable: isAvailable,
    getSession: getSession,
    saveSession: saveSession,
    clearSession: clearSession,
    getCustomQuestions: getCustomQuestions,
    saveCustomQuestions: saveCustomQuestions
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = root.BebrasStorage;
  }
})(typeof window !== "undefined" ? window : globalThis);

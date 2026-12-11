/* Pure simulator engine. It does not touch the DOM or storage.
   Works as a classic script in the browser and as a module in Node. */
(function (root) {
  "use strict";

  var VALID_TYPES = ["single", "multiple"];
  var VALID_DIFFICULTIES = [1, 2, 3];
  var VALID_MEDIA_TYPES = ["image", "pdf"];

  function normalizeText(value) {
    if (value === null || value === undefined) {
      return "";
    }
    return String(value).replace(/\u0000/g, "").trim();
  }

  function random() {
    try {
      if (typeof crypto !== "undefined" && crypto && typeof crypto.getRandomValues === "function") {
        var buffer = new Uint32Array(1);
        crypto.getRandomValues(buffer);
        return buffer[0] / 4294967296;
      }
    } catch (error) {
      /* Fall back to Math.random when crypto is unavailable. */
    }
    return Math.random();
  }

  function shuffle(array, rng) {
    if (!Array.isArray(array)) {
      return [];
    }
    var randomFn = typeof rng === "function" ? rng : random;
    var copy = array.slice();
    for (var i = copy.length - 1; i > 0; i -= 1) {
      var value = Number(randomFn());
      if (!isFinite(value)) {
        value = 0.5;
      }
      value = Math.min(0.999999999, Math.max(0, value));
      var j = Math.floor(value * (i + 1));
      var temporary = copy[i];
      copy[i] = copy[j];
      copy[j] = temporary;
    }
    return copy;
  }

  function getCategoryIds(categories) {
    var ids = [];
    if (!Array.isArray(categories)) {
      return ids;
    }
    categories.forEach(function (category) {
      if (typeof category === "string") {
        ids.push(normalizeText(category));
      } else if (category && typeof category === "object") {
        ids.push(normalizeText(category.id));
      }
    });
    return ids.filter(function (id) {
      return id !== "";
    });
  }

  function cloneMedia(value) {
    if (!value || typeof value !== "object" || Array.isArray(value)) {
      return null;
    }
    return {
      type: normalizeText(value.type),
      src: normalizeText(value.src),
      alt: normalizeText(value.alt)
    };
  }

  function validateQuestion(raw, categories) {
    var errors = [];
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
      return ["La pregunta debe ser un objeto."];
    }

    var id = normalizeText(raw.id);
    if (id === "") {
      errors.push("El id debe ser un texto no vacío.");
    }

    var knownCategories = getCategoryIds(categories);
    if (!Array.isArray(raw.categories) || raw.categories.length === 0) {
      errors.push("Debe elegir al menos una categoría.");
    } else {
      var seenCategories = {};
      raw.categories.forEach(function (category) {
        var categoryId = normalizeText(category);
        if (categoryId === "") {
          errors.push("Hay una categoría vacía.");
        } else if (knownCategories.indexOf(categoryId) === -1) {
          errors.push("La categoría \"" + categoryId + "\" no existe.");
        } else if (seenCategories[categoryId]) {
          errors.push("La categoría \"" + categoryId + "\" está repetida.");
        } else {
          seenCategories[categoryId] = true;
        }
      });
    }

    if (normalizeText(raw.title) === "") {
      errors.push("El título no puede estar vacío.");
    }
    if (normalizeText(raw.prompt) === "") {
      errors.push("El enunciado no puede estar vacío.");
    }
    if (normalizeText(raw.explanation) === "") {
      errors.push("La explicación no puede estar vacía.");
    }

    var difficulty = Number(raw.difficulty);
    if (VALID_DIFFICULTIES.indexOf(difficulty) === -1) {
      errors.push("La dificultad debe ser 1, 2 o 3.");
    }

    var type = normalizeText(raw.type);
    if (VALID_TYPES.indexOf(type) === -1) {
      errors.push("El tipo debe ser \"single\" o \"multiple\".");
    }

    if (!Array.isArray(raw.options)) {
      errors.push("Debe incluir una lista de opciones.");
    } else {
      if (raw.options.length < 2 || raw.options.length > 6) {
        errors.push("Debe tener entre 2 y 6 opciones.");
      }

      var seenOptionTexts = {};
      var correctCount = 0;
      raw.options.forEach(function (option, index) {
        var number = index + 1;
        if (!option || typeof option !== "object" || Array.isArray(option)) {
          errors.push("La opción " + number + " no es válida.");
          return;
        }
        var optionText = normalizeText(option.text);
        if (optionText === "") {
          errors.push("La opción " + number + " no tiene texto.");
        } else {
          var key = optionText.toLocaleLowerCase("es");
          if (seenOptionTexts[key]) {
            errors.push("La opción \"" + optionText + "\" está repetida.");
          }
          seenOptionTexts[key] = true;
        }
        if (typeof option.correct !== "boolean") {
          errors.push("La opción " + number + " debe indicar si es correcta con true o false.");
        } else if (option.correct) {
          correctCount += 1;
        }
      });

      if (type === "single" && correctCount !== 1) {
        errors.push("Una pregunta de una respuesta debe tener exactamente una opción correcta.");
      }
      if (type === "multiple" && correctCount < 2) {
        errors.push("Una pregunta de varias respuestas debe tener al menos dos opciones correctas.");
      }
    }

    if (raw.media !== undefined && raw.media !== null) {
      if (typeof raw.media !== "object" || Array.isArray(raw.media)) {
        errors.push("El medio debe ser un objeto con tipo y ruta.");
      } else {
        var mediaType = normalizeText(raw.media.type);
        var mediaSrc = normalizeText(raw.media.src);
        if (VALID_MEDIA_TYPES.indexOf(mediaType) === -1) {
          errors.push("El tipo de medio debe ser \"image\" o \"pdf\".");
        }
        if (mediaSrc === "") {
          errors.push("El medio debe tener una ruta (src) no vacía.");
        } else if (/^\s*(javascript|vbscript|data):/i.test(mediaSrc)) {
          errors.push("La ruta del medio no puede usar javascript:, vbscript: ni data:.");
        }
        if (raw.media.alt !== undefined && typeof raw.media.alt !== "string") {
          errors.push("El texto alternativo del medio debe ser texto.");
        }
      }
    }

    if (raw.shuffleOptions !== undefined && typeof raw.shuffleOptions !== "boolean") {
      errors.push("La opción shuffleOptions debe ser verdadera o falsa.");
    }

    return errors;
  }

  function normalizeQuestion(raw) {
    var source = raw && typeof raw === "object" && !Array.isArray(raw) ? raw : {};
    var normalized = {
      id: normalizeText(source.id),
      categories: Array.isArray(source.categories)
        ? source.categories.map(normalizeText).filter(function (category) {
            return category !== "";
          })
        : [],
      difficulty: Number(source.difficulty),
      title: normalizeText(source.title),
      prompt: normalizeText(source.prompt),
      type: normalizeText(source.type),
      options: Array.isArray(source.options)
        ? source.options.map(function (option) {
            var safeOption = option && typeof option === "object" ? option : {};
            return {
              text: normalizeText(safeOption.text),
              correct: safeOption.correct === true
            };
          })
        : [],
      explanation: normalizeText(source.explanation),
      shuffleOptions: source.shuffleOptions !== false
    };

    var visual = normalizeText(source.visual);
    if (visual !== "") {
      normalized.visual = visual;
    }

    var media = cloneMedia(source.media);
    if (media && (media.src !== "" || media.type !== "" || media.alt !== "")) {
      normalized.media = media;
    }

    var sourceText = normalizeText(source.source);
    if (sourceText !== "") {
      normalized.source = sourceText;
    }

    return normalized;
  }

  function mergeQuestions() {
    var map = new Map();
    var lists = Array.prototype.slice.call(arguments);
    lists.forEach(function (list) {
      if (!Array.isArray(list)) {
        return;
      }
      list.forEach(function (question) {
        if (!question || typeof question !== "object" || Array.isArray(question)) {
          return;
        }
        var id = normalizeText(question.id);
        if (id === "") {
          return;
        }
        /* Map keeps the order of the first appearance and updates the value
           when an id appears again: the last list wins. */
        map.set(id, question);
      });
    });
    return Array.from(map.values());
  }

  function getValidQuestions(bank, categories) {
    if (!Array.isArray(bank)) {
      return [];
    }
    var valid = [];
    bank.forEach(function (raw, index) {
      var errors = validateQuestion(raw, categories);
      if (errors.length > 0) {
        if (typeof console !== "undefined" && console.warn) {
          var label = raw && typeof raw === "object" && normalizeText(raw.id)
            ? "id \"" + normalizeText(raw.id) + "\""
            : "posición " + (index + 1);
          console.warn("[Bebras] Pregunta inválida (" + label + "): " + errors.join(" "));
        }
        return;
      }
      valid.push(normalizeQuestion(raw));
    });
    return valid;
  }

  function filterByCategory(bank, categoryId) {
    if (!Array.isArray(bank)) {
      return [];
    }
    var target = normalizeText(categoryId);
    return bank.filter(function (question) {
      return Array.isArray(question.categories) && question.categories.indexOf(target) !== -1;
    });
  }

  function prepareQuestion(question, rng) {
    var copy = normalizeQuestion(question);
    if (copy.shuffleOptions !== false) {
      copy.options = shuffle(copy.options, rng);
    }
    copy.options = copy.options.map(function (option) {
      return {
        text: option.text,
        correct: option.correct === true
      };
    });
    return copy;
  }

  function toMillis(value, fallback) {
    if (value instanceof Date) {
      return value.getTime();
    }
    var number = Number(value);
    return isFinite(number) ? number : fallback;
  }

  function createSession(options) {
    var settings = options && typeof options === "object" ? options : {};
    var categories = Array.isArray(settings.categories) ? settings.categories : [];
    var categoryIds = getCategoryIds(categories);
    var categoryId = normalizeText(settings.categoryId);

    if (categoryId === "" || categoryIds.indexOf(categoryId) === -1) {
      throw new Error("Categoría no válida.");
    }

    var pool = filterByCategory(settings.bank, categoryId);
    if (pool.length === 0) {
      throw new Error("No hay preguntas disponibles para esta categoría.");
    }

    var requestedCount = Number(settings.count);
    if (!isFinite(requestedCount)) {
      requestedCount = Math.min(5, pool.length);
    }
    requestedCount = Math.max(1, Math.floor(requestedCount));
    var count = Math.min(requestedCount, pool.length);

    var minutes = Number(settings.durationMinutes);
    var durationSeconds = isFinite(minutes) && minutes > 0
      ? Math.round(minutes * 60)
      : 45 * 60;

    var now = toMillis(settings.now, Date.now());
    var rng = typeof settings.rng === "function" ? settings.rng : random;
    var selected = shuffle(pool, rng).slice(0, count).map(function (question) {
      return prepareQuestion(question, rng);
    });

    var suffix = Math.floor(random() * 1679616).toString(36);
    return {
      id: "sim-" + now.toString(36) + "-" + suffix,
      categoryId: categoryId,
      createdAt: now,
      startedAt: now,
      durationSeconds: durationSeconds,
      endAt: now + durationSeconds * 1000,
      questions: selected,
      answers: {},
      flags: {},
      currentIndex: 0,
      finishedAt: null,
      timeExpired: false
    };
  }

  function findQuestion(session, questionId) {
    if (!session || !Array.isArray(session.questions)) {
      return null;
    }
    var id = normalizeText(questionId);
    for (var i = 0; i < session.questions.length; i += 1) {
      if (session.questions[i] && normalizeText(session.questions[i].id) === id) {
        return session.questions[i];
      }
    }
    return null;
  }

  function selectAnswer(session, questionId, selectedIndexes) {
    if (!session || session.finishedAt) {
      return session;
    }
    var question = findQuestion(session, questionId);
    if (!question) {
      return session;
    }
    var limit = Array.isArray(question.options) ? question.options.length : 0;
    var normalized = [];
    if (Array.isArray(selectedIndexes)) {
      selectedIndexes.forEach(function (index) {
        var number = Number(index);
        if (
          isFinite(number) &&
          Math.floor(number) === number &&
          number >= 0 &&
          number < limit &&
          normalized.indexOf(number) === -1
        ) {
          normalized.push(number);
        }
      });
    }
    normalized.sort(function (a, b) {
      return a - b;
    });
    session.answers[questionId] = normalized;
    return session;
  }

  function toggleFlag(session, questionId) {
    if (!session || session.finishedAt) {
      return session;
    }
    var question = findQuestion(session, questionId);
    if (!question) {
      return session;
    }
    session.flags[questionId] = !session.flags[questionId];
    return session;
  }

  function scoreSession(session) {
    var questions = session && Array.isArray(session.questions) ? session.questions : [];
    var correct = 0;
    var answered = 0;
    questions.forEach(function (question) {
      var selected = session.answers && Array.isArray(session.answers[question.id])
        ? session.answers[question.id]
        : [];
      var selectedSet = new Set(selected);
      var correctSet = new Set();
      (question.options || []).forEach(function (option, index) {
        if (option && option.correct === true) {
          correctSet.add(index);
        }
      });
      if (selectedSet.size > 0) {
        answered += 1;
      }
      var exact = selectedSet.size > 0 &&
        selectedSet.size === correctSet.size &&
        Array.from(correctSet).every(function (index) {
          return selectedSet.has(index);
        });
      if (exact) {
        correct += 1;
      }
    });
    var total = questions.length;
    return {
      correct: correct,
      total: total,
      answered: answered,
      unanswered: Math.max(0, total - answered),
      percent: total > 0 ? Math.round((correct / total) * 100) : 0
    };
  }

  function getRemainingSeconds(session, now) {
    if (!session) {
      return 0;
    }
    var current = toMillis(now, Date.now());
    var end = toMillis(session.endAt, current);
    return Math.max(0, Math.ceil((end - current) / 1000));
  }

  function isSessionExpired(session, now) {
    return getRemainingSeconds(session, now) <= 0;
  }

  function finishSession(session, now, timeExpired) {
    if (!session) {
      return session;
    }
    var current = toMillis(now, Date.now());
    session.finishedAt = current;
    session.timeExpired = timeExpired === true;
    session.result = scoreSession(session);
    return session;
  }

  function formatClock(totalSeconds) {
    var total = Math.max(0, Math.floor(Number(totalSeconds) || 0));
    var minutes = Math.floor(total / 60);
    var seconds = total % 60;
    return String(minutes).padStart(2, "0") + ":" + String(seconds).padStart(2, "0");
  }

  function formatDuration(seconds) {
    var total = Math.max(0, Math.floor(Number(seconds) || 0));
    var minutes = Math.floor(total / 60);
    var rest = total % 60;
    if (minutes === 0) {
      return rest + " s";
    }
    return minutes + " min " + String(rest).padStart(2, "0") + " s";
  }

  var api = {
    normalizeText: normalizeText,
    random: random,
    shuffle: shuffle,
    validateQuestion: validateQuestion,
    normalizeQuestion: normalizeQuestion,
    mergeQuestions: mergeQuestions,
    getValidQuestions: getValidQuestions,
    filterByCategory: filterByCategory,
    prepareQuestion: prepareQuestion,
    createSession: createSession,
    selectAnswer: selectAnswer,
    toggleFlag: toggleFlag,
    scoreSession: scoreSession,
    getRemainingSeconds: getRemainingSeconds,
    isSessionExpired: isSessionExpired,
    finishSession: finishSession,
    formatClock: formatClock,
    formatDuration: formatDuration
  };

  root.BebrasEngine = api;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})(typeof window !== "undefined" ? window : globalThis);

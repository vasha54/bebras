/* Simulator application. Simple state machine: home, quiz, and results.
   All dynamic content is built with text nodes. */
(function () {
  "use strict";

  var Engine = window.BebrasEngine;
  var Storage = window.BebrasStorage;
  var CATEGORIES = Array.isArray(window.BEBRAS_CATEGORIES) ? window.BEBRAS_CATEGORIES : [];
  var APP_VERSION = typeof window.BEBRAS_APP_VERSION === "string" && window.BEBRAS_APP_VERSION.trim()
    ? window.BEBRAS_APP_VERSION.trim()
    : "desconocida";
  var MAX_QUESTIONS_PER_QUIZ = 15;
  var main = document.getElementById("app");
  var finishDialog = document.getElementById("finish-dialog");
  var state = {
    view: "home",
    bank: [],
    selectedCategory: null,
    questionCount: null,
    durationMinutes: 45,
    session: null,
    storedSession: null,
    notice: "",
    reviewFilter: "all",
    timerId: null,
    timerNodes: null,
    finishing: false,
    lastDialogFocus: null,
    fallbackBackdrop: null,
    errorShown: false,
    reviewFilterButtons: []
  };

  function h(tag, className, text) {
    var node = document.createElement(tag);
    if (className) {
      node.className = className;
    }
    if (text !== undefined && text !== null) {
      node.textContent = String(text);
    }
    return node;
  }

  function append(parent) {
    for (var i = 1; i < arguments.length; i += 1) {
      var child = arguments[i];
      if (child) {
        parent.appendChild(child);
      }
    }
    return parent;
  }

  function makeButton(text, className, onClick) {
    var button = h("button", className, text);
    button.type = "button";
    if (onClick) {
      button.addEventListener("click", onClick);
    }
    return button;
  }

  function focusElement(node) {
    if (!node || typeof node.focus !== "function") {
      return;
    }
    try {
      node.focus({ preventScroll: true });
    } catch (error) {
      node.focus();
    }
  }

  function scrollToTop() {
    try {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    } catch (error) {
      window.scrollTo(0, 0);
    }
  }

  function prefersReducedMotion() {
    return Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  function categoryById(id) {
    for (var i = 0; i < CATEGORIES.length; i += 1) {
      if (CATEGORIES[i].id === id) {
        return CATEGORIES[i];
      }
    }
    return null;
  }

  function countByCategory(categoryId) {
    return state.bank.filter(function (question) {
      return Array.isArray(question.categories) && question.categories.indexOf(categoryId) !== -1;
    }).length;
  }

  function pluralQuestions(count) {
    return count === 1 ? "1 pregunta" : count + " preguntas";
  }

  function setCategoryVars(node, category) {
    if (!node || !category) {
      return;
    }
    node.style.setProperty("--cat", category.color);
    node.style.setProperty("--cat-soft", category.soft);
  }

  function answeredCount(session) {
    if (!session || !Array.isArray(session.questions)) {
      return 0;
    }
    return session.questions.filter(function (question) {
      return hasAnswer(session, question);
    }).length;
  }

  function flaggedCount(session) {
    if (!session || !Array.isArray(session.questions)) {
      return 0;
    }
    return session.questions.filter(function (question) {
      return isFlagged(session, question);
    }).length;
  }

  function hasAnswer(session, question) {
    return Boolean(
      session &&
      session.answers &&
      Array.isArray(session.answers[question.id]) &&
      session.answers[question.id].length > 0
    );
  }

  function isFlagged(session, question) {
    return Boolean(session && session.flags && session.flags[question.id] === true);
  }

  function getQuestionStatus(session, question) {
    var selected = session.answers && Array.isArray(session.answers[question.id])
      ? session.answers[question.id]
      : [];
    if (selected.length === 0) {
      return "unanswered";
    }
    var selectedSet = new Set(selected);
    var correctSet = new Set();
    (question.options || []).forEach(function (option, index) {
      if (option && option.correct === true) {
        correctSet.add(index);
      }
    });
    var exact = selectedSet.size > 0 &&
      selectedSet.size === correctSet.size &&
      Array.from(correctSet).every(function (index) {
        return selectedSet.has(index);
      });
    return exact ? "correct" : "incorrect";
  }

  function getUsedSeconds(session) {
    var start = Number(session.startedAt);
    var end = Number(session.finishedAt);
    var seconds = isFinite(start) && isFinite(end) && end >= start
      ? Math.round((end - start) / 1000)
      : Number(session.durationSeconds) || 0;
    if (session.timeExpired) {
      seconds = Math.min(seconds, Number(session.durationSeconds) || seconds);
    }
    return Math.max(0, seconds);
  }

  function isValidStoredSession(session) {
    if (!session || typeof session !== "object" || Array.isArray(session)) {
      return false;
    }
    if (typeof session.id !== "string" || session.id === "") {
      return false;
    }
    if (!categoryById(session.categoryId)) {
      return false;
    }
    if (!Array.isArray(session.questions) || session.questions.length === 0) {
      return false;
    }
    if (!isFinite(Number(session.startedAt)) || !isFinite(Number(session.endAt))) {
      return false;
    }
    if (!isFinite(Number(session.durationSeconds)) || Number(session.durationSeconds) <= 0) {
      return false;
    }
    if (!session.answers || typeof session.answers !== "object" || Array.isArray(session.answers)) {
      return false;
    }
    if (!session.flags || typeof session.flags !== "object" || Array.isArray(session.flags)) {
      return false;
    }
    if (
      !Number.isInteger(session.currentIndex) ||
      session.currentIndex < 0 ||
      session.currentIndex >= session.questions.length
    ) {
      return false;
    }
    for (var i = 0; i < session.questions.length; i += 1) {
      var question = session.questions[i];
      var errors = Engine.validateQuestion(question, CATEGORIES);
      if (errors.length > 0) {
        return false;
      }
      if (session.answers[question.id] !== undefined) {
        if (!Array.isArray(session.answers[question.id])) {
          return false;
        }
      }
    }
    return true;
  }

  function readStoredSession() {
    var session = Storage.getSession();
    if (!session) {
      return null;
    }
    if (!isValidStoredSession(session)) {
      Storage.clearSession();
      state.notice = "No pudimos recuperar la simulación guardada. Puedes comenzar una nueva.";
      return null;
    }
    if (session.finishedAt) {
      session.result = Engine.scoreSession(session);
    }
    return session;
  }

  function persistSession() {
    if (!state.session) {
      return false;
    }
    var saved = Storage.saveSession(state.session);
    if (!saved) {
      console.warn("[Bebras] No se pudo guardar la sesión en localStorage.");
    }
    return saved;
  }

  function clearQuizTimer() {
    if (state.timerId !== null) {
      window.clearInterval(state.timerId);
      state.timerId = null;
    }
    state.timerNodes = null;
  }

  function showNotice(message) {
    if (!message) {
      return null;
    }
    var notice = h("div", "notice-card");
    notice.setAttribute("role", "status");
    var icon = h("span", "", "💡");
    icon.setAttribute("aria-hidden", "true");
    var text = h("p", "", message);
    var close = makeButton("Cerrar", "notice-close", function () {
      state.notice = "";
      notice.remove();
    });
    close.setAttribute("aria-label", "Cerrar aviso");
    append(notice, icon, text, close);
    return notice;
  }

  /* ───────────────────────── Home ───────────────────────── */

  function renderHero() {
    var hero = h("section", "hero");
    hero.setAttribute("aria-labelledby", "view-title");
    var copy = h("div", "hero-copy");
    var heroMeta = h("div", "hero-meta");
    var eyebrow = h("p", "hero-eyebrow", "🌿 Entrenamiento sin conexión");
    var versionBadge = h("span", "version-badge", "Versión " + APP_VERSION);
    append(heroMeta, eyebrow, versionBadge);
    var title = h("h1", "", "¡Desafía tu mente!");
    title.id = "view-title";
    title.tabIndex = -1;
    var lead = h(
      "p",
      "hero-lead",
      "Resuelve cuestionarios aleatorios por categoría, con cronómetro, puntuación y revisión de cada respuesta. Todo funciona sin conexión en tu navegador."
    );
    var features = h("ul", "hero-features");
    ["🎲 Preguntas al azar", "⏱️ Cronómetro", "✅ Revisión completa"].forEach(function (text) {
      features.appendChild(h("li", "", text));
    });
    append(copy, heroMeta, title, lead, features);

    var mascot = h("div", "hero-mascot");
    mascot.setAttribute("aria-hidden", "true");
    var blob = h("div", "mascot-blob", "🦫");
    var chipOne = h("span", "mascot-chip mascot-chip-one", "🐝");
    var chipTwo = h("span", "mascot-chip mascot-chip-two", "🐢");
    var chipThree = h("span", "mascot-chip mascot-chip-three", "⭐");
    append(mascot, blob, chipOne, chipTwo, chipThree);

    append(hero, copy, mascot);
    return hero;
  }

  function makeSessionBanner(session) {
    var category = categoryById(session.categoryId);
    if (!category) {
      return null;
    }
    var banner = h("section", "banner");
    var textBox = h("div", "banner-text");
    var actions = h("div", "button-row");

    if (session.finishedAt) {
      banner.classList.add("banner-results");
      var kickerFinished = h("p", "banner-kicker", "Resultados guardados");
      var headingFinished = h("h2", "", "Tienes resultados de una simulación anterior");
      var detail = session.result
        ? "Obtuviste " + session.result.correct + " de " + session.result.total + " correctas."
        : "Tu simulación ya terminó. Puedes ver tu puntuación y revisar las respuestas.";
      var copyFinished = h("p", "", category.emoji + " " + category.name + " · " + detail);
      append(textBox, kickerFinished, headingFinished, copyFinished);
      actions.appendChild(makeButton("Ver resultados", "btn btn-primary", function () {
        openStoredResults(session);
      }));
      append(banner, textBox, actions);
      return banner;
    }

    var remaining = Engine.getRemainingSeconds(session, Date.now());
    if (remaining > 0) {
      banner.classList.add("banner-resume");
      var kicker = h("p", "banner-kicker", "Simulación en pausa");
      var heading = h("h2", "", "Tienes una simulación sin terminar");
      var info = h(
        "p",
        "",
        category.emoji + " " + category.name + " · Te quedan " +
        Engine.formatClock(remaining) + " · Pregunta " +
        (session.currentIndex + 1) + " de " + session.questions.length
      );
      append(textBox, kicker, heading, info);
      actions.appendChild(makeButton("Continuar simulación", "btn btn-primary", function () {
        resumeSession(session);
      }));
      actions.appendChild(makeButton("Descartar", "btn btn-ghost", function () {
        discardSession();
      }));
    } else {
      banner.classList.add("banner-warning");
      var kickerExpired = h("p", "banner-kicker", "Tiempo terminado");
      var headingExpired = h("h2", "", "Tu simulación anterior ya terminó");
      var infoExpired = h(
        "p",
        "",
        category.emoji + " " + category.name + " · El tiempo se agotó. Puedes ver tus resultados o descartar la simulación."
      );
      append(textBox, kickerExpired, headingExpired, infoExpired);
      actions.appendChild(makeButton("Ver resultados", "btn btn-primary", function () {
        finalizeExpiredSession(session);
      }));
      actions.appendChild(makeButton("Descartar", "btn btn-ghost", function () {
        discardSession();
      }));
    }
    append(banner, textBox, actions);
    return banner;
  }

  function renderCategorySection() {
    var section = h("section", "home-section");
    section.setAttribute("aria-labelledby", "category-title");
    var heading = h("div", "section-heading");
    var step = h("span", "step-badge", "1");
    step.setAttribute("aria-hidden", "true");
    var headingText = h("div");
    var title = h("h2", "", "Elige tu categoría");
    title.id = "category-title";
    var subtitle = h("p", "", "Cada categoría tiene preguntas pensadas para su edad y su nivel.");
    append(headingText, title, subtitle);
    append(heading, step, headingText);

    var grid = h("div", "category-grid");
    grid.setAttribute("role", "group");
    grid.setAttribute("aria-label", "Categorías disponibles");

    CATEGORIES.forEach(function (category) {
      var count = countByCategory(category.id);
      var card = h("button", "category-card");
      card.type = "button";
      card.dataset.category = category.id;
      card.setAttribute("aria-pressed", state.selectedCategory === category.id ? "true" : "false");
      setCategoryVars(card, category);
      if (count === 0) {
        card.disabled = true;
      }

      var top = h("span", "category-top");
      var emoji = h("span", "category-emoji", category.emoji);
      emoji.setAttribute("aria-hidden", "true");
      var check = h("span", "category-check", "✓");
      check.setAttribute("aria-hidden", "true");
      append(top, emoji, check);
      var name = h("span", "category-name", category.name);
      var grades = h("span", "category-grades", category.grades);
      var description = h("span", "category-desc", category.description);
      var countLabel = h(
        "span",
        "category-count",
        count === 0 ? "Sin preguntas disponibles" : pluralQuestions(count)
      );
      if (count === 0) {
        card.setAttribute(
          "aria-label",
          category.name + ", " + category.grades + ", sin preguntas disponibles"
        );
      } else {
        card.setAttribute(
          "aria-label",
          category.name + ", " + category.grades + ", " + pluralQuestions(count)
        );
      }
      card.addEventListener("click", function () {
        selectCategory(category.id);
      });
      append(card, top, name, grades, description, countLabel);
      grid.appendChild(card);
    });

    append(section, heading, grid);
    return section;
  }

  function renderConfigSection() {
    var section = h("section", "home-section");
    section.setAttribute("aria-labelledby", "config-title");
    var heading = h("div", "section-heading");
    var step = h("span", "step-badge", "2");
    step.setAttribute("aria-hidden", "true");
    var headingText = h("div");
    var title = h("h2", "", "Configura tu simulación");
    title.id = "config-title";
    var subtitle = h("p", "", "Elige cuántas preguntas quieres y cuánto tiempo tendrás.");
    append(headingText, title, subtitle);
    append(heading, step, headingText);

    var card = h("div", "config-card");
    var grid = h("div", "config-grid");
    var selected = state.selectedCategory ? categoryById(state.selectedCategory) : null;
    var pool = selected ? countByCategory(selected.id) : 0;
    var maxCount = selected ? Math.min(pool, MAX_QUESTIONS_PER_QUIZ) : 0;

    if (selected && pool > 0) {
      if (!isFinite(Number(state.questionCount)) || Number(state.questionCount) < 1) {
        state.questionCount = Math.min(5, maxCount);
      }
      state.questionCount = Math.min(Math.max(1, Math.floor(Number(state.questionCount))), maxCount);
    }

    var countField = h("div", "field");
    var countLabel = h("label", "", "Preguntas");
    countLabel.htmlFor = "question-count";
    var countSelect = document.createElement("select");
    countSelect.id = "question-count";
    countSelect.disabled = !selected;
    if (!selected) {
      var placeholder = h("option", "", "Elige una categoría primero");
      placeholder.value = "";
      countSelect.appendChild(placeholder);
    } else {
      for (var i = 1; i <= maxCount; i += 1) {
        var option = h("option", "", i === 1 ? "1 pregunta" : i + " preguntas");
        option.value = String(i);
        if (i === state.questionCount) {
          option.selected = true;
        }
        countSelect.appendChild(option);
      }
    }
    countSelect.addEventListener("change", function () {
      state.questionCount = Number(countSelect.value);
    });
    var countHint = h(
        "p",
        "field-hint",
        selected
            ? pool > MAX_QUESTIONS_PER_QUIZ
                ? "Hay " + pluralQuestions(pool) + " disponibles; puedes elegir hasta " +
                MAX_QUESTIONS_PER_QUIZ + " preguntas."
                : "Hay " + pluralQuestions(pool) + " disponibles en esta categoría."
            : "Primero elige una categoría."
    );
    append(countField, countLabel, countSelect, countHint);

    var durationField = h("div", "field");
    var durationLabel = h("label", "", "Duración");
    durationLabel.htmlFor = "duration";
    var durationSelect = document.createElement("select");
    durationSelect.id = "duration";
    [15, 30, 40, 45, 60].forEach(function (minutes) {
      var option = h("option", "", minutes + " minutos");
      option.value = String(minutes);
      if (minutes === state.durationMinutes) {
        option.selected = true;
      }
      durationSelect.appendChild(option);
    });
    durationSelect.addEventListener("change", function () {
      state.durationMinutes = Number(durationSelect.value);
    });
    append(durationField, durationLabel, durationSelect, h("p", "field-hint", "El cronómetro no se detiene si sales de la pestaña."));

    append(grid, countField, durationField);

    var note = h(
      "p",
      "config-note",
      "🎲 Las preguntas y el orden de las opciones se mezclan al azar. Las preguntas de varias respuestas se corrigen solo si eliges exactamente las correctas."
    );
    var actions = h("div", "config-actions");
    var startButton = makeButton("Comenzar simulación", "btn btn-primary btn-lg", function () {
      startSession();
    });
    startButton.id = "start-button";
    startButton.disabled = !selected || pool === 0;
    if (selected) {
      actions.appendChild(startButton);
      actions.appendChild(h("span", "field-hint", "Categoría: " + selected.emoji + " " + selected.name));
    } else {
      actions.appendChild(startButton);
    }

    append(card, grid, note, actions);
    append(section, heading, card);
    return section;
  }

  function renderHome(options) {
    var settings = options || {};
    clearQuizTimer();
    state.view = "home";
    state.finishing = false;
    state.errorShown = false;
    state.storedSession = readStoredSession();
    if (state.selectedCategory && countByCategory(state.selectedCategory) === 0) {
      state.selectedCategory = null;
      state.questionCount = null;
    }
    document.title = "Bebras Cuba · Simulador de entrenamiento";
    main.className = "container";
    main.replaceChildren();

    var notice = showNotice(state.notice);
    if (notice) {
      main.appendChild(notice);
    }
    main.appendChild(renderHero());

    var stored = state.storedSession;
    if (stored) {
      var banner = makeSessionBanner(stored);
      if (banner) {
        main.appendChild(banner);
      }
    }

    main.appendChild(renderCategorySection());
    main.appendChild(renderConfigSection());

    if (settings.focusCategory) {
      var selectedCard = main.querySelector('[data-category="' + settings.focusCategory + '"]');
      focusElement(selectedCard);
    } else if (settings.focusTitle) {
      focusElement(document.getElementById("view-title"));
    }
  }

  function selectCategory(categoryId) {
    if (countByCategory(categoryId) === 0) {
      return;
    }
    if (state.selectedCategory === categoryId) {
      return;
    }
    state.selectedCategory = categoryId;
    state.questionCount = Math.min(5, countByCategory(categoryId));
    renderHome({ focusCategory: categoryId });
  }

  function startSession() {
    if (!state.selectedCategory) {
      return;
    }
    var pool = countByCategory(state.selectedCategory);
    if (pool === 0) {
      return;
    }
    if (state.storedSession && !state.storedSession.finishedAt) {
      var replace = window.confirm(
        "Ya tienes una simulación sin terminar. Si comienzas otra, perderás las respuestas de esa simulación. ¿Quieres continuar?"
      );
      if (!replace) {
        return;
      }
    }
    try {
      var session = Engine.createSession({
        bank: state.bank,
        categoryId: state.selectedCategory,
        count: Math.min(Number(state.questionCount) || pool, MAX_QUESTIONS_PER_QUIZ, pool),
        durationMinutes: state.durationMinutes,
        categories: CATEGORIES,
        now: Date.now()
      });
      Storage.saveSession(session);
      state.session = session;
      state.storedSession = session;
      state.notice = "";
      renderQuiz("progress");
      scrollToTop();
    } catch (error) {
      showError(error);
    }
  }

  function resumeSession(session) {
    if (!isValidStoredSession(session)) {
      Storage.clearSession();
      state.notice = "La simulación guardada no es válida. Puedes comenzar una nueva.";
      renderHome({ focusTitle: true });
      return;
    }
    state.session = session;
    state.storedSession = session;
    state.notice = "";
    renderQuiz("progress");
    scrollToTop();
  }

  function discardSession() {
    Storage.clearSession();
    state.storedSession = null;
    state.session = null;
    state.notice = "";
    renderHome({ focusTitle: true });
  }

  function finalizeExpiredSession(session) {
    try {
      Engine.finishSession(session, Date.now(), true);
      Storage.saveSession(session);
      state.session = session;
      state.storedSession = session;
      state.notice = "";
      renderResults();
      scrollToTop();
    } catch (error) {
      showError(error);
    }
  }

  function openStoredResults(session) {
    try {
      if (!session.result) {
        var when = Number(session.finishedAt) || Date.now();
        Engine.finishSession(session, when, session.timeExpired === true);
        Storage.saveSession(session);
      }
      state.session = session;
      state.storedSession = session;
      renderResults();
      scrollToTop();
    } catch (error) {
      showError(error);
    }
  }

  /* ───────────────────────── Quiz ───────────────────────── */

  function difficultyInfo(difficulty) {
    if (difficulty === 1) {
      return { label: "Fácil", stars: "★☆☆" };
    }
    if (difficulty === 2) {
      return { label: "Media", stars: "★★☆" };
    }
    return { label: "Difícil", stars: "★★★" };
  }

  function isSafeMediaSrc(src) {
    if (!src) {
      return false;
    }
    var value = String(src).trim();
    if (value === "") {
      return false;
    }
    return !/^(javascript|vbscript|data):/i.test(value);
  }

  function buildMedia(question) {
    var media = question.media;
    if (!media || !isSafeMediaSrc(media.src)) {
      return null;
    }
    var figure = h("figure", "question-media");
    if (media.type === "image") {
      var image = document.createElement("img");
      image.src = media.src;
      image.alt = media.alt || "Imagen de apoyo de la pregunta";
      image.loading = "lazy";
      image.decoding = "async";
      image.addEventListener("error", function () {
        image.remove();
        figure.appendChild(h("p", "media-fallback", "No se pudo cargar la imagen de esta pregunta."));
      });
      figure.appendChild(image);
      return figure;
    }
    if (media.type === "pdf") {
      var object = document.createElement("object");
      object.className = "pdf-frame";
      object.type = "application/pdf";
      object.data = media.src;
      object.setAttribute("aria-label", media.alt || "Documento PDF de la pregunta");
      object.appendChild(h("p", "media-fallback", "Tu navegador no puede mostrar el PDF aquí. Usa el enlace de abajo."));
      figure.appendChild(object);
      var linkLine = h("p", "pdf-link");
      var link = h("a", "", "Abrir PDF");
      link.href = media.src;
      link.target = "_blank";
      link.rel = "noopener";
      append(linkLine, link);
      figure.appendChild(linkLine);
      return figure;
    }
    return null;
  }

  function buildNavButton(question, index) {
    var session = state.session;
    var button = makeButton(String(index + 1), "nav-question", function () {
      goToQuestion(index);
    });
    button.dataset.navIndex = String(index);
    var answered = hasAnswer(session, question);
    var flagged = isFlagged(session, question);
    var current = index === session.currentIndex;
    if (answered) {
      button.classList.add("is-answered");
    }
    if (flagged) {
      button.classList.add("is-flagged");
    }
    if (current) {
      button.classList.add("is-current");
      button.setAttribute("aria-current", "true");
    }
    var states = [];
    if (current) {
      states.push("actual");
    }
    if (answered) {
      states.push("respondida");
    } else {
      states.push("sin responder");
    }
    if (flagged) {
      states.push("marcada para revisar");
    }
    button.setAttribute("aria-label", "Pregunta " + (index + 1) + ", " + states.join(", "));
    if (flagged) {
      var flagMark = h("span", "nav-mark", "🚩");
      flagMark.setAttribute("aria-hidden", "true");
      button.appendChild(flagMark);
    } else if (answered) {
      var answerMark = h("span", "nav-mark", "✓");
      answerMark.setAttribute("aria-hidden", "true");
      button.appendChild(answerMark);
    }
    return button;
  }

  function buildNavigator() {
    var session = state.session;
    var aside = h("aside", "navigator-pane");
    aside.setAttribute("aria-label", "Navegación entre preguntas");
    var header = h("div", "navigator-header");
    var title = h("h2", "", "Preguntas");
    var count = h("span", "navigator-count", answeredCount(session) + " de " + session.questions.length);
    append(header, title, count);

    var scroll = h("div", "navigator-scroll");
    var navigator = h("div", "navigator");
    navigator.setAttribute("role", "group");
    navigator.setAttribute("aria-label", "Ir a una pregunta");
    session.questions.forEach(function (question, index) {
      navigator.appendChild(buildNavButton(question, index));
    });
    scroll.appendChild(navigator);

    var legend = h("ul", "navigator-legend");
    var legendItems = [
      { className: "legend-current", mark: "1", text: "Pregunta actual" },
      { className: "legend-answered", mark: "✓", text: "Respondida" },
      { className: "legend-flagged", mark: "🚩", text: "Marcada para revisar" },
      { className: "legend-unanswered", mark: "·", text: "Sin responder" }
    ];
    legendItems.forEach(function (item) {
      var li = h("li");
      var swatch = h("span", "legend-swatch " + item.className, item.mark);
      swatch.setAttribute("aria-hidden", "true");
      append(li, swatch, h("span", "", item.text));
      legend.appendChild(li);
    });

    append(aside, header, scroll, legend);
    return aside;
  }

  function refreshNavigator() {
    if (!state.session) {
      return;
    }
    var navigator = main.querySelector(".navigator");
    if (!navigator) {
      return;
    }
    navigator.replaceChildren();
    state.session.questions.forEach(function (question, index) {
      navigator.appendChild(buildNavButton(question, index));
    });
    var count = main.querySelector(".navigator-count");
    if (count) {
      count.textContent = answeredCount(state.session) + " de " + state.session.questions.length;
    }
  }

  function refreshQuestionStatus(question) {
    var chip = main.querySelector(".answered-chip");
    if (chip) {
      var answered = hasAnswer(state.session, question);
      chip.textContent = answered ? "Respondida" : "Sin responder";
      chip.classList.toggle("is-answered", answered);
    }
  }

  function buildTimer() {
    var timer = h("div", "timer");
    timer.setAttribute("role", "timer");
    timer.setAttribute("aria-live", "off");
    var icon = h("span", "timer-icon", "⏱️");
    icon.setAttribute("aria-hidden", "true");
    var digits = h("span", "timer-digits", "00:00");
    var note = h("span", "timer-note", "Tiempo restante");
    append(timer, icon, digits, note);
    state.timerNodes = { root: timer, digits: digits, note: note };
    return timer;
  }

  function updateTimer() {
    if (!state.session || state.view !== "quiz" || !state.timerNodes) {
      return;
    }
    var remaining = Engine.getRemainingSeconds(state.session, Date.now());
    var root = state.timerNodes.root;
    var digits = state.timerNodes.digits;
    var note = state.timerNodes.note;
    var clock = Engine.formatClock(remaining);
    digits.textContent = clock;
    root.classList.toggle("is-warning", remaining < 300 && remaining > 0);
    root.classList.toggle("is-critical", remaining <= 60);
    if (remaining <= 60) {
      note.textContent = "¡Último minuto!";
    } else if (remaining < 300) {
      note.textContent = "Queda poco tiempo";
    } else {
      note.textContent = "Tiempo restante";
    }
    root.setAttribute("aria-label", "Tiempo restante: " + clock + ". " + note.textContent);
    if (remaining <= 0) {
      finishCurrent(true);
    }
  }

  function startTimer() {
    if (state.timerId !== null) {
      window.clearInterval(state.timerId);
    }
    updateTimer();
    if (state.view !== "quiz" || !state.session || state.session.finishedAt) {
      return;
    }
    state.timerId = window.setInterval(updateTimer, 1000);
  }

  function buildQuestionCard(question, index) {
    var session = state.session;
    var card = h("article", "card question-card");
    card.setAttribute("aria-labelledby", "question-title");
    var top = h("div", "question-top");
    var info = difficultyInfo(question.difficulty);
    var difficulty = h("span", "difficulty");
    var stars = h("span", "difficulty-stars", info.stars);
    stars.setAttribute("aria-hidden", "true");
    var difficultyText = h("span", "", "Dificultad: " + info.label);
    append(difficulty, stars, difficultyText);

    var answered = hasAnswer(session, question);
    var chip = h("span", "answered-chip" + (answered ? " is-answered" : ""), answered ? "Respondida" : "Sin responder");
    append(top, difficulty, chip);

    var title = h("h2", "", question.title);
    title.id = "question-title";
    title.tabIndex = -1;
    var prompt = h("p", "prompt", question.prompt);

    append(card, top, title, prompt);
    if (question.visual) {
      card.appendChild(h("pre", "question-visual", question.visual));
    }
    var media = buildMedia(question);
    if (media) {
      card.appendChild(media);
    }

    var fieldset = h("fieldset", "options" + (question.type === "multiple" ? " is-multiple" : ""));
    var legend = h("legend", "", "Opciones");
    fieldset.appendChild(legend);
    var optionsHint = h(
      "p",
      "options-hint",
      question.type === "multiple"
        ? "Selecciona todas las opciones correctas. La pregunta se corrige solo si eliges exactamente las correctas."
        : "Elige una opción."
    );
    optionsHint.id = "options-hint";
    fieldset.setAttribute("aria-describedby", "options-hint");
    fieldset.appendChild(optionsHint);

    var selectedIndexes = Array.isArray(session.answers[question.id])
      ? session.answers[question.id]
      : [];
    var inputs = [];
    var labels = [];

    question.options.forEach(function (option, optionIndex) {
      var label = h("label", "option");
      var input = document.createElement("input");
      input.className = "option-input";
      input.type = question.type === "multiple" ? "checkbox" : "radio";
      input.name = "question-" + question.id;
      input.value = String(optionIndex);
      input.id = "option-" + question.id + "-" + optionIndex;
      input.checked = selectedIndexes.indexOf(optionIndex) !== -1;
      if (input.checked) {
        label.classList.add("is-selected");
      }
      var letter = h("span", "option-letter", String.fromCharCode(65 + optionIndex));
      letter.setAttribute("aria-hidden", "true");
      var text = h("span", "option-text", option.text);
      var check = h("span", "option-check", "✓");
      check.setAttribute("aria-hidden", "true");
      label.appendChild(input);
      append(label, letter, text, check);
      fieldset.appendChild(label);
      inputs.push(input);
      labels.push(label);
    });

    function onOptionChange() {
      var selected = [];
      inputs.forEach(function (input) {
        if (input.checked) {
          selected.push(Number(input.value));
        }
      });
      Engine.selectAnswer(session, question.id, selected);
      var saved = persistSession();
      labels.forEach(function (label) {
        var input = label.querySelector("input");
        label.classList.toggle("is-selected", input.checked);
      });
      refreshNavigator();
      refreshQuestionStatus(question);
      var status = main.querySelector(".save-status");
      if (status) {
        status.textContent = saved
          ? "Respuesta guardada"
          : "Respuesta guardada solo en esta pestaña";
      }
    }

    inputs.forEach(function (input) {
      input.addEventListener("change", onOptionChange);
    });

    card.appendChild(fieldset);

    var actions = h("div", "question-actions");
    var flagged = isFlagged(session, question);
    var flagButton = makeButton(
      flagged ? "🚩 Quitar marca" : "🚩 Marcar para revisar",
      "flag-btn",
      function () {
        Engine.toggleFlag(session, question.id);
        var saved = persistSession();
        var nowFlagged = isFlagged(session, question);
        flagButton.setAttribute("aria-pressed", nowFlagged ? "true" : "false");
        flagButton.textContent = nowFlagged ? "🚩 Quitar marca" : "🚩 Marcar para revisar";
        refreshNavigator();
        var status = main.querySelector(".save-status");
        if (status) {
          status.textContent = saved
            ? (nowFlagged ? "Pregunta marcada para revisar" : "Marca eliminada")
            : "Cambio guardado solo en esta pestaña";
        }
      }
    );
    flagButton.setAttribute("aria-pressed", flagged ? "true" : "false");
    var saveStatus = h(
      "span",
      "save-status",
      answered ? "Respuesta guardada" : "Tus respuestas se guardan automáticamente"
    );
    saveStatus.setAttribute("aria-live", "polite");
    append(actions, flagButton, saveStatus);
    card.appendChild(actions);

    return card;
  }

  function goToQuestion(index) {
    if (!state.session) {
      return;
    }
    if (index < 0 || index >= state.session.questions.length) {
      return;
    }
    state.session.currentIndex = index;
    persistSession();
    renderQuiz("question");
  }

  function renderQuiz(focusMode) {
    if (!state.session) {
      renderHome({ focusTitle: true });
      return;
    }
    var session = state.session;
    var category = categoryById(session.categoryId);
    if (!category) {
      Storage.clearSession();
      state.session = null;
      state.notice = "La categoría de la simulación ya no existe. Puedes comenzar una nueva.";
      renderHome({ focusTitle: true });
      return;
    }
    var index = Math.min(Math.max(0, session.currentIndex), session.questions.length - 1);
    session.currentIndex = index;
    var question = session.questions[index];
    if (!question) {
      showError(new Error("No se encontró la pregunta actual."));
      return;
    }

    clearQuizTimer();
    state.view = "quiz";
    state.finishing = false;
    state.errorShown = false;
    document.title = "Pregunta " + (index + 1) + " de " + session.questions.length + " · " + category.name;
    main.className = "container";
    main.replaceChildren();

    var view = h("div", "quiz-view");
    var bar = h("div", "quiz-bar");
    var barInner = h("div", "quiz-bar-inner");
    var meta = h("div", "quiz-meta");
    var badge = h("span", "category-badge");
    setCategoryVars(badge, category);
    var badgeEmoji = h("span", "", category.emoji);
    badgeEmoji.setAttribute("aria-hidden", "true");
    append(badge, badgeEmoji, h("span", "", category.name));
    var progress = h("h1", "quiz-progress", "Pregunta " + (index + 1) + " de " + session.questions.length);
    progress.id = "view-title";
    progress.tabIndex = -1;
    append(meta, badge, progress);

    var tools = h("div", "quiz-tools");
    var timer = buildTimer();
    var finishButton = makeButton("Finalizar desafío", "btn btn-outline btn-sm", function () {
      openFinishDialog();
    });
    append(tools, timer, finishButton);
    append(barInner, meta, tools);
    bar.appendChild(barInner);

    var layout = h("div", "quiz-layout");
    var navigator = buildNavigator();
    var pane = h("section", "question-pane");
    pane.setAttribute("aria-label", "Pregunta actual");
    var card = buildQuestionCard(question, index);
    var navActions = h("div", "quiz-nav-actions");
    var previousButton = makeButton("← Anterior", "btn btn-outline", function () {
      goToQuestion(index - 1);
    });
    previousButton.disabled = index === 0;
    var isLast = index === session.questions.length - 1;
    var nextButton = makeButton(
      isLast ? "Revisar y finalizar" : "Siguiente →",
      "btn btn-primary",
      function () {
        if (isLast) {
          openFinishDialog();
        } else {
          goToQuestion(index + 1);
        }
      }
    );
    append(navActions, previousButton, nextButton);
    append(pane, card, navActions);
    append(layout, navigator, pane);
    append(view, bar, layout);
    main.appendChild(view);

    startTimer();

    if (focusMode === "question") {
      try {
        card.scrollIntoView({
          block: "start",
          behavior: prefersReducedMotion() ? "auto" : "smooth"
        });
      } catch (error) {
        /* If scrollIntoView is unavailable, focus still works. */
      }
      focusElement(document.getElementById("question-title"));
    } else {
      focusElement(progress);
    }
    if (!state.session.finishedAt && Engine.isSessionExpired(state.session, Date.now())) {
      finishCurrent(true);
    }
  }

  function buildFinishDialog() {
    finishDialog.replaceChildren();
    var card = h("div", "modal-card");
    var title = h("h2", "", "¿Finalizar el desafío?");
    title.id = "finish-dialog-title";
    var intro = h("p", "", "Revisa cuánto llevas respondido antes de enviar la simulación.");
    var stats = h("ul", "modal-stats");
    var statsData = [
      { value: answeredCount(state.session), label: "Respondidas" },
      { value: state.session.questions.length - answeredCount(state.session), label: "Sin responder" },
      { value: flaggedCount(state.session), label: "Marcadas" }
    ];
    statsData.forEach(function (item) {
      var li = h("li");
      append(li, h("strong", "", item.value), h("span", "", item.label));
      stats.appendChild(li);
    });
    var warning = h("div", "modal-warning");
    var warningIcon = h("span", "", "⚠️");
    warningIcon.setAttribute("aria-hidden", "true");
    append(
      warning,
      warningIcon,
      h("span", "", "Una vez finalices, no podrás cambiar tus respuestas. Las preguntas sin responder contarán como incorrectas.")
    );
    var actions = h("div", "modal-actions");
    var keepGoing = makeButton("Seguir respondiendo", "btn btn-outline", function () {
      closeFinishDialog();
    });
    var finishNow = makeButton("Finalizar ahora", "btn btn-primary", function () {
      finishCurrent(Engine.isSessionExpired(state.session, Date.now()));
    });
    append(actions, keepGoing, finishNow);
    append(card, title, intro, stats, warning, actions);
    finishDialog.appendChild(card);
  }

  function openFinishDialog() {
    if (!state.session || state.finishing) {
      return;
    }
    state.lastDialogFocus = document.activeElement;
    buildFinishDialog();
    if (typeof finishDialog.showModal === "function") {
      if (!finishDialog.open) {
        finishDialog.showModal();
      }
    } else {
      finishDialog.setAttribute("open", "");
      finishDialog.classList.add("is-fallback");
      state.fallbackBackdrop = h("div", "modal-backdrop-fallback");
      document.body.appendChild(state.fallbackBackdrop);
      var firstButton = finishDialog.querySelector("button");
      focusElement(firstButton);
    }
  }

  function closeFinishDialog() {
    if (!finishDialog) {
      return;
    }
    if (typeof finishDialog.close === "function" && finishDialog.open) {
      finishDialog.close();
    } else {
      finishDialog.removeAttribute("open");
    }
    finishDialog.classList.remove("is-fallback");
    if (state.fallbackBackdrop) {
      state.fallbackBackdrop.remove();
      state.fallbackBackdrop = null;
    }
    if (state.lastDialogFocus && document.contains(state.lastDialogFocus)) {
      focusElement(state.lastDialogFocus);
    }
  }

  function finishCurrent(timeExpired) {
    if (!state.session || state.finishing) {
      return;
    }
    state.finishing = true;
    clearQuizTimer();
    closeFinishDialog();
    try {
      Engine.finishSession(state.session, Date.now(), timeExpired === true);
      Storage.saveSession(state.session);
      state.storedSession = state.session;
      renderResults();
      scrollToTop();
    } catch (error) {
      showError(error);
    } finally {
      state.finishing = false;
    }
  }

  /* ───────────────────────── Results ───────────────────────── */

  function thresholdMessage(percent) {
    if (percent >= 90) {
      return { title: "¡Excelente!", detail: "Dominas esta categoría. Sigue practicando para mantener el ritmo." };
    }
    if (percent >= 70) {
      return { title: "¡Muy bien!", detail: "Vas por buen camino. Revisa las preguntas que fallaste." };
    }
    if (percent >= 50) {
      return { title: "¡Buen trabajo!", detail: "Ya tienes una base. Lee las explicaciones y vuelve a intentarlo." };
    }
    return { title: "¡Sigue practicando!", detail: "Cada intento enseña algo. Revisa las explicaciones y prueba otra vez." };
  }

  function buildScoreRing(percent) {
    var wrapper = h("div", "score-ring");
    wrapper.setAttribute("role", "img");
    wrapper.setAttribute("aria-label", "Puntuación: " + percent + " por ciento");
    var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 120 120");
    svg.setAttribute("aria-hidden", "true");
    var background = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    background.setAttribute("class", "ring-bg");
    background.setAttribute("cx", "60");
    background.setAttribute("cy", "60");
    background.setAttribute("r", "52");
    var value = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    value.setAttribute("class", "ring-value");
    value.setAttribute("cx", "60");
    value.setAttribute("cy", "60");
    value.setAttribute("r", "52");
    var circumference = 2 * Math.PI * 52;
    value.setAttribute("stroke-dasharray", circumference.toFixed(2));
    value.setAttribute("stroke-dashoffset", (circumference * (1 - percent / 100)).toFixed(2));
    append(svg, background, value);
    var center = h("div", "score-center");
    append(center, h("strong", "score-percent", percent + "%"), h("span", "score-word", "logrado"));
    append(wrapper, svg, center);
    return wrapper;
  }

  function buildReviewCard(session, question, index) {
    var status = getQuestionStatus(session, question);
    var statusInfo = {
      correct: { icon: "✅", label: "Correcta" },
      incorrect: { icon: "❌", label: "Incorrecta" },
      unanswered: { icon: "➖", label: "Sin responder" }
    }[status];
    var card = h("article", "card review-card");
    card.dataset.status = status;
    card.setAttribute("aria-label", "Pregunta " + (index + 1) + ": " + statusInfo.label);

    var top = h("div", "review-top");
    var statusBadge = h("span", "review-status is-" + status);
    var statusIcon = h("span", "", statusInfo.icon);
    statusIcon.setAttribute("aria-hidden", "true");
    append(statusBadge, statusIcon, h("span", "", statusInfo.label));
    var number = h("span", "review-number", "Pregunta " + (index + 1) + " de " + session.questions.length);
    append(top, statusBadge, number);

    var title = h("h3", "", question.title);
    var prompt = h("p", "prompt", question.prompt);
    append(card, top, title, prompt);
    if (question.visual) {
      card.appendChild(h("pre", "question-visual", question.visual));
    }
    var media = buildMedia(question);
    if (media) {
      card.appendChild(media);
    }

    var selected = Array.isArray(session.answers[question.id]) ? session.answers[question.id] : [];
    var list = h("ul", "review-options");
    question.options.forEach(function (option, optionIndex) {
      var isCorrect = option.correct === true;
      var isSelected = selected.indexOf(optionIndex) !== -1;
      var item = h("li", "review-option");
      if (isCorrect) {
        item.classList.add("is-correct");
      }
      if (isSelected && !isCorrect) {
        item.classList.add("is-wrong");
      }
      var letter = h("span", "review-letter", String.fromCharCode(65 + optionIndex));
      letter.setAttribute("aria-hidden", "true");
      var text = h("span", "review-option-text", option.text);
      append(item, letter, text);
      var tagText = "";
      if (isCorrect && isSelected) {
        tagText = "✓ Tu respuesta · Correcta";
      } else if (isCorrect) {
        tagText = "✓ Correcta";
      } else if (isSelected) {
        tagText = "✗ Tu respuesta";
      }
      if (tagText) {
        var tag = h("span", "review-tag", tagText);
        item.appendChild(tag);
      }
      list.appendChild(item);
    });
    card.appendChild(list);

    if (status === "unanswered") {
      var unansweredNote = h("p", "field-hint", "No elegiste ninguna opción en esta pregunta.");
      card.appendChild(unansweredNote);
    }

    var explanation = h("div", "explanation");
    append(explanation, h("h4", "", "¿Por qué?"), h("p", "", question.explanation));
    card.appendChild(explanation);

    if (question.source) {
      card.appendChild(h("p", "source-line", "Fuente: " + question.source));
    }
    return card;
  }

  function applyReviewFilter(filter) {
    state.reviewFilter = filter;
    state.reviewFilterButtons.forEach(function (button) {
      var active = button.dataset.filter === filter;
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
    var cards = main.querySelectorAll(".review-card");
    for (var i = 0; i < cards.length; i += 1) {
      var card = cards[i];
      var hide = filter !== "all" && card.dataset.status !== filter;
      card.classList.toggle("is-hidden", hide);
    }
  }

  function renderResults() {
    clearQuizTimer();
    state.view = "results";
    state.finishing = false;
    state.errorShown = false;
    if (!state.session) {
      renderHome({ focusTitle: true });
      return;
    }
    var session = state.session;
    if (!session.finishedAt) {
      Engine.finishSession(session, Date.now(), Engine.isSessionExpired(session, Date.now()));
      Storage.saveSession(session);
    }
    session.result = Engine.scoreSession(session);
    var result = session.result;
    var category = categoryById(session.categoryId) || {
      name: "Categoría",
      emoji: "",
      grades: "",
      color: "#6d2e8f",
      soft: "#f1e7f7"
    };
    var message = thresholdMessage(result.percent);
    var usedSeconds = getUsedSeconds(session);
    document.title = "Resultados · " + category.name + " · Bebras Cuba";
    main.className = "container";
    main.replaceChildren();

    var view = h("div", "results-view");
    var hero = h("section", "card results-hero");
    hero.setAttribute("aria-labelledby", "view-title");
    var ring = buildScoreRing(result.percent);
    var summary = h("div", "results-summary");
    var eyebrow = h("p", "results-eyebrow", "Resultados · " + category.name);
    var title = h("h1", "", message.title);
    title.id = "view-title";
    title.tabIndex = -1;
    var categoryLine = h("p", "result-message", category.emoji + " " + category.name + " · " + category.grades);
    var messageLine = h("p", "result-message", message.detail);
    var stats = h("dl", "result-stats");
    var statsData = [
      { label: "Correctas", value: result.correct + " de " + result.total },
      { label: "Respondidas", value: result.answered + " de " + result.total },
      { label: "Tiempo usado", value: Engine.formatDuration(usedSeconds) }
    ];
    statsData.forEach(function (item) {
      var block = h("div");
      append(block, h("dt", "", item.label), h("dd", "", item.value));
      stats.appendChild(block);
    });
    var actions = h("div", "result-actions");
    var reviewButton = makeButton("Revisar respuestas", "btn btn-primary", function () {
      var review = document.getElementById("review");
      if (review) {
        review.scrollIntoView({
          block: "start",
          behavior: prefersReducedMotion() ? "auto" : "smooth"
        });
        var heading = review.querySelector("h2");
        focusElement(heading);
      }
    });
    reviewButton.id = "review-button";
    var newButton = makeButton("Nueva simulación", "btn btn-outline", function () {
      Storage.clearSession();
      state.session = null;
      state.storedSession = null;
      state.notice = "";
      state.reviewFilter = "all";
      renderHome({ focusTitle: true });
      scrollToTop();
    });
    var printButton = makeButton("Imprimir resultados", "btn btn-ghost", function () {
      window.print();
    });
    append(actions, reviewButton, newButton, printButton);
    append(summary, eyebrow, title, categoryLine, messageLine, stats, actions);
    append(hero, ring, summary);
    view.appendChild(hero);

    if (session.timeExpired) {
      var notice = h("div", "timeout-notice");
      notice.setAttribute("role", "status");
      var icon = h("span", "", "⏰");
      icon.setAttribute("aria-hidden", "true");
      append(
        notice,
        icon,
        h("p", "", "El tiempo terminó. La simulación se envió automáticamente. Tus respuestas quedaron guardadas.")
      );
      view.appendChild(notice);
    }

    var review = h("section", "review-section");
    review.id = "review";
    review.setAttribute("aria-labelledby", "review-title");
    var reviewHeading = h("div", "review-heading");
    var reviewTitle = h("h2", "", "Revisión de respuestas");
    reviewTitle.id = "review-title";
    reviewTitle.tabIndex = -1;
    append(
      reviewHeading,
      reviewTitle,
      h("p", "", "Consulta cada pregunta, la respuesta correcta y una explicación breve.")
    );
    review.appendChild(reviewHeading);

    var filters = h("div", "review-filters");
    filters.setAttribute("role", "group");
    filters.setAttribute("aria-label", "Filtrar preguntas por resultado");
    var incorrectCount = result.answered - result.correct;
    var filterData = [
      { id: "all", label: "Todas", count: result.total },
      { id: "correct", label: "Correctas", count: result.correct },
      { id: "incorrect", label: "Incorrectas", count: incorrectCount },
      { id: "unanswered", label: "Sin responder", count: result.unanswered }
    ];
    state.reviewFilterButtons = [];
    filterData.forEach(function (item) {
      var button = makeButton(item.label + " (" + item.count + ")", "filter-btn", function () {
        applyReviewFilter(item.id);
      });
      button.dataset.filter = item.id;
      button.setAttribute("aria-pressed", item.id === state.reviewFilter ? "true" : "false");
      state.reviewFilterButtons.push(button);
      filters.appendChild(button);
    });
    review.appendChild(filters);

    var list = h("div", "review-list");
    session.questions.forEach(function (question, index) {
      list.appendChild(buildReviewCard(session, question, index));
    });
    review.appendChild(list);
    view.appendChild(review);
    main.appendChild(view);
    applyReviewFilter(state.reviewFilter);
    focusElement(document.getElementById("view-title"));
  }

  /* ───────────────────────── Error ───────────────────────── */

  function showError(error) {
    if (state.errorShown) {
      console.error(error);
      return;
    }
    state.errorShown = true;
    console.error("[Bebras] Error inesperado:", error);
    clearQuizTimer();
    closeFinishDialog();
    state.view = "error";
    main.className = "container";
    main.replaceChildren();
    var card = h("section", "card error-card");
    var emoji = h("span", "error-emoji", "🦫");
    emoji.setAttribute("aria-hidden", "true");
    var title = h("h1", "", "Algo salió mal");
    title.id = "view-title";
    title.tabIndex = -1;
    var copy = h(
      "p",
      "",
      "No pudimos completar esta acción. Tus datos guardados siguen en este navegador. Vuelve al inicio e inténtalo de nuevo."
    );
    var button = makeButton("Volver al inicio", "btn btn-primary", function () {
      state.errorShown = false;
      state.session = null;
      renderHome({ focusTitle: true });
    });
    append(card, emoji, title, copy, button);
    main.appendChild(card);
    focusElement(title);
  }

  /* ───────────────────────── Application bootstrap ───────────────────────── */

  function addManifestLink() {
    /* The manifest is only linked over HTTP(S): on file:// the browser
       blocks it with CORS and it adds nothing to installation. */
    if (location.protocol !== "http:" && location.protocol !== "https:") {
      return;
    }
    if (document.querySelector('link[rel="manifest"]')) {
      return;
    }
    var link = document.createElement("link");
    link.rel = "manifest";
    link.href = "manifest.webmanifest";
    document.head.appendChild(link);
  }

  function registerServiceWorker() {
    if (location.protocol !== "http:" && location.protocol !== "https:") {
      return;
    }
    if (!("serviceWorker" in navigator)) {
      return;
    }
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").catch(function (error) {
        console.warn("[Bebras] No se pudo registrar el service worker:", error);
      });
    });
  }

  function init() {
    if (!main) {
      return;
    }
    if (!Engine || !Storage) {
      showError(new Error("Faltan componentes del simulador."));
      return;
    }
    try {
      var source = Array.isArray(window.BEBRAS_QUESTIONS) ? window.BEBRAS_QUESTIONS : [];
      var local = Storage.getCustomQuestions();
      state.bank = Engine.getValidQuestions(Engine.mergeQuestions(source, local), CATEGORIES);
      state.storedSession = readStoredSession();
      renderHome();
      addManifestLink();
      registerServiceWorker();

      if (finishDialog) {
        finishDialog.addEventListener("click", function (event) {
          if (event.target === finishDialog) {
            closeFinishDialog();
          }
        });
        finishDialog.addEventListener("close", function () {
          finishDialog.classList.remove("is-fallback");
          if (state.fallbackBackdrop) {
            state.fallbackBackdrop.remove();
            state.fallbackBackdrop = null;
          }
        });
      }

      window.addEventListener("unhandledrejection", function (event) {
        if (event && event.reason) {
          showError(event.reason);
        }
      });
    } catch (error) {
      showError(error);
    }
  }

  init();
})();

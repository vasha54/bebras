/* Local question bank editor. It uses the same validation engine as the
   simulator and never inserts question data with innerHTML. */
(function () {
  "use strict";

  var Engine = window.BebrasEngine;
  var Storage = window.BebrasStorage;
  var CATEGORIES = Array.isArray(window.BEBRAS_CATEGORIES) ? window.BEBRAS_CATEGORIES : [];
  var form = document.getElementById("question-form");
  var formPanel = document.getElementById("form-panel");
  var formTitle = document.getElementById("form-title");
  var submitButton = document.getElementById("submit-button");
  var cancelButton = document.getElementById("cancel-edit");
  var resetButton = document.getElementById("reset-form");
  var formMessage = document.getElementById("form-message");
  var localMessage = document.getElementById("local-message");
  var importMessage = document.getElementById("import-message");
  var exportMessage = document.getElementById("export-message");
  var fieldTitle = document.getElementById("field-title");
  var fieldPrompt = document.getElementById("field-prompt");
  var fieldVisual = document.getElementById("field-visual");
  var fieldExplanation = document.getElementById("field-explanation");
  var fieldSource = document.getElementById("field-source");
  var fieldType = document.getElementById("field-type");
  var fieldDifficulty = document.getElementById("field-difficulty");
  var fieldShuffle = document.getElementById("field-shuffle");
  var mediaType = document.getElementById("media-type");
  var mediaSrc = document.getElementById("media-src");
  var mediaAlt = document.getElementById("media-alt");
  var mediaSrcWrap = document.getElementById("media-src-wrap");
  var mediaAltWrap = document.getElementById("media-alt-wrap");
  var categoriesWrap = document.getElementById("categories-wrap");
  var categoryCheckboxes = document.getElementById("category-checkboxes");
  var optionsList = document.getElementById("options-list");
  var addOptionButton = document.getElementById("add-option");
  var correctHint = document.getElementById("correct-hint");
  var localList = document.getElementById("local-list");
  var localCount = document.getElementById("local-count");
  var localSearch = document.getElementById("local-search");
  var localFilter = document.getElementById("local-filter");
  var deleteAllButton = document.getElementById("delete-all");
  var exportJsButton = document.getElementById("export-js");
  var exportJsonButton = document.getElementById("export-json");
  var copyJsButton = document.getElementById("copy-js");
  var importFile = document.getElementById("import-file");
  var bankSummary = document.getElementById("bank-summary");
  var bankTotal = document.getElementById("bank-total");

  var state = {
    editingId: null,
    local: [],
    optionRows: [],
    invalidLocalCount: 0,
    summaryBank: [],
    lastInvalid: null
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
      if (arguments[i]) {
        parent.appendChild(arguments[i]);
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

  function focusInvalid(node) {
    if (!node) {
      return;
    }
    try {
      node.focus();
    } catch (error) {
      /* Ignore. */
    }
    if (typeof node.scrollIntoView === "function") {
      var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      try {
        node.scrollIntoView({ block: "center", behavior: reduced ? "auto" : "smooth" });
      } catch (error) {
        /* Ignore. */
      }
    }
  }

  function categoryById(id) {
    for (var i = 0; i < CATEGORIES.length; i += 1) {
      if (CATEGORIES[i].id === id) {
        return CATEGORIES[i];
      }
    }
    return null;
  }

  function setCategoryVars(node, category) {
    if (node && category) {
      node.style.setProperty("--cat", category.color);
      node.style.setProperty("--cat-soft", category.soft);
    }
  }

  function plural(count, singular, pluralForm) {
    return count === 1 ? "1 " + singular : count + " " + pluralForm;
  }

  function fillMessage(node, kind, title, items) {
    if (!node) {
      return;
    }
    node.hidden = false;
    node.className = "form-message" + (kind === "error" ? " is-error" : kind === "success" ? " is-success" : "");
    node.setAttribute("role", kind === "error" ? "alert" : "status");
    node.replaceChildren();
    node.appendChild(h("p", "", title));
    if (Array.isArray(items) && items.length > 0) {
      var list = h("ul");
      items.forEach(function (item) {
        list.appendChild(h("li", "", item));
      });
      node.appendChild(list);
    }
  }

  function clearMessage(node) {
    if (!node) {
      return;
    }
    node.hidden = true;
    node.className = "form-message";
    node.removeAttribute("role");
    node.replaceChildren();
  }

  function limitMessages(items, max) {
    if (items.length <= max) {
      return items;
    }
    return items.slice(0, max).concat("… y " + (items.length - max) + " error(es) más.");
  }

  function buildCategoryCheckboxes() {
    categoryCheckboxes.replaceChildren();
    CATEGORIES.forEach(function (category) {
      var label = h("label", "check-card");
      label.setAttribute("title", category.grades);
      var input = document.createElement("input");
      input.type = "checkbox";
      input.name = "categories";
      input.value = category.id;
      input.id = "cat-" + category.id;
      var text = h("span", "", category.emoji + " " + category.name);
      append(label, input, text);
      categoryCheckboxes.appendChild(label);
    });
  }

  function buildLocalFilter() {
    CATEGORIES.forEach(function (category) {
      var option = h("option", "", category.emoji + " " + category.name);
      option.value = category.id;
      localFilter.appendChild(option);
    });
  }

  function setOptionHint() {
    correctHint.textContent = fieldType.value === "multiple"
      ? "Marca al menos dos opciones como correctas."
      : "Marca una opción como correcta.";
  }

  function updateOptionRows() {
    state.optionRows.forEach(function (row, index) {
      var letter = String.fromCharCode(65 + index);
      row.letter.textContent = letter;
      row.input.setAttribute("aria-label", "Texto de la opción " + letter);
      row.correctInput.setAttribute("aria-label", "Marcar la opción " + letter + " como correcta");
      row.removeButton.setAttribute("aria-label", "Eliminar la opción " + letter);
      row.removeButton.disabled = state.optionRows.length <= 2;
    });
    addOptionButton.disabled = state.optionRows.length >= 6;
    setOptionHint();
  }

  function addOptionRow(text, correct, focus) {
    if (state.optionRows.length >= 6) {
      return null;
    }
    var row = h("div", "option-editor-row");
    var letter = h("span", "option-letter-editor", "A");
    var input = document.createElement("input");
    input.type = "text";
    input.autocomplete = "off";
    input.placeholder = "Texto de la opción";
    input.value = text || "";

    var correctLabel = h("label", "option-correct");
    var correctInput = document.createElement("input");
    correctInput.type = fieldType.value === "multiple" ? "checkbox" : "radio";
    correctInput.name = "option-correct";
    correctInput.checked = Boolean(correct);
    append(correctLabel, correctInput, h("span", "", "Correcta"));

    var removeButton = makeButton("Quitar", "option-remove", function () {
      removeOptionRow(row);
    });

    row.letter = letter;
    row.input = input;
    row.correctInput = correctInput;
    row.correctLabel = correctLabel;
    row.removeButton = removeButton;
    append(row, letter, input, correctLabel, removeButton);
    optionsList.appendChild(row);
    state.optionRows.push(row);
    updateOptionRows();
    if (focus) {
      focusElement(input);
    }
    return row;
  }

  function removeOptionRow(row) {
    var index = state.optionRows.indexOf(row);
    if (index === -1 || state.optionRows.length <= 2) {
      return;
    }
    row.remove();
    state.optionRows.splice(index, 1);
    updateOptionRows();
    var nextIndex = Math.min(index, state.optionRows.length - 1);
    if (state.optionRows[nextIndex]) {
      focusElement(state.optionRows[nextIndex].input);
    }
  }

  function rebuildOptionsForType() {
    var snapshot = state.optionRows.map(function (row) {
      return {
        text: row.input.value,
        correct: row.correctInput.checked
      };
    });
    var firstCorrect = -1;
    if (fieldType.value === "single") {
      snapshot.forEach(function (item, index) {
        if (firstCorrect === -1 && item.correct) {
          firstCorrect = index;
        }
      });
    }
    state.optionRows = [];
    optionsList.replaceChildren();
    snapshot.forEach(function (item, index) {
      var correct = fieldType.value === "single" ? index === firstCorrect : item.correct;
      addOptionRow(item.text, correct, false);
    });
    updateOptionRows();
  }

  function updateMediaFields() {
    var type = mediaType.value;
    mediaSrcWrap.hidden = type === "none";
    mediaAltWrap.hidden = type !== "image";
    if (type === "none") {
      clearFieldError("media-src-wrap", "error-media");
      clearFieldError("media-alt-wrap", "error-media-alt");
    } else if (type === "pdf") {
      clearFieldError("media-alt-wrap", "error-media-alt");
    }
  }

  function clearFieldError(wrapperId, errorId) {
    var wrapper = document.getElementById(wrapperId);
    var error = document.getElementById(errorId);
    if (wrapper) {
      wrapper.classList.remove("has-error");
    }
    if (error) {
      error.textContent = "";
      error.hidden = true;
    }
  }

  function clearErrors() {
    var errors = document.querySelectorAll(".field-error");
    for (var i = 0; i < errors.length; i += 1) {
      errors[i].textContent = "";
      errors[i].hidden = true;
    }
    var fields = document.querySelectorAll(".has-error");
    for (var j = 0; j < fields.length; j += 1) {
      fields[j].classList.remove("has-error");
    }
    clearMessage(formMessage);
  }

  function resetForm() {
    state.editingId = null;
    form.reset();
    var boxes = categoryCheckboxes.querySelectorAll('input[type="checkbox"]');
    for (var i = 0; i < boxes.length; i += 1) {
      boxes[i].checked = false;
    }
    fieldType.value = "single";
    fieldDifficulty.value = "1";
    mediaType.value = "none";
    fieldShuffle.checked = true;
    state.optionRows = [];
    optionsList.replaceChildren();
    addOptionRow("", false, false);
    addOptionRow("", false, false);
    updateMediaFields();
    updateOptionRows();
    formTitle.textContent = "Agregar una pregunta";
    submitButton.textContent = "Guardar pregunta";
    cancelButton.hidden = true;
    clearErrors();
  }

  function loadQuestionForEdit(question) {
    resetForm();
    state.editingId = question.id;
    formTitle.textContent = "Editar pregunta";
    submitButton.textContent = "Actualizar pregunta";
    cancelButton.hidden = false;

    fieldTitle.value = question.title;
    fieldPrompt.value = question.prompt;
    fieldVisual.value = question.visual || "";
    fieldExplanation.value = question.explanation;
    fieldSource.value = question.source || "";
    fieldType.value = question.type;
    fieldDifficulty.value = String(question.difficulty);
    fieldShuffle.checked = question.shuffleOptions !== false;

    mediaType.value = question.media ? question.media.type : "none";
    mediaSrc.value = question.media ? question.media.src : "";
    mediaAlt.value = question.media ? question.media.alt || "" : "";
    updateMediaFields();

    question.categories.forEach(function (categoryId) {
      var checkbox = document.getElementById("cat-" + categoryId);
      if (checkbox) {
        checkbox.checked = true;
      }
    });

    state.optionRows = [];
    optionsList.replaceChildren();
    question.options.forEach(function (option) {
      addOptionRow(option.text, option.correct, false);
    });
    updateOptionRows();
    clearErrors();
    fillMessage(formMessage, "info", "Estás editando «" + question.title + "». Cambia lo que necesites y pulsa «Actualizar pregunta».");
    if (formPanel) {
      try {
        formPanel.scrollIntoView({ block: "start", behavior: "smooth" });
      } catch (error) {
        /* Ignore. */
      }
    }
    focusElement(fieldTitle);
  }

  function generateId() {
    var used = new Set();
    state.local.forEach(function (question) {
      used.add(question.id);
    });
    var fileQuestions = Array.isArray(window.BEBRAS_QUESTIONS) ? window.BEBRAS_QUESTIONS : [];
    fileQuestions.forEach(function (question) {
      if (question && question.id) {
        used.add(String(question.id).trim());
      }
    });
    var id = "";
    do {
      id = "local-" + Date.now().toString(36) + "-" + Math.floor(Engine.random() * 1679616).toString(36);
    } while (used.has(id));
    return id;
  }

  function buildQuestion() {
    var selectedCategories = [];
    var boxes = categoryCheckboxes.querySelectorAll('input[type="checkbox"]:checked');
    for (var i = 0; i < boxes.length; i += 1) {
      selectedCategories.push(boxes[i].value);
    }
    var options = state.optionRows.map(function (row) {
      return {
        text: row.input.value,
        correct: row.correctInput.checked
      };
    });
    var question = {
      id: state.editingId || generateId(),
      categories: selectedCategories,
      difficulty: Number(fieldDifficulty.value),
      title: fieldTitle.value,
      prompt: fieldPrompt.value,
      type: fieldType.value,
      options: options,
      explanation: fieldExplanation.value,
      shuffleOptions: fieldShuffle.checked
    };
    var visual = fieldVisual.value.trim();
    if (visual !== "") {
      question.visual = visual;
    }
    var source = fieldSource.value.trim();
    if (source !== "") {
      question.source = source;
    }
    if (mediaType.value !== "none") {
      question.media = {
        type: mediaType.value,
        src: mediaSrc.value,
        alt: mediaAlt.value
      };
    }
    return question;
  }

  function validateForm() {
    clearErrors();
    var errors = [];
    var firstInvalid = null;

    function fail(wrapperId, errorId, message, focusNode) {
      if (errors.indexOf(message) === -1) {
        errors.push(message);
      }
      var wrapper = document.getElementById(wrapperId);
      var error = document.getElementById(errorId);
      if (wrapper) {
        wrapper.classList.add("has-error");
      }
      if (error && error.hidden) {
        error.textContent = message;
        error.hidden = false;
      }
      if (!firstInvalid && focusNode) {
        firstInvalid = focusNode;
      }
    }

    var categoryBoxes = categoryCheckboxes.querySelectorAll('input[type="checkbox"]');
    var checkedCategories = categoryCheckboxes.querySelectorAll('input[type="checkbox"]:checked');
    if (checkedCategories.length === 0) {
      fail("categories-wrap", "error-categories", "Elige al menos una categoría.", categoryBoxes[0]);
    }

    if (fieldTitle.value.trim() === "") {
      fail("field-title-wrap", "error-title", "Escribe un título.", fieldTitle);
    }
    if (fieldPrompt.value.trim() === "") {
      fail("field-prompt-wrap", "error-prompt", "Escribe el enunciado.", fieldPrompt);
    }
    if (fieldExplanation.value.trim() === "") {
      fail("field-explanation-wrap", "error-explanation", "Escribe una explicación.", fieldExplanation);
    }

    if (state.optionRows.length < 2 || state.optionRows.length > 6) {
      fail(
        "options-wrap",
        "error-options",
        "Debes tener entre 2 y 6 opciones.",
        state.optionRows[0] ? state.optionRows[0].input : addOptionButton
      );
    }

    var seenTexts = {};
    var correctCount = 0;
    var firstCorrectInput = null;
    state.optionRows.forEach(function (row, index) {
      var letter = String.fromCharCode(65 + index);
      var text = row.input.value.trim();
      if (text === "") {
        fail("options-wrap", "error-options", "Completa el texto de la opción " + letter + ".", row.input);
      } else {
        var key = text.toLocaleLowerCase("es");
        if (seenTexts[key]) {
          fail("options-wrap", "error-options", "La opción «" + text + "» está repetida.", row.input);
        }
        seenTexts[key] = true;
      }
      if (row.correctInput.checked) {
        correctCount += 1;
        if (!firstCorrectInput) {
          firstCorrectInput = row.correctInput;
        }
      }
    });

    if (fieldType.value === "single" && correctCount !== 1) {
      fail(
        "options-wrap",
        "error-options",
        "Marca exactamente una opción como correcta.",
        firstCorrectInput || (state.optionRows[0] ? state.optionRows[0].input : addOptionButton)
      );
    }
    if (fieldType.value === "multiple" && correctCount < 2) {
      fail(
        "options-wrap",
        "error-options",
        "Marca al menos dos opciones como correctas.",
        firstCorrectInput || (state.optionRows[0] ? state.optionRows[0].input : addOptionButton)
      );
    }

    if (mediaType.value !== "none") {
      var src = mediaSrc.value.trim();
      if (src === "") {
        fail("media-src-wrap", "error-media", "Escribe la ruta del archivo o la URL del medio.", mediaSrc);
      } else if (/^\s*(javascript|vbscript|data):/i.test(src)) {
        fail("media-src-wrap", "error-media", "La ruta del medio no puede usar javascript:, vbscript: ni data:.", mediaSrc);
      }
      if (mediaType.value === "image" && mediaAlt.value.trim() === "") {
        fail("media-alt-wrap", "error-media-alt", "Escribe el texto alternativo de la imagen.", mediaAlt);
      }
    }

    var raw = buildQuestion();
    var engineErrors = Engine.validateQuestion(raw, CATEGORIES);
    engineErrors.forEach(function (message) {
      if (errors.indexOf(message) === -1) {
        errors.push(message);
      }
    });

    if (errors.length > 0) {
      fillMessage(formMessage, "error", "Revisa los campos marcados antes de guardar:", errors);
      focusInvalid(firstInvalid || fieldTitle);
      return { valid: false, raw: raw };
    }

    clearMessage(formMessage);
    return { valid: true, raw: raw };
  }

  function saveQuestion() {
    var validation = validateForm();
    if (!validation.valid) {
      return;
    }
    var question = Engine.normalizeQuestion(validation.raw);
    var wasEditing = Boolean(state.editingId);
    var index = -1;
    for (var i = 0; i < state.local.length; i += 1) {
      if (state.local[i].id === question.id) {
        index = i;
        break;
      }
    }
    if (index >= 0) {
      state.local[index] = question;
    } else {
      state.local.push(question);
    }
    var saved = Storage.saveCustomQuestions(state.local);
    resetForm();
    renderLocalList();
    if (saved) {
      fillMessage(
        formMessage,
        "success",
        wasEditing
          ? "Pregunta actualizada. Ya está disponible en el simulador de este navegador."
          : "Pregunta guardada. Ya está disponible en el simulador de este navegador."
      );
    } else {
      fillMessage(
        formMessage,
        "error",
        "La pregunta quedó en la lista, pero el navegador no permitió guardarla de forma permanente en este equipo."
      );
    }
  }

  function deleteQuestion(question) {
    var confirmed = window.confirm(
      "¿Eliminar la pregunta «" + question.title + "»?\n\nEsta acción borra la copia guardada en este navegador."
    );
    if (!confirmed) {
      return;
    }
    state.local = state.local.filter(function (item) {
      return item.id !== question.id;
    });
    if (state.editingId === question.id) {
      resetForm();
    }
    var saved = Storage.saveCustomQuestions(state.local);
    renderLocalList();
    fillMessage(
      localMessage,
      saved ? "success" : "error",
      saved
        ? "Pregunta eliminada de este navegador."
        : "La pregunta se quitó de la lista, pero no se pudo actualizar el almacenamiento de forma permanente."
    );
  }

  function buildLocalItem(question) {
    var item = h("div", "local-item");
    var main = h("div", "local-item-main");
    var title = h("p", "local-title", question.title);
    var meta = h("div", "local-meta");

    question.categories.forEach(function (categoryId) {
      var category = categoryById(categoryId);
      if (category) {
        var badge = h("span", "badge", category.emoji + " " + category.name);
        setCategoryVars(badge, category);
        meta.appendChild(badge);
      }
    });
    var correctCount = question.options.filter(function (option) {
      return option.correct === true;
    }).length;
    meta.appendChild(h("span", "badge", question.type === "multiple" ? "Varias respuestas" : "Una respuesta"));
    meta.appendChild(h("span", "", "Dificultad " + question.difficulty));
    meta.appendChild(h("span", "", correctCount + " correcta" + (correctCount === 1 ? "" : "s")));
    meta.appendChild(h("span", "", "ID: " + question.id));
    append(main, title, meta);

    var actions = h("div", "local-actions");
    var editButton = makeButton("Editar", "btn btn-outline btn-sm", function () {
      loadQuestionForEdit(question);
    });
    var deleteButton = makeButton("Eliminar", "btn btn-danger btn-sm", function () {
      deleteQuestion(question);
    });
    append(actions, editButton, deleteButton);
    append(item, main, actions);
    return item;
  }

  function renderLocalList() {
    var query = localSearch.value.trim().toLocaleLowerCase("es");
    var selectedCategory = localFilter.value;
    var filtered = state.local.filter(function (question) {
      var matchesText = query === "" ||
        question.title.toLocaleLowerCase("es").indexOf(query) !== -1 ||
        question.id.toLocaleLowerCase("es").indexOf(query) !== -1;
      var matchesCategory = selectedCategory === "all" ||
        (Array.isArray(question.categories) && question.categories.indexOf(selectedCategory) !== -1);
      return matchesText && matchesCategory;
    });

    localList.replaceChildren();
    if (state.local.length === 0) {
      var empty = h("div", "empty-state");
      append(
        empty,
        h("p", "", "Todavía no has guardado preguntas en este navegador."),
        h("p", "", "Completa el formulario de arriba para crear la primera.")
      );
      localList.appendChild(empty);
    } else if (filtered.length === 0) {
      var noResults = h("div", "empty-state");
      append(noResults, h("p", "", "No hay preguntas locales que coincidan con la búsqueda o el filtro."));
      localList.appendChild(noResults);
    } else {
      filtered.forEach(function (question) {
        localList.appendChild(buildLocalItem(question));
      });
    }

    var countText = plural(state.local.length, "pregunta local", "preguntas locales");
    if (filtered.length !== state.local.length) {
      countText += " · Mostrando " + plural(filtered.length, "coincidencia", "coincidencias");
    }
    localCount.textContent = countText;

    var hasQuestions = state.local.length > 0;
    exportJsButton.disabled = !hasQuestions;
    exportJsonButton.disabled = !hasQuestions;
    copyJsButton.disabled = !hasQuestions;
    deleteAllButton.disabled = !hasQuestions;
  }

  function renderBankSummary() {
    bankSummary.replaceChildren();
    var total = 0;
    CATEGORIES.forEach(function (category) {
      var count = state.summaryBank.filter(function (question) {
        return question.categories.indexOf(category.id) !== -1;
      }).length;
      total += count;
      var item = h("li");
      append(
        item,
        h("strong", "", count),
        h("span", "", category.emoji + " " + category.name)
      );
      bankSummary.appendChild(item);
    });
    var totalItem = h("li");
    append(totalItem, h("strong", "", state.summaryBank.length), h("span", "", "Total en el banco cargado"));
    bankSummary.appendChild(totalItem);
    bankTotal.textContent = "Se cargaron " + plural(state.summaryBank.length, "pregunta válida", "preguntas válidas") + " del banco base y de los archivos publicados. Las categorías pueden sumar más que el total si una pregunta pertenece a varias.";
  }

  function updateExportButtons() {
    var hasQuestions = state.local.length > 0;
    exportJsButton.disabled = !hasQuestions;
    exportJsonButton.disabled = !hasQuestions;
    copyJsButton.disabled = !hasQuestions;
    deleteAllButton.disabled = !hasQuestions;
  }

  function validateLocalForExport() {
    var errors = [];
    state.local.forEach(function (question) {
      var questionErrors = Engine.validateQuestion(question, CATEGORIES);
      if (questionErrors.length > 0) {
        errors.push("«" + (question.id || "sin id") + "»: " + questionErrors.join(" "));
      }
    });
    return errors;
  }

  function canonicalCategories(categories) {
    var selected = Array.isArray(categories) ? categories.map(function (categoryId) {
      return String(categoryId).trim();
    }).filter(function (categoryId) {
      return categoryId !== "";
    }) : [];
    var ordered = [];
    CATEGORIES.forEach(function (category) {
      if (selected.indexOf(category.id) !== -1 && ordered.indexOf(category.id) === -1) {
        ordered.push(category.id);
      }
    });
    selected.forEach(function (categoryId) {
      if (ordered.indexOf(categoryId) === -1) {
        ordered.push(categoryId);
      }
    });
    return ordered;
  }

  function isAllCategories(categories) {
    var ordered = canonicalCategories(categories);
    if (ordered.length !== CATEGORIES.length) {
      return false;
    }
    for (var i = 0; i < CATEGORIES.length; i += 1) {
      if (ordered[i] !== CATEGORIES[i].id) {
        return false;
      }
    }
    return ordered.length > 0;
  }

  function publishFileName(categories) {
    if (isAllCategories(categories)) {
      return "all.js";
    }
    return canonicalCategories(categories).join("-") + ".js";
  }

  function withCanonicalCategories(question) {
    var copy = {};
    Object.keys(question).forEach(function (key) {
      copy[key] = question[key];
    });
    copy.categories = canonicalCategories(question.categories);
    return copy;
  }

  function groupLocalByPublishFile(list) {
    var groups = [];
    var groupByName = {};
    list.forEach(function (question) {
      var normalized = withCanonicalCategories(question);
      var fileName = publishFileName(normalized.categories);
      if (!Object.prototype.hasOwnProperty.call(groupByName, fileName)) {
        groupByName[fileName] = {
          fileName: fileName,
          categories: normalized.categories.slice(),
          questions: []
        };
        groups.push(groupByName[fileName]);
      }
      groupByName[fileName].questions.push(normalized);
    });
    groups.sort(function (a, b) {
      if (a.fileName === "all.js" && b.fileName !== "all.js") {
        return -1;
      }
      if (b.fileName === "all.js" && a.fileName !== "all.js") {
        return 1;
      }
      return a.fileName < b.fileName ? -1 : a.fileName > b.fileName ? 1 : 0;
    });
    return groups;
  }

  function buildPublishContent(list, categories) {
    var ordered = canonicalCategories(categories);
    var heading = isAllCategories(ordered)
      ? "/* Custom question bank generated by the Bebras Cuba editor for all categories. */"
      : "/* Custom question bank generated by the Bebras Cuba editor for categories: " + ordered.join(", ") + ". */";
    var payload = JSON.stringify(list, null, 2);
    var indented = payload.split("\n").map(function (line, index) {
      return index === 0 ? line : "  " + line;
    }).join("\n");
    return heading + "\n" +
      "(window.BEBRAS_QUESTIONS = window.BEBRAS_QUESTIONS || []).push(\n" +
      "  ..." + indented + "\n" +
      ");\n";
  }

  function downloadFile(filename, content, mimeType) {
    var blob = new Blob([content], { type: mimeType });
    var url = URL.createObjectURL(blob);
    var link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.style.display = "none";
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 1500);
  }

  function exportPublishFile() {
    if (state.local.length === 0) {
      fillMessage(exportMessage, "error", "No hay preguntas locales para exportar.");
      return;
    }
    var errors = validateLocalForExport();
    if (errors.length > 0) {
      fillMessage(exportMessage, "error", "No se exportaron los archivos porque hay preguntas locales inválidas:", limitMessages(errors, 10));
      return;
    }
    var groups = groupLocalByPublishFile(state.local);
    var names = [];
    groups.forEach(function (group) {
      downloadFile(
        group.fileName,
        buildPublishContent(group.questions, group.categories),
        "text/javascript;charset=utf-8"
      );
      names.push(group.fileName);
    });
    fillMessage(
      exportMessage,
      "success",
      "Se generaron " + plural(groups.length, "archivo", "archivos") + " (" + names.join(", ") + ") con " +
      plural(state.local.length, "pregunta", "preguntas") +
      ". Copia los archivos descargados en simulador/data/questions-custom/ y valida con node simulador/tools/validate-questions.js."
    );
  }

  function exportJsonCopy() {
    if (state.local.length === 0) {
      fillMessage(exportMessage, "error", "No hay preguntas locales para exportar.");
      return;
    }
    var errors = validateLocalForExport();
    if (errors.length > 0) {
      fillMessage(exportMessage, "error", "No se exportó la copia porque hay preguntas locales inválidas:", limitMessages(errors, 10));
      return;
    }
    downloadFile("preguntas-bebras.json", JSON.stringify(state.local, null, 2), "application/json;charset=utf-8");
    fillMessage(exportMessage, "success", "Copia de seguridad .json generada con " + plural(state.local.length, "pregunta", "preguntas") + ".");
  }

  function copyPublishCode() {
    if (state.local.length === 0) {
      fillMessage(exportMessage, "error", "No hay preguntas locales para copiar.");
      return;
    }
    var errors = validateLocalForExport();
    if (errors.length > 0) {
      fillMessage(exportMessage, "error", "No se copió el código porque hay preguntas locales inválidas:", limitMessages(errors, 10));
      return;
    }
    if (!navigator.clipboard || typeof navigator.clipboard.writeText !== "function") {
      fillMessage(exportMessage, "error", "Tu navegador no permite copiar automáticamente. Usa «Exportar para publicar (.js)».");
      return;
    }
    var groups = groupLocalByPublishFile(state.local);
    var combined = groups.map(function (group) {
      return buildPublishContent(group.questions, group.categories);
    }).join("\n");
    navigator.clipboard.writeText(combined).then(function () {
      fillMessage(exportMessage, "success", "Código copiado. Pégalo en el archivo o los archivos correspondientes de simulador/data/questions-custom/ y guarda los cambios.");
    }).catch(function () {
      fillMessage(exportMessage, "error", "No se pudo copiar al portapapeles. Usa «Exportar para publicar (.js)».");
    });
  }

  function importQuestionsFromText(text) {
    var parsed;
    try {
      parsed = JSON.parse(text);
    } catch (error) {
      fillMessage(importMessage, "error", "El archivo no contiene JSON válido. Revisa el archivo e inténtalo de nuevo.");
      return;
    }
    if (!Array.isArray(parsed)) {
      fillMessage(importMessage, "error", "El archivo debe contener una lista de preguntas (un arreglo JSON).");
      return;
    }

    var seenIds = new Set();
    var valid = [];
    var errors = [];
    var invalidCount = 0;

    parsed.forEach(function (item, index) {
      var label = item && typeof item === "object" && item.id
        ? "«" + String(item.id).trim() + "»"
        : "posición " + (index + 1);
      if (!item || typeof item !== "object" || Array.isArray(item)) {
        invalidCount += 1;
        errors.push(label + ": debe ser un objeto de pregunta.");
        return;
      }
      var id = Engine.normalizeText(item.id);
      if (seenIds.has(id)) {
        invalidCount += 1;
        errors.push(label + ": el id está repetido dentro del archivo.");
        return;
      }
      seenIds.add(id);
      var questionErrors = Engine.validateQuestion(item, CATEGORIES);
      if (questionErrors.length > 0) {
        invalidCount += 1;
        errors.push(label + ": " + questionErrors.join(" "));
        return;
      }
      valid.push(Engine.normalizeQuestion(item));
    });

    var existingIds = new Set(state.local.map(function (question) {
      return question.id;
    }));
    var newCount = 0;
    var updatedCount = 0;
    valid.forEach(function (question) {
      if (existingIds.has(question.id)) {
        updatedCount += 1;
      } else {
        newCount += 1;
      }
    });

    state.local = Engine.mergeQuestions(state.local, valid);
    var saved = Storage.saveCustomQuestions(state.local);
    localSearch.value = "";
    localFilter.value = "all";
    renderLocalList();

    var summary = newCount + " nueva" + (newCount === 1 ? "" : "s") + ", " +
      updatedCount + " actualizada" + (updatedCount === 1 ? "" : "s") + ", " +
      invalidCount + " inválida" + (invalidCount === 1 ? "" : "s") + ".";
    var title = "Importación terminada: " + summary;
    if (!saved) {
      title += " No se pudo guardar de forma permanente en este navegador.";
    }
    fillMessage(
      importMessage,
      invalidCount > 0 || !saved ? "error" : "success",
      title,
      invalidCount > 0 ? limitMessages(errors, 10) : []
    );
  }

  function handleImportFile(file) {
    if (!file) {
      return;
    }
    if (!/\.json$/i.test(file.name)) {
      fillMessage(importMessage, "error", "Selecciona un archivo con extensión .json.");
      importFile.value = "";
      return;
    }
    var reader = new FileReader();
    reader.onload = function () {
      importQuestionsFromText(String(reader.result || ""));
      importFile.value = "";
    };
    reader.onerror = function () {
      fillMessage(importMessage, "error", "No se pudo leer el archivo. Inténtalo de nuevo.");
      importFile.value = "";
    };
    reader.readAsText(file);
  }

  function deleteAllLocal() {
    if (state.local.length === 0) {
      return;
    }
    if (!window.confirm("¿Quieres borrar TODAS las preguntas locales de este navegador?")) {
      return;
    }
    if (!window.confirm("Esta acción no se puede deshacer. Las preguntas publicadas en el repositorio no se borran. ¿Confirmas?")) {
      return;
    }
    state.local = [];
    resetForm();
    var saved = Storage.saveCustomQuestions([]);
    renderLocalList();
    fillMessage(
      localMessage,
      saved ? "success" : "error",
      saved
        ? "Se borraron todas las preguntas locales."
        : "Se vació la lista en esta página, pero no se pudo actualizar el almacenamiento de forma permanente."
    );
  }

  function loadLocalQuestions() {
    var raw = Storage.getCustomQuestions();
    state.local = Engine.getValidQuestions(raw, CATEGORIES);
    state.invalidLocalCount = Math.max(0, raw.length - state.local.length);
  }

  function bindEvents() {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      saveQuestion();
    });

    cancelButton.addEventListener("click", function () {
      resetForm();
      fillMessage(formMessage, "success", "Edición cancelada. El formulario está listo para una pregunta nueva.");
      focusElement(fieldTitle);
    });

    resetButton.addEventListener("click", function () {
      resetForm();
      fillMessage(formMessage, "success", "Formulario limpio. Puedes empezar una pregunta nueva.");
      focusElement(fieldTitle);
    });

    addOptionButton.addEventListener("click", function () {
      addOptionRow("", false, true);
    });

    fieldType.addEventListener("change", rebuildOptionsForType);

    optionsList.addEventListener("change", function (event) {
      var target = event.target;
      if (!target || target.name !== "option-correct" || fieldType.value !== "single") {
        return;
      }
      state.optionRows.forEach(function (row) {
        if (row.correctInput !== target) {
          row.correctInput.checked = false;
        }
      });
    });

    mediaType.addEventListener("change", updateMediaFields);

    localSearch.addEventListener("input", renderLocalList);
    localFilter.addEventListener("change", renderLocalList);

    importFile.addEventListener("change", function () {
      handleImportFile(importFile.files && importFile.files[0]);
    });

    exportJsButton.addEventListener("click", exportPublishFile);
    exportJsonButton.addEventListener("click", exportJsonCopy);
    copyJsButton.addEventListener("click", copyPublishCode);
    deleteAllButton.addEventListener("click", deleteAllLocal);
  }

  function init() {
    if (!Engine || !Storage) {
      fillMessage(
        formMessage,
        "error",
        "No se pudieron cargar los componentes del editor. Recarga la página."
      );
      return;
    }
    buildCategoryCheckboxes();
    buildLocalFilter();
    loadLocalQuestions();
    state.summaryBank = Engine.getValidQuestions(
      Engine.mergeQuestions(Array.isArray(window.BEBRAS_QUESTIONS) ? window.BEBRAS_QUESTIONS : []),
      CATEGORIES
    );
    renderBankSummary();
    resetForm();
    renderLocalList();
    updateExportButtons();
    bindEvents();

    if (state.invalidLocalCount > 0) {
      fillMessage(
        localMessage,
        "error",
        "Se encontraron " + plural(state.invalidLocalCount, "pregunta local inválida", "preguntas locales inválidas") +
        " y no se pueden usar. Corrige el almacenamiento o bórralas para continuar."
      );
    }
  }

  try {
    init();
  } catch (error) {
    console.error("[Bebras] Error en el editor:", error);
    fillMessage(formMessage, "error", "No se pudo iniciar el editor. Recarga la página e inténtalo de nuevo.");
  }
})();

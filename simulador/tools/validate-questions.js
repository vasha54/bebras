#!/usr/bin/env node
/* Validate the simulator question bank.
   Usage: node simulador/tools/validate-questions.js
   Exits with code 1 when errors are found. */
"use strict";

var fs = require("fs");
var path = require("path");
var vm = require("vm");

var ROOT = path.resolve(__dirname, "..");
var Engine = require(path.join(ROOT, "js", "engine.js"));

var BUILT_IN_SOURCE = "Equipo Bebras Cuba · Pregunta de entrenamiento";

var EXPECTED_CATEGORIES = [
  { id: "superpeques", name: "SuperPeques", prefix: "sp" },
  { id: "peques", name: "Peques", prefix: "pq" },
  { id: "benjamin", name: "Benjamín", prefix: "bn" },
  { id: "cadetes", name: "Cadetes", prefix: "cd" },
  { id: "junior", name: "Junior", prefix: "jr" },
  { id: "senior", name: "Senior", prefix: "sn" }
];

var CUSTOM_DIR = "data/questions-custom";
var CANONICAL_CATEGORY_IDS = EXPECTED_CATEGORIES.map(function (category) {
  return category.id;
});

var TOPICS = {
  superpeques: [
    { name: "patrones y secuencias", pattern: /patrón|secuencia/i },
    { name: "conteo y números", pattern: /cuenta|cuántos|grupo|números|múltiplos/i },
    { name: "lógica visual y caminos", pattern: /figura|robot|camino|torre|bloques|grupo|rocas/i }
  ],
  peques: [
    { name: "patrones y secuencias", pattern: /secuencia|patrón/i },
    { name: "códigos y mensajes", pattern: /mensaje|letra|código|números/i },
    { name: "pasos, caminos y orden", pattern: /pasos|camino|orden|robot|proceso/i }
  ],
  benjamin: [
    { name: "sistema binario", pattern: /binario/i },
    { name: "cifrados y mensajes", pattern: /cifr|letra|mensaje|palabra/i },
    { name: "razonamiento lógico", pattern: /verdad|mentira|miente|lógico|interruptor|encendid/i }
  ],
  cadetes: [
    { name: "algoritmos", pattern: /algoritmo|burbuja|pasada|bucle|máquina|instrucci/i },
    { name: "grafos y rutas", pattern: /grafo|ruta|cost|caminos|flecha|nodo/i },
    { name: "lógica y deducción", pattern: /verdad|afirmaciones|lógica|deduc|deporte|color|miente/i }
  ],
  junior: [
    { name: "recursión", pattern: /recursi/i },
    { name: "eficiencia y búsqueda", pattern: /búsqueda|comparaciones|eficien|binaria|complejidad/i },
    { name: "estructuras de datos", pattern: /grafo|lista|arreglo|ciclo|nodo|estructura/i }
  ],
  senior: [
    { name: "complejidad", pattern: /complejidad|bucle|llamadas|iteraciones|O\(/i },
    { name: "invariantes", pattern: /invariante|suma|iteración/i },
    { name: "combinatoria y códigos", pattern: /combinatoria|cuántos números|cifras|dígito|potencias|código|prefijo/i }
  ]
};

var errors = [];
var warnings = [];

function fail(message) {
  errors.push(message);
}

function warn(message) {
  warnings.push(message);
}

function labelFor(question, index) {
  return question && Engine.normalizeText(question.id)
    ? "«" + Engine.normalizeText(question.id) + "»"
    : "posición " + (index + 1);
}

function loadScript(relativePath) {
  var sandbox = { window: {}, console: console };
  vm.createContext(sandbox);
  var code = fs.readFileSync(path.join(ROOT, relativePath), "utf8");
  vm.runInContext(code, sandbox, { filename: relativePath });
  return sandbox.window;
}

function loadCategories() {
  var windowObject = loadScript("data/categories.js");
  return windowObject.BEBRAS_CATEGORIES;
}

function loadQuestions(relativePath, categories) {
  var windowObject = loadScript(relativePath);
  var bank = windowObject.BEBRAS_QUESTIONS;
  if (!Array.isArray(bank)) {
    fail(relativePath + ": debe asignar un arreglo a window.BEBRAS_QUESTIONS.");
    return [];
  }
  return bank;
}

function listCustomFiles() {
  var directory = path.join(ROOT, CUSTOM_DIR);
  var entries;
  try {
    entries = fs.readdirSync(directory);
  } catch (error) {
    fail(CUSTOM_DIR + ": no se pudo leer el directorio (" + error.message + ").");
    return [];
  }
  var files = [];
  entries.forEach(function (name) {
    if (!/\.js$/i.test(name)) {
      return;
    }
    var fullPath = path.join(directory, name);
    try {
      if (!fs.statSync(fullPath).isFile()) {
        return;
      }
    } catch (error) {
      fail(CUSTOM_DIR + "/" + name + ": no se pudo leer el archivo (" + error.message + ").");
      return;
    }
    files.push(name);
  });
  files.sort();
  return files;
}

function customFileCategories(relativePath, name) {
  var base = name.replace(/\.js$/i, "");
  var ids = base === "all" ? CANONICAL_CATEGORY_IDS.slice() : base.split("-");
  var seen = new Set();
  var valid = true;
  ids.forEach(function (id) {
    if (CANONICAL_CATEGORY_IDS.indexOf(id) === -1) {
      fail(relativePath + ": el nombre del archivo contiene la categoría desconocida «" + id + "».");
      valid = false;
    } else if (seen.has(id)) {
      fail(relativePath + ": la categoría «" + id + "» está repetida en el nombre del archivo.");
      valid = false;
    }
    seen.add(id);
  });
  if (!valid) {
    return null;
  }
  var canonical = CANONICAL_CATEGORY_IDS.filter(function (id) {
    return seen.has(id);
  });
  if (ids.join("-") !== canonical.join("-")) {
    fail(relativePath + ": las categorías del nombre del archivo deben estar en orden canónico (" + canonical.join("-") + ".js).");
  }
  return canonical;
}

function checkCustomFileStructure(relativePath, name, bank) {
  var fileCategories = customFileCategories(relativePath, name);
  if (!fileCategories) {
    return;
  }
  var expected = new Set(fileCategories);
  bank.forEach(function (question, index) {
    if (!question || typeof question !== "object" || Array.isArray(question) || !Array.isArray(question.categories)) {
      return;
    }
    var actual = new Set();
    var hasEmptyCategory = false;
    question.categories.forEach(function (category) {
      var categoryId = Engine.normalizeText(category);
      if (categoryId === "") {
        hasEmptyCategory = true;
        return;
      }
      actual.add(categoryId);
    });
    if (hasEmptyCategory) {
      return;
    }
    var matches = actual.size === expected.size && fileCategories.every(function (id) {
      return actual.has(id);
    });
    if (!matches) {
      fail(
        relativePath + ", " + labelFor(question, index) +
        ": las categorías de la pregunta no coinciden con las del archivo (" +
        fileCategories.join(", ") + ")."
      );
    }
  });
}

function loadCustomQuestions() {
  var files = listCustomFiles();
  var questions = [];
  files.forEach(function (name) {
    var relativePath = CUSTOM_DIR + "/" + name;
    var windowObject;
    try {
      windowObject = loadScript(relativePath);
    } catch (error) {
      fail(relativePath + ": no se pudo cargar (" + error.message + ").");
      return;
    }
    var bank = windowObject.BEBRAS_QUESTIONS;
    if (!Array.isArray(bank)) {
      fail(relativePath + ": debe asignar un arreglo a window.BEBRAS_QUESTIONS.");
      return;
    }
    checkCustomFileStructure(relativePath, name, bank);
    bank.forEach(function (question, index) {
      questions.push({
        file: relativePath,
        index: index,
        question: question
      });
    });
  });
  return { files: files, questions: questions };
}

function checkCategories(categories) {
  if (!Array.isArray(categories)) {
    fail("data/categories.js: no se encontró window.BEBRAS_CATEGORIES.");
    return;
  }
  if (categories.length !== EXPECTED_CATEGORIES.length) {
    fail("Deben existir exactamente " + EXPECTED_CATEGORIES.length + " categorías; hay " + categories.length + ".");
  }

  var seen = new Set();
  categories.forEach(function (category, index) {
    if (!category || typeof category !== "object" || Array.isArray(category)) {
      fail("Categoría en la posición " + (index + 1) + ": debe ser un objeto.");
      return;
    }
    var id = Engine.normalizeText(category.id);
    if (id === "") {
      fail("Categoría en la posición " + (index + 1) + ": el id no puede estar vacío.");
      return;
    }
    if (seen.has(id)) {
      fail("La categoría «" + id + "» está repetida.");
    }
    seen.add(id);
    var expected = EXPECTED_CATEGORIES.find(function (item) {
      return item.id === id;
    });
    if (!expected) {
      fail("La categoría «" + id + "» no es una de las categorías esperadas.");
      return;
    }
    if (Engine.normalizeText(category.name) !== expected.name) {
      fail("La categoría «" + id + "» debe llamarse «" + expected.name + "».");
    }
    ["grades", "emoji", "color", "soft", "description"].forEach(function (field) {
      if (Engine.normalizeText(category[field]) === "") {
        fail("La categoría «" + id + "» no tiene " + field + ".");
      }
    });
  });

  EXPECTED_CATEGORIES.forEach(function (expected) {
    if (!seen.has(expected.id)) {
      fail("Falta la categoría «" + expected.id + "» (" + expected.name + ").");
    }
  });
}

function checkBuiltInBank(bank, categories) {
  if (bank.length !== 36) {
    fail("El banco base debe tener exactamente 36 preguntas; tiene " + bank.length + ".");
  }

  var seenIds = new Set();
  var questionsWithValidData = [];

  bank.forEach(function (question, index) {
    var label = labelFor(question, index);
    var questionErrors = Engine.validateQuestion(question, categories);
    questionErrors.forEach(function (message) {
      fail(label + ": " + message);
    });

    if (!question || typeof question !== "object" || Array.isArray(question)) {
      return;
    }

    var id = Engine.normalizeText(question.id);
    if (id !== "") {
      if (seenIds.has(id)) {
        fail("El id «" + id + "» está repetido en el banco base.");
      }
      seenIds.add(id);
    }

    if (!Array.isArray(question.categories) || question.categories.length !== 1) {
      fail(label + ": cada pregunta del banco base debe tener exactamente una categoría.");
    }

    var source = Engine.normalizeText(question.source);
    if (source === "") {
      fail(label + ": falta la fuente de la pregunta.");
    } else if (source !== BUILT_IN_SOURCE) {
      fail(label + ": la fuente debe ser «" + BUILT_IN_SOURCE + "».");
    }

    if (Array.isArray(question.options)) {
      question.options.forEach(function (option, optionIndex) {
        if (option && typeof option.correct !== "boolean") {
          fail(label + ": la opción " + (optionIndex + 1) + " debe tener correct: true o false.");
        }
      });
    }

    if (questionErrors.length === 0) {
      questionsWithValidData.push(question);
    }
  });

  var expectedIds = new Set();
  EXPECTED_CATEGORIES.forEach(function (category) {
    for (var i = 1; i <= 6; i += 1) {
      expectedIds.add(category.prefix + "-" + String(i).padStart(2, "0"));
    }
  });

  expectedIds.forEach(function (id) {
    if (!seenIds.has(id)) {
      fail("Falta el id esperado «" + id + "».");
    }
  });
  seenIds.forEach(function (id) {
    if (!expectedIds.has(id)) {
      fail("El id «" + id + "» no sigue el formato esperado sp-01…sn-06.");
    }
  });

  EXPECTED_CATEGORIES.forEach(function (category) {
    var list = questionsWithValidData.filter(function (question) {
      return question.categories.indexOf(category.id) !== -1;
    });
    if (list.length !== 6) {
      fail("La categoría «" + category.id + "» debe tener 6 preguntas válidas; tiene " + list.length + ".");
      return;
    }

    var byDifficulty = { 1: 0, 2: 0, 3: 0 };
    list.forEach(function (question) {
      if (byDifficulty[question.difficulty] !== undefined) {
        byDifficulty[question.difficulty] += 1;
      }
    });
    if (byDifficulty[1] !== 2 || byDifficulty[2] !== 2 || byDifficulty[3] !== 2) {
      fail(
        "La categoría «" + category.id + "» debe tener 2 fáciles, 2 medias y 2 difíciles; tiene " +
        byDifficulty[1] + "/" + byDifficulty[2] + "/" + byDifficulty[3] + "."
      );
    }

    var multiples = list.filter(function (question) {
      var correctCount = Array.isArray(question.options)
        ? question.options.filter(function (option) {
            return option && option.correct === true;
          }).length
        : 0;
      return question.type === "multiple" && question.options.length >= 5 && correctCount >= 2;
    });
    if (multiples.length < 1) {
      fail("La categoría «" + category.id + "» necesita al menos una pregunta de varias respuestas con 5 o 6 opciones y 2 o más correctas.");
    }

    (TOPICS[category.id] || []).forEach(function (topic) {
      var covered = list.some(function (question) {
        var haystack = [
          question.title,
          question.prompt,
          question.visual || ""
        ].join(" ");
        return topic.pattern.test(haystack);
      });
      if (!covered) {
        fail("La categoría «" + category.id + "» no cubre el tema «" + topic.name + "».");
      }
    });
  });

  return questionsWithValidData;
}

function checkCustomBank(custom, categories, builtInIds) {
  if (custom.length === 0) {
    return;
  }
  var seen = new Set();
  custom.forEach(function (entry) {
    var question = entry.question;
    var filePath = entry.file;
    var label = labelFor(question, entry.index);
    if (!question || typeof question !== "object" || Array.isArray(question)) {
      fail(filePath + ", " + label + ": debe ser un objeto de pregunta.");
      return;
    }
    var id = Engine.normalizeText(question.id);
    if (id !== "") {
      if (seen.has(id)) {
        fail(filePath + ", " + label + ": el id «" + id + "» está repetido.");
      }
      seen.add(id);
      if (builtInIds.has(id)) {
        warn("La pregunta personalizada «" + id + "» reemplaza a una pregunta del banco base al cargar la aplicación.");
      }
    }
    Engine.validateQuestion(question, categories).forEach(function (message) {
      fail(filePath + ", " + label + ": " + message);
    });
  });
}

function printCategorySummary(bank, category) {
  var list = bank.filter(function (question) {
    return question.categories.indexOf(category.id) !== -1;
  });
  var byDifficulty = { 1: 0, 2: 0, 3: 0 };
  var multipleCount = 0;
  list.forEach(function (question) {
    byDifficulty[question.difficulty] += 1;
    if (question.type === "multiple") {
      multipleCount += 1;
    }
  });
  var name = category.name + " (" + category.id + ")";
  console.log(
    "  " + name.padEnd(28) +
    String(list.length).padStart(2) + " preguntas · " +
    "fácil " + byDifficulty[1] + " · media " + byDifficulty[2] + " · difícil " + byDifficulty[3] +
    " · múltiple " + multipleCount
  );
}

function main() {
  console.log("Validando el banco de Bebras Cuba…");

  var categories;
  try {
    categories = loadCategories();
  } catch (error) {
    console.error("No se pudo leer data/categories.js: " + error.message);
    process.exit(1);
  }
  checkCategories(categories);

  var builtIn = [];
  try {
    builtIn = loadQuestions("data/questions.js", categories);
  } catch (error) {
    fail("No se pudo leer data/questions.js: " + error.message);
  }

  var validBuiltIn = checkBuiltInBank(builtIn, categories);

  console.log("Banco base: " + builtIn.length + " preguntas.");
  EXPECTED_CATEGORIES.forEach(function (category) {
    printCategorySummary(validBuiltIn, category);
  });

  var builtInIds = new Set(builtIn.map(function (question) {
    return question && typeof question === "object" ? Engine.normalizeText(question.id) : "";
  }).filter(function (id) {
    return id !== "";
  }));

  var customResult = loadCustomQuestions();
  var custom = customResult.questions;
  var customFileCount = customResult.files.length;
  checkCustomBank(custom, categories, builtInIds);
  console.log(
    "Preguntas personalizadas: " + custom.length + " pregunta" + (custom.length === 1 ? "" : "s") +
    " en " + customFileCount + " archivo" + (customFileCount === 1 ? "" : "s") + "."
  );

  if (warnings.length > 0) {
    console.log("");
    console.log("Advertencias (" + warnings.length + "):");
    warnings.forEach(function (message) {
      console.log("  ⚠ " + message);
    });
  }

  if (errors.length > 0) {
    console.log("");
    console.log("Errores (" + errors.length + "):");
    errors.forEach(function (message) {
      console.log("  ✗ " + message);
    });
    console.log("");
    console.log("Validación fallida.");
    process.exit(1);
  }

  console.log("");
  console.log("Validación correcta.");
}

main();

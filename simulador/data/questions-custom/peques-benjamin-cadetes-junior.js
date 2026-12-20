/* Custom question bank for categories: peques, benjamin, cadetes, junior. */
(window.BEBRAS_QUESTIONS = window.BEBRAS_QUESTIONS || []).push(
  ...[
    {
      "id": "add-bn-12",
      "categories": [
        "peques",
        "benjamin",
        "cadetes",
        "junior"
      ],
      "difficulty": 2,
      "title": "Bóveda digital",
      "prompt": "Has encontrado una bóveda digital protegida con una cerradura secuencial. Para abrirla debes descifrar la secuencia correcta de los símbolos: luna, corazón, estrella, triángulo y círculo. Reglas: 1) el triángulo no debe ser adyacente al corazón; 2) el círculo no puede estar en la primera ni en la última posición; 3) la estrella debe estar siempre en algún lugar a la izquierda del triángulo; 4) el corazón no debe estar adyacente al círculo; 5) la luna debe ir inmediatamente seguida de la estrella. ¿Cuál es la secuencia correcta para abrir la bóveda?",
      "type": "single",
      "options": [
        {
          "text": "Corazón, estrella, triángulo, círculo, luna",
          "correct": false
        },
        {
          "text": "Corazón, estrella, círculo, luna, triángulo",
          "correct": false
        },
        {
          "text": "Corazón, luna, estrella, círculo, triángulo",
          "correct": true
        }
      ],
      "explanation": "La opción C cumple todas las reglas: la luna va inmediatamente seguida de la estrella; la estrella queda a la izquierda del triángulo; el círculo no está ni primero ni último; el triángulo no es adyacente al corazón; y el corazón no es adyacente al círculo. Las opciones A y B fallan porque la luna no va inmediatamente seguida de la estrella.",
      "source": "Bebras Cuba · Bóveda digital",
      "shuffleOptions": false,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-bn-12.jpg",
        "alt": "Símbolos de la bóveda digital: luna, corazón, estrella, triángulo y círculo"
      }
    },
    {
      "id": "add-bn-18",
      "categories": [
        "benjamin",
          "peques",
          "cadetes",
          "junior",
      ],
      "difficulty": 3,
      "title": "Punto de encuentro",
      "prompt": "En la imagen hay un área donde varios castores han construido sus cabañas. Los albergues están conectados por senderos, indicados por segmentos de líneas grises, y en las intersecciones de estos senderos hay grandes árboles. Todos los caminos tienen la misma longitud. Los castores quieren celebrar su próxima reunión en uno de los grandes árboles. Quieren elegir un árbol de modo que la distancia máxima recorrida por cualquier castor desde su refugio hasta el árbol sea lo más pequeña posible. ¿Cuál es el árbol grande que debería elegirse como lugar para su reunión?",
      "type": "single",
      "options": [
        {
          "text": "Árbol A",
          "correct": false
        },
        {
          "text": "Árbol B",
          "correct": false
        },
        {
          "text": "Árbol C",
          "correct": false
        },
        {
          "text": "Árbol D",
          "correct": true
        },
        {
          "text": "Árbol E",
          "correct": false
        },
        {
          "text": "Árbol F",
          "correct": false
        }
      ],
      "explanation": "El árbol D es el punto más equilibrado de la red: desde él, la cabaña más lejana queda a 3 tramos de distancia. Si se elige cualquier otro árbol, al menos una cabaña queda a 4 o más tramos, por lo que la distancia máxima sería mayor.",
      "source": "Bebras Cuba · Punto de encuentro",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-bn-18.webp",
        "alt": "Red de cabañas y árboles conectados por senderos de igual longitud"
      }
    }
  ]
);

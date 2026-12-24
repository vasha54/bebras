/* Custom question bank for categories: cadetes, junior. */
(window.BEBRAS_QUESTIONS = window.BEBRAS_QUESTIONS || []).push(
  ...[
    {
      "id": "add-jr-05",
      "categories": [
        "cadetes",
        "junior"
      ],
      "difficulty": 2,
      "title": "Creando números",
      "prompt": "Olivia construyó una torre de 6 bloques: 7, 4, 5, 3, 6 y 5, de arriba hacia abajo. Saca los bloques uno por uno desde arriba y coloca cada uno a la izquierda o a la derecha del número que va formando. ¿Cuál opción muestra el menor número que puede formar?",
      "type": "single",
      "options": [
        {
          "text": "3 4 7 5 6 5",
          "correct": true
        },
        {
          "text": "7 3 4 6 5 5",
          "correct": false
        },
        {
          "text": "3 5 4 5 6 5",
          "correct": false
        },
        {
          "text": "6 5 7 4 3 5",
          "correct": false
        }
      ],
      "explanation": "Primero sale el 7. El 4 se coloca a la izquierda (47); el 5, a la derecha (475); el 3, a la izquierda (3475); el 6, a la derecha (34756); y el último 5, a la derecha (347565). Ese es el menor número posible.",
      "source": "Bebras Cuba · Creando números",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-jr-05.webp",
        "alt": "Torre de seis bloques numerados de arriba hacia abajo: 7, 4, 5, 3, 6 y 5"
      }
    },
    {
      "id": "add-cd-12",
      "categories": [
        "cadetes",
        "junior"
      ],
      "difficulty": 3,
      "title": "El cuadrado",
      "prompt": "Debes crear un cuadrado con cuatro cartas. Dos bordes en contacto deben mostrar el mismo símbolo. Si quieres crear un cuadrado con las cartas A, B, C, D y E de la imagen, ¿qué carta NO vas a usar?",
      "type": "single",
      "options": [
        {
          "text": "Carta A",
          "correct": false
        },
        {
          "text": "Carta B",
          "correct": false
        },
        {
          "text": "Carta C",
          "correct": true
        },
        {
          "text": "Carta D",
          "correct": false
        },
        {
          "text": "Carta E",
          "correct": false
        }
      ],
      "explanation": "La carta C tiene dos bordes con estrella azul y un borde con una nube negra; ninguno de esos símbolos aparece en otra carta. En un cuadrado de 2×2 cada carta es una esquina y necesita dos bordes interiores que coincidan con las cartas vecinas. La carta C solo tiene un borde que puede coincidir con otra carta, el rectángulo rosa, por lo que no puede formar parte del cuadrado. Las cartas A, B, D y E sí pueden colocarse formando un cuadrado válido.",
      "source": "Bebras · El cuadrado",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-cd-12.webp",
        "alt": "Cinco cartas A, B, C, D y E con símbolos en sus bordes"
      }
    }
  ]
);

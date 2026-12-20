/* Custom question bank for categories: cadetes, junior. */
(window.BEBRAS_QUESTIONS = window.BEBRAS_QUESTIONS || []).push(
  ...[
    {
      "id": "add-cd-10",
      "categories": [
        "cadetes",
        "junior"
      ],
      "difficulty": 2,
      "title": "Sigue cambiando",
      "prompt": "En un tablero hay dos filas de 6 celdas. En la fila superior hay pilas de discos de alturas 1, 6, 4, 2, 5 y 3, de izquierda a derecha. En la fila inferior hay un marcador que apunta inicialmente a las dos primeras celdas. Se repiten estos movimientos: si la celda izquierda del marcador es más alta que la derecha, se intercambian las dos celdas y el marcador se mueve una celda a la izquierda si es posible; si la celda izquierda es más baja que la derecha, no se intercambia nada y el marcador se mueve una celda a la derecha. ¿Cómo se verá la fila superior cuando el marcador termine en la celda más a la derecha?",
      "type": "single",
      "options": [
        {
          "text": "1, 6, 4, 2, 5, 3",
          "correct": false
        },
        {
          "text": "3, 5, 2, 4, 6, 1",
          "correct": false
        },
        {
          "text": "1, 2, 3, 4, 5, 6",
          "correct": true
        },
        {
          "text": "6, 5, 4, 3, 2, 1",
          "correct": false
        },
        {
          "text": "No hay solución: el marcador nunca llega a la celda más a la derecha.",
          "correct": false
        }
      ],
      "explanation": "El procedimiento funciona como un ordenamiento burbuja: cuando la pila izquierda es más alta, se intercambia y la pila grande avanza hacia la derecha; cuando la izquierda es más baja, el marcador avanza. Repitiendo los movimientos, las pilas mayores empujan a las menores hacia la izquierda y la fila termina ordenada de menor a mayor: 1, 2, 3, 4, 5, 6.",
      "source": "Bebras Cuba · Sigue cambiando",
      "shuffleOptions": false,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-cd-10.webp",
        "alt": "Tablero con pilas de discos de alturas 1, 6, 4, 2, 5 y 3 y un marcador inferior"
      }
    },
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

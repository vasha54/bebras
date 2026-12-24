/* Custom question bank for categories: junior, senior. */
(window.BEBRAS_QUESTIONS = window.BEBRAS_QUESTIONS || []).push(
  ...[
    {
      "id": "add-cd-09",
      "categories": [
        "junior",
        "senior"
      ],
      "difficulty": 2,
      "title": "Habitaciones y puertas",
      "prompt": "En un castillo hay ocho habitaciones y seis tipos de puertas. Al cruzar una puerta, entras en una habitación que tiene una puerta del mismo tipo que la que utilizaste para entrar. Por ejemplo, la habitación A tiene una puerta azul, por lo que puedes desplazarte tanto a la habitación D como a la E, que también tienen una puerta azul. Yendo de la habitación A a la habitación C, ¿cuántas puertas abrirías, pasando por el menor número de habitaciones?",
      "type": "single",
      "options": [
        {
          "text": "1 puerta",
          "correct": false
        },
        {
          "text": "2 puertas",
          "correct": true
        },
        {
          "text": "3 puertas",
          "correct": false
        },
        {
          "text": "4 puertas",
          "correct": false
        }
      ],
      "explanation": "El camino más corto es A → E → C: se sale de A por la puerta azul hasta E, que también tiene puerta azul, y desde E se usa la puerta naranja hasta C. Son 2 puertas. No se puede en 1 sola puerta porque A y C no comparten el mismo tipo de puerta.",
      "source": "Bebras · Habitaciones y puertas",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-cd-09.webp",
        "alt": "Castillo con ocho habitaciones A-H y puertas de distintos colores"
      }
    },
    {
      "id": "add-sn-05",
      "categories": [
        "senior",
          "junior",
      ],
      "difficulty": 3,
      "title": "Casa castor",
      "prompt": "Las ventanas de la casa están marcadas por (fila, columna), con filas 1 a 3 de abajo hacia arriba y columnas 1 a 6 de izquierda a derecha, como se ve en la imagen. El año pasado se reemplazaron las ventanas [1, 2], [1, 6], [2, 2] y [2, 5]. Este año se quieren reemplazar otras ventanas, pero solo las que tienen 4 vecinas: a la izquierda, derecha, arriba y abajo. ¿Cuántas ventanas se reemplazarán este año?",
      "type": "single",
      "options": [
        {
          "text": "0",
          "correct": false
        },
        {
          "text": "1",
          "correct": true
        },
        {
          "text": "2",
          "correct": false
        },
        {
          "text": "3",
          "correct": false
        }
      ],
      "explanation": "Las ventanas con 4 vecinas son [2, 2] y [2, 5], pero ya fueron reemplazadas el año pasado. La única ventana nueva con 4 vecinas es [2, 4].",
      "source": "Bebras Cuba · Casa del castor",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-sn-05.webp",
        "alt": "Imagen de la misión original: Casa castor"
      }
    }
  ]
);

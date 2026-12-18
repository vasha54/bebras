/* Custom question bank for categories: superpeques, peques. */
(window.BEBRAS_QUESTIONS = window.BEBRAS_QUESTIONS || []).push(
  ...[
    {
      "id": "add-pq-11",
      "categories": [
        "superpeques",
        "peques"
      ],
      "difficulty": 2,
      "title": "Paseo en triciclo",
      "prompt": "Las ruedas del triciclo tienen dibujado el patrón ● ▶ ☆ ■ □. Al cruzar un charco, solo la rueda delantera va dejando huellas con ese patrón, en orden. Después de la huella ●, ¿qué cuatro figuras aparecerán?",
      "type": "single",
      "options": [
        {
          "text": "▷ ☆ ■ □",
          "correct": false
        },
        {
          "text": "▶ ★ □ ■",
          "correct": false
        },
        {
          "text": "▷ ★ □ ■",
          "correct": false
        },
        {
          "text": "▶ ☆ ■ □",
          "correct": true
        }
      ],
      "explanation": "El patrón se repite siempre en el mismo orden: después del círculo viene el triángulo relleno, luego la estrella hueca, el cuadrado relleno y el cuadrado hueco. Esa secuencia es la opción D.",
      "source": "Bebras Cuba · Paseo en triciclo",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-pq-11.jpg",
        "alt": "Triciclo con el patrón de figuras en la rueda y la huella que deja"
      }
    },
    {
      "id": "add-sp-11",
      "categories": [
        "superpeques",
        "peques"
      ],
      "difficulty": 2,
      "title": "Tazones",
      "prompt": "Tres hermanos quieren desayunar en 3 tazones del mismo diseño. La pila incluye tazones con muchos diseños diferentes y solo se pueden quitar desde la parte superior. ¿Cuál es la menor cantidad de tazones que se deben quitar para obtener 3 tazones del mismo diseño?",
      "type": "single",
      "options": [
        {
          "text": "13",
          "correct": true
        },
        {
          "text": "14",
          "correct": false
        },
        {
          "text": "15",
          "correct": false
        },
        {
          "text": "16",
          "correct": false
        }
      ],
      "explanation": "La pila tiene 16 tazones: los tazones naranjas ocupan las posiciones 1, 5 y 13. Ningún otro diseño completa sus tres ejemplares antes, así que hay que quitar 13 tazones para tener 3 naranjas.",
      "source": "Bebras Cuba · Tazones",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-sp-11.jpg",
        "alt": "Pila de tazones de colores apilados en una cocina"
      }
    }
  ]
);

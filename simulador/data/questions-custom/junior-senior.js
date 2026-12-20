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
      "id": "add-jr-06",
      "categories": [
        "junior",
        "senior"
      ],
      "difficulty": 3,
      "title": "Adivina la ficha de dominó",
      "prompt": "Alicia y Roque están jugando. Tienen 10 fichas de dominó sobre una mesa. Roque selecciona una pieza de dominó secreta que sólo él conoce. Luego, Alicia puede hacerle preguntas de sí o no a Roque para descubrir qué ficha eligió. Cada pregunta debe tener como respuesta un sí o no. Alicia debe formular sus preguntas de tal manera que, independientemente de la respuesta de Roque, tenga la menor cantidad de opciones posibles para el dominó secreto. ¿Qué pregunta debería hacer Alicia primero?",
      "type": "single",
      "options": [
        {
          "text": "¿La suma de los puntos de la pieza es mayor o igual a 7?",
          "correct": false
        },
        {
          "text": "¿El número de puntos en el extremo más grande de la pieza es mayor o igual a 4?",
          "correct": false
        },
        {
          "text": "¿El número de puntos en el extremo más pequeño de la pieza es mayor o igual a 2?",
          "correct": true
        },
        {
          "text": "¿Ambos extremos de la pieza tienen la misma cantidad de puntos?",
          "correct": false
        }
      ],
      "explanation": "La pregunta C es la que mejor equilibra las opciones: separa las fichas en dos grupos de 5, de modo que, sea cual sea la respuesta de Roque, Alicia se queda como máximo con 5 opciones posibles. Las otras preguntas dejan un grupo mayor: A deja hasta 6 opciones, B hasta 7 y D hasta 8.",
      "source": "Bebras Cuba · Adivina la ficha de dominó",
      "shuffleOptions": false,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-jr-06.webp",
        "alt": "10 fichas de dominó sobre una mesa"
      }
    }
  ]
);

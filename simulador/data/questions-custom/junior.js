/* Custom question bank for categories: junior. */
(window.BEBRAS_QUESTIONS = window.BEBRAS_QUESTIONS || []).push(
  ...[
    {
      "id": "add-jr-01",
      "categories": [
        "junior"
      ],
      "difficulty": 3,
      "title": "Gato y ratón",
      "prompt": "Dos robots, un gato y un ratón, se mueven por una cuadrícula de 4x4 siguiendo las flechas de la imagen. El gato empieza primero y se turnan: gato, ratón, gato, ratón. Cada robot se mueve en la dirección de las flechas de su casilla tantos casilleros como flechas haya, ignorando las flechas de las casillas intermedias. El gato atrapa al ratón si llega a la casilla donde está el ratón. El gato empieza en la esquina superior izquierda y el ratón en la esquina inferior derecha. ¿Puede el ratón evitar al gato?",
      "type": "single",
      "options": [
        {
          "text": "Sí, el ratón puede evitarlo para siempre",
          "correct": true
        },
        {
          "text": "No, el gato lo atrapa en su primer movimiento",
          "correct": false
        },
        {
          "text": "No, el gato lo atrapa en su segundo movimiento",
          "correct": false
        },
        {
          "text": "No, el gato lo atrapa cuando el ratón sale de su esquina",
          "correct": false
        }
      ],
      "explanation": "Siguiendo los movimientos, las posiciones del gato y el ratón entran en un ciclo que se repite y el gato nunca llega a la casilla del ratón.",
      "source": "Bebras Cuba · Gato y ratón",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-jr-01.webp",
        "alt": "Imagen de la misión original: Gato y ratón"
      }
    },
    {
      "id": "add-jr-02",
      "categories": [
        "junior"
      ],
      "difficulty": 3,
      "title": "Mensaje secreto",
      "prompt": "El mensaje inicial tiene 12 dígitos 0 y 1. En el primer paso, cada par de dígitos se reemplaza por una letra: 00=A, 01=B, 10=C, 11=D. En el segundo paso, cada par de letras se reemplaza por un símbolo: AA=0, AB=1, AC=2, AD=3, BA=4, BB=5, BC=6, BD=7, CA=8, CB=9, CC=A, CD=B, DA=C, DB=D, DC=E, DD=F. Si el mensaje final es C13, ¿cuál fue el mensaje inicial?",
      "type": "single",
      "options": [
        {
          "text": "11 00 00 01 00 11",
          "correct": true
        },
        {
          "text": "10 10 10 10 11 11",
          "correct": false
        },
        {
          "text": "10 10 10 11 10 11",
          "correct": false
        },
        {
          "text": "10 10 11 00 10 01",
          "correct": false
        }
      ],
      "explanation": "Al revés: C=DA, 1=AB y 3=AD, así que las letras del primer paso fueron DAABAD. Sustituyendo cada letra por su par de dígitos: 11 00 00 01 00 11.",
      "source": "Bebras Cuba · Mensaje secreto",
      "shuffleOptions": true
    },
    {
      "id": "add-jr-03",
      "categories": [
        "junior"
      ],
      "difficulty": 3,
      "title": "Reciclaje creativo",
      "prompt": "Con materiales se fabrican objetos con estas recetas: una rueda necesita 1 neumático y 1 barra de hierro; una bicicleta necesita 2 ruedas y 1 barra de hierro; una carretilla necesita 1 neumático y 1 pieza de madera; un triciclo necesita 1 rueda y 1 bicicleta. Precios de venta: rueda $1.000, bicicleta $10.000, carretilla $5.000, triciclo $15.000. Dolores tiene 4 neumáticos, 4 barras de hierro y 1 pieza de madera. ¿Cuánto dinero puede obtener como máximo vendiendo lo que fabrique?",
      "type": "single",
      "options": [
        {
          "text": "$10.000",
          "correct": false
        },
        {
          "text": "$11.000",
          "correct": false
        },
        {
          "text": "$15.000",
          "correct": false
        },
        {
          "text": "$20.000",
          "correct": true
        }
      ],
      "explanation": "El triciclo consume 3 ruedas (3 neumáticos y 3 barras) más 1 barra de la bicicleta: 3 neumáticos y 4 barras, y se vende por $15.000. Con el neumático y la madera que quedan hace una carretilla de $5.000. Total: $20.000, usando todos los materiales.",
      "source": "Bebras Cuba · Reciclaje creativo",
      "shuffleOptions": true
    },
    {
      "id": "add-jr-04",
      "categories": [
        "junior"
      ],
      "difficulty": 3,
      "title": "Los guardaparque",
      "prompt": "Siete torres de observación están unidas por caminos como se ve en la imagen. Un guardaparque en una torre vigila todos los caminos que salen de esa torre, y cada torre admite como máximo un guardaparque. ¿Cuántas torres necesitan guardaparque para que todos los caminos queden vigilados?",
      "type": "single",
      "options": [
        {
          "text": "2 torres",
          "correct": false
        },
        {
          "text": "3 torres",
          "correct": true
        },
        {
          "text": "4 torres",
          "correct": false
        },
        {
          "text": "5 torres",
          "correct": false
        }
      ],
      "explanation": "Tres torres bien elegidas vigilan todos los caminos, porque cada camino tiene un guardaparque en al menos uno de sus extremos. Con solo dos torres siempre queda algún camino sin vigilar.",
      "source": "Bebras Cuba · Los guardaparque",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-jr-04.webp",
        "alt": "Imagen de la misión original: Los guardaparque"
      }
    }
  ]
);

/* Custom question bank for categories: cadetes, junior, senior. */
(window.BEBRAS_QUESTIONS = window.BEBRAS_QUESTIONS || []).push(
  ...[
    {
      "id": "add-sn-29",
      "categories": [
        "cadetes",
        "junior",
        "senior"
      ],
      "difficulty": 3,
      "title": "El mapa de la comida",
      "prompt": "El castor Nick ha escondido provisiones de comida debajo de exactamente 5 de los 11 árboles que rodean el estanque. En la cuadrícula, cada casilla numerada indica cuántos árboles vecinos —incluidas las diagonales— tienen comida escondida. ¿Cuál de los mapas A, B o C marca correctamente los cinco árboles con comida escondida?",
      "type": "single",
      "options": [
        {
          "text": "Mapa A",
          "correct": false
        },
        {
          "text": "Mapa B",
          "correct": true
        },
        {
          "text": "Mapa C",
          "correct": false
        }
      ],
      "explanation": "Las casillas C4 = 2 y D5 = 1 obligan a que B5 y C5 tengan comida. La casilla B4 = 3 deja exactamente uno entre A3, A4 y A5; B3 = 2 obliga a que A2 tenga comida y a que exactamente uno de A3 y A4 también la tenga. Con las pistas superiores y el total de 5 árboles, el único árbol del borde superior es D1 y el quinto árbol es A3. Por tanto, los cinco árboles son D1, A2, A3, B5 y C5, que corresponde al mapa B.",
      "source": "Bebras Cuba · El mapa de la comida",
      "shuffleOptions": false,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-sn-26.webp",
        "alt": "Cuadrícula con árboles alrededor del estanque y casillas numeradas"
      }
    },
    {
      "id": "add-cd-11",
      "categories": [
        "cadetes",
        "junior",
        "senior"
      ],
      "difficulty": 3,
      "title": "Alpinista",
      "prompt": "Juana es una alpinista. Le encanta la cadena montañosa que se muestra, que tiene once picos. Juana siempre sube a un pico más alto cuando una montaña justo al lado de ella es más alta. Si hay dos montañas justo al lado de ella y ambas son más altas, siempre subirá a la más alta. Continúa haciendo esto hasta que no haya una montaña más alta justo al lado de ella. ¿Desde cuántos picos (incluido el pico más alto) alcanzará Juana el pico más alto?",
      "type": "single",
      "options": [
        {
          "text": "2 picos",
          "correct": false
        },
        {
          "text": "3 picos",
          "correct": true
        },
        {
          "text": "4 picos",
          "correct": false
        },
        {
          "text": "5 picos",
          "correct": false
        }
      ],
      "explanation": "El pico más alto es el central. Solo se llega a él desde sus dos picos vecinos inmediatos: el pequeño pico de su izquierda y el pico medio de su derecha. Desde los picos más alejados, el algoritmo greedy queda atrapado en máximos locales, como el pico alto de la izquierda o el pico alto de la derecha, que no tienen un vecino más alto. Por tanto, Juana alcanza el pico más alto desde 3 picos: el pico más alto y sus dos vecinos.",
      "source": "Bebras · Alpinista",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-cd-11.webp",
        "alt": "Cadena montañosa con once picos y el pico más alto en el centro"
      }
    }
  ]
);

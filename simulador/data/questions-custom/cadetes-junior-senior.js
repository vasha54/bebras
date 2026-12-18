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
        "src": "assets/preguntas/questions/add-sn-26.jpg",
        "alt": "Cuadrícula con árboles alrededor del estanque y casillas numeradas"
      }
    }
  ]
);

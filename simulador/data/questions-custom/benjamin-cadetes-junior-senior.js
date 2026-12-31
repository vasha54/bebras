/* Custom question bank for categories: benjamin. */
(window.BEBRAS_QUESTIONS = window.BEBRAS_QUESTIONS || []).push(
  ...[

    {
      "id": "add-bn-13",
      "categories": [
        "benjamin",
          "cadetes",
          "senior",
          "junior"
      ],
      "difficulty": 2,
      "title": "Pelotas",
      "prompt": "Observa una secuencia de pelotas rojas y azules. Para codificarla, se cuenta el número de pelotas azules de izquierda a derecha empezando por la primera pelota, luego empezando por la segunda, y así sucesivamente. Después se escribe 0 si el número es par y 1 si es impar. Se tiene la cadena de 0 y 1: 01110100. ¿De qué secuencia de pelotas de colores se obtiene esa cadena?",
      "type": "single",
      "options": [
        {
          "text": "Azul, rojo, rojo, azul, rojo, azul, rojo, azul",
          "correct": false
        },
        {
          "text": "Rojo, rojo, rojo, azul, azul, azul, rojo, azul",
          "correct": false
        },
        {
          "text": "Azul, rojo, rojo, azul, azul, azul, rojo, rojo",
          "correct": true
        },
        {
          "text": "Azul, rojo, rojo, azul, azul, azul, rojo, azul",
          "correct": false
        }
      ],
      "explanation": "La paridad cambia entre dos posiciones consecutivas exactamente cuando la pelota de la primera posición es azul. Comparando cada dígito con el siguiente (y el último con 0) se obtiene azul donde hay cambio y rojo donde no lo hay: azul, rojo, rojo, azul, azul, azul, rojo, rojo. Comprobación: los números de pelotas azules desde cada posición son 4, 3, 3, 3, 2, 1, 0 y 0, cuyas paridades son 0, 1, 1, 1, 0, 1, 0 y 0, es decir, 01110100.",
      "source": "Bebras Cuba · Pelotas",
      "shuffleOptions": false,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-bn-13.webp",
        "alt": "Cuatro secuencias de pelotas rojas y azules marcadas A, B, C y D"
      }
    },
    {
      "id": "add-bn-25",
      "categories": [
        "benjamin",
        "cadetes",
          "senior",
          "junior",
      ],
      "difficulty": 3,
      "title": "Por la diagonal",
      "prompt": "Robogato se mueve en diagonal de acuerdo con estas instrucciones: si hay un ratón en el casillero, se mueve hacia la izquierda; si no hay ratón, se mueve hacia la derecha. Robogato ha seguido el camino de la imagen y ha capturado a todos los ratones. ¿Cuántos ratones capturó el gato?",
      "type": "single",
      "options": [
        {
          "text": "1 ratón",
          "correct": false
        },
        {
          "text": "2 ratones",
          "correct": false
        },
        {
          "text": "3 ratones",
          "correct": false
        },
        {
          "text": "4 ratones",
          "correct": true
        }
      ],
      "explanation": "La instrucción de izquierda o derecha es relativa al sentido de avance. En la secuencia de direcciones del camino hay 4 giros a la izquierda; cada giro a la izquierda indica que en ese casillero había un ratón. Por tanto, Robogato capturó 4 ratones.",
      "source": "Bebras Cuba · Por la diagonal",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-bn-25.webp",
        "alt": "Cuadrícula con el camino diagonal que sigue Robogato para atrapar ratones"
      }
    },
    {
      "id": "add-cd-15",
      "categories": [
          "cadetes",
          "benjamin",
          "senior",
          "junior"
      ],
      "difficulty": 2,
      "title": "Lee palabras",
      "prompt": "Lee estas palabras usando el árbol de posibilidades: Tree, trek, tram, trap, teen, teem, team. Observa el árbol de la imagen y forma todas las palabras que permiten sus caminos. Falta una palabra de la lista. ¿Cuál es?",
      "type": "single",
      "options": [
        {
          "text": "TEAR",
          "correct": true
        },
        {
          "text": "TREEM",
          "correct": false
        },
        {
          "text": "TRAM",
          "correct": false
        },
        {
          "text": "TEEN",
          "correct": false
        }
      ],
      "explanation": "Siguiendo los caminos del árbol desde la T se forman las palabras TREE, TREK, TRAM, TRAP, TEEN, TEEM, TEAR y TEAM. De la lista dada faltaba TEAR.",
      "source": "Bebras Cuba · Lee palabras",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-cd-15.webp",
        "alt": "Árbol de letras que comienza con T y forma palabras en inglés"
      }
    }
  ]
);

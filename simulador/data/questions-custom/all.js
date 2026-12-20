/* Custom question bank for all categories. */
(window.BEBRAS_QUESTIONS = window.BEBRAS_QUESTIONS || []).push(
  ...[
    {
      "id": "add-all-01",
      "categories": [
        "superpeques",
        "peques",
        "benjamin",
        "cadetes",
        "junior",
        "senior"
      ],
      "difficulty": 3,
      "title": "Escarabajo robot",
      "prompt": "Beaver creó un robot escarabajo que puede moverse de una casilla a otra siguiendo las flechas. El robot comienza en una de las entradas de la izquierda. Se mueve en la dirección indicada por las flechas tantos casilleros como flechas haya en la casilla (por ejemplo, un casillero si hay una flecha, dos casilleros si hay dos flechas, etc.). Cuando el robot se mueve, ignora las flechas de los casilleros intermedios. ¿Qué entradas permiten que el robot llegue al final? Selecciona todas las entradas correctas.",
      "type": "multiple",
      "options": [
        {
          "text": "Entrada 1",
          "correct": false
        },
        {
          "text": "Entrada 2",
          "correct": true
        },
        {
          "text": "Entrada 3",
          "correct": false
        },
        {
          "text": "Entrada 4",
          "correct": true
        }
      ],
      "explanation": "Desde la entrada 2 el robot baja dos casillas, llega a la fila inferior, avanza por la derecha y, tras el recorrido indicado por las flechas, sale por el final. Desde la entrada 4 ocurre lo mismo: avanza una casilla y enlaza con ese mismo camino. Las entradas 1 y 3 quedan atrapadas en un ciclo entre las casillas superiores y no alcanzan la salida.",
      "source": "Bebras Cuba · Escarabajo robot",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-all-01.webp",
        "alt": "Cuadrícula con flechas y cuatro entradas a la izquierda; la salida FINISH está a la derecha de la fila inferior"
      }
    }
  ]
);

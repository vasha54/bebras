/* Custom question bank for categories: superpeques, peques, benjamin, cadetes. */
(window.BEBRAS_QUESTIONS = window.BEBRAS_QUESTIONS || []).push(
  ...[
    {
      "id": "add-pq-12",
      "categories": [
        "superpeques",
        "peques",
        "benjamin",
        "cadetes"
      ],
      "difficulty": 2,
      "title": "Abstracción: Números",
      "prompt": "En la figura del estanque hay números del 1 al 20 escondidos en el dibujo. Lamentablemente, faltan cuatro números. ¿Cuáles son los que faltan?",
      "type": "single",
      "options": [
        {
          "text": "Faltan 10, 11, 19 y 18",
          "correct": true
        },
        {
          "text": "Faltan 6, 7, 13 y 18",
          "correct": false
        },
        {
          "text": "Faltan 13, 15, 17 y 20",
          "correct": false
        },
        {
          "text": "Faltan 10, 11, 16 y 19",
          "correct": false
        }
      ],
      "explanation": "En el dibujo aparecen los números 1, 2, 3, 4, 5, 6, 7, 8, 9, 12, 13, 14, 15, 16, 17 y 20. Por tanto, los cuatro números que faltan son 10, 11, 18 y 19.",
      "source": "Bebras Cuba · Abstracción: Números",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-pq-12.webp",
        "alt": "Estanque con números del 1 al 20 escondidos en el dibujo"
      }
    },
    {
      "id": "add-bn-16",
      "categories": [
        "benjamin",
        "peques",
          "cadetes",
          "superpeques"
      ],
      "difficulty": 3,
      "title": "Abrir el paquete",
      "prompt": "El pequeño castor Tobías recibió un paquete de regalo doblado en cinco partes. Cuando desdobló el regalo, vio que cada parte del paquete era igual en ambos lados. ¿Cómo se verá el paquete de regalo cuando Todd lo desdoble y mire desde abajo?",
      "type": "single",
      "options": [
        {
          "text": "Opción A",
          "correct": false
        },
        {
          "text": "Opción B",
          "correct": true
        },
        {
          "text": "Opción C",
          "correct": false
        },
        {
          "text": "Opción D",
          "correct": false
        }
      ],
      "explanation": "La parte cuadrada es la base , con rayas rojas y blancas con esto la opción A queda descartada. La opcion B es la correcta porque la cara triangular blanca queda la izquierda y la cara triangular azul queda arriba",
      "source": "Bebras Cuba · Abrir el paquete",
      "shuffleOptions": false,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-bn-16.webp",
        "alt": "Paquete doblado en forma de pirámide y cuatro opciones de desarrollo A, B, C y D"
      }
    },
    {
      "id": "add-sp-17",
      "categories": [
        "benjamin",
        "peques",
        "cadetes",
        "superpeques",
      ],
      "difficulty": 2,
      "title": "Clase en línea",
      "prompt": "La profesora Ava imparte una clase en línea desde su casa. En la pantalla de su computadora ve a 9 estudiantes: Emma, Maya, Bella, Lee, Raúl, Hannah, Diana, Alice y James. Cada uno está usando una computadora diferente en la biblioteca de la escuela. Como los estudiantes están sentados uno al lado del otro, Ava también puede ver en su pantalla con quién está sentado cada estudiante. ¿Cuál de los 9 estudiantes está sentado en el medio, es decir, en la 5ta posición?",
      "type": "single",
      "options": [
        {
          "text": "Diana",
          "correct": false
        },
        {
          "text": "Raúl",
          "correct": false
        },
        {
          "text": "Lee",
          "correct": false
        },
        {
          "text": "Bella",
          "correct": false
        },
        {
          "text": "Hannah",
          "correct": true
        }
      ],
      "explanation": "Al reconstruir la fila usando las caras parciales que aparecen a los lados de cada estudiante, el orden es: Diana – Lee – Raúl – Maya – Hannah – Bella – Alice – James – Emma. El estudiante que ocupa la 5ta posición, justo en el medio, es Hannah.",
      "source": "Bebras Cuba · Clase en línea",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-sp-17.webp",
        "alt": "Pantalla de videollamada con 9 estudiantes en una cuadrícula de 3×3"
      }
    }
  ]
);

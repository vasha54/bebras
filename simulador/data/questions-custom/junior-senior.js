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
    },
    {
      "id": "add-sn-13",
      "categories": [
        "senior",
         "junior",
      ],
      "difficulty": 3,
      "title": "El recorrido de Harry",
      "prompt": "La imagen muestra un mapa esquemático: los círculos son pueblos y las líneas con flecha, caminos de un solo sentido. Harry sale de su casa y, en cada viaje, sigue los caminos hasta terminar en el museo o en el bosque. El número sobre un camino indica cuántas veces lo recorrió en total; si no hay número, se olvidó de escribirlo. Se sabe que Harry llegó al museo 3 veces. ¿Cuántas veces pasó por el bosque?",
      "type": "single",
      "options": [
        {
          "text": "16 veces",
          "correct": true
        },
        {
          "text": "12 veces",
          "correct": false
        },
        {
          "text": "14 veces",
          "correct": false
        },
        {
          "text": "10 veces",
          "correct": false
        }
      ],
      "explanation": "En cada pueblo, el número de llegadas es igual al de salidas. En el pueblo superior, la entrada desde la casa debe valer lo mismo que la salida hacia el pueblo de la derecha. Ese pueblo recibe 2 por el camino central y entrega 4 por el camino marcado con 4, así que el camino desde la casa aporta 2. Por tanto, Harry hizo 2 + 9 + 8 = 19 viajes desde su casa. Como 3 terminaron en el museo, los otros 16 terminaron en el bosque.",
      "source": "Bebras Cuba · Recorrido de Harry",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-sn-13.webp",
        "alt": "Imagen de la misión original: Recorrido de Harry"
      }
    },
    {
      "id": "add-sn-07",
      "categories": [
        "senior",
          "junior"
      ],
      "difficulty": 3,
      "title": "Lenguaje castor",
      "prompt": "Cada letra se forma con silbidos largos y cortos, con una pausa entre letras. En la imagen: A es corto-largo, S es tres cortos, R es corto-largo-corto, N es largo-corto, E es un corto y T es un largo. ¿Qué secuencia de silbidos forma la palabra BEBRAS?",
      "type": "single",
      "options": [
        {
          "text": "Secuencia A",
          "correct": true
        },
        {
          "text": "Secuencia B",
          "correct": false
        },
        {
          "text": "Secuencia C",
          "correct": false
        },
        {
          "text": "Secuencia D",
          "correct": false
        }
      ],
      "explanation": "La secuencia A tiene: largo-corto (B), corto (E), largo-corto (B), corto-largo-corto (R), corto-largo (A) y tres cortos (S).",
      "source": "Bebras Cuba · Lenguaje castor",
      "shuffleOptions": false,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-sn-07.webp",
        "alt": "Imagen de la misión original: Lenguaje castor"
      }
    },
    {
      "id": "add-sn-10",
      "categories": [
        "senior",
          "junior"
      ],
      "difficulty": 3,
      "title": "Collar de castor",
      "prompt": "La castora quiere un collar que cumpla dos condiciones: 1) las frutas rojas tienen que estar entre agujas de pino, y 2) el número de semillas marrones debe ser igual al número de agujas de pino. Observa los collares A, B, C y D de la imagen. ¿Qué collar le gustará?",
      "type": "single",
      "options": [
        {
          "text": "Collar A",
          "correct": true
        },
        {
          "text": "Collar B",
          "correct": false
        },
        {
          "text": "Collar C",
          "correct": false
        },
        {
          "text": "Collar D",
          "correct": false
        }
      ],
      "explanation": "En el collar A las frutas rojas están entre grupos de agujas y la cantidad de semillas marrones es igual a la cantidad de agujas de pino. Los demás fallan en alguna de las dos condiciones.",
      "source": "Bebras Cuba · Collar de castor",
      "shuffleOptions": false,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-sn-10.webp",
        "alt": "Imagen de la misión original: Collar de castor"
      }
    },
    {
      "id": "add-sn-11",
      "categories": [
        "senior",
          "junior",
      ],
      "difficulty": 2,
      "title": "El cambio",
      "prompt": "En una fila hay cinco tarjetas: castor, canguro, castor, canguro y castor. Puedes intercambiar dos tarjetas vecinas. ¿Cuántos intercambios se necesitan, como mínimo, para que todos los castores queden al comienzo y todos los canguros al final?",
      "type": "single",
      "options": [
        {
          "text": "2",
          "correct": false
        },
        {
          "text": "3",
          "correct": true
        },
        {
          "text": "4",
          "correct": false
        },
        {
          "text": "5",
          "correct": false
        }
      ],
      "explanation": "El canguro de la segunda posición debe pasar por delante de dos castores y el de la cuarta posición por delante de uno; en total hacen falta 3 intercambios, y con 3 es suficiente.",
      "source": "Bebras Cuba · El cambio",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-sn-11.webp",
        "alt": "Cinco tarjetas en fila: castor, canguro, castor, canguro y castor"
      }
    },
    {
      "id": "add-jr-08",
      "categories": [
        "junior",
        "senior"
      ],
      "difficulty": 3,
      "title": "Leer alrededor",
      "prompt": "Una rueda está programada para detenerse de acuerdo con las siguientes reglas: 1ª vez salta un casillero, 2ª vez salta dos casilleros, 3ª vez salta tres casilleros, y así sucesivamente. La primera letra de la palabra es P. La rueda gira en el sentido indicado por la flecha roja. ¿Cuál es la palabra?",
      "type": "single",
      "options": [
        {
          "text": "PROGRAMMER",
          "correct": true
        },
        {
          "text": "PROGRAMA",
          "correct": false
        },
        {
          "text": "PROGRAMAR",
          "correct": false
        },
        {
          "text": "PROMEDIO",
          "correct": false
        }
      ],
      "explanation": "Al aplicar los saltos sucesivos de 1, 2, 3, etc. casilleros en el sentido indicado por la flecha roja, se obtienen las letras P, R, O, G, R, A, M, M, E, R, que forman la palabra PROGRAMMER.",
      "source": "Bebras Cuba · Leer alrededor",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-jr-07.webp",
        "alt": "Rueda con letras alrededor y un castor frente a una computadora"
      }
    },
    {
      "id": "add-jr-09",
      "categories": [
        "junior",
        "senior"
      ],
      "difficulty": 3,
      "title": "Halla el error",
      "prompt": "Una rueda está programada para detenerse de acuerdo con las siguientes reglas: 1ª vez salta un casillero, 2ª vez salta dos casilleros, 3ª vez salta tres casilleros, y así sucesivamente. La primera letra de la palabra es P. El castor leyó una palabra y encontró un error. ¿Cuál es el error?",
      "type": "single",
      "options": [
        {
          "text": "La letra I está donde debería estar la letra G.",
          "correct": true
        },
        {
          "text": "La letra O está donde debería estar la letra A.",
          "correct": false
        },
        {
          "text": "La letra M está donde debería estar la letra N.",
          "correct": false
        },
        {
          "text": "La letra R está donde debería estar la letra P.",
          "correct": false
        }
      ],
      "explanation": "Al seguir los saltos de 1, 2, 3, etc. casilleros en el sentido indicado, la palabra debería comenzar como P-R-O-G..., pero la rueda hace caer una I en el lugar donde corresponde una G. Por tanto, el error está en esa letra I, que debe cambiarse por G.",
      "source": "Bebras Cuba · Halla el error",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-jr-09.webp",
        "alt": "Rueda con letras y castor frente a una computadora"
      }
    }
  ]
);

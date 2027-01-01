/* Custom question bank for categories: junior, senior. */
(window.BEBRAS_QUESTIONS = window.BEBRAS_QUESTIONS || []).push(
  ...[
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
    },
    {
      "id": "add-sn-02",
      "categories": [
        "senior",
        "junior",
      ],
      "difficulty": 2,
      "title": "A lavar",
      "prompt": "Un castor tiene dos máquinas separadas, una para lavar y otra para secar. Cada ciclo dura media hora. Dos castores necesitan lavar y secar su ropa lo más rápido posible. ¿Cuánto tardarán en total en lavar y secar la ropa de los dos?",
      "type": "single",
      "options": [
        {
          "text": "60 minutos",
          "correct": false
        },
        {
          "text": "75 minutos",
          "correct": false
        },
        {
          "text": "90 minutos",
          "correct": true
        },
        {
          "text": "120 minutos",
          "correct": false
        }
      ],
      "explanation": "Mientras el primero seca, el segundo puede lavar. Primero lava de 0 a 30 minutos y seca de 30 a 60; el segundo lava de 30 a 60 y seca de 60 a 90. Total: 90 minutos.",
      "source": "Bebras Cuba · A lavar",
      "shuffleOptions": true
    },
    {
      "id": "add-sn-30",
      "categories": [
        "senior",
        "junior",
      ],
      "difficulty": 3,
      "title": "Pilas de fichas",
      "prompt": "Santiago colocó siete pilas de fichas (ocho blancas y ocho rojas) sobre la mesa, como se muestra en la imagen: A, B, C, D, E, F y G. Quiere organizar las fichas en dos pilas de forma tal que queden idénticas. Las dos pilas resultantes deben tener la misma secuencia de colores, de abajo hacia arriba. ¿Cómo quedan las dos pilas una vez que Santiago termina de organizar las fichas?",
      "type": "single",
      "options": [
        {
          "text": "Blanco, Rojo, Blanco, Blanco, Rojo, Rojo, Blanco, Rojo",
          "correct": true
        },
        {
          "text": "Blanco, Rojo, Blanco, Rojo, Blanco, Rojo, Blanco, Rojo",
          "correct": false
        },
        {
          "text": "Rojo, Blanco, Blanco, Rojo, Rojo, Blanco, Rojo, Blanco",
          "correct": false
        },
        {
          "text": "Blanco, Blanco, Rojo, Rojo, Blanco, Rojo, Blanco, Rojo",
          "correct": false
        }
      ],
      "explanation": "Las dos pilas idénticas se forman, por ejemplo, con B + A + E y F + D + G + C. En ambos casos la secuencia de abajo hacia arriba es: Blanco, Rojo, Blanco, Blanco, Rojo, Rojo, Blanco, Rojo.",
      "source": "Bebras Cuba · Pilas de fichas",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-sn-30.webp",
        "alt": "Siete pilas de fichas blancas y rojas marcadas A, B, C, D, E, F y G"
      }
    },
    {
      "id": "add-jr-10",
      "categories": [
        "junior",
        "senior"
      ],
      "difficulty": 2,
      "title": "Año nuevo del programador",
      "prompt": "El castor programador decoró un árbol de Navidad especialmente en la víspera de Año Nuevo. Una bombilla encendida significa 1 y apagada significa 0. Cada fila del árbol representa un número de cuatro bits, como en la tabla: 0000 = 0, 0001 = 1, 0010 = 2, etc. Observa las cuatro filas de bombillas del árbol, de arriba hacia abajo. ¿Qué año nuevo celebran?",
      "type": "single",
      "options": [
        {
          "text": "2017",
          "correct": true
        },
        {
          "text": "2107",
          "correct": false
        },
        {
          "text": "2016",
          "correct": false
        },
        {
          "text": "2007",
          "correct": false
        }
      ],
      "explanation": "Las filas de bombillas, de arriba hacia abajo, forman los códigos 0010, 0000, 0001 y 0111. En binario: 0010 = 2, 0000 = 0, 0001 = 1 y 0111 = 7. Por tanto, el año que celebran es 2017.",
      "source": "Bebras Cuba · Año nuevo del programador",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-sn-08.webp",
        "alt": "Árbol de Navidad con filas de bombillas encendidas y apagadas y tabla de números binarios"
      }
    },
    {
      "id": "add-jr-11",
      "categories": [
        "junior",
        "senior"
      ],
      "difficulty": 2,
      "title": "Cifrado",
      "prompt": "Los castores envían mensajes secretos con un cifrado específico: cada letra del alfabeto se desplaza dos letras. Por ejemplo, A → C, B → D, …, Y → A, Z → B. El mensaje recibido es: JGNNQ VJGTG. ¿Qué escribió el castor?",
      "type": "single",
      "options": [
        {
          "text": "HELLO THERE",
          "correct": true
        },
        {
          "text": "HELLO BEAVER",
          "correct": false
        },
        {
          "text": "GOOD MORNING",
          "correct": false
        },
        {
          "text": "HELLO WORLD",
          "correct": false
        }
      ],
      "explanation": "Para descifrar hay que desplazar cada letra dos posiciones hacia atrás en el alfabeto. Así, JGNNQ se convierte en HELLO y VJGTG se convierte en THERE. Por tanto, el mensaje escrito fue HELLO THERE.",
      "source": "Bebras Cuba · Cifrado",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-sn-01.webp",
        "alt": "Cifrado con un anillo de letras desplazadas dos posiciones"
      }
    }
  ]
);

/* Custom question bank for categories: superpeques. */
(window.BEBRAS_QUESTIONS = window.BEBRAS_QUESTIONS || []).push(
  ...[
    {
      "id": "add-sp-01",
      "categories": [
        "superpeques"
      ],
      "difficulty": 2,
      "title": "El frasco de miel",
      "prompt": "La abeja Berta necesita llenar el frasco de miel por el camino más corto. Observa los conductos A, B, C, D, E, F y G de la imagen. ¿Qué conductos deben estar abiertos para que la miel llegue al frasco por el camino más corto?",
      "type": "single",
      "options": [
        {
          "text": "A, B, D, E y F",
          "correct": true
        },
        {
          "text": "A, B, C, E y F",
          "correct": false
        },
        {
          "text": "A, B, D, E y G",
          "correct": false
        },
        {
          "text": "A, C, D, E y F",
          "correct": false
        },
        {
          "text": "A, B, C, D y G",
          "correct": false
        }
      ],
      "explanation": "El camino más corto baja por B y D hasta el nivel inferior, sigue hasta el centro y baja por E y F hasta el conducto que lleva al frasco. La ruta por C y G es más larga.",
      "source": "Bebras Cuba · El frasco de miel",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-sp-01.webp",
        "alt": "Imagen de la misión original: El frasco de miel"
      }
    },
    {
      "id": "add-sp-02",
      "categories": [
        "superpeques"
      ],
      "difficulty": 2,
      "title": "Procesamiento de objetos",
      "prompt": "Un brazo robótico toma objetos de las cintas A, B y C, en ese orden, y necesita un objeto de cada cinta para procesar. En la imagen hay 5 objetos en A, 3 en B y 3 en C, y no llegarán más. ¿Cuántos objetos moverá el brazo antes de detenerse?",
      "type": "single",
      "options": [
        {
          "text": "5",
          "correct": false
        },
        {
          "text": "6",
          "correct": false
        },
        {
          "text": "7",
          "correct": false
        },
        {
          "text": "9",
          "correct": true
        }
      ],
      "explanation": "El brazo completa 3 rondas con un objeto de cada cinta: 3 × 3 = 9 objetos. Después una cinta se queda sin objetos y el brazo espera.",
      "source": "Bebras Cuba · Procesamiento de objetos",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-sp-02.webp",
        "alt": "Imagen de la misión original: Procesamiento de objetos"
      }
    },
    {
      "id": "add-sp-03",
      "categories": [
        "superpeques"
      ],
      "difficulty": 2,
      "title": "Camino al hormiguero",
      "prompt": "Juana quiere llegar al hormiguero recogiendo todas las hormigas rojas, deteniéndose en cada una. Cada comando es un tramo en línea recta: derecha, izquierda, arriba o abajo. Según el mapa, ¿qué secuencia de comandos la lleva hasta el hormiguero pasando por todas las hormigas rojas?",
      "type": "single",
      "options": [
        {
          "text": "Derecha, Arriba, Derecha, Abajo, Derecha, Arriba, Derecha",
          "correct": true
        },
        {
          "text": "Derecha, Arriba, Derecha, Arriba, Derecha, Arriba, Derecha, Abajo, Derecha, Abajo, Derecha",
          "correct": false
        },
        {
          "text": "Derecha, Arriba, Derecha, Arriba, Izquierda, Abajo, Derecha",
          "correct": false
        },
        {
          "text": "Derecha, Arriba, Derecha, Abajo, Derecha, Abajo, Derecha",
          "correct": false
        }
      ],
      "explanation": "Juana va a la derecha hasta la primera hormiga roja del suelo, sube por la columna izquierda, va a la derecha por arriba, baja al centro, va a la derecha hasta la última hormiga roja, sube al nivel del hormiguero y entra a la derecha.",
      "source": "Bebras Cuba · Camino al hormiguero",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-sp-03.webp",
        "alt": "Imagen de la misión original: Camino al hormiguero"
      }
    },
    {
      "id": "add-sp-04",
      "categories": [
        "superpeques"
      ],
      "difficulty": 3,
      "title": "Descubre la moneda",
      "prompt": "Eduardo puso 6 monedas una sobre otra formando una pirámide, como se ve en la imagen. La moneda que tapa a otra fue colocada después que la que queda debajo. ¿Cuál fue la cuarta moneda que colocó?",
      "type": "single",
      "options": [
        {
          "text": "La moneda marrón claro con un castor de cuerpo entero",
          "correct": true
        },
        {
          "text": "La moneda roja con la cara de un castor",
          "correct": false
        },
        {
          "text": "La moneda marrón con la cara de un oso",
          "correct": false
        },
        {
          "text": "La moneda plateada con la cara de un castor",
          "correct": false
        }
      ],
      "explanation": "Por las superposiciones, la plateada va primero; después, la naranja y la marrón del oso; en cuarto lugar va la marrón claro del castor de cuerpo entero, que tapa a la naranja. Luego vienen la plateada de circuitos y la roja.",
      "source": "Bebras Cuba · Descubre la moneda",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-sp-04.webp",
        "alt": "Imagen de la misión original: Descubre la moneda"
      }
    },
    {
      "id": "add-sp-05",
      "categories": [
        "superpeques"
      ],
      "difficulty": 2,
      "title": "Zoológico de criaturas",
      "prompt": "En el círculo de arriba a la izquierda están las criaturas que solo comen peces y en el de arriba a la derecha las que solo comen plantas. Cada recinto de abajo debe tener al menos una criatura herbívora. ¿En qué recintos se olvidó poner una hierbívora? Selecciona todas las opciones correctas.",
      "type": "multiple",
      "options": [
        {
          "text": "Recinto 1",
          "correct": true
        },
        {
          "text": "Recinto 2",
          "correct": false
        },
        {
          "text": "Recinto 3",
          "correct": true
        },
        {
          "text": "Recinto 4",
          "correct": false
        }
      ],
      "explanation": "El recinto 1 tiene tres criaturas que comen peces y el recinto 3 también. El 2 tiene una criatura de plantas y el 4 tiene el robot anaranjado de plantas.",
      "source": "Bebras Cuba · Zoológico de criaturas",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-sp-05.webp",
        "alt": "Imagen de la misión original: Zoológico de criaturas"
      }
    },
    {
      "id": "add-sp-06",
      "categories": [
        "superpeques"
      ],
      "difficulty": 3,
      "title": "Pájaros coloridos",
      "prompt": "Los 4 pichones tienen los colores verde, azul, amarillo y rojo, sin repetir color dentro de un pájaro y sin que un color ocupe el mismo lugar en dos pájaros. Observa los tres primeros de la imagen. ¿Cómo se distribuyen los colores en la cuarta cría, en este orden: cabeza, parte superior, barriga y cola?",
      "type": "single",
      "options": [
        {
          "text": "Azul, verde, rojo, amarillo",
          "correct": true
        },
        {
          "text": "Azul, rojo, verde, amarillo",
          "correct": false
        },
        {
          "text": "Verde, azul, amarillo, rojo",
          "correct": false
        },
        {
          "text": "Rojo, amarillo, azul, verde",
          "correct": false
        }
      ],
      "explanation": "En la cabeza van rojo, amarillo y verde, así que a la cuarta le toca azul. En la parte superior van azul, rojo y amarillo, así que le toca verde. En la barriga van amarillo, verde y azul, así que le toca rojo. En la cola van verde, azul y rojo, así que le toca amarillo.",
      "source": "Bebras Cuba · Pájaros coloridos",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-sp-06.webp",
        "alt": "Imagen de la misión original: Pájaros coloridos"
      }
    },
    {
      "id": "add-sp-07",
      "categories": [
        "superpeques"
      ],
      "difficulty": 2,
      "title": "Abejas voladoras",
      "prompt": "Las abejas se mueven de un cuadrado al siguiente solo arriba, abajo, izquierda o derecha, y no pueden alejarse más de 3 cuadrados de la colmena. La colmena está en la segunda fila, cuarta columna de la cuadrícula de la imagen. ¿Cuántas flores pueden alcanzar?",
      "type": "single",
      "options": [
        {
          "text": "4",
          "correct": false
        },
        {
          "text": "5",
          "correct": false
        },
        {
          "text": "6",
          "correct": true
        },
        {
          "text": "7",
          "correct": false
        }
      ],
      "explanation": "Contando los pasos por la cuadrícula hasta cada flor, están a 3 cuadrados o menos: la de arriba a la derecha, la de la misma fila a la derecha y a la izquierda, la segunda de la tercera fila, la de la tercera fila a la derecha y la tercera de la fila de abajo.",
      "source": "Bebras Cuba · Abejas voladoras",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-sp-07.webp",
        "alt": "Imagen de la misión original: Abejas voladoras"
      }
    },
    {
      "id": "add-sp-08",
      "categories": [
        "superpeques"
      ],
      "difficulty": 2,
      "title": "Pinturas Bebras",
      "prompt": "El rodillo mágico reemplaza cada forma por la siguiente según el ciclo de la imagen: círculo → rombo → triángulo → estrella → círculo. Por ejemplo, [círculo, triángulo] se convierte en [rombo, estrella]. Si se aplica a la pintura [triángulo, estrella, rombo, círculo, triángulo], ¿cómo queda?",
      "type": "single",
      "options": [
        {
          "text": "Estrella, triángulo, rombo, círculo, estrella",
          "correct": false
        },
        {
          "text": "Estrella, círculo, triángulo, rombo, estrella",
          "correct": true
        },
        {
          "text": "Estrella, rombo, círculo, triángulo, estrella",
          "correct": false
        },
        {
          "text": "Estrella, círculo, rombo, triángulo, estrella",
          "correct": false
        }
      ],
      "explanation": "Triángulo pasa a estrella, estrella a círculo, rombo a triángulo, círculo a rombo y triángulo a estrella.",
      "source": "Bebras Cuba · Pinturas Bebras",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-sp-08.webp",
        "alt": "Imagen de la misión original: Pinturas Bebras"
      }
    },
    {
      "id": "add-sp-09",
      "categories": [
        "superpeques"
      ],
      "difficulty": 1,
      "title": "Huellas",
      "prompt": "Hay cuatro animales robot en una tienda: un oso, un pájaro, un conejo y un gato. Durante la noche uno caminó por el suelo y dejó las huellas alargadas que se ven en la imagen. ¿Qué animal las dejó?",
      "type": "single",
      "options": [
        {
          "text": "El oso robot",
          "correct": false
        },
        {
          "text": "El pájaro robot",
          "correct": false
        },
        {
          "text": "El conejo robot",
          "correct": true
        },
        {
          "text": "El gato robot",
          "correct": false
        }
      ],
      "explanation": "Las huellas son largas y ovaladas, como los pies grandes del conejo. El oso y el gato dejan huellas redondas y el pájaro deja marcas con dedos.",
      "source": "Bebras Cuba · Huellas",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-sp-09.webp",
        "alt": "Imagen de la misión original: Huellas"
      }
    },
    {
      "id": "add-sp-10",
      "categories": [
        "superpeques"
      ],
      "difficulty": 2,
      "title": "Muñeca bailarina",
      "prompt": "Cada vestido debe estar hecho con cuatro materiales de patrones diferentes. Observa los vestidos de las cuatro muñecas de la imagen, de izquierda a derecha. ¿Qué muñeca lleva un vestido que NO tiene cuatro patrones diferentes?",
      "type": "single",
      "options": [
        {
          "text": "La primera",
          "correct": false
        },
        {
          "text": "La segunda",
          "correct": false
        },
        {
          "text": "La tercera",
          "correct": true
        },
        {
          "text": "La cuarta",
          "correct": false
        }
      ],
      "explanation": "En la tercera muñeca el patrón verde con cruces se repite: está en la parte superior y también en el borde inferior. Su vestido solo tiene tres patrones diferentes.",
      "source": "Bebras Cuba · Muñeca bailarina",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-sp-10.webp",
        "alt": "Imagen de la misión original: Muñeca bailarina"
      }
    },
    {
      "id": "add-sp-13",
      "categories": [
        "superpeques"
      ],
      "difficulty": 2,
      "title": "Equilibrio",
      "prompt": "Observa las dos balanzas. Sabemos que la primera situación es correcta: el castor pesa más que la impresora. En la segunda balanza, dos castores pesan más que la motocicleta. ¿Cuál de estas afirmaciones es correcta?",
      "type": "single",
      "options": [
        {
          "text": "El castor es más pesado que la impresora y la motocicleta es más pesada que el castor.",
          "correct": true
        },
        {
          "text": "El castor es más pesado que la impresora y la motocicleta es más liviana que el castor.",
          "correct": false
        },
        {
          "text": "El castor es más liviano que la impresora y la motocicleta es más pesada que el castor.",
          "correct": false
        }
      ],
      "explanation": "En la primera balanza, el lado del castor baja, así que el castor pesa más que la impresora. En la segunda, el lado de los dos castores baja, por lo que la motocicleta resulta más liviana que el castor. Por tanto, la afirmación correcta es la B.",
      "source": "Bebras Cuba · Equilibrio",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-sp-13.webp",
        "alt": "Dos balanzas: un castor frente a una impresora y dos castores frente a una motocicleta"
      }
    },
    {
      "id": "add-sp-15",
      "categories": [
        "superpeques"
      ],
      "difficulty": 1,
      "title": "Camisetas de fútbol",
      "prompt": "Andrés está preparando su bolso para un partido de fútbol. Necesita guardar la camiseta que no tiene rayas y no tiene mangas negras. Debe tener un cuello negro. Observa las cuatro camisetas A, B, C y D. ¿Qué camiseta debería llevar en su bolso Andrés?",
      "type": "single",
      "options": [
        {
          "text": "Camiseta A",
          "correct": false
        },
        {
          "text": "Camiseta B",
          "correct": true
        },
        {
          "text": "Camiseta C",
          "correct": false
        },
        {
          "text": "Camiseta D",
          "correct": false
        }
      ],
      "explanation": "La camiseta B no tiene rayas, tiene las mangas naranjas (no negras) y tiene el cuello negro. La A tiene mangas negras y el cuello claro; la C tiene rayas; y la D tiene mangas negras y el cuello claro.",
      "source": "Bebras Cuba · Camisetas de fútbol",
      "shuffleOptions": false,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-sp-15.webp",
        "alt": "Cuatro camisetas de fútbol A, B, C y D con distintos colores, rayas y cuellos"
      }
    }
  ]
);

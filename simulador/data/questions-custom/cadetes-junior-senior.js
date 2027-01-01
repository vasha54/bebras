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
    },
    {
      "id": "add-sn-27",
      "categories": [
        "cadetes",
        "junior",
        "senior"
      ],
      "difficulty": 2,
      "title": "Transportando manzanas",
      "prompt": "Un camión reparte manzanas desde la verdulería a tres tiendas. Al salir, un cartel con tres luces le indica el destino: si la estrella roja está encendida va a la tienda 1; si la luna amarilla está encendida va a la tienda 2; si el triángulo verde está encendido va a la tienda 3. Pueden encenderse varias luces a la vez. La tienda 1 tiene prioridad máxima, y las tiendas 2 y 3 tienen la misma prioridad. Después de cada entrega el camión regresa y las luces se apagan. En la primera salida el camión fue a la tienda 1, en la segunda a la tienda 2 y en la tercera a la tienda 1. En la imagen, cada opción muestra las tres señales vistas por el conductor, de arriba abajo en el orden de las salidas. ¿Cuáles fueron las tres señales?",
      "type": "single",
      "options": [
        {
          "text": "Señales A",
          "correct": true
        },
        {
          "text": "Señales B",
          "correct": false
        },
        {
          "text": "Señales C",
          "correct": false
        },
        {
          "text": "Señales D",
          "correct": false
        }
      ],
      "explanation": "En la primera y en la tercera salida el camión fue a la tienda 1, así que la estrella roja debía estar encendida en ambas señales. En la segunda salida fue a la tienda 2, así que la estrella roja debía estar apagada y la luna amarilla encendida. Solo las señales A cumplen esto: roja; amarilla y verde; roja y verde. En B la segunda señal tiene la roja encendida, en C la tercera solo tiene la verde (llevaría a la tienda 3) y en D la primera solo tiene la verde (llevaría a la tienda 3). En la segunda señal de A también está la verde, pero como las tiendas 2 y 3 tienen la misma prioridad, el camión pudo elegir la tienda 2.",
      "source": "Bebras Cuba · Transportando manzanas",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-sn-27.webp",
        "alt": "Imagen de la misión original: Transportando manzanas"
      }
    },
    {
      "id": "add-sn-24",
      "categories": [
        "senior",
        "cadetes",
        "junior",
      ],
      "difficulty": 2,
      "title": "Gráficos de tortugas",
      "prompt": "El robot tortuga dibuja un círculo completo con el comando círculo(d), de tamaño d, y al terminar queda en el mismo punto y con la misma orientación con que empezó. La tortuga dibuja un círculo con d=1, después otro con d=2, luego con d=3, y así sucesivamente hasta d=30, sin moverse ni girar entre un círculo y el siguiente. ¿Cuál de los patrones de la imagen se produce?",
      "type": "single",
      "options": [
        {
          "text": "Patrón A",
          "correct": false
        },
        {
          "text": "Patrón B",
          "correct": false
        },
        {
          "text": "Patrón C",
          "correct": true
        },
        {
          "text": "Patrón D",
          "correct": false
        }
      ],
      "explanation": "Al completar cada círculo, la tortuga vuelve al mismo punto y con la misma orientación. Por eso todos los círculos pasan por ese punto y son tangentes allí; como el tamaño aumenta, quedan uno dentro de otro, apoyados en el mismo punto, como en el patrón C. El patrón B (círculos concéntricos) exigiría que la tortuga estuviera en el centro, y el patrón A requeriría girar entre círculos.",
      "source": "Bebras Cuba · Gráficos de tortugas",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-sn-24.webp",
        "alt": "Imagen de la misión original: Gráficos de tortugas"
      }
    },
    {
      "id": "add-jr-06",
      "categories": [
        "junior",
        "senior",
        "cadetes",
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
    },
    {
      "id": "add-cd-10",
      "categories": [
        "cadetes",
        "junior",
          "senior"
      ],
      "difficulty": 2,
      "title": "Sigue cambiando",
      "prompt": "En un tablero hay dos filas de 6 celdas. En la fila superior hay pilas de discos de alturas 1, 6, 4, 2, 5 y 3, de izquierda a derecha. En la fila inferior hay un marcador que apunta inicialmente a las dos primeras celdas. Se repiten estos movimientos: si la celda izquierda del marcador es más alta que la derecha, se intercambian las dos celdas y el marcador se mueve una celda a la izquierda si es posible; si la celda izquierda es más baja que la derecha, no se intercambia nada y el marcador se mueve una celda a la derecha. ¿Cómo se verá la fila superior cuando el marcador termine en la celda más a la derecha?",
      "type": "single",
      "options": [
        {
          "text": "1, 6, 4, 2, 5, 3",
          "correct": false
        },
        {
          "text": "3, 5, 2, 4, 6, 1",
          "correct": false
        },
        {
          "text": "1, 2, 3, 4, 5, 6",
          "correct": true
        },
        {
          "text": "6, 5, 4, 3, 2, 1",
          "correct": false
        },
        {
          "text": "No hay solución: el marcador nunca llega a la celda más a la derecha.",
          "correct": false
        }
      ],
      "explanation": "El procedimiento funciona como un ordenamiento burbuja: cuando la pila izquierda es más alta, se intercambia y la pila grande avanza hacia la derecha; cuando la izquierda es más baja, el marcador avanza. Repitiendo los movimientos, las pilas mayores empujan a las menores hacia la izquierda y la fila termina ordenada de menor a mayor: 1, 2, 3, 4, 5, 6.",
      "source": "Bebras Cuba · Sigue cambiando",
      "shuffleOptions": false,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-cd-10.webp",
        "alt": "Tablero con pilas de discos de alturas 1, 6, 4, 2, 5 y 3 y un marcador inferior"
      }
    },
    {
      "id": "add-sn-28",
      "categories": [
        "senior",
          "junior",
          "cadetes"
      ],
      "difficulty": 3,
      "title": "Red ferroviaria",
      "prompt": "En la tierra de Bebravia, varias ciudades están unidas por vías de ferrocarril. Cada vía tiene un número máximo de trenes que pueden circular por ella cada día: Quandaria→Pueblo Norte 8, Pueblo Norte→Ciudad Norte 2, Pueblo Norte→Pueblo Sur 3, Quandaria→Pueblo Sur 11, Pueblo Sur→Ciudad Norte 7, Pueblo Sur→Ciudad Sur 4, Ciudad Norte→Ciudad Sur 9, Ciudad Norte→Pixleton 12 y Ciudad Sur→Pixleton 10. Los trenes que van de Quandaria a Pixleton deben seguir siempre el sentido de las flechas. ¿Cuál es el número máximo de trenes que pueden salir de Quandaria y llegar a Pixleton cada día?",
      "type": "single",
      "options": [
        {
          "text": "13",
          "correct": true
        },
        {
          "text": "15",
          "correct": false
        },
        {
          "text": "19",
          "correct": false
        },
        {
          "text": "22",
          "correct": false
        }
      ],
      "explanation": "Si se separa el conjunto formado por Quandaria, Pueblo Norte y Pueblo Sur, solo tres vías lo comunican con el resto: Pueblo Norte→Ciudad Norte (2), Pueblo Sur→Ciudad Norte (7) y Pueblo Sur→Ciudad Sur (4). Esas tres vías suman 2 + 7 + 4 = 13 trenes, así que no pueden llegar más de 13 a Pixleton. Ese máximo se alcanza: 11 trenes salen de Quandaria hacia Pueblo Sur (7 siguen a Ciudad Norte y 4 a Ciudad Sur) y 2 van por Pueblo Norte hacia Ciudad Norte; Ciudad Norte recibe 9 y los envía a Pixleton, y Ciudad Sur recibe 4 y también los envía a Pixleton. Total: 13. Las vías hacia Pixleton permiten 22, pero el cuello de botella interior limita el flujo a 13.",
      "source": "Bebras Cuba · Red ferroviaria",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-sn-28.webp",
        "alt": "Imagen de la misión original: Red ferroviaria"
      }
    },
    {
      "id": "add-cd-14",
      "categories": [
        "cadetes",
        "junior",
        "senior"
      ],
      "difficulty": 3,
      "title": "Dominó",
      "prompt": "Una ficha de dominó es una ficha rectangular con una línea que divide su cara en dos cuadrados. Cada cuadrado tiene 1, 2, 3, 4, 5 o 6 puntos blancos. Dos fichas se pueden colocar una al lado de la otra si los cuadrados conectados de cada ficha tienen el mismo número de puntos. Las siguientes 8 fichas de dominó no se pueden poner en una fila de 8 fichas usando la regla anterior. ¿Cuál de las siguientes fichas debe ser elegida, junto con las 8 fichas de dominó anteriores, para formar una fila de nueve fichas de dominó?",
      "type": "single",
      "options": [
        {
          "text": "Ficha A",
          "correct": false
        },
        {
          "text": "Ficha B",
          "correct": false
        },
        {
          "text": "Ficha C",
          "correct": false
        },
        {
          "text": "Ficha D",
          "correct": true
        }
      ],
      "explanation": "Para poder formar una fila con todas las fichas, el grafo de números debe tener como máximo dos vértices de grado impar. En las 8 fichas iniciales los números impares son 1, 2, 5 y 6. La ficha D conecta el 5 con el 6, por lo que esos dos vértices pasan a tener grado par y solo quedan 1 y 2 como impares. Así existe un recorrido que usa todas las fichas. Las fichas A, B y C no reducen la cantidad de vértices impares a dos.",
      "source": "Bebras Cuba · Dominó",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-cd-14.webp",
        "alt": "Ocho fichas de dominó y cuatro opciones A, B, C y D"
      }
    },
    {
      "id": "add-sn-13",
      "categories": [
        "senior",
        "junior",
        "cadetes",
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
      "id": "add-cd-09",
      "categories": [
        "junior",
        "senior",
        "cadetes",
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
  ]
);

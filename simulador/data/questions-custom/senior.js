/* Custom question bank for categories: senior. */
(window.BEBRAS_QUESTIONS = window.BEBRAS_QUESTIONS || []).push(
  ...[
    {
      "id": "add-sn-01",
      "categories": [
        "senior"
      ],
      "difficulty": 2,
      "title": "Cifrado",
      "prompt": "Los castores usan un cifrado que desplaza cada letra dos posiciones en el alfabeto: A→C, B→D, …, Y→A, Z→B. Recibieron este mensaje: JGNNQ VJGTG. ¿Qué escribió el castor?",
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
      "explanation": "Al desplazar cada letra dos posiciones hacia atrás: JGNNQ se convierte en HELLO y VJGTG en THERE.",
      "source": "Bebras Cuba · Cifrado",
      "shuffleOptions": true
    },
    {
      "id": "add-sn-02",
      "categories": [
        "senior"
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
      "id": "add-sn-03",
      "categories": [
        "senior"
      ],
      "difficulty": 2,
      "title": "Robot cadete",
      "prompt": "El robot castor lleva paquetes desde el primer piso hasta el tercer piso. Si el paquete pesa hasta 10 kg, tarda 1 minuto por piso; si pesa más, tarda 2 minutos por piso. Además demora 1 minuto en prepararse antes de cada tramo de escaleras. ¿Cuánto tardará en llevar un paquete de 13 kg del primer piso al tercer piso?",
      "type": "single",
      "options": [
        {
          "text": "4 minutos",
          "correct": false
        },
        {
          "text": "6 minutos",
          "correct": true
        },
        {
          "text": "8 minutos",
          "correct": false
        },
        {
          "text": "9 minutos",
          "correct": false
        }
      ],
      "explanation": "El paquete pesa más de 10 kg, así que cada piso toma 2 minutos, más 1 minuto de preparación por tramo: 3 minutos por piso. Hay 2 pisos: 6 minutos.",
      "source": "Bebras Cuba · Robot cadete",
      "shuffleOptions": true
    },
    {
      "id": "add-sn-04",
      "categories": [
        "senior"
      ],
      "difficulty": 2,
      "title": "El mapa",
      "prompt": "En el mapa, la ubicación se indica con (fila, columna). Las filas se numeran de arriba hacia abajo y las columnas de izquierda a derecha. El puente está en (5, 6). La cabaña está cuatro puntos debajo del puente y dos puntos a la derecha del puente. ¿Cuál es la ubicación de la cabaña?",
      "type": "single",
      "options": [
        {
          "text": "(9, 8)",
          "correct": true
        },
        {
          "text": "(1, 8)",
          "correct": false
        },
        {
          "text": "(9, 4)",
          "correct": false
        },
        {
          "text": "(1, 4)",
          "correct": false
        }
      ],
      "explanation": "Cuatro filas más abajo que la fila 5 es la fila 9, y dos columnas más a la derecha que la columna 6 es la columna 8: (9, 8).",
      "source": "Bebras Cuba · El mapa",
      "shuffleOptions": true
    },
    {
      "id": "add-sn-05",
      "categories": [
        "senior"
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
      "id": "add-sn-06",
      "categories": [
        "senior"
      ],
      "difficulty": 3,
      "title": "Lindas baldosas",
      "prompt": "Un robot tiene tres instrucciones: avanzar a la siguiente baldosa, dibujar una flor, y un bloque «repite 3 veces» aplicado a la instrucción siguiente. La secuencia de instrucciones de la imagen es: avanzar, flor, flor, flor, avanzar, flor, flor, repetir flor 3 veces, avanzar, flor, repetir flor 3 veces, avanzar. Varias flores en una misma baldosa se dibujan una junto a la otra. ¿Cuál es el mayor número de flores dibujadas en una sola baldosa?",
      "type": "single",
      "options": [
        {
          "text": "3",
          "correct": false
        },
        {
          "text": "4",
          "correct": false
        },
        {
          "text": "5",
          "correct": true
        },
        {
          "text": "6",
          "correct": false
        }
      ],
      "explanation": "En la primera baldosa dibuja 3 flores; en la segunda, 2 flores más las 3 de la repetición: 5 flores; en la tercera, 1 más 3: 4 flores. El máximo es 5.",
      "source": "Bebras Cuba · Lindas baldosas",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-sn-06.webp",
        "alt": "Imagen de la misión original: Lindas baldosas"
      }
    },
    {
      "id": "add-sn-07",
      "categories": [
        "senior"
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
      "id": "add-sn-08",
      "categories": [
        "senior"
      ],
      "difficulty": 2,
      "title": "Año nuevo del programador",
      "prompt": "Un árbol de Navidad tiene bombillas encendidas (1) y apagadas (0) en cuatro filas de cuatro. Cada fila es un número de cuatro bits, como en la tabla de la imagen: 0000 es el 0, 0010 es el 2, 0111 es el 7, etc. Las filas, de arriba hacia abajo, son: 0010, 0000, 0001, 0111. ¿Qué año nuevo celebran?",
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
      "explanation": "0010 = 2, 0000 = 0, 0001 = 1 y 0111 = 7. El año es 2017.",
      "source": "Bebras Cuba · Año nuevo del programador",
      "shuffleOptions": true
    },
    {
      "id": "add-sn-09",
      "categories": [
        "senior"
      ],
      "difficulty": 2,
      "title": "Rana robot",
      "prompt": "La rana robot atrapa insectos saltando de una hoja a otra, siguiendo las flechas de la imagen. Empieza en la hoja grande de arriba a la izquierda. Las flechas forman este recorrido en ciclo: hoja inicial → hoja del centro (con 3 insectos) → hoja de arriba a la derecha (1 insecto) → hoja de abajo a la derecha (1 insecto) → hoja del centro → hoja de abajo a la izquierda (2 insectos) → hoja inicial. ¿Cuántos saltos necesita para atrapar a todos los insectos?",
      "type": "single",
      "options": [
        {
          "text": "4 saltos",
          "correct": false
        },
        {
          "text": "5 saltos",
          "correct": true
        },
        {
          "text": "6 saltos",
          "correct": false
        },
        {
          "text": "7 saltos",
          "correct": false
        }
      ],
      "explanation": "Salta al centro (atrapa 3), a la hoja de arriba a la derecha (1), a la de abajo a la derecha (1), vuelve al centro y salta a la hoja de abajo a la izquierda (2). Todos los insectos quedan atrapados en 5 saltos.",
      "source": "Bebras Cuba · Rana robot",
      "shuffleOptions": true
    },
    {
      "id": "add-sn-10",
      "categories": [
        "senior"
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
        "senior"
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
      "id": "add-sn-12",
      "categories": [
        "senior"
      ],
      "difficulty": 3,
      "title": "Gato y ratón",
      "prompt": "En una cuadrícula de 4×4, el gato y el ratón son robots que se mueven según las flechas de la casilla en la que están: avanzan en la dirección de la flecha tantas casillas como flechas hay en esa casilla (una flecha, una casilla; dos flechas, dos casillas), ignorando las flechas de las casillas que atraviesan. El gato empieza en la esquina superior izquierda y el ratón en la inferior derecha. El gato mueve primero y luego alternan gato, ratón, gato, ratón… Si ambos siguen las flechas indefinidamente y el gato come al ratón cuando ocupan la misma casilla, ¿qué ocurre?",
      "type": "single",
      "options": [
        {
          "text": "El gato nunca alcanza al ratón: ambos recorren el mismo ciclo de 7 casillas y mantienen siempre la misma distancia.",
          "correct": true
        },
        {
          "text": "El gato atrapa al ratón en su tercer movimiento, al llegar a la casilla (4,1).",
          "correct": false
        },
        {
          "text": "El gato atrapa al ratón en el turno 7, cuando ambos pasan por la casilla (4,2).",
          "correct": false
        },
        {
          "text": "El gato atrapa al ratón en el turno 11, cuando ambos coinciden en la casilla (3,4).",
          "correct": false
        }
      ],
      "explanation": "Al simular, el gato llega a (4,1) y el ratón a (3,4). Desde ahí ambos recorren el mismo ciclo de 7 casillas: (4,1) → (4,2) → (1,2) → (1,4) → (3,4) → (3,3) → (4,3) → (4,1). Al final de cada ronda completa los dos han avanzado una casilla, de modo que la separación se conserva en 4 casillas y nunca ocupan la misma casilla. Por eso el ratón evita al gato indefinidamente.",
      "source": "Bebras Cuba · Gato y ratón",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-sn-12.webp",
        "alt": "Imagen de la misión original: Gato y ratón"
      }
    },
    {
      "id": "add-sn-13",
      "categories": [
        "senior"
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
      "id": "add-sn-17",
      "categories": [
        "senior"
      ],
      "difficulty": 2,
      "title": "Pelotas",
      "prompt": "Una secuencia de 8 pelotas rojas y azules se codifica así: para cada posición, empezando por la primera, se cuenta cuántas pelotas azules hay desde esa posición hasta el final; se escribe 0 si el conteo es par y 1 si es impar. La cadena obtenida es 01110100. ¿Cuál es la secuencia de pelotas?",
      "type": "single",
      "options": [
        {
          "text": "Azul, rojo, rojo, azul, azul, azul, rojo, rojo",
          "correct": true
        },
        {
          "text": "Azul, rojo, rojo, azul, azul, rojo, azul, rojo",
          "correct": false
        },
        {
          "text": "Rojo, azul, rojo, azul, azul, azul, rojo, rojo",
          "correct": false
        },
        {
          "text": "Azul, azul, rojo, azul, azul, azul, rojo, rojo",
          "correct": false
        },
        {
          "text": "Azul, rojo, rojo, rojo, azul, azul, rojo, rojo",
          "correct": false
        }
      ],
      "explanation": "La paridad cambia entre dos posiciones consecutivas exactamente cuando la pelota de la primera posición es azul. Comparando cada dígito con el siguiente (y el último con 0) se obtiene azul donde hay cambio y rojo donde no lo hay: azul, rojo, rojo, azul, azul, azul, rojo, rojo. Comprobación: los números de pelotas azules desde cada posición son 4, 3, 3, 3, 2, 1, 0 y 0, cuyas paridades son 0, 1, 1, 1, 0, 1, 0 y 0, es decir, 01110100.",
      "source": "Bebras Cuba · Pelotas",
      "shuffleOptions": true
    },
    {
      "id": "add-sn-18",
      "categories": [
        "senior"
      ],
      "difficulty": 2,
      "title": "Imágenes ocultas",
      "prompt": "Una imagen de 2×2 tiene estos colores: fila superior, amarillo y azul; fila inferior, azul y amarillo. Se aplica primero la operación V y luego la operación H. En V, el pixel de la columna n baja n−1 lugares (la columna 1 no se mueve y la 2 baja uno), de forma circular: lo que sale por abajo entra por arriba. En H, el pixel de la fila n se mueve n−1 lugares a la derecha (la fila 1 no se mueve y la 2 se mueve uno), también de forma circular. ¿Cómo queda la imagen?",
      "type": "single",
      "options": [
        {
          "text": "Fila superior amarilla y fila inferior azul.",
          "correct": true
        },
        {
          "text": "Fila superior azul y fila inferior amarilla.",
          "correct": false
        },
        {
          "text": "Columna izquierda amarilla y columna derecha azul.",
          "correct": false
        },
        {
          "text": "Columna izquierda azul y columna derecha amarilla.",
          "correct": false
        },
        {
          "text": "Amarillo arriba a la izquierda, azul arriba a la derecha, azul abajo a la izquierda y amarillo abajo a la derecha.",
          "correct": false
        }
      ],
      "explanation": "Con V, la columna 1 queda igual y la columna 2 baja un lugar: el azul de arriba a la derecha pasa a abajo a la derecha y el amarillo de abajo a la derecha sube a arriba a la derecha. La imagen queda con la fila superior amarilla-amarilla y la inferior azul-azul. Luego H desplaza la fila 2 una posición a la derecha, pero como sus dos pixeles son azules, no cambia nada. El resultado es una banda superior amarilla y una banda inferior azul.",
      "source": "Bebras Cuba · Imágenes ocultas",
      "shuffleOptions": true
    },
    {
      "id": "add-sn-19",
      "categories": [
        "senior"
      ],
      "difficulty": 3,
      "title": "El juego de las caracolas",
      "prompt": "Lara y Dante juegan por turnos en el tablero de la imagen. Cada uno coloca caracolas de su tipo en agujeros vacíos. Pierde el primero que coloque una caracola en un agujero conectado por una línea con otro agujero que ya tenga una caracola suya. Lara usa las caracolas de espiral (en los extremos izquierdo y derecho); Dante usa las de abanico (arriba al centro y abajo a la derecha). Es el turno de Lara. ¿En cuál agujero numerado debe colocar su próxima caracola para asegurarse de ganar?",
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
          "correct": true
        },
        {
          "text": "4",
          "correct": false
        }
      ],
      "explanation": "Lara pierde si coloca en 1, 3, 4 o 6, porque esos agujeros están conectados con una de sus caracolas. El 7 solo está conectado con el 6, así que es seguro. Tras esa jugada, Dante únicamente puede elegir 2 o 3 sin perder: si elige 2, Lara ocupa 5; si elige 3, Lara ocupa 2. En ambos casos todos los agujeros libres (1, 4, 6 y el restante) están conectados con alguna caracola de Dante, de modo que cualquier jugada suya lo hace perder.",
      "source": "Bebras Cuba · El juego de las caracolas",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-sn-19.webp",
        "alt": "Imagen de la misión original: El juego de las caracolas"
      }
    },
    {
      "id": "add-sn-20",
      "categories": [
        "senior"
      ],
      "difficulty": 3,
      "title": "Virus",
      "prompt": "En la red de la imagen, los círculos son computadoras y las líneas son conexiones directas. La computadora A está infectada con el virus StuxNet y la B con el virus RoXX3. Al comienzo de cada día, cada virus se propaga desde cada computadora infectada a todas las computadoras directamente conectadas. Si en una computadora coinciden los dos virus, esa computadora se destruye y deja de propagar virus en los días siguientes. Después de una semana, ¿cuántas computadoras siguen operativas e infectadas únicamente con RoXX3?",
      "type": "single",
      "options": [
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
        },
        {
          "text": "8",
          "correct": false
        },
        {
          "text": "9",
          "correct": false
        },
        {
          "text": "10",
          "correct": false
        }
      ],
      "explanation": "Día 1: StuxNet pasa de A a B, C y D; RoXX3 pasa de B a A y E. A y B quedan con ambos virus y se destruyen; sobreviven C y D (StuxNet) y E (RoXX3). Día 2: aparecen F y G (StuxNet) y H y L (RoXX3). Día 3: F y H se infectan mutuamente y se destruyen; I y K reciben StuxNet, y N y P reciben RoXX3. Día 4: J recibe StuxNet; M y O reciben RoXX3. Día 5: J y M se infectan mutuamente y se destruyen, y Q recibe RoXX3. Después ya no hay cambios. Las computadoras operativas con RoXX3 son E, L, N, P, O y Q: 6 en total.",
      "source": "Bebras Cuba · Virus",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-sn-20.webp",
        "alt": "Imagen de la misión original: Virus"
      }
    },
    {
      "id": "add-sn-21",
      "categories": [
        "senior"
      ],
      "difficulty": 2,
      "title": "Película favorita",
      "prompt": "Un grupo de seis amigos califica siete películas con su mejor nota (✓), una nota intermedia (−) o la más baja (✗), como muestra la tabla de la imagen. Una película es favorita si todos los amigos le dan su calificación más alta, es decir, la mejor nota que ese amigo usa en la tabla. ¿Cuál es la menor cantidad de cambios de calificaciones, cambiando una celda por vez, para que exista una película favorita?",
      "type": "single",
      "options": [
        {
          "text": "1 cambio",
          "correct": false
        },
        {
          "text": "2 cambios",
          "correct": true
        },
        {
          "text": "3 cambios",
          "correct": false
        },
        {
          "text": "4 cambios",
          "correct": false
        }
      ],
      "explanation": "Hay que comparar con la mejor nota de cada amigo, no con ✓ en todos los casos. Para Niklaus y para Grace su mejor nota es −; para los demás es ✓. Contando los amigos que no dan su mejor nota a cada película: película 1, 4 cambios; 2, 3; 3, 3; 4, 3; 5, 4; 6, 2; 7, 3. El mínimo está en la película 6: basta cambiar la ✗ de Niklaus por − y la − de Rozsa por ✓. Así todos le dan su máxima calificación y solo se necesitan 2 cambios.",
      "source": "Bebras Cuba · Película favorita",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-sn-21.webp",
        "alt": "Imagen de la misión original: Película favorita"
      }
    },
    {
      "id": "add-sn-22",
      "categories": [
        "senior"
      ],
      "difficulty": 2,
      "title": "Sigue cambiando",
      "prompt": "En un tablero hay dos filas de 6 celdas. La fila superior contiene pilas de discos de alturas 1, 6, 4, 2, 5 y 3, de izquierda a derecha. Un marcador apunta inicialmente a las dos primeras celdas. Se repiten estos movimientos: si la celda izquierda del marcador es más alta que la derecha, se intercambian las dos celdas y el marcador se mueve una celda a la izquierda si es posible; si la celda izquierda es más baja, no se intercambia nada y el marcador se mueve una celda a la derecha. ¿Cómo quedará la fila superior cuando el marcador llegue al extremo derecho?",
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
      "explanation": "El procedimiento es una forma de ordenamiento burbuja: cuando la pila izquierda es mayor, se intercambian y la pila grande avanza hacia la derecha, mientras el marcador retrocede; cuando la izquierda es menor, el marcador avanza. Repitiendo los movimientos, las pilas mayores empujan a las menores hacia la izquierda y la fila termina ordenada de menor a mayor: 1, 2, 3, 4, 5, 6. Por ejemplo, el 6 viaja hasta la última celda y luego el 5 y el 4 se acomodan detrás.",
      "source": "Bebras Cuba · Sigue cambiando",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-sn-22.webp",
        "alt": "Imagen de la misión original: Sigue cambiando"
      }
    },
    {
      "id": "add-sn-23",
      "categories": [
        "senior"
      ],
      "difficulty": 2,
      "title": "El juego de la vida",
      "prompt": "Una zona de un arroyo está dividida en 9 casillas (3×3). Cada casilla puede albergar una represa. Al final de cada año se aplican estas reglas a la vez: se construye una represa nueva en cada casilla vacía que tenga exactamente 3 represas vecinas; una represa con 2 o 3 represas vecinas se conserva; y una represa con menos de 2 o más de 3 represas vecinas se elimina. Son vecinas todas las casillas que comparten lado o esquina (hasta 8). La configuración actual es: fila superior vacía, represa, represa; fila central vacía, represa, vacía; fila inferior represa, vacía, vacía. ¿Cómo se verá dentro de un año?",
      "type": "single",
      "options": [
        {
          "text": "Fila superior: vacía, represa, represa; fila central: represa, represa, represa; fila inferior: vacía, vacía, represa.",
          "correct": false
        },
        {
          "text": "Fila superior: vacía, represa, represa; fila central: represa, represa, represa; fila inferior: vacía, vacía, vacía.",
          "correct": true
        },
        {
          "text": "Fila superior: represa, represa, represa; fila central: represa, represa, represa; fila inferior: vacía, vacía, vacía.",
          "correct": false
        },
        {
          "text": "Fila superior: vacía, represa, represa; fila central: vacía, represa, vacía; fila inferior: vacía, vacía, vacía.",
          "correct": false
        }
      ],
      "explanation": "Las represas de (1,2) y (1,3) tienen 2 vecinas y se conservan; la de (2,2) tiene 3 y se conserva; la de (3,1) tiene solo 1 y se elimina. Entre las casillas vacías, (2,1) tiene 3 represas vecinas —(1,2), (2,2) y (3,1)— y (2,3) también tiene 3 —(1,2), (1,3) y (2,2)—, así que se construyen represas nuevas en ambas. Las demás casillas vacías no llegan a 3 vecinas. El resultado queda con la fila superior vacía, represa, represa; la central con tres represas; y la inferior vacía.",
      "source": "Bebras Cuba · El juego de la vida",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-sn-23.webp",
        "alt": "Imagen de la misión original: El juego de la vida"
      }
    },
    {
      "id": "add-sn-24",
      "categories": [
        "senior"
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
      "id": "add-sn-25",
      "categories": [
        "senior"
      ],
      "difficulty": 3,
      "title": "Luces encendidas",
      "prompt": "Ocho botones, numerados del 1 al 8 de arriba hacia abajo, envían una señal si alguien se para en ellos. Las cajas triangulares envían señal solo si llega señal por sus DOS entradas; las cuadradas, solo si llega señal por EXACTAMENTE UNA de sus dos entradas. El circuito es: botones 1 y 2 a un triángulo; botones 3 y 4 a un cuadrado; las salidas de esos dos bloques a otro triángulo; botones 5 y 6 a un triángulo; botones 7 y 8 a un cuadrado; las salidas de estos dos últimos bloques a otro cuadrado; y las salidas de los dos bloques anteriores a un triángulo que alimenta la bombilla. ¿Cuál de estos conjuntos de botones enciende la luz?",
      "type": "single",
      "options": [
        {
          "text": "1, 2, 3, 5, 6, 7",
          "correct": false
        },
        {
          "text": "1, 2, 3, 7",
          "correct": true
        },
        {
          "text": "1, 2, 4, 5, 6, 8",
          "correct": false
        },
        {
          "text": "1, 3, 5, 8",
          "correct": false
        },
        {
          "text": "2, 4, 5, 7, 8",
          "correct": false
        }
      ],
      "explanation": "Con 1, 2 y 3, el primer triángulo recibe 1 y 2 y da señal, y el primer cuadrado recibe 3 pero no 4 y también da señal; su triángulo común da señal. Con 5 y 6 apagados, el otro triángulo no da señal, pero el cuadrado de 7 y 8 recibe solo 7 y da señal; el cuadrado final recibe una sola señal y también la transmite. Así el triángulo de la bombilla recibe las dos señales y enciende. En A y C, el cuadrado final recibe dos señales y se apaga; en D falta el botón 2 y en E faltan el 1 y el 6 para los bloques iniciales.",
      "source": "Bebras Cuba · Luces encendidas",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-sn-25.webp",
        "alt": "Imagen de la misión original: Luces encendidas"
      }
    },
    {
      "id": "add-sn-26",
      "categories": [
        "senior"
      ],
      "difficulty": 3,
      "title": "El mapa de la comida",
      "prompt": "El castor Nick escondió provisiones bajo exactamente 5 de los 11 árboles que rodean el estanque. La orilla se representa en una cuadrícula de 5 filas (1 a 5, de arriba abajo) y 5 columnas (A a E, de izquierda a derecha). Los árboles ocupan las casillas A1, B1, C1, D1, E1, A2, A3, A4, A5, B5 y C5. Cada casilla con número indica cuántos árboles que tocan esa casilla (incluidas las diagonales) esconden comida. Los números son: B2 = 2, C2 = 1, D2 = 1, E2 = 1, B3 = 2, B4 = 3, C4 = 2, D4 = 1 y D5 = 1. La imagen muestra tres mapas, A, B y C, con una estrella roja sobre cada árbol propuesto. ¿Cuál mapa marca correctamente los cinco árboles con comida escondida?",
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
      "explanation": "La casilla C4 toca solo los árboles B5 y C5 y vale 2, así que ambos esconden comida; D4 y D5 confirman el de C5. La casilla B4 vale 3 y toca A3, A4, A5, B5 y C5; como B5 y C5 ya cuentan 2, entre A3, A4 y A5 hay exactamente uno. B3 vale 2 y toca A2, A3 y A4, lo que obliga a que A2 y A3 tengan comida y A4 no; entonces A5 tampoco. Con E2 y D2 se deduce que C1 no tiene comida, y el total de 5 árboles deja a D1 como único árbol del borde superior con comida. Los cinco árboles son D1, A2, A3, B5 y C5, que es el mapa B.",
      "source": "Bebras Cuba · El mapa de la comida",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-sn-26.webp",
        "alt": "Imagen de la misión original: El mapa de la comida"
      }
    },
    {
      "id": "add-sn-27",
      "categories": [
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
      "id": "add-sn-28",
      "categories": [
        "senior"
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
    }
  ]
);

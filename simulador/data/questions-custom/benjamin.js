/* Custom question bank for categories: benjamin. */
(window.BEBRAS_QUESTIONS = window.BEBRAS_QUESTIONS || []).push(
  ...[
    {
      "id": "add-bn-01",
      "categories": [
        "benjamin"
      ],
      "difficulty": 2,
      "title": "Partido emocionante",
      "prompt": "En un partido de fútbol, ningún equipo anotó dos goles seguidos: siempre le tocó anotar al otro equipo. Los goleadores fueron, en orden: Andrés, Daniel, Bruno, Sergio, Bautista y Ricardo. En total hubo 6 goles. ¿Cuál fue el resultado final?",
      "type": "single",
      "options": [
        {
          "text": "6 a 0",
          "correct": false
        },
        {
          "text": "5 a 1",
          "correct": false
        },
        {
          "text": "4 a 2",
          "correct": false
        },
        {
          "text": "3 a 3",
          "correct": true
        }
      ],
      "explanation": "Si los goles se alternan entre los dos equipos, cada equipo anota en sus tres turnos: 3 goles para cada uno.",
      "source": "Bebras Cuba · Partido emocionante",
      "shuffleOptions": true
    },
    {
      "id": "add-bn-02",
      "categories": [
        "benjamin"
      ],
      "difficulty": 3,
      "title": "Octágono secreto",
      "prompt": "Un disco tiene 8 secuencias de letras en el sentido de las agujas del reloj: ABC, DEF, GHI, JKL, MNO, PQRS, TUV, WXYZ. El puntero empieza en ABC. Para codificar cada letra se anota cuántas posiciones se gira en el sentido de las agujas del reloj desde la posición actual hasta la secuencia que contiene la letra, y luego el número de la letra dentro de esa secuencia. Ejemplo: PAR se codifica 51 31 53. ¿Qué palabra está codificada como 22 23 73 51?",
      "type": "single",
      "options": [
        {
          "text": "HANS",
          "correct": false
        },
        {
          "text": "CASA",
          "correct": false
        },
        {
          "text": "HOLA",
          "correct": true
        },
        {
          "text": "CUELLO",
          "correct": false
        },
        {
          "text": "PIEL",
          "correct": false
        }
      ],
      "explanation": "Desde ABC, 2 giros llevan a GHI y la letra 2 es H. Desde GHI, 2 giros llevan a MNO y la letra 3 es O. Desde MNO, 7 giros llevan a JKL y la letra 3 es L. Desde JKL, 5 giros llevan a ABC y la letra 1 es A: HOLA.",
      "source": "Bebras Cuba · Octágono secreto",
      "shuffleOptions": true
    },
    {
      "id": "add-bn-03",
      "categories": [
        "benjamin"
      ],
      "difficulty": 2,
      "title": "Tarjeta de cuestionario",
      "prompt": "Una tarjeta representa 4 respuestas. Pregunta 1: el fondo es celeste si la respuesta es A, rosa si es B y morado si es C. Pregunta 2: si la respuesta es A hay una banda gris arriba; si es B, una banda amarilla abajo; si es C, una banda celeste en el medio. Pregunta 3: el centro es una estrella si A, un cuadrado morado si B y un triángulo amarillo si C. Pregunta 4: hay 1 pentágono pequeño si A, 2 si B y 3 si C. Maya respondió: Pregunta 1: B; Pregunta 2: A; Pregunta 3: B; Pregunta 4: B. ¿Qué tarjeta la representa?",
      "type": "single",
      "options": [
        {
          "text": "Fondo rosa, banda gris arriba, cuadrado morado en el centro y dos pentágonos",
          "correct": true
        },
        {
          "text": "Fondo celeste, banda amarilla abajo, estrella en el centro y un pentágono",
          "correct": false
        },
        {
          "text": "Fondo rosa, banda amarilla abajo, triángulo en el centro y dos pentágonos",
          "correct": false
        },
        {
          "text": "Fondo morado, banda celeste en el medio, cuadrado morado en el centro y un pentágono",
          "correct": false
        }
      ],
      "explanation": "Respuesta B en la pregunta 1 da fondo rosa; A en la 2 da la banda gris arriba; B en la 3 da el cuadrado morado; B en la 4 da dos pentágonos.",
      "source": "Bebras Cuba · Tarjeta de cuestionario",
      "shuffleOptions": true
    },
    {
      "id": "add-bn-04",
      "categories": [
        "benjamin"
      ],
      "difficulty": 3,
      "title": "Vamos de compras",
      "prompt": "Benjamin empieza y termina en su casa, marcada con la flecha roja en el mapa. Los números de los caminos son los minutos para ir de un lugar a otro. Hay cuatro negocios: la peluquería a la izquierda, el supermercado en el centro, la panadería arriba a la derecha y la verdulería a la derecha. ¿Cuál es el menor tiempo necesario para visitar los cuatro negocios y volver a casa?",
      "type": "single",
      "options": [
        {
          "text": "50 minutos",
          "correct": false
        },
        {
          "text": "55 minutos",
          "correct": true
        },
        {
          "text": "60 minutos",
          "correct": false
        },
        {
          "text": "65 minutos",
          "correct": false
        }
      ],
      "explanation": "La ruta más corta es: casa → supermercado (5), supermercado → verdulería (10), verdulería → panadería (10), panadería → peluquería (20) y peluquería → casa (10). Total: 55 minutos.",
      "source": "Bebras Cuba · Vamos de compras",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-bn-04.webp",
        "alt": "Imagen de la misión original: Vamos de compras"
      }
    },
    {
      "id": "add-bn-06",
      "categories": [
        "benjamin"
      ],
      "difficulty": 3,
      "title": "Números de casa",
      "prompt": "Los castores escriben los números combinando dos símbolos. El símbolo de la izquierda indica la fila: un cuadrado para los dígitos 0 a 4 y un semicírculo para los dígitos 5 a 9. El símbolo de la derecha indica la columna: una línea horizontal para 0 o 5, dos líneas para 1 o 6, tres líneas para 2 o 7, un triángulo para 3 o 8 y un triángulo con una rayita para 4 o 9. Por ejemplo, el 5 es un semicírculo con una línea. En la casa de la imagen hay cuatro símbolos. ¿Qué número de casa es?",
      "type": "single",
      "options": [
        {
          "text": "1973",
          "correct": true
        },
        {
          "text": "1975",
          "correct": false
        },
        {
          "text": "1873",
          "correct": false
        },
        {
          "text": "2973",
          "correct": false
        }
      ],
      "explanation": "Los símbolos son: cuadrado con dos líneas = 1; semicírculo con triángulo con rayita = 9; semicírculo con tres líneas = 7; cuadrado con triángulo = 3. El número es 1973.",
      "source": "Bebras Cuba · Números de casa",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-bn-06.webp",
        "alt": "Imagen de la misión original: Números de casa"
      }
    },
    {
      "id": "add-bn-07",
      "categories": [
        "benjamin"
      ],
      "difficulty": 3,
      "title": "Relleno de hamburguesas",
      "prompt": "La tabla de la imagen muestra hamburguesas y sus rellenos con letras: hamburguesa 1 (lechuga y carne) = C, F; hamburguesa 2 (tomate, relleno amarillo deshilachado y queso) = A, B, E; hamburguesa 3 (queso, relleno deshilachado y lechuga) = B, E, F; hamburguesa 4 (cebolla, queso y carne) = B, C, D. Comparando las capas se deduce qué letra es cada relleno. ¿Qué hamburguesa de abajo tiene los rellenos A, E y F?",
      "type": "single",
      "options": [
        {
          "text": "Hamburguesa A",
          "correct": true
        },
        {
          "text": "Hamburguesa B",
          "correct": false
        },
        {
          "text": "Hamburguesa C",
          "correct": false
        },
        {
          "text": "Hamburguesa D",
          "correct": false
        }
      ],
      "explanation": "A es el tomate, E es el relleno deshilachado amarillo y F es la lechuga. La hamburguesa A tiene lechuga, tomate y relleno deshilachado: A, E y F.",
      "source": "Bebras Cuba · Relleno de hamburguesas",
      "shuffleOptions": false,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-bn-07.webp",
        "alt": "Imagen de la misión original: Relleno de hamburguesas"
      }
    },
    {
      "id": "add-bn-08",
      "categories": [
        "benjamin"
      ],
      "difficulty": 3,
      "title": "Montañista",
      "prompt": "Bruno siempre sube a la montaña vecina más alta que la suya; si las dos vecinas son más altas, elige la más alta de las dos. Termina cuando ninguna vecina es más alta que la suya. En la imagen hay 11 montañas en fila, numeradas de izquierda a derecha, y la más alta es la 7. ¿Desde qué montañas iniciales llega hasta la cima más alta?",
      "type": "single",
      "options": [
        {
          "text": "Solo desde la montaña 7",
          "correct": false
        },
        {
          "text": "Desde las montañas 6, 7 y 8",
          "correct": true
        },
        {
          "text": "Desde las montañas 5, 6 y 7",
          "correct": false
        },
        {
          "text": "Desde las montañas 7 y 8",
          "correct": false
        }
      ],
      "explanation": "La montaña 8 sube directo a la 7. La 6 también elige la 7 porque es la más alta de sus vecinas. Desde la 5 no puede bajar a la 6 y desde la 9 elige la 10, que es más alta que la 8.",
      "source": "Bebras Cuba · Montañista",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-bn-08.webp",
        "alt": "Imagen de la misión original: Montañista"
      }
    },
    {
      "id": "add-bn-09",
      "categories": [
        "benjamin"
      ],
      "difficulty": 2,
      "title": "Robot conductor",
      "prompt": "Un auto robot obedece los comandos «Adelante n» (avanza n casilleros), «Izquierda» y «Derecha» (gira 90 grados). Empieza mirando hacia la derecha. El camino verde de la imagen es: avanzar 1, girar a la derecha, avanzar 1, girar a la izquierda y avanzar 3, y llega a Beaverland. ¿Cuál programa sigue exactamente ese camino?",
      "type": "single",
      "options": [
        {
          "text": "Adelante 1, Izquierda, Adelante 1, Derecha, Adelante 3",
          "correct": false
        },
        {
          "text": "Adelante 3, Derecha, Adelante 1, Izquierda, Adelante 1",
          "correct": false
        },
        {
          "text": "Adelante 3, Izquierda, Adelante 1, Derecha, Adelante 1",
          "correct": false
        },
        {
          "text": "Adelante 1, Derecha, Adelante 1, Izquierda, Adelante 3",
          "correct": true
        }
      ],
      "explanation": "El camino verde avanza 1 hacia la derecha, gira a la derecha y baja 1, gira a la izquierda y avanza 3 hacia la derecha hasta Beaverland. Ese es el programa D.",
      "source": "Bebras Cuba · Robot conductor",
      "shuffleOptions": true
    },
    {
      "id": "add-bn-10",
      "categories": [
        "benjamin"
      ],
      "difficulty": 3,
      "title": "Árbol familiar",
      "prompt": "En el árbol familiar, una flecha de A a B significa que A es el padre de B. Se sabe que: el padre de Mario se llama Carlos; el tío de Mario se llama Juan; Gustavo es el padre de Juan; Pedro es hijo de Mario; Miguel es hermano de Pedro; Víctor es hijo de David; José, David y Julián son primos de Mario. ¿Quién es el abuelo paterno de Mario?",
      "type": "single",
      "options": [
        {
          "text": "Carlos",
          "correct": false
        },
        {
          "text": "Juan",
          "correct": false
        },
        {
          "text": "Gustavo",
          "correct": true
        },
        {
          "text": "David",
          "correct": false
        }
      ],
      "explanation": "El padre de Mario es Carlos. El tío Juan es hermano de Carlos, y Gustavo es el padre de Juan; por lo tanto Gustavo también es el padre de Carlos, es decir, el abuelo paterno de Mario.",
      "source": "Bebras Cuba · Árbol familiar",
      "shuffleOptions": true
    },
    {
      "id": "add-bn-13",
      "categories": [
        "benjamin"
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
      "id": "add-bn-14",
      "categories": [
        "benjamin"
      ],
      "difficulty": 2,
      "title": "El pirata y el tesoro",
      "prompt": "Un cofre del tesoro está enterrado en algún lugar de la Isla del Tesoro. Un pirata recibió una secuencia de instrucciones para llegar al cofre. La secuencia contiene 4 pasos, y cada paso consiste en moverse exactamente una milla en dirección sur (S) o este (E). La secuencia también garantiza que el pirata no caiga al mar lleno de tiburones. ¿Cuál de las siguientes secuencias de instrucciones ha recibido el pirata?",
      "type": "single",
      "options": [
        {
          "text": "S, S, E, E",
          "correct": false
        },
        {
          "text": "E, E, S, S",
          "correct": false
        },
        {
          "text": "E, S, S, E",
          "correct": false
        },
        {
          "text": "S, E, E, S",
          "correct": true
        }
      ],
      "explanation": "El pirata debe rodear la entrada de mar que hay en la parte inferior central. Primero avanza dos pasos hacia el este por la parte superior de la isla y luego baja dos pasos hacia el sur por el lado derecho hasta llegar al cofre. La secuencia correcta es E, E, S, S.",
      "source": "Bebras Cuba · El pirata y el tesoro",
      "shuffleOptions": false,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-bn-14.webp",
        "alt": "Mapa de la Isla del Tesoro con el pirata arriba a la izquierda y el cofre abajo a la derecha"
      }
    },
    {
      "id": "add-bn-15",
      "categories": [
        "benjamin"
      ],
      "difficulty": 3,
      "title": "Superbebras",
      "prompt": "En el juego de ordenador Superbebras, el fondo es una secuencia de fichas. La computadora agrega constantemente un nuevo mosaico en el lado derecho de la secuencia y elimina un bloque en el lado izquierdo, al mismo tiempo. La computadora elige el nuevo mosaico usando el diagrama de transiciones: busca el mosaico anterior, verifica las flechas que salen de él y elige aleatoriamente uno de los mosaicos a los que apunta. Una de las siguientes imágenes NO es un fondo válido de Superbebras. ¿Cuál?",
      "type": "single",
      "options": [
        {
          "text": "Opción A",
          "correct": false
        },
        {
          "text": "Opción B",
          "correct": false
        },
        {
          "text": "Opción C",
          "correct": true
        },
        {
          "text": "Opción D",
          "correct": false
        }
      ],
      "explanation": "Según el diagrama, el mosaico con el rombo solo puede ir seguido del mosaico liso; el mosaico con la franja marrón solo puede ir seguido de sí mismo o del liso; y el mosaico con las dos patas solo puede ir seguido del liso. La secuencia inválida es la que contiene una transición no permitida entre estos mosaicos. En las opciones del PDF, esa secuencia corresponde a la opción C.",
      "source": "Bebras Cuba · Superbebras",
      "shuffleOptions": false,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-bn-15.webp",
        "alt": "Diagrama de transiciones entre mosaicos de Superbebras y cuatro secuencias de fondo"
      }
    },
    {
      "id": "add-bn-17",
      "categories": [
        "benjamin"
      ],
      "difficulty": 3,
      "title": "Flor mágica",
      "prompt": "Al amanecer, de cada nuevo capullo de una flor mágica crece un tallo. El tallo continúa creciendo durante todo el día. Al atardecer, el tallo se ramifica en dos nuevos botones florales mágicos y deja de crecer. Esto continúa día tras día y la flor mágica se vuelve cada vez más magnífica. ¿Cuántos días lleva creciendo esta flor mágica?",
      "type": "single",
      "options": [
        {
          "text": "5 días",
          "correct": true
        },
        {
          "text": "11 días",
          "correct": false
        },
        {
          "text": "16 días",
          "correct": false
        },
        {
          "text": "32 días",
          "correct": false
        }
      ],
      "explanation": "Cada día, cada botón se divide en dos nuevos botones, por lo que el número de botones se duplica: 1, 2, 4, 8, 16 y 32. La imagen muestra 32 botones florales, así que la flor lleva creciendo 5 días.",
      "source": "Bebras Cuba · Flor mágica",
      "shuffleOptions": false,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-bn-17.webp",
        "alt": "Flor mágica con botones florales que se duplican cada día"
      }
    },
    {
      "id": "add-bn-19",
      "categories": [
        "benjamin"
      ],
      "difficulty": 3,
      "title": "Rompecabezas",
      "prompt": "Hay un castor al que le encantan los rompecabezas y actualmente tiene cuatro rompecabezas. Cada uno consta de 16 piezas dispuestas en una cuadrícula de 4×4. Mientras que las formas de las piezas son las mismas en los cuatro rompecabezas, algunas piezas están compuestas de diferentes colores. El castor va a viajar y quiere llevarse los cuatro rompecabezas, pero no hay espacio suficiente en su maleta. Así que pensó en llevarse las 16 piezas del rompecabezas 1 y piezas adicionales de diferentes colores para poder completar también los otros rompecabezas. ¿Cuántas piezas adicionales tiene que empacar el castor además de las piezas del rompecabezas 1?",
      "type": "single",
      "options": [
        {
          "text": "4",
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
        },
        {
          "text": "12",
          "correct": true
        },
        {
          "text": "15",
          "correct": false
        }
      ],
      "explanation": "Al comparar las cuatro cuadrículas posición por posición, se cuentan las variantes de color distintas que aparecen en cada posición. En total hacen falta 28 piezas diferentes para poder formar los cuatro rompecabezas. Como el castor ya lleva las 16 piezas del rompecabezas 1, necesita 28 − 16 = 12 piezas adicionales.",
      "source": "Bebras Cuba · Rompecabezas",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-bn-19.webp",
        "alt": "Cuatro rompecabezas de 4×4 con las mismas formas de piezas y distintos colores"
      }
    },
    {
      "id": "add-bn-20",
      "categories": [
        "benjamin"
      ],
      "difficulty": 3,
      "title": "Árbol familiar",
      "prompt": "Mario desea tener el árbol familiar de todos los hombres de su familia. Se sabe que: Víctor es hijo de David; Igor tiene un solo hijo llamado Patricio; Miguel es hermano de Pedro; Gustavo es el padre de Juan; el padre de Mario se llama Carlos; Pedro es hijo de Mario; el tío de Mario se llama Juan; José, David y Julián son primos de Mario; y en la familia también está Pablo. Una flecha de A a B significa que A es el padre de B. ¿Quién es el abuelo paterno de Mario?",
      "type": "single",
      "options": [
        {
          "text": "Carlos",
          "correct": false
        },
        {
          "text": "Juan",
          "correct": false
        },
        {
          "text": "Gustavo",
          "correct": true
        },
        {
          "text": "David",
          "correct": false
        }
      ],
      "explanation": "El padre de Mario es Carlos. El tío de Mario es Juan, que es hermano de Carlos. Como Gustavo es el padre de Juan, también es el padre de Carlos; por tanto, Gustavo es el abuelo paterno de Mario.",
      "source": "Bebras Cuba · Árbol familiar",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-bn-20.webp",
        "alt": "Árbol familiar incompleto con Mario y varios nodos vacíos"
      }
    },
    {
      "id": "add-bn-22",
      "categories": [
        "benjamin"
      ],
      "difficulty": 2,
      "title": "Árboles",
      "prompt": "Andrea quiere colocar árboles en su jardín y debe cercarlos de manera que todos los árboles queden dentro de la cerca. Si vemos los árboles desde arriba, la cerca forma el contorno exterior que rodea a todos los árboles. En el ejemplo con 6 árboles, solo 5 son tocados por la cerca porque uno queda en el interior. Ahora Andrea plantó más árboles, como se ve en la imagen. ¿Cuántos árboles tocará la cerca?",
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
        },
        {
          "text": "8",
          "correct": false
        },
        {
          "text": "9",
          "correct": false
        }
      ],
      "explanation": "La cerca debe rodear todos los árboles y tocará los que quedan en el contorno exterior, es decir, los vértices del polígono convexo que envuelve a todos los árboles. En la imagen, los árboles que tocan la cerca son 6: el de arriba a la izquierda, el de arriba a la derecha, el de la derecha, el de abajo a la derecha, el de abajo al centro y el de abajo a la izquierda. Los árboles del centro y los intermedios quedan dentro y no son tocados por la cerca.",
      "source": "Bebras Cuba · Árboles",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-bn-22.webp",
        "alt": "Vista desde arriba de varios árboles verdes en un jardín"
      }
    },
    {
      "id": "add-bn-23",
      "categories": [
        "benjamin"
      ],
      "difficulty": 3,
      "title": "Clara ama las flores",
      "prompt": "A Clara le encanta armar un ramillete multicolor. En la florería hay gladiolos, lirios, tulipanes y rosas, y cada flor está disponible en azul, amarillo y blanco. Clara quiere un ramillete de 6 flores que cumpla estas pautas: a) cada color debe repetirse 2 veces; b) las flores del mismo tipo no deben tener el mismo color; c) cada tipo de flor debe repetirse como máximo 2 veces. ¿Qué ramillete se llevó Clara?",
      "type": "single",
      "options": [
        {
          "text": "Ramillete A",
          "correct": false
        },
        {
          "text": "Ramillete B",
          "correct": false
        },
        {
          "text": "Ramillete C",
          "correct": false
        },
        {
          "text": "Ramillete D",
          "correct": true
        }
      ],
      "explanation": "El ramillete D cumple todas las reglas: tiene 6 flores con exactamente dos de cada color (azul, amarillo y blanco), no repite el mismo color dentro de un mismo tipo de flor y ningún tipo de flor aparece más de dos veces. Los ramilletes A, B y C incumplen al menos una de las condiciones.",
      "source": "Bebras Cuba · Clara ama las flores",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-bn-23.jpg",
        "alt": "Cuatro ramilletes de flores A, B, C y D con rosas, tulipanes, lirios y gladiolos en azul, amarillo y blanco"
      }
    },
    {
      "id": "add-bn-26",
      "categories": [
        "benjamin"
      ],
      "difficulty": 3,
      "title": "Robot flotante",
      "prompt": "El pequeño castor creó un robot que nada de acuerdo con los siguientes comandos: 1) Nada hacia adelante; 2) Cuando es posible dobla a la izquierda. El castor puso a andar su robot en su casa, en el estanque A. ¿En qué estanque terminará su viaje?",
      "type": "single",
      "options": [
        {
          "text": "Estanque A",
          "correct": true
        },
        {
          "text": "Estanque B",
          "correct": false
        },
        {
          "text": "Estanque G",
          "correct": false
        },
        {
          "text": "Estanque L",
          "correct": false
        }
      ],
      "explanation": "El robot sale del estanque A hacia la izquierda. Al llegar al canal vertical, como puede doblar a la izquierda, gira hacia abajo. En la unión inferior gira a la izquierda hacia la derecha, sube por el canal derecho, en la unión superior gira a la izquierda hacia la izquierda y baja por el canal izquierdo. Al llegar al ramal del estanque A, este queda a su izquierda, así que gira hacia él y termina su viaje en el estanque A.",
      "source": "Bebras Cuba · Robot flotante",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-bn-26.webp",
        "alt": "Red de canales con estanques A-L y un robot flotante en el estanque A"
      }
    }
  ]
);

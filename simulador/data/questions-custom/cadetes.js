/* Custom question bank for categories: cadetes. */
(window.BEBRAS_QUESTIONS = window.BEBRAS_QUESTIONS || []).push(
  ...[
    {
      "id": "add-cd-01",
      "categories": [
        "cadetes"
      ],
      "difficulty": 3,
      "title": "Cambio de vías",
      "prompt": "Ocho trenes, de la A a la H, entran por el divisor X1. El tren A debe terminar en la estación A, el B en la B, y así sucesivamente. Cada divisor X1…X7 dirige al principio hacia la izquierda (la rama superior) y, después de que pasa un tren, cambia de dirección. El árbol es: X1 lleva a X2 (arriba) o X3 (abajo); X2 a X4 o X5; X3 a X6 o X7; X4 a las estaciones A o B; X5 a C o D; X6 a E o F; X7 a G u H. ¿En qué orden deben pasar los trenes por X1 para que cada uno llegue a su estación?",
      "type": "single",
      "options": [
        {
          "text": "Orden 1: A, E, C, G, B, F, D, H",
          "correct": true
        },
        {
          "text": "Orden 2: A, D, C, G, B, F, E, H",
          "correct": false
        },
        {
          "text": "Orden 3: A, G, C, D, B, F, E, H",
          "correct": false
        },
        {
          "text": "Orden 4: A, C, E, D, F, G, H, B",
          "correct": false
        }
      ],
      "explanation": "Siguiendo los cambios de dirección de cada divisor, el orden A, E, C, G, B, F, D, H hace que cada tren salga por su propia estación. Los otros órdenes dejan trenes cruzados.",
      "source": "Bebras Cuba · Cambio de vías",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-cd-01.webp",
        "alt": "Imagen de la misión original: Cambio de vías"
      }
    },
    {
      "id": "add-cd-02",
      "categories": [
        "cadetes"
      ],
      "difficulty": 3,
      "title": "Bolos de bowling",
      "prompt": "Hay cuatro bolos en fila, de izquierda a derecha: A, B, C, D. En cada turno se puede derribar un bolo solo o dos bolos vecinos. Gana quien derriba el último bolo. Martina juega primero. ¿Qué debe derribar primero para asegurarse la victoria?",
      "type": "single",
      "options": [
        {
          "text": "Solo el bolo A",
          "correct": false
        },
        {
          "text": "Solo el bolo B",
          "correct": false
        },
        {
          "text": "Los dos bolos del medio: B y C",
          "correct": true
        },
        {
          "text": "Los dos bolos C y D",
          "correct": false
        }
      ],
      "explanation": "Si derriba B y C, quedan A y D separados, como dos montones de un bolo. Haga lo que haga Diana, Martina puede derribar el último bolo que quede solo.",
      "source": "Bebras Cuba · Bolos de bowling",
      "shuffleOptions": true
    },
    {
      "id": "add-cd-03",
      "categories": [
        "cadetes"
      ],
      "difficulty": 3,
      "title": "Hansel y Gretel",
      "prompt": "Hay 3 piedras negras y 7 piedras blancas. En cada turno, un jugador puede tomar hasta dos piedras negras o hasta tres piedras blancas. Gana quien tome la última piedra de cualquier color. Gretel juega primero. ¿Qué debe tomar en su primer turno para asegurarse la victoria?",
      "type": "single",
      "options": [
        {
          "text": "Dos piedras negras",
          "correct": false
        },
        {
          "text": "Una piedra negra",
          "correct": false
        },
        {
          "text": "Tres piedras blancas",
          "correct": true
        },
        {
          "text": "Dos piedras blancas",
          "correct": false
        }
      ],
      "explanation": "Tomando tres blancas quedan 3 negras y 4 blancas. Desde ahí, cualquier jugada de Hansel puede ser compensada por Gretel hasta quedarse con la última piedra.",
      "source": "Bebras Cuba · Hansel y Gretel",
      "shuffleOptions": true
    },
    {
      "id": "add-cd-04",
      "categories": [
        "cadetes"
      ],
      "difficulty": 1,
      "title": "Aspiradora robot",
      "prompt": "Una aspiradora robot que apunta hacia el norte tiene dos ruedas separadas que pueden moverse hacia adelante a velocidades distintas. Ambas ruedas avanzan, pero la rueda derecha va más rápido que la izquierda. ¿Qué camino sigue el robot?",
      "type": "single",
      "options": [
        {
          "text": "Se curva hacia la izquierda",
          "correct": true
        },
        {
          "text": "Se curva hacia la derecha",
          "correct": false
        },
        {
          "text": "Avanza en línea recta",
          "correct": false
        },
        {
          "text": "Gira en el sitio",
          "correct": false
        }
      ],
      "explanation": "Si la rueda derecha avanza más rápido que la izquierda, el robot gira hacia el lado de la rueda lenta: hacia la izquierda.",
      "source": "Bebras Cuba · Aspiradora robot",
      "shuffleOptions": true
    },
    {
      "id": "add-cd-05",
      "categories": [
        "cadetes"
      ],
      "difficulty": 3,
      "title": "Electrodomésticos",
      "prompt": "Cinco botones controlan cinco aparatos, todos apagados al principio. Al presionar un botón se enciende o apaga todo lo que tiene conectado: A: televisor, cafetera y aspiradora; B: computadora, lavadora y cafetera; C: computadora, televisor y aspiradora; D: lavadora y televisor; E: televisor y aspiradora. Presionar el mismo botón dos veces no cambia nada. ¿Qué combinación enciende solo el televisor y la cafetera?",
      "type": "single",
      "options": [
        {
          "text": "B + C + D + E",
          "correct": true
        },
        {
          "text": "A + C + D + E",
          "correct": false
        },
        {
          "text": "A + B + C + E",
          "correct": false
        },
        {
          "text": "A + B + D + E",
          "correct": false
        }
      ],
      "explanation": "Con B, C, D y E cada aparato se alterna un número par de veces, excepto el televisor y la cafetera, que quedan encendidos. La computadora, la lavadora y la aspiradora se apagan dos veces y quedan apagadas.",
      "source": "Bebras Cuba · Electrodomésticos",
      "shuffleOptions": true
    },
    {
      "id": "add-cd-06",
      "categories": [
        "cadetes"
      ],
      "difficulty": 3,
      "title": "En la biblioteca",
      "prompt": "Susana busca un libro así: convierte las primeras letras de cada palabra del título en números con A=1, B=2, …, Z=26. Después aplica este cálculo sobre todos los números en orden: empieza con el primero, lo multiplica por 2 y le suma el siguiente, repite con cada número siguiente, y al final se queda solo con los dos últimos dígitos del resultado. El penúltimo dígito es la fila y el último dígito es la columna de la estantería. Ejemplo: «Diques para Dummies» da D=4, P=16, D=4; cálculo: ((4×2)+16)×2+4 = 52, así que fila 5, columna 2. ¿Dónde está el libro «Como Evitar Árboles que Caen»? Las filas se cuentan de arriba hacia abajo y las columnas de izquierda a derecha.",
      "type": "single",
      "options": [
        {
          "text": "Fila 2, columna 9",
          "correct": true
        },
        {
          "text": "Fila 2, columna 5",
          "correct": false
        },
        {
          "text": "Fila 9, columna 2",
          "correct": false
        },
        {
          "text": "Fila 5, columna 2",
          "correct": false
        }
      ],
      "explanation": "Las primeras letras son C=3, E=5, A=1, Q=17, C=3. El cálculo es ((((3×2)+5)×2+1)×2+17)×2+3 = 129. Los dos últimos dígitos son 29: fila 2, columna 9.",
      "source": "Bebras Cuba · En la biblioteca",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-cd-06.webp",
        "alt": "Imagen de la misión original: En la biblioteca"
      }
    },
    {
      "id": "add-cd-20",
      "categories": [
        "cadetes"
      ],
      "difficulty": 3,
      "title": "Hansel y Gretel",
      "prompt": "Hansel y Gretel están jugando un juego. Hay 3 piedras negras y 7 piedras blancas. En cada turno, un jugador puede tomar hasta dos piedras negras o hasta tres piedras blancas. El jugador que toma la última piedra de cualquier color gana el juego. Gretel va primero. ¿Qué piedra o piedras necesita tomar en su primer turno para asegurarse de ganar el juego?",
      "type": "single",
      "options": [
        {
          "text": "1 piedra blanca",
          "correct": false
        },
        {
          "text": "2 piedras negras",
          "correct": false
        },
        {
          "text": "3 piedras blancas",
          "correct": true
        },
        {
          "text": "No importa cuántas piedras tome.",
          "correct": false
        }
      ],
      "explanation": "Gretel debe tomar 3 piedras blancas en su primer turno. Así quedan 3 piedras negras y 4 piedras blancas. Desde esa posición, cualquier jugada de Hansel puede ser respondida por Gretel de modo que se mantenga una posición ganadora hasta que ella tome la última piedra. Las otras cantidades iniciales permiten que Hansel fuerce la victoria.",
      "source": "Bebras Cuba · Hansel y Gretel",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-cd-20.webp",
        "alt": "Tres piedras negras y siete piedras blancas sobre una superficie verde"
      }
    },
    {
      "id": "add-cd-19",
      "categories": [
        "cadetes"
      ],
      "difficulty": 3,
      "title": "Bicicleta eléctrica",
      "prompt": "Al darse cuenta de que el parque de atracciones está a punto de cerrar, el pequeño Castor se sube a su bicicleta eléctrica y se apresura hacia la salida. En el mapa hay tramos de camino azules y rojos. Puede cambiar una celda de batería en ciertos puntos y recargar instantáneamente la energía de la bicicleta en un 20 %. La bicicleta tiene dos modos de velocidad: lento y rápido. No puede cambiar de modo durante una sección de la ruta, pero puede cambiar de modo al final de una sección. La tabla muestra el tiempo y el porcentaje de energía necesarios para recorrer cada sección en ambos modos. La bicicleta está cargada al 20 % cuando arranca y tiene que llegar a la salida antes de que se acabe la energía. ¿Cuántos segundos necesita al menos Castor para llegar a la salida?",
      "type": "single",
      "options": [
        {
          "text": "100 segundos",
          "correct": false
        },
        {
          "text": "200 segundos",
          "correct": false
        },
        {
          "text": "150 segundos",
          "correct": false
        },
        {
          "text": "130 segundos",
          "correct": true
        }
      ],
      "explanation": "Para minimizar el tiempo hay que combinar los modos lento y rápido de manera que la batería alcance hasta la salida, aprovechando las recargas de 20 % en los puntos indicados. La mejor combinación posible consume la energía disponible de forma válida y recorre el trayecto en 130 segundos. No es posible lograrlo en 100 segundos porque la batería se agotaría antes, y las opciones de 150 y 200 segundos son más lentas que la ruta óptima.",
      "source": "Bebras Cuba · Bicicleta eléctrica",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-cd-19.webp",
        "alt": "Mapa del parque con tramos azules y rojos, puntos de recarga y la bicicleta eléctrica de Castor"
      }
    },
    {
      "id": "add-cd-18",
      "categories": [
        "cadetes"
      ],
      "difficulty": 3,
      "title": "Mensaje secreto",
      "prompt": "Los castores Diego y Oscar intercambian mensajes que consisten en 12 dígitos con 0 y 1. En el primer paso de codificación, reemplazan un par de dígitos consecutivos por un carácter A, B, C o D: 00 = A, 01 = B, 10 = C y 11 = D. En el segundo paso, reemplazan un par de caracteres consecutivos usando una tabla de equivalencias: AA = 0, AB = 1, AC = 2, AD = 3, BA = 4, BB = 5, BC = 6, BD = 7, CA = 8, CB = 9, CC = A, CD = B, DA = C, DB = D, DC = E y DD = F. Si el mensaje final de Diego y Oscar es C13, ¿cuál fue el mensaje inicial en los dígitos 0 y 1?",
      "type": "single",
      "options": [
        {
          "text": "11 00 00 01 00 11",
          "correct": true
        },
        {
          "text": "10 10 10 10 11 11",
          "correct": false
        },
        {
          "text": "10 10 10 11 10 11",
          "correct": false
        },
        {
          "text": "10 10 11 00 10 01",
          "correct": false
        }
      ],
      "explanation": "Se decodifica de atrás hacia adelante. En la segunda tabla: C = DA, 1 = AB y 3 = AD, así que las letras del primer paso fueron D A A B A D. En la primera tabla: D = 11, A = 00, A = 00, B = 01, A = 00 y D = 11. Por tanto, el mensaje inicial es 11 00 00 01 00 11.",
      "source": "Bebras Cuba · Mensaje secreto",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-jr-02.webp",
        "alt": "Dos castores intercambiando un mensaje codificado C13"
      }
    },
    {
      "id": "add-cd-17",
      "categories": [
        "cadetes"
      ],
      "difficulty": 3,
      "title": "Escuela de magia",
      "prompt": "La escuela de magia tiene dos plantas. Los suelos están exactamente uno encima del otro. Ambos están divididos en cuadrados y hay muros entre algunos cuadrados. El estudiante mago Rubén necesita 1 segundo para moverse de un cuadrado al siguiente en el mismo piso. Rubén ha olvidado cómo atravesar paredes, pero puede pasar de un piso al cuadrado correspondiente en el otro piso; le toma 5 segundos hacer esto. Rubén quiere llegar del cuadrado A al cuadrado B lo más rápido posible. ¿Cuántos segundos necesita Rubén al menos para hacer esto?",
      "type": "single",
      "options": [
        {
          "text": "6 segundos",
          "correct": false
        },
        {
          "text": "16 segundos",
          "correct": false
        },
        {
          "text": "18 segundos",
          "correct": false
        },
        {
          "text": "20 segundos",
          "correct": true
        }
      ],
      "explanation": "La ruta más rápida válida usa dos cambios de piso y 10 movimientos entre casillas vecinas. Desde A = L(2,2), se cambia al piso derecho en R(2,2) (5 s); luego se recorre R(2,2) → R(1,2) → R(1,3) → R(1,4) → R(2,4) → R(2,5) → R(3,5) → R(4,5) → R(4,6) → R(5,6) → R(5,5) (10 s); y finalmente se cambia al piso izquierdo en L(5,5) = B (5 s). Total: 5 + 10 + 5 = 20 segundos. Esta ruta no usa diagonales y respeta los muros.",
      "source": "Bebras Cuba · Escuela de magia",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-cd-17.webp",
        "alt": "Dos plantas de una escuela de magia con muros y los cuadrados A y B"
      }
    }
  ]
);

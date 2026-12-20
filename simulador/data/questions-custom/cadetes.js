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
      "id": "add-cd-07",
      "categories": [
        "cadetes"
      ],
      "difficulty": 3,
      "title": "Las noticias viajan rápido",
      "prompt": "Doce castores están conectados por cuerdas como se ve en la imagen. Cuando un castor escucha una noticia, la pasa inmediatamente a todos sus vecinos. Ya se sabe que si empieza F, en la siguiente ronda escuchan L, B y C. ¿A qué castor hay que informarle primero para que todos se enteren lo antes posible?",
      "type": "single",
      "options": [
        {
          "text": "Poste A",
          "correct": false
        },
        {
          "text": "Poste B",
          "correct": true
        },
        {
          "text": "Poste D",
          "correct": false
        },
        {
          "text": "Poste J",
          "correct": false
        }
      ],
      "explanation": "Si empieza B, en la primera ronda escuchan J, A y D; en la segunda, todos los demás quedan informados. Ningún otro poste consigue informar a los 12 en tan pocas rondas.",
      "source": "Bebras Cuba · Las noticias viajan rápido",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-cd-07.webp",
        "alt": "Imagen de la misión original: Las noticias viajan rápido"
      }
    },
    {
      "id": "add-cd-08",
      "categories": [
        "cadetes"
      ],
      "difficulty": 3,
      "title": "Tiendas de comestibles",
      "prompt": "Cada ciudad (círculo verde) debe tener cerca una tienda. Una tienda solo puede abrirse en un cuadrado y está cerca de las ciudades directamente conectadas con ese cuadrado por un camino, sin pasar por otra ciudad. Observa el mapa de la imagen. ¿Cuál es el número mínimo de tiendas que hay que abrir para que todas las ciudades tengan una cerca?",
      "type": "single",
      "options": [
        {
          "text": "3 tiendas",
          "correct": false
        },
        {
          "text": "4 tiendas",
          "correct": false
        },
        {
          "text": "5 tiendas",
          "correct": true
        },
        {
          "text": "6 tiendas",
          "correct": false
        }
      ],
      "explanation": "Las dos ciudades de las esquinas inferiores obligan a abrir sus dos cuadrados extremos, y entre las ciudades restantes hacen falta tres cuadrados más que las cubran a todas. Con cinco tiendas alcanza y con cuatro no.",
      "source": "Bebras Cuba · Tiendas de comestibles",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-cd-08.webp",
        "alt": "Imagen de la misión original: Tiendas de comestibles"
      }
    }
  ]
);

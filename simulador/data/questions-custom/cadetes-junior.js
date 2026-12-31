/* Custom question bank for categories: cadetes, junior. */
(window.BEBRAS_QUESTIONS = window.BEBRAS_QUESTIONS || []).push(
  ...[
    {
      "id": "add-jr-05",
      "categories": [
        "cadetes",
        "junior"
      ],
      "difficulty": 2,
      "title": "Creando números",
      "prompt": "Olivia construyó una torre de 6 bloques: 7, 4, 5, 3, 6 y 5, de arriba hacia abajo. Saca los bloques uno por uno desde arriba y coloca cada uno a la izquierda o a la derecha del número que va formando. ¿Cuál opción muestra el menor número que puede formar?",
      "type": "single",
      "options": [
        {
          "text": "3 4 7 5 6 5",
          "correct": true
        },
        {
          "text": "7 3 4 6 5 5",
          "correct": false
        },
        {
          "text": "3 5 4 5 6 5",
          "correct": false
        },
        {
          "text": "6 5 7 4 3 5",
          "correct": false
        }
      ],
      "explanation": "Primero sale el 7. El 4 se coloca a la izquierda (47); el 5, a la derecha (475); el 3, a la izquierda (3475); el 6, a la derecha (34756); y el último 5, a la derecha (347565). Ese es el menor número posible.",
      "source": "Bebras Cuba · Creando números",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-jr-05.webp",
        "alt": "Torre de seis bloques numerados de arriba hacia abajo: 7, 4, 5, 3, 6 y 5"
      }
    },
    {
      "id": "add-cd-12",
      "categories": [
        "cadetes",
        "junior"
      ],
      "difficulty": 3,
      "title": "El cuadrado",
      "prompt": "Debes crear un cuadrado con cuatro cartas. Dos bordes en contacto deben mostrar el mismo símbolo. Si quieres crear un cuadrado con las cartas A, B, C, D y E de la imagen, ¿qué carta NO vas a usar?",
      "type": "single",
      "options": [
        {
          "text": "Carta A",
          "correct": false
        },
        {
          "text": "Carta B",
          "correct": false
        },
        {
          "text": "Carta C",
          "correct": true
        },
        {
          "text": "Carta D",
          "correct": false
        },
        {
          "text": "Carta E",
          "correct": false
        }
      ],
      "explanation": "La carta C tiene dos bordes con estrella azul y un borde con una nube negra; ninguno de esos símbolos aparece en otra carta. En un cuadrado de 2×2 cada carta es una esquina y necesita dos bordes interiores que coincidan con las cartas vecinas. La carta C solo tiene un borde que puede coincidir con otra carta, el rectángulo rosa, por lo que no puede formar parte del cuadrado. Las cartas A, B, D y E sí pueden colocarse formando un cuadrado válido.",
      "source": "Bebras · El cuadrado",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-cd-12.webp",
        "alt": "Cinco cartas A, B, C, D y E con símbolos en sus bordes"
      }
    },
    {
      "id": "add-cd-07",
      "categories": [
        "cadetes",
          "junior"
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
      "id": "add-cd-13",
      "categories": [
        "cadetes",
          "junior",
      ],
      "difficulty": 3,
      "title": "Apilar frutas",
      "prompt": "Por la noche, el padre, la madre, Dorie y Ron Castor preparan sus cuatro cajas de desayuno. En cada caja entra una fruta diferente y luego se apilan las cajas. Por la mañana, quien sale de la madriguera simplemente agarra la caja superior del montón sin mirar. Los castores no saben exactamente en qué orden salen, pero la madre siempre va antes que Dorie y el padre siempre se va último. Quieren que las frutas se coloquen en la pila de cajas de tal manera que cada uno obtenga la fruta que le guste. Observa la tabla de frutas que le gustan a cada castor. ¿Cuál de estas pilas de frutas cumple con el orden correcto?",
      "type": "single",
      "options": [
        {
          "text": "Pila A",
          "correct": false
        },
        {
          "text": "Pila B",
          "correct": false
        },
        {
          "text": "Pila C",
          "correct": true
        }
      ],
      "explanation": "El padre se va último, así que la caja inferior debe ser la única fruta que le gusta: naranja. Esto descarta la pila A. En la pila C, de arriba hacia abajo, las frutas son fresa, manzana, pera y naranja. Si la madre sale antes que Dorie y Ron puede estar en cualquiera de los tres primeros puestos, todas las combinaciones posibles funcionan: la madre acepta fresa o manzana, Dorie acepta manzana o pera y Ron acepta fresa, manzana o pera. La pila B falla porque la pera queda arriba y la madre no le gusta la pera. Por tanto, la pila correcta es la C.",
      "source": "Bebras Cuba · Apilar frutas",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-cd-13.webp",
        "alt": "Tabla de frutas que le gustan a cada castor y tres pilas de cajas A, B y C"
      }
    },
    {
      "id": "add-cd-08",
      "categories": [
        "cadetes",
          "junior",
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
    },
    {
      "id": "add-cd-16",
      "categories": [
        "cadetes",
        "junior",
      ],
      "difficulty": 3,
      "title": "Mapas de calor",
      "prompt": "Una máquina de escribir puede reconocer cinco imágenes que representan las letras I, T, O, C y L. En el mapa de calor de una imagen, el color de un cuadrado indica la singularidad del color del píxel en esa posición en las otras imágenes: cuanto más claro es el color, más exclusivo es el píxel. ¿Qué imagen tiene el mapa de calor mostrado?",
      "type": "single",
      "options": [
        {
          "text": "Imagen A: letra T",
          "correct": false
        },
        {
          "text": "Imagen B: letra O",
          "correct": true
        },
        {
          "text": "Imagen C: letra C",
          "correct": false
        },
        {
          "text": "Imagen D: letra L",
          "correct": false
        }
      ],
      "explanation": "El mapa de calor corresponde a la letra O: su centro blanco es único, el cuadrado central inferior negro es común y las posiciones restantes tienen la singularidad indicada por los colores del mapa. Por tanto, la imagen correcta es la B.",
      "source": "Bebras Cuba · Mapas de calor",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-cd-16.webp",
        "alt": "Cuatro imágenes de letras A, B, C y D y el mapa de calor correspondiente"
      }
    },
    {
      "id": "add-cd-20",
      "categories": [
        "cadetes",
          "junior",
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
    }
  ]
);

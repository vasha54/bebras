/* Custom question bank for categories: superpeques, peques. */
(window.BEBRAS_QUESTIONS = window.BEBRAS_QUESTIONS || []).push(
  ...[
    {
      "id": "add-pq-11",
      "categories": [
        "superpeques",
        "peques"
      ],
      "difficulty": 2,
      "title": "Paseo en triciclo",
      "prompt": "Las ruedas del triciclo tienen dibujado el patrón ● ▶ ☆ ■ □. Al cruzar un charco, solo la rueda delantera va dejando huellas con ese patrón, en orden. Después de la huella ●, ¿qué cuatro figuras aparecerán?",
      "type": "single",
      "options": [
        {
          "text": "▷ ☆ ■ □",
          "correct": false
        },
        {
          "text": "▶ ★ □ ■",
          "correct": false
        },
        {
          "text": "▷ ★ □ ■",
          "correct": false
        },
        {
          "text": "▶ ☆ ■ □",
          "correct": true
        }
      ],
      "explanation": "El patrón se repite siempre en el mismo orden: después del círculo viene el triángulo relleno, luego la estrella hueca, el cuadrado relleno y el cuadrado hueco. Esa secuencia es la opción D.",
      "source": "Bebras Cuba · Paseo en triciclo",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-pq-11.webp",
        "alt": "Triciclo con el patrón de figuras en la rueda y la huella que deja"
      }
    },
    {
      "id": "add-sp-11",
      "categories": [
        "superpeques",
        "peques"
      ],
      "difficulty": 2,
      "title": "Tazones",
      "prompt": "Tres hermanos quieren desayunar en 3 tazones del mismo diseño. La pila incluye tazones con muchos diseños diferentes y solo se pueden quitar desde la parte superior. ¿Cuál es la menor cantidad de tazones que se deben quitar para obtener 3 tazones del mismo diseño?",
      "type": "single",
      "options": [
        {
          "text": "13",
          "correct": true
        },
        {
          "text": "14",
          "correct": false
        },
        {
          "text": "15",
          "correct": false
        },
        {
          "text": "16",
          "correct": false
        }
      ],
      "explanation": "La pila tiene 16 tazones: los tazones naranjas ocupan las posiciones 1, 5 y 13. Ningún otro diseño completa sus tres ejemplares antes, así que hay que quitar 13 tazones para tener 3 naranjas.",
      "source": "Bebras Cuba · Tazones",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-sp-11.webp",
        "alt": "Pila de tazones de colores apilados en una cocina"
      }
    },
    {
      "id": "add-sp-12",
      "categories": [
        "superpeques",
          "peques"
      ],
      "difficulty": 2,
      "title": "Simón dice",
      "prompt": "Cuando se presiona el botón, los colores se mueven como muestra la imagen. Al principio están: arriba a la izquierda rojo, arriba a la derecha verde, abajo a la izquierda azul y abajo a la derecha amarillo. Después de una pulsación quedan: arriba a la izquierda azul, arriba a la derecha rojo, abajo a la izquierda amarillo y abajo a la derecha verde. Si presionamos el botón una vez más, ¿cómo quedarán los colores en este orden: arriba a la izquierda, arriba a la derecha, abajo a la izquierda, abajo a la derecha?",
      "type": "single",
      "options": [
        {
          "text": "Amarillo, azul, verde, rojo",
          "correct": true
        },
        {
          "text": "Rojo, verde, azul, amarillo",
          "correct": false
        },
        {
          "text": "Azul, rojo, amarillo, verde",
          "correct": false
        },
        {
          "text": "Verde, amarillo, rojo, azul",
          "correct": false
        }
      ],
      "explanation": "Cada color se mueve a la siguiente esquina en el mismo ciclo: el rojo va de arriba a la izquierda a arriba a la derecha, el verde a abajo a la derecha, el amarillo a abajo a la izquierda y el azul a arriba a la izquierda. Aplicando el ciclo otra vez se obtiene: amarillo, azul, verde, rojo.",
      "source": "Bebras Cuba · Simón dice",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-sp-12.webp",
        "alt": "Cuadrado con colores rojo, verde, azul y amarillo que se mueven al presionar un botón"
      }
    },
    {
      "id": "add-pq-08",
      "categories": [
        "peques",
        "superpeques",
      ],
      "difficulty": 2,
      "title": "Cumpleaños",
      "prompt": "En Beaverland solo existen los números 0 y 1. En la tabla de la imagen, 0000 es el 0, 0001 es el 1, 0010 es el 2, y así hasta 1101 que es el 13. Encender una vela significa 1 y apagarla significa 0. En el pastel hay cuatro velas: encendida, encendida, apagada, apagada. ¿Cuántos años tiene el castor?",
      "type": "single",
      "options": [
        {
          "text": "3 años",
          "correct": false
        },
        {
          "text": "10 años",
          "correct": false
        },
        {
          "text": "12 años",
          "correct": true
        },
        {
          "text": "13 años",
          "correct": false
        }
      ],
      "explanation": "Las velas forman el código 1100, que en la tabla corresponde al número 12.",
      "source": "Bebras Cuba · Cumpleaños",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-pq-08.webp",
        "alt": "Imagen de la misión original: Cumpleaños"
      }
    },
    {
      "id": "add-sp-14",
      "categories": [
        "superpeques",
        "peques"
      ],
      "difficulty": 1,
      "title": "Pajarera",
      "prompt": "Estás construyendo una pajarera para un amigo que te ha dado estas instrucciones: “Me gustaría una pajarera con dos ventanas y un corazón”. Observa las cuatro pajareras de la imagen. ¿Qué pajarera se ajusta a esas reglas?",
      "type": "single",
      "options": [
        {
          "text": "Casa 1",
          "correct": false
        },
        {
          "text": "Casa 2",
          "correct": false
        },
        {
          "text": "Casa 3",
          "correct": true
        },
        {
          "text": "Casa 4",
          "correct": false
        }
      ],
      "explanation": "La Casa 3 tiene exactamente dos ventanas y un corazón. La Casa 1 tiene una ventana y dos corazones; la Casa 2 tiene dos ventanas pero ninguna corazón; y la Casa 4 tiene una ventana, un corazón y una estrella.",
      "source": "Bebras Cuba · Pajarera",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-sp-14.webp",
        "alt": "Cuatro pajareras de colores con ventanas, corazones y estrellas"
      }
    },
    {
      "id": "add-sp-13",
      "categories": [
        "superpeques",
          "peques"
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
      "id": "add-sp-02",
      "categories": [
        "superpeques",
          "peques"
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
      "id": "add-sp-08",
      "categories": [
        "superpeques",
          "peques"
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
      "shuffleOptions": false,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-sp-08.webp",
        "alt": "Imagen de la misión original: Pinturas Bebras"
      }
    },
    {
      "id": "add-pq-09",
      "categories": [
        "peques",
        "superpeques",
      ],
      "difficulty": 2,
      "title": "Mañana",
      "prompt": "Las acciones de la mañana están en una secuencia con un solo error: hay dos acciones en el orden equivocado. En la imagen se ve, de arriba abajo: despertarse, hacer ejercicio, peinarse, ducharse y desayunar. ¿Qué dos acciones están intercambiadas?",
      "type": "single",
      "options": [
        {
          "text": "Peinarse y ducharse",
          "correct": true
        },
        {
          "text": "Despertarse y hacer ejercicio",
          "correct": false
        },
        {
          "text": "Ducharse y desayunar",
          "correct": false
        },
        {
          "text": "Peinarse y desayunar",
          "correct": false
        }
      ],
      "explanation": "No tiene sentido peinarse antes de ducharse, porque el agua deshace el peinado. Lo correcto es ducharse primero y peinarse después.",
      "source": "Bebras Cuba · Mañana",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-pq-09.webp",
        "alt": "Imagen de la misión original: Mañana"
      }
    },
    {
      "id": "add-sp-10",
      "categories": [
        "superpeques",
        "peques"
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
      "id": "add-sp-22",
      "categories": [
        "superpeques",
        "peques",
      ],
      "difficulty": 2,
      "title": "Álbum de fotos",
      "prompt": "El castor Teodoro tiene muchísimas fotos del año 2000 y le pidió a su nieta Luna que las acomodara en 12 álbumes, uno por mes. Pero Luna quiere hacerle un chiste a su abuelo, así que ordenó los meses alfabéticamente y no cronológicamente. El orden alfabético empieza: Abril, Agosto, Diciembre, Enero… ¿En qué álbum va a encontrar Teodoro las fotos de mayo?",
      "type": "single",
      "options": [
        {
          "text": "7.º",
          "correct": false
        },
        {
          "text": "8.º",
          "correct": false
        },
        {
          "text": "9.º",
          "correct": true
        },
        {
          "text": "10.º",
          "correct": false
        }
      ],
      "explanation": "Al ordenar los nombres de los meses alfabéticamente quedan: Abril, Agosto, Diciembre, Enero, Febrero, Julio, Junio, Marzo, Mayo, Noviembre, Octubre y Septiembre. Por tanto, Mayo queda en el 9.º lugar.",
      "source": "Bebras Cuba · Álbum de fotos",
      "shuffleOptions": true,
      "media": {
        "type": "image",
        "src": "assets/preguntas/questions/add-sp-22.webp",
        "alt": "Doce álbumes mensuales ordenados alfabéticamente"
      }
    }
  ]
);

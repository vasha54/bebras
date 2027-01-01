/* Custom question bank for categories: peques. */
(window.BEBRAS_QUESTIONS = window.BEBRAS_QUESTIONS || []).push(
    ...[

        {
            "id": "add-pq-02",
            "categories": [
                "peques",
                "benjamin",
            ],
            "difficulty": 3,
            "title": "Ticket dorado",
            "prompt": "En el ticket hay cuatro códigos de puntos y círculos. La tabla de la máquina expendedora relaciona cada código con una letra. Por ejemplo, el código «oo ..0» corresponde a la R. ¿Qué código de 4 letras deben ingresar para conseguir los choclos?",
            "type": "single",
            "options": [
                {
                    "text": "STDR",
                    "correct": false
                },
                {
                    "text": "RSFO",
                    "correct": false
                },
                {
                    "text": "SGTV",
                    "correct": false
                },
                {
                    "text": "RSTD",
                    "correct": true
                }
            ],
            "explanation": "Los códigos del ticket son: oo ..0 = R, o. ..0 = S, o. o.o = T y .o 000 = D. El código es RSTD.",
            "source": "Bebras Cuba · Ticket dorado",
            "shuffleOptions": true,
            "media": {
                "type": "image",
                "src": "assets/preguntas/questions/add-pq-02.webp",
                "alt": "Imagen de la misión original: Ticket dorado"
            }
        },
        {
            "id": "add-bn-11",
            "categories": [
                "benjamin",
                "peques",
            ],
            "difficulty": 2,
            "title": "Jugo de naranja",
            "prompt": "El castor Kamal puede beber de una botella solo si hay una botella con menos jugo inmediatamente a su izquierda y una botella con más jugo inmediatamente a su derecha. ¿De cuál de estas botellas puede beber Kamal?",
            "type": "single",
            "options": [
                {
                    "text": "Botella 2",
                    "correct": false
                },
                {
                    "text": "Botella 3",
                    "correct": false
                },
                {
                    "text": "Botella 4",
                    "correct": true
                },
                {
                    "text": "Botella 5",
                    "correct": false
                }
            ],
            "explanation": "La botella 4 es la única que cumple las dos condiciones: a su izquierda, la botella 3 tiene menos jugo, y a su derecha, la botella 5 tiene más jugo. Las demás botellas fallan al menos una condición.",
            "source": "Bebras Cuba · Jugo de naranja",
            "shuffleOptions": true,
            "media": {
                "type": "image",
                "src": "assets/preguntas/questions/add-bn-11.webp",
                "alt": "Diez botellas con distintos niveles de jugo de naranja"
            }
        },
        {
            "id": "add-bn-24",
            "categories": [
                "benjamin"
            ],
            "difficulty": 3,
            "title": "Plantando flores",
            "prompt": "Sabrina, el robot plantador de flores, está programado para plantar tantas plantas como sea posible en el jardín de la imagen. Reglas: las plantas no deben plantarse en un cuadrado directamente al norte de un edificio o árbol; las flores rojas en forma de estrella deben plantarse en líneas de 3 o más (no en diagonal); las flores amarillas redondas deben plantarse en grupos de 4 formando cuadrados de 2×2; debe haber al menos un cuadrado de espacio entre cada grupo de flores amarillas; y debe haber igual número de plantas con flores rojas y amarillas. ¿Cuál es la mayor cantidad de plantas que Sabrina puede plantar?",
            "type": "single",
            "options": [
                {
                    "text": "8 plantas",
                    "correct": false
                },
                {
                    "text": "12 plantas",
                    "correct": false
                },
                {
                    "text": "16 plantas",
                    "correct": true
                },
                {
                    "text": "20 plantas",
                    "correct": false
                }
            ],
            "explanation": "Como las flores amarillas deben ir en grupos de 4 y debe haber igual número de flores rojas y amarillas, el total de plantas debe ser múltiplo de 8. En el jardín hay 17 casillas disponibles para plantar, así que como máximo se pueden usar 16 plantas (8 amarillas y 8 rojas). Ese máximo se alcanza colocando dos grupos de 4 flores amarillas en cuadrados de 2×2 separados por al menos una casilla, y 8 flores rojas en líneas de 3 o más. Por tanto, la mayor cantidad es 16 plantas.",
            "source": "Bebras Cuba · Plantando flores",
            "shuffleOptions": true,
            "media": {
                "type": "image",
                "src": "assets/preguntas/questions/add-bn-24.webp",
                "alt": "Jardín en cuadrícula con un edificio, dos árboles y flores rojas y amarillas"
            }
        },
        {
            "id": "add-bn-05",
            "categories": [
                "benjamin",
                "peques",
            ],
            "difficulty": 2,
            "title": "Tortuga y liebre",
            "prompt": "La tortuga y la liebre salen a la vez del punto S y siguen la pista de la imagen: fresa, gota, seta, piedras, uvas, flor, hoja, nido, campanilla y de vuelta a las piedras, formando un circuito. En un minuto la tortuga avanza un espacio y la liebre avanza dos espacios. ¿Dónde se encuentran por primera vez después de comenzar?",
            "type": "single",
            "options": [
                {
                    "text": "En la hoja",
                    "correct": false
                },
                {
                    "text": "En el nido",
                    "correct": false
                },
                {
                    "text": "En la flor",
                    "correct": true
                },
                {
                    "text": "En las piedras",
                    "correct": false
                }
            ],
            "explanation": "A los 6 minutos la tortuga llega a la flor y la liebre, tras dar una vuelta completa al circuito, también llega a la flor. Antes no habían coincidido.",
            "source": "Bebras Cuba · Tortuga y liebre",
            "shuffleOptions": true,
            "media": {
                "type": "image",
                "src": "assets/preguntas/questions/add-bn-05.webp",
                "alt": "Imagen de la misión original: Tortuga y liebre"
            }
        },
        {
            "id": "add-bn-20",
            "categories": [
                "benjamin",
                "peques",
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
            "id": "add-bn-21",
            "categories": [
                "benjamin",
                "peques",
            ],
            "difficulty": 3,
            "title": "Estanque de cocodrilos",
            "prompt": "Los cocodrilos Juancho y Carla pertenecen a la misma familia. Las familias se reconocen porque tienen la misma secuencia en sus escamas dorsales. A veces pueden perder alguna escama, pero esta se regenerará siempre con la misma forma. Observa las secuencias de escamas de Juancho y Carla y las de los cocodrilos A, B, C, D, E y F. ¿Qué cocodrilos son de la misma familia que Juancho y Carla? Selecciona todas las opciones correctas.",
            "type": "multiple",
            "options": [
                {
                    "text": "Cocodrilo A",
                    "correct": false
                },
                {
                    "text": "Cocodrilo B",
                    "correct": false
                },
                {
                    "text": "Cocodrilo C",
                    "correct": false
                },
                {
                    "text": "Cocodrilo D",
                    "correct": false
                },
                {
                    "text": "Cocodrilo E",
                    "correct": true
                },
                {
                    "text": "Cocodrilo F",
                    "correct": true
                }
            ],
            "explanation": "Al comparar las secuencias de Juancho y Carla se reconstruye la secuencia familiar: las escamas que faltan en uno aparecen en el otro. Los cocodrilos E y F conservan esa misma secuencia en el mismo orden, con a lo sumo una escama ausente que se regeneraría con la misma forma. Los cocodrilos A, B, C y D tienen escamas en orden distinto, escamas de más o formas que no encajan con la secuencia familiar.",
            "source": "Bebras Cuba · Estanque de cocodrilos",
            "shuffleOptions": true,
            "media": {
                "type": "image",
                "src": "assets/preguntas/questions/add-bn-21.webp",
                "alt": "Juancho y Carla con sus escamas dorsales y seis cocodrilos candidatos A-F"
            }
        },
        {
            "id": "add-bn-04",
            "categories": [
                "benjamin",
                "peques",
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
            "id": "add-bn-07",
            "categories": [
                "benjamin",
                "peques"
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
            "id": "add-bn-22",
            "categories": [
                "benjamin",
                "peques",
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

    ]
);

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
            "id": "add-bn-16",
            "categories": [
                "benjamin",
                "peques",
            ],
            "difficulty": 3,
            "title": "Abrir el paquete",
            "prompt": "El pequeño castor Tobías recibió un paquete de regalo doblado en cinco partes. Cuando desdobló el regalo, vio que cada parte del paquete era igual en ambos lados. ¿Cómo se verá el paquete de regalo cuando Todd lo desdoble y mire desde abajo?",
            "type": "single",
            "options": [
                {
                    "text": "Opción A",
                    "correct": false
                },
                {
                    "text": "Opción B",
                    "correct": true
                },
                {
                    "text": "Opción C",
                    "correct": false
                },
                {
                    "text": "Opción D",
                    "correct": false
                }
            ],
            "explanation": "La parte cuadrada es la base , con rayas rojas y blancas con esto la opción A queda descartada. La opcion B es la correcta porque la cara triangular blanca queda la izquierda y la cara triangular azul queda arriba",
            "source": "Bebras Cuba · Abrir el paquete",
            "shuffleOptions": false,
            "media": {
                "type": "image",
                "src": "assets/preguntas/questions/add-bn-16.webp",
                "alt": "Paquete doblado en forma de pirámide y cuatro opciones de desarrollo A, B, C y D"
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
        }


    ]
);

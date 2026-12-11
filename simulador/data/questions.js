/* Bebras Cuba training question bank.
   Every question is original and intended for practice, not assessment.
   This file must load as a classic script: it assigns a global. */
window.BEBRAS_QUESTIONS = [
  /* ───────────────────────── SuperPeques ───────────────────────── */
  {
    id: "sp-01",
    categories: ["superpeques"],
    difficulty: 1,
    title: "El baile de las abejas",
    prompt: "Observa la secuencia. ¿Qué figura debe ir en el lugar de la interrogación?",
    visual: "🐝  🦫  🐝  🦫  🐝  ?",
    type: "single",
    options: [
      { text: "🦫", correct: true },
      { text: "🐝", correct: false },
      { text: "🐢", correct: false },
      { text: "🦊", correct: false }
    ],
    explanation: "El patrón alterna abeja y castor. Después de una abeja viene un castor.",
    source: "Equipo Bebras Cuba · Pregunta de entrenamiento",
    shuffleOptions: true
  },
  {
    id: "sp-02",
    categories: ["superpeques"],
    difficulty: 1,
    title: "El robot y las rocas",
    prompt: "El robot solo puede avanzar hacia la derecha (→) o hacia abajo (↓). ¿Qué camino lo lleva a la meta sin pasar por las rocas?",
    visual: [
      "🤖  ⬜  ⬜",
      "🧱  ⬜  🧱",
      "⬜  ⬜  🏁"
    ].join("\n"),
    type: "single",
    options: [
      { text: "→ ↓ ↓ →", correct: true },
      { text: "↓ ↓ → →", correct: false },
      { text: "→ → ↓ ↓", correct: false },
      { text: "↓ → ↓ →", correct: false }
    ],
    explanation: "El camino → ↓ ↓ → pasa por las casillas libres y llega a la meta. Los otros caminos chocan con una roca.",
    source: "Equipo Bebras Cuba · Pregunta de entrenamiento",
    shuffleOptions: true
  },
  {
    id: "sp-03",
    categories: ["superpeques"],
    difficulty: 2,
    title: "El número intruso",
    prompt: "Cuatro de estos números son múltiplos de 3. ¿Cuál no lo es?",
    visual: "3    6    9    12    16",
    type: "single",
    options: [
      { text: "3", correct: false },
      { text: "6", correct: false },
      { text: "12", correct: false },
      { text: "16", correct: true }
    ],
    explanation: "3, 6, 9 y 12 son múltiplos de 3. El 16 no se puede obtener multiplicando 3 por un número entero.",
    source: "Equipo Bebras Cuba · Pregunta de entrenamiento",
    shuffleOptions: true
  },
  {
    id: "sp-04",
    categories: ["superpeques"],
    difficulty: 2,
    title: "La secuencia despistada",
    prompt: "Todos los números deberían ser pares y aumentar de 2 en 2. ¿Qué número rompe la regla?",
    visual: "2    4    6    8    10    11    14",
    type: "single",
    options: [
      { text: "4", correct: false },
      { text: "8", correct: false },
      { text: "11", correct: true },
      { text: "14", correct: false }
    ],
    explanation: "Después de 10 debería venir 12. El 11 es impar y rompe la secuencia.",
    source: "Equipo Bebras Cuba · Pregunta de entrenamiento",
    shuffleOptions: true
  },
  {
    id: "sp-05",
    categories: ["superpeques"],
    difficulty: 3,
    title: "Los grupos del castor",
    prompt: "El castor guarda solo los grupos que tienen exactamente 4 figuras. ¿Cuáles grupos debe guardar?",
    type: "multiple",
    options: [
      { text: "🍎 🍎 🍎 🍎", correct: true },
      { text: "🐝 🐝 🐝", correct: false },
      { text: "⭐ ⭐ ⭐ ⭐ ⭐", correct: false },
      { text: "🐢 🐢 🐢 🐢", correct: true },
      { text: "🦊 🦊", correct: false },
      { text: "🍀 🍀 🍀 🍀 🍀 🍀", correct: false }
    ],
    explanation: "Los grupos de manzanas y de tortugas tienen exactamente 4 figuras. Los demás tienen 3, 5, 2 o 6.",
    source: "Equipo Bebras Cuba · Pregunta de entrenamiento",
    shuffleOptions: true
  },
  {
    id: "sp-06",
    categories: ["superpeques"],
    difficulty: 3,
    title: "La torre de bloques",
    prompt: "La torre crece sumando 2, luego 3, luego 4 y así sucesivamente. ¿Cuántos bloques tendrá el siguiente piso?",
    visual: "1\n3\n6\n10\n15\n?",
    type: "single",
    options: [
      { text: "18", correct: false },
      { text: "20", correct: false },
      { text: "21", correct: true },
      { text: "24", correct: false }
    ],
    explanation: "Las diferencias son 2, 3, 4 y 5. La siguiente diferencia es 6: 15 + 6 = 21.",
    source: "Equipo Bebras Cuba · Pregunta de entrenamiento",
    shuffleOptions: true
  },

  /* ─────────────────────────── Peques ──────────────────────────── */
  {
    id: "pq-01",
    categories: ["peques"],
    difficulty: 1,
    title: "El patrón del mar",
    prompt: "Observa la secuencia y elige la figura que sigue.",
    visual: "🐟  🐟  🐚  🐟  🐟  🐚  🐟  🐟  ?",
    type: "single",
    options: [
      { text: "🐚", correct: true },
      { text: "🐟", correct: false },
      { text: "🦀", correct: false },
      { text: "🐙", correct: false }
    ],
    explanation: "El patrón se repite cada tres figuras: pez, pez, concha. Después de dos peces viene una concha.",
    source: "Equipo Bebras Cuba · Pregunta de entrenamiento",
    shuffleOptions: true
  },
  {
    id: "pq-02",
    categories: ["peques"],
    difficulty: 1,
    title: "El mensaje secreto",
    prompt: "Cada letra vale su lugar en el alfabeto. ¿Qué palabra forman los números 13-1-17-1?",
    visual: [
      "A=1   B=2   C=3   D=4   E=5",
      "F=6   G=7   H=8   I=9   J=10",
      "K=11  L=12  M=13  N=14  Ñ=15",
      "O=16  P=17  Q=18  R=19  S=20"
    ].join("\n"),
    type: "single",
    options: [
      { text: "MAPA", correct: true },
      { text: "MASA", correct: false },
      { text: "PALA", correct: false },
      { text: "MAMA", correct: false }
    ],
    explanation: "13 = M, 1 = A, 17 = P y 1 = A. La palabra es MAPA.",
    source: "Equipo Bebras Cuba · Pregunta de entrenamiento",
    shuffleOptions: true
  },
  {
    id: "pq-03",
    categories: ["peques"],
    difficulty: 2,
    title: "El orden de los zapatos",
    prompt: "Para ponerse los zapatos, ¿cuál es el único orden que se puede cumplir sin saltarse ningún paso?",
    type: "single",
    options: [
      { text: "Ponerse las medias, ponerse los zapatos, atarse los cordones", correct: true },
      { text: "Atarse los cordones, ponerse las medias, ponerse los zapatos", correct: false },
      { text: "Ponerse los zapatos, ponerse las medias, atarse los cordones", correct: false },
      { text: "Ponerse las medias, atarse los cordones, ponerse los zapatos", correct: false }
    ],
    explanation: "Primero se ponen las medias, después los zapatos y solo entonces se pueden atar los cordones. Los otros órdenes son imposibles de cumplir.",
    source: "Equipo Bebras Cuba · Pregunta de entrenamiento",
    shuffleOptions: true
  },
  {
    id: "pq-04",
    categories: ["peques"],
    difficulty: 2,
    title: "El robot cuenta pasos",
    prompt: "El robot avanza una casilla por paso, hacia arriba, abajo, izquierda o derecha. ¿Cuántos pasos necesita como mínimo para llegar a la meta esquivando las rocas?",
    visual: [
      "🤖  ⬜  ⬜  ⬜",
      "⬜  🧱  🧱  ⬜",
      "⬜  ⬜  ⬜  ⬜",
      "⬜  🧱  ⬜  🏁"
    ].join("\n"),
    type: "single",
    options: [
      { text: "5 pasos", correct: false },
      { text: "6 pasos", correct: true },
      { text: "7 pasos", correct: false },
      { text: "8 pasos", correct: false }
    ],
    explanation: "La ruta más corta baja por la columna de la derecha: 3 pasos a la derecha y 3 hacia abajo, 6 en total. Las rocas no la bloquean.",
    source: "Equipo Bebras Cuba · Pregunta de entrenamiento",
    shuffleOptions: true
  },
  {
    id: "pq-05",
    categories: ["peques"],
    difficulty: 3,
    title: "La balanza de frutas",
    prompt: "Si una manzana pesa lo mismo que 2 peras, y una pera lo mismo que 3 limones, ¿cuántos limones pesan lo mismo que 2 manzanas?",
    visual: "1 🍎 = 2 🍐\n1 🍐 = 3 🍋",
    type: "single",
    options: [
      { text: "6 limones", correct: false },
      { text: "8 limones", correct: false },
      { text: "12 limones", correct: true },
      { text: "24 limones", correct: false }
    ],
    explanation: "2 manzanas equivalen a 4 peras. Cada pera vale 3 limones, así que 4 × 3 = 12 limones.",
    source: "Equipo Bebras Cuba · Pregunta de entrenamiento",
    shuffleOptions: true
  },
  {
    id: "pq-06",
    categories: ["peques"],
    difficulty: 3,
    title: "Reparto justo",
    prompt: "¿Cuáles números se pueden repartir en partes iguales entre 3 amigos sin que sobre nada?",
    type: "multiple",
    options: [
      { text: "9", correct: true },
      { text: "12", correct: true },
      { text: "14", correct: false },
      { text: "18", correct: true },
      { text: "20", correct: false },
      { text: "25", correct: false }
    ],
    explanation: "9, 12 y 18 son múltiplos de 3: 9 ÷ 3 = 3, 12 ÷ 3 = 4 y 18 ÷ 3 = 6. Los demás dejan resto.",
    source: "Equipo Bebras Cuba · Pregunta de entrenamiento",
    shuffleOptions: true
  },

  /* ────────────────────────── Benjamín ─────────────────────────── */
  {
    id: "bn-01",
    categories: ["benjamin"],
    difficulty: 1,
    title: "El código binario",
    prompt: "El número binario 1011 se escribe con potencias de 2. ¿A qué número decimal equivale?",
    visual: "1011₂\n= 1×8 + 0×4 + 1×2 + 1×1",
    type: "single",
    options: [
      { text: "9", correct: false },
      { text: "11", correct: true },
      { text: "13", correct: false },
      { text: "15", correct: false }
    ],
    explanation: "1011₂ = 8 + 0 + 2 + 1 = 11.",
    source: "Equipo Bebras Cuba · Pregunta de entrenamiento",
    shuffleOptions: true
  },
  {
    id: "bn-02",
    categories: ["benjamin"],
    difficulty: 1,
    title: "El mensaje de un paso",
    prompt: "Cada letra se cambió por la siguiente del alfabeto (A→B, B→C...). ¿Qué palabra se escondía antes del cambio si ahora dice HBUP?",
    type: "single",
    options: [
      { text: "GATO", correct: true },
      { text: "GATA", correct: false },
      { text: "PATO", correct: false },
      { text: "GOTO", correct: false }
    ],
    explanation: "Para descifrar se retrocede una letra: H→G, B→A, U→T y P→O. La palabra es GATO.",
    source: "Equipo Bebras Cuba · Pregunta de entrenamiento",
    shuffleOptions: true
  },
  {
    id: "bn-03",
    categories: ["benjamin"],
    difficulty: 2,
    title: "El pastel desaparecido",
    prompt: "Solo una de las tres personas dice la verdad. Ana: «Beto no fue». Beto: «Carla fue». Carla: «Yo no fui». ¿Quién comió el pastel?",
    type: "single",
    options: [
      { text: "Ana", correct: false },
      { text: "Beto", correct: true },
      { text: "Carla", correct: false },
      { text: "No se puede saber", correct: false }
    ],
    explanation: "Si Beto fue, Ana miente, Beto miente y Carla dice la verdad. Es la única situación con exactamente una persona diciendo la verdad.",
    source: "Equipo Bebras Cuba · Pregunta de entrenamiento",
    shuffleOptions: true
  },
  {
    id: "bn-04",
    categories: ["benjamin"],
    difficulty: 2,
    title: "La secuencia creciente",
    prompt: "Mira las diferencias entre números consecutivos. ¿Qué número sigue?",
    visual: "2    6    12    20    30    ?",
    type: "single",
    options: [
      { text: "36", correct: false },
      { text: "40", correct: false },
      { text: "42", correct: true },
      { text: "44", correct: false }
    ],
    explanation: "Las diferencias son 4, 6, 8 y 10. La siguiente diferencia es 12: 30 + 12 = 42.",
    source: "Equipo Bebras Cuba · Pregunta de entrenamiento",
    shuffleOptions: true
  },
  {
    id: "bn-05",
    categories: ["benjamin"],
    difficulty: 3,
    title: "Los cinco interruptores",
    prompt: "Al inicio los cinco interruptores están apagados. Se pulsan así: el 1 dos veces, el 2 una vez, el 3 tres veces, el 4 ninguna y el 5 ninguna. Cada pulsación cambia el estado. ¿Cuáles quedan encendidos?",
    type: "multiple",
    options: [
      { text: "Interruptor 1", correct: false },
      { text: "Interruptor 2", correct: true },
      { text: "Interruptor 3", correct: true },
      { text: "Interruptor 4", correct: false },
      { text: "Interruptor 5", correct: false }
    ],
    explanation: "Queda encendido el interruptor que se pulsa una cantidad impar de veces: el 2 y el 3. El 1 se pulsa dos veces y vuelve a apagarse.",
    source: "Equipo Bebras Cuba · Pregunta de entrenamiento",
    shuffleOptions: true
  },
  {
    id: "bn-06",
    categories: ["benjamin"],
    difficulty: 3,
    title: "Caminos alrededor de la roca",
    prompt: "El castor va de la casa a la meta. Solo puede moverse a la derecha o hacia abajo, y no puede pisar la roca. ¿Cuántos caminos diferentes puede tomar?",
    visual: [
      "🏠  ⬜  ⬜",
      "⬜  🧱  ⬜",
      "⬜  ⬜  🏁"
    ].join("\n"),
    type: "single",
    options: [
      { text: "1 camino", correct: false },
      { text: "2 caminos", correct: true },
      { text: "3 caminos", correct: false },
      { text: "4 caminos", correct: false }
    ],
    explanation: "Puede rodear la roca por arriba (derecha, derecha, abajo, abajo) o por la izquierda (abajo, abajo, derecha, derecha). Son 2 caminos.",
    source: "Equipo Bebras Cuba · Pregunta de entrenamiento",
    shuffleOptions: true
  },

  /* ─────────────────────────── Cadetes ─────────────────────────── */
  {
    id: "cd-01",
    categories: ["cadetes"],
    difficulty: 1,
    title: "Suma binaria",
    prompt: "Suma los números binarios 1011 y 0110. ¿Cuál es el resultado en binario?",
    visual: "  1011\n+ 0110\n------",
    type: "single",
    options: [
      { text: "10001", correct: true },
      { text: "1101", correct: false },
      { text: "1001", correct: false },
      { text: "10101", correct: false }
    ],
    explanation: "1011₂ = 11 y 0110₂ = 6. La suma es 17, que en binario se escribe 10001.",
    source: "Equipo Bebras Cuba · Pregunta de entrenamiento",
    shuffleOptions: true
  },
  {
    id: "cd-02",
    categories: ["cadetes"],
    difficulty: 1,
    title: "El robot girando",
    prompt: "El robot empieza mirando al norte y gira 90° a la derecha cada vez. ¿Hacia dónde mira después de 7 giros?",
    visual: "Norte → Este → Sur → Oeste → Norte...",
    type: "single",
    options: [
      { text: "Norte", correct: false },
      { text: "Este", correct: false },
      { text: "Sur", correct: false },
      { text: "Oeste", correct: true }
    ],
    explanation: "Cada 4 giros vuelve al norte. Como 7 = 4 + 3, tres giros a la derecha desde el norte lo dejan mirando al oeste.",
    source: "Equipo Bebras Cuba · Pregunta de entrenamiento",
    shuffleOptions: true
  },
  {
    id: "cd-03",
    categories: ["cadetes"],
    difficulty: 2,
    title: "La primera pasada burbuja",
    prompt: "Se ordena el arreglo [5, 1, 4, 2, 3] con el método burbuja, de menor a mayor. ¿Cuáles afirmaciones son verdaderas sobre la primera pasada completa, de izquierda a derecha?",
    type: "multiple",
    options: [
      { text: "El 5 termina en la última posición.", correct: true },
      { text: "El arreglo queda completamente ordenado.", correct: false },
      { text: "El 1 queda en la primera posición.", correct: true },
      { text: "El 2 se mueve una posición a la derecha.", correct: false },
      { text: "El 3 se mueve una posición a la derecha.", correct: false },
      { text: "La pasada hace exactamente 3 intercambios.", correct: false }
    ],
    explanation: "La pasada compara e intercambia vecinos: [5,1,4,2,3] → [1,4,2,3,5]. El 5 avanza hasta el final, el 1 queda primero y se hacen 4 intercambios.",
    source: "Equipo Bebras Cuba · Pregunta de entrenamiento",
    shuffleOptions: true
  },
  {
    id: "cd-04",
    categories: ["cadetes"],
    difficulty: 2,
    title: "La máquina contadora",
    prompt: "¿Qué número muestra el algoritmo al terminar?",
    visual: [
      "Inicio",
      "n ← 5",
      "Mientras n < 20:",
      "  n ← n + 4",
      "Mostrar n",
      "Fin"
    ].join("\n"),
    type: "single",
    options: [
      { text: "17", correct: false },
      { text: "20", correct: false },
      { text: "21", correct: true },
      { text: "25", correct: false }
    ],
    explanation: "La variable avanza 5 → 9 → 13 → 17 → 21. Cuando llega a 21, la condición n < 20 deja de cumplirse y se muestra 21.",
    source: "Equipo Bebras Cuba · Pregunta de entrenamiento",
    shuffleOptions: true
  },
  {
    id: "cd-05",
    categories: ["cadetes"],
    difficulty: 3,
    title: "La feria de deportes",
    prompt: "Ana, Beto y Carla practican fútbol, natación y ajedrez, cada uno un deporte distinto. Llevan camisetas de colores distintos: rojo, verde y azul. Además: Ana no juega fútbol; quien lleva rojo nada; Beto lleva verde; Carla no lleva azul; quien lleva azul juega ajedrez; Beto no juega ajedrez. ¿Qué deporte practica Ana?",
    type: "single",
    options: [
      { text: "Fútbol", correct: false },
      { text: "Natación", correct: false },
      { text: "Ajedrez", correct: true },
      { text: "Tenis", correct: false }
    ],
    explanation: "Beto lleva verde. Carla no puede llevar azul, así que lleva rojo y nada. A Ana le queda el azul, y quien lleva azul juega ajedrez.",
    source: "Equipo Bebras Cuba · Pregunta de entrenamiento",
    shuffleOptions: true
  },
  {
    id: "cd-06",
    categories: ["cadetes"],
    difficulty: 3,
    title: "La ruta más barata",
    prompt: "El castor viaja de A a D. Cada flecha muestra su costo. ¿Cuál es el costo total mínimo?",
    visual: [
      "A → B: 3",
      "A → C: 7",
      "B → C: 2",
      "B → D: 9",
      "C → D: 3",
      "A → D: 12"
    ].join("\n"),
    type: "single",
    options: [
      { text: "8", correct: true },
      { text: "10", correct: false },
      { text: "12", correct: false },
      { text: "14", correct: false }
    ],
    explanation: "La ruta A→B→C→D cuesta 3 + 2 + 3 = 8. Las otras rutas cuestan 10 o 12.",
    source: "Equipo Bebras Cuba · Pregunta de entrenamiento",
    shuffleOptions: true
  },

  /* ─────────────────────────── Junior ──────────────────────────── */
  {
    id: "jr-01",
    categories: ["junior"],
    difficulty: 1,
    title: "La recursión del castor",
    prompt: "La función f se define así: f(0) = 2 y, para n mayor que 0, f(n) = n + f(n−1). ¿Cuánto vale f(3)?",
    visual: "f(0) = 2\nf(n) = n + f(n−1)   para n > 0",
    type: "single",
    options: [
      { text: "5", correct: false },
      { text: "6", correct: false },
      { text: "8", correct: true },
      { text: "10", correct: false }
    ],
    explanation: "f(1) = 1 + 2 = 3; f(2) = 2 + 3 = 5; f(3) = 3 + 5 = 8.",
    source: "Equipo Bebras Cuba · Pregunta de entrenamiento",
    shuffleOptions: true
  },
  {
    id: "jr-02",
    categories: ["junior"],
    difficulty: 1,
    title: "La expresión lógica",
    prompt: "Si a = 3 y b = 5, ¿cuál es el valor de la expresión (a < b) Y NO (a = b)?",
    type: "single",
    options: [
      { text: "Verdadero", correct: true },
      { text: "Falso", correct: false },
      { text: "Solo si a es par", correct: false },
      { text: "No se puede calcular", correct: false }
    ],
    explanation: "(3 < 5) es verdadero. (3 = 5) es falso, y su negación es verdadera. Verdadero Y verdadero da verdadero.",
    source: "Equipo Bebras Cuba · Pregunta de entrenamiento",
    shuffleOptions: true
  },
  {
    id: "jr-03",
    categories: ["junior"],
    difficulty: 2,
    title: "La búsqueda binaria",
    prompt: "En una lista ordenada de 15 números, la búsqueda binaria compara con el elemento central y descarta la mitad. ¿Cuántas comparaciones necesita como máximo para encontrar un número o concluir que no está?",
    type: "single",
    options: [
      { text: "2 comparaciones", correct: false },
      { text: "3 comparaciones", correct: false },
      { text: "4 comparaciones", correct: true },
      { text: "5 comparaciones", correct: false }
    ],
    explanation: "El rango pasa de 15 a 7, luego a 3 y después a 1. Se necesitan 4 comparaciones como máximo.",
    source: "Equipo Bebras Cuba · Pregunta de entrenamiento",
    shuffleOptions: true
  },
  {
    id: "jr-04",
    categories: ["junior"],
    difficulty: 2,
    title: "Colores del grafo",
    prompt: "Los cinco círculos forman un ciclo: cada uno está conectado con sus dos vecinos. ¿Cuál es el mínimo de colores necesarios para que dos vecinos no compartan color?",
    visual: [
      "       A",
      "  /   \\",
      " E     B",
      " |     |",
      " D --- C"
    ].join("\n"),
    type: "single",
    options: [
      { text: "2 colores", correct: false },
      { text: "3 colores", correct: true },
      { text: "4 colores", correct: false },
      { text: "5 colores", correct: false }
    ],
    explanation: "Un ciclo de 5 vértices no se puede colorear con 2 colores: al dar la vuelta, el último choca con el primero. Con 3 colores sí se puede.",
    source: "Equipo Bebras Cuba · Pregunta de entrenamiento",
    shuffleOptions: true
  },
  {
    id: "jr-05",
    categories: ["junior"],
    difficulty: 3,
    title: "¿Cuándo conviene la búsqueda binaria?",
    prompt: "Quieres buscar un valor en una lista. ¿Cuáles afirmaciones justifican usar búsqueda binaria en lugar de revisar uno por uno?",
    type: "multiple",
    options: [
      { text: "La lista ya está ordenada.", correct: true },
      { text: "La lista es muy grande.", correct: true },
      { text: "La lista está desordenada y no se puede ordenar.", correct: false },
      { text: "Solo harás una búsqueda en una lista diminuta.", correct: false },
      { text: "Quieres reducir el número de comparaciones.", correct: true },
      { text: "La búsqueda binaria funciona mejor cuanto más desordenada está la lista.", correct: false }
    ],
    explanation: "La búsqueda binaria exige una lista ordenada y reduce el rango a la mitad en cada paso. En listas grandes ahorra muchas comparaciones; no sirve si la lista no se puede ordenar.",
    source: "Equipo Bebras Cuba · Pregunta de entrenamiento",
    shuffleOptions: true
  },
  {
    id: "jr-06",
    categories: ["junior"],
    difficulty: 3,
    title: "Frecuencia y cifrado",
    prompt: "En un cifrado César sobre las 26 letras del alfabeto (sin Ñ), la letra más frecuente del mensaje cifrado es Q. En español, la letra más frecuente es E. Si E se cifró como Q, ¿cuántas posiciones hacia adelante se desplazó cada letra?",
    type: "single",
    options: [
      { text: "8 posiciones", correct: false },
      { text: "10 posiciones", correct: false },
      { text: "12 posiciones", correct: true },
      { text: "14 posiciones", correct: false }
    ],
    explanation: "Contando desde E: F(1), G(2), H(3), I(4), J(5), K(6), L(7), M(8), N(9), O(10), P(11), Q(12). El desplazamiento es 12.",
    source: "Equipo Bebras Cuba · Pregunta de entrenamiento",
    shuffleOptions: true
  },

  /* ─────────────────────────── Senior ──────────────────────────── */
  {
    id: "sn-01",
    categories: ["senior"],
    difficulty: 1,
    title: "El doble bucle",
    prompt: "¿Cuántas veces se ejecuta la suma dentro de este doble bucle?",
    visual: [
      "para i de 1 a 20:",
      "  para j de 1 a 10:",
      "    suma ← suma + 1"
    ].join("\n"),
    type: "single",
    options: [
      { text: "20 veces", correct: false },
      { text: "30 veces", correct: false },
      { text: "200 veces", correct: true },
      { text: "210 veces", correct: false }
    ],
    explanation: "El bucle externo se repite 20 veces y el interno 10 veces por cada vuelta: 20 × 10 = 200.",
    source: "Equipo Bebras Cuba · Pregunta de entrenamiento",
    shuffleOptions: true
  },
  {
    id: "sn-02",
    categories: ["senior"],
    difficulty: 1,
    title: "Llamadas de Fibonacci",
    prompt: "La función f(n) devuelve 1 si n ≤ 1; si no, devuelve f(n−1) + f(n−2). ¿Cuántas llamadas a f se hacen en total al calcular f(4), contando la llamada inicial?",
    visual: [
      "f(4)",
      "├── f(3)",
      "│   ├── f(2)",
      "│   │   ├── f(1)",
      "│   │   └── f(0)",
      "│   └── f(1)",
      "└── f(2)",
      "    ├── f(1)",
      "    └── f(0)"
    ].join("\n"),
    type: "single",
    options: [
      { text: "5 llamadas", correct: false },
      { text: "8 llamadas", correct: false },
      { text: "9 llamadas", correct: true },
      { text: "15 llamadas", correct: false }
    ],
    explanation: "Se cuentan todos los nodos del árbol de llamadas, incluida la llamada inicial: f(4), f(3), f(2), f(1), f(0), f(1), f(2), f(1) y f(0). Son 9.",
    source: "Equipo Bebras Cuba · Pregunta de entrenamiento",
    shuffleOptions: true
  },
  {
    id: "sn-03",
    categories: ["senior"],
    difficulty: 2,
    title: "El último dígito",
    prompt: "¿Cuál es el último dígito de 7²⁰²⁶?",
    visual: "7¹ = 7\n7² = 49\n7³ = 343\n7⁴ = 2401\n7⁵ = 16807 ...",
    type: "single",
    options: [
      { text: "1", correct: false },
      { text: "3", correct: false },
      { text: "7", correct: false },
      { text: "9", correct: true }
    ],
    explanation: "Los últimos dígitos se repiten 7, 9, 3, 1 cada 4 potencias. Como 2026 dividido entre 4 deja resto 2, el último dígito es el segundo de la repetición: 9.",
    source: "Equipo Bebras Cuba · Pregunta de entrenamiento",
    shuffleOptions: true
  },
  {
    id: "sn-04",
    categories: ["senior"],
    difficulty: 2,
    title: "Códigos prefijo",
    prompt: "Un código prefijo no permite que una palabra sea el comienzo de otra. ¿Cuál de estos conjuntos es un código prefijo?",
    type: "single",
    options: [
      { text: "0, 10, 110", correct: true },
      { text: "0, 01, 011", correct: false },
      { text: "1, 10, 100", correct: false },
      { text: "0, 00, 000", correct: false }
    ],
    explanation: "En {0, 10, 110} ninguna palabra es prefijo de otra. En los otros conjuntos, 0 es prefijo de 01, 1 es prefijo de 10 y 0 es prefijo de 00.",
    source: "Equipo Bebras Cuba · Pregunta de entrenamiento",
    shuffleOptions: true
  },
  {
    id: "sn-05",
    categories: ["senior"],
    difficulty: 3,
    title: "Códigos mayores que 3000",
    prompt: "¿Cuántos números de 4 cifras distintas y mayores que 3000 se pueden formar con las cifras 1, 2, 3, 4 y 5?",
    type: "single",
    options: [
      { text: "24", correct: false },
      { text: "48", correct: false },
      { text: "72", correct: true },
      { text: "120", correct: false }
    ],
    explanation: "La primera cifra debe ser 3, 4 o 5: hay 3 opciones. Para las otras tres posiciones quedan 4, 3 y 2 cifras: 3 × 4 × 3 × 2 = 72.",
    source: "Equipo Bebras Cuba · Pregunta de entrenamiento",
    shuffleOptions: true
  },
  {
    id: "sn-06",
    categories: ["senior"],
    difficulty: 3,
    title: "El invariante de la suma",
    prompt: "Observa el algoritmo. ¿Cuáles afirmaciones son verdaderas?",
    visual: [
      "suma ← 0",
      "para i de 1 a n:",
      "  suma ← suma + i"
    ].join("\n"),
    type: "multiple",
    options: [
      { text: "Al terminar, suma = n(n+1)/2.", correct: true },
      { text: "Al final de cada iteración i, suma = 1 + 2 + ... + i.", correct: true },
      { text: "El algoritmo tarda O(1).", correct: false },
      { text: "Si n = 0, suma queda en 0.", correct: true },
      { text: "El algoritmo necesita ordenar los números.", correct: false },
      { text: "El número de iteraciones es n².", correct: false }
    ],
    explanation: "Al final de cada vuelta, suma contiene 1+2+...+i; al terminar vale n(n+1)/2. Con n = 0 el bucle no se ejecuta y suma queda en 0. El costo es O(n), no O(1), y no hace falta ordenar.",
    source: "Equipo Bebras Cuba · Pregunta de entrenamiento",
    shuffleOptions: true
  }
];

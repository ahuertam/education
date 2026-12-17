// La Fábrica de Frases: gramática y vocabulario en inglés.
//
// Cada item trae la regla que explica el acierto (ver REGLAS) y una
// explicación concreta de esa frase en particular.
//
// Tipos de ronda:
//   verbo      → la forma del verbo.
//   ser        → am / is / are (o was / were en pasado).
//   articulo   → a / an / the.
//   palabra    → la palabra clave de la frase.
//   ordenar    → poner en orden las palabras de una frase.

export const REGLAS = {
  'tercera-persona': 'En presente, con he / she / it el verbo lleva -s: he goes, she plays, it rains. Con I, you, we y they no cambia: I go, you go, we go.',
  'ser-presente': 'I am, you are, he is, she is, it is, we are, they are.',
  'ser-pasado': 'En pasado, was con I, he, she y it: I was, he was. Were con you, we y they: you were, we were.',
  'a-an': 'Usa "a" antes de un sonido consonante (a book, a cat) y "an" antes de un sonido vocal (an apple, an egg, an hour).',
  negacion: 'Para decir que no: don\'t con I, you, we y they; doesn\'t con he, she y it.',
  continuo: 'El gerundio (-ing) con am / is / are: I am reading, she is running, they are playing.',
  pasado: 'El pasado simple: los verbos regulares añaden -ed (play-played, watch-watched) y los irregulares se aprende (go-went, see-saw, buy-bought).',
  comparativo: 'Para comparar dos: -er o more + than (taller, more interesting).',
  superlativo: 'El superlativo: the + -est o the most (the tallest, the most interesting).',
  futuro: 'Para hablar del futuro: be going to + verbo (I am going to visit) o will + verbo (I will visit).',
  condicional: 'If + presente, will + verbo: If it rains, we will stay at home.',
  modales: 'Must = obligación (you must wear a seatbelt). Can = capacidad o permiso. Should = consejo.',
  'presente-perfecto': 'Have / has + participio: I have finished, she has gone. Con "already" el participio va detrás.',
  opuestos: 'Los opuestos más útiles: hot-cold, big-small, fast-slow, new-old, happy-sad, expensive-cheap.',
  oficios: 'Cada oficio con su palabra: pilot-piloto, vet-veterinario, baker-panadero, farmer-granjero, teacher-maestro.',
  'palabra-clave': 'La palabra clave es la que da el sentido a la frase: el sustantivo, el adjetivo o el verbo que explica.',
};

export const GRAMATICA = {
  3: [
    {
      id: 'g3-01', tipo: 'verbo', regla: 'tercera-persona',
      enunciado: 'He ___ to school every day.',
      opciones: ['go', 'goes', 'going'],
      correcta: 'goes',
      explicacion: 'Con "he" el verbo lleva -s: he goes to school.',
    },
    {
      id: 'g3-02', tipo: 'ser', regla: 'ser-presente',
      enunciado: 'I ___ a student.',
      opciones: ['am', 'is', 'are'],
      correcta: 'am',
      explicacion: 'Con "I" siempre "am": I am a student.',
    },
    {
      id: 'g3-03', tipo: 'ser', regla: 'ser-presente',
      enunciado: 'They ___ at home now.',
      opciones: ['is', 'are', 'am'],
      correcta: 'are',
      explicacion: 'Con "they" se usa "are": they are at home.',
    },
    {
      id: 'g3-04', tipo: 'articulo', regla: 'a-an',
      enunciado: '___ egg is big.',
      opciones: ['A', 'An', 'The'],
      correcta: 'An',
      explicacion: '"Egg" empieza por sonido vocal, así que "an egg".',
    },
    {
      id: 'g3-05', tipo: 'articulo', regla: 'a-an',
      enunciado: 'I have ___ book about dogs.',
      opciones: ['a', 'an', 'the'],
      correcta: 'a',
      explicacion: '"Book" empieza por sonido consonante, así que "a book".',
    },
    {
      id: 'g3-06', tipo: 'palabra', regla: 'opuestos',
      enunciado: 'The opposite of "hot" is ___.',
      opciones: ['cold', 'warm', 'dry'],
      correcta: 'cold',
      explicacion: 'Hot (caliente) y cold (frío) son opuestos.',
    },
    {
      id: 'g3-07', tipo: 'palabra', regla: 'palabra-clave',
      enunciado: 'A ___ is the animal that gives us milk.',
      opciones: ['cow', 'dog', 'pig'],
      correcta: 'cow',
      explicacion: 'La vaca (cow) es el animal que da leche.',
    },
    {
      id: 'g3-08', tipo: 'verbo', regla: 'tercera-persona',
      enunciado: 'She ___ a beautiful song.',
      opciones: ['sings', 'sing', 'singing'],
      correcta: 'sings',
      explicacion: 'Con "she" el verbo lleva -s: she sings.',
    },
    {
      id: 'g3-09', tipo: 'ordenar', regla: 'palabra-clave',
      palabras: ['name', 'my', 'is', 'Ana'],
      solucion: 'My name is Ana',
      explicacion: 'En inglés el orden es: My name is Ana.',
    },
    {
      id: 'g3-10', tipo: 'ordenar', regla: 'palabra-clave',
      palabras: ['like', 'I', 'cream', 'ice'],
      solucion: 'I like ice cream',
      explicacion: 'El sujeto va primero: I like ice cream.',
    },
  ],

  4: [
    {
      id: 'g4-01', tipo: 'verbo', regla: 'tercera-persona',
      enunciado: 'Do you ___ football after school?',
      opciones: ['play', 'plays', 'playing'],
      correcta: 'play',
      explicacion: 'Con "you" el verbo no cambia: do you play...?',
    },
    {
      id: 'g4-02', tipo: 'ser', regla: 'ser-presente',
      enunciado: 'There ___ a cat in the garden.',
      opciones: ['is', 'are', 'am'],
      correcta: 'is',
      explicacion: 'Un solo gato: there is a cat.',
    },
    {
      id: 'g4-03', tipo: 'ser', regla: 'ser-presente',
      enunciado: 'There ___ three cats in the garden.',
      opciones: ['is', 'are', 'am'],
      correcta: 'are',
      explicacion: 'Varios gatos: there are three cats.',
    },
    {
      id: 'g4-04', tipo: 'articulo', regla: 'a-an',
      enunciado: '___ hour is sixty minutes.',
      opciones: ['An', 'A', 'The'],
      correcta: 'An',
      explicacion: '"Hour" empieza por sonido vocal: an hour.',
    },
    {
      id: 'g4-05', tipo: 'palabra', regla: 'opuestos',
      enunciado: 'The opposite of "big" is ___.',
      opciones: ['small', 'large', 'tall'],
      correcta: 'small',
      explicacion: 'Big (grande) y small (pequeño) son opuestos.',
    },
    {
      id: 'g4-06', tipo: 'palabra', regla: 'palabra-clave',
      enunciado: 'You wear a ___ when it rains.',
      opciones: ['umbrella', 'jacket', 'hat'],
      correcta: 'umbrella',
      explicacion: 'El paraguas (umbrella) es lo que llevas cuando llueve.',
    },
    {
      id: 'g4-07', tipo: 'verbo', regla: 'tercera-persona',
      enunciado: 'She ___ in the school choir.',
      opciones: ['studies', 'study', 'studying'],
      correcta: 'studies',
      explicacion: 'Con "she" el verbo lleva -s: she studies.',
    },
    {
      id: 'g4-08', tipo: 'negacion', regla: 'negacion',
      enunciado: 'I ___ like fish.',
      opciones: ["don't", "doesn't", "isn't"],
      correcta: "don't",
      explicacion: 'Con "I" se niega con don\'t: I don\'t like fish.',
    },
    {
      id: 'g4-09', tipo: 'ordenar', regla: 'palabra-clave',
      palabras: ['the', 'dog', 'chases', 'the', 'cat'],
      solucion: 'The dog chases the cat',
      explicacion: 'El sujeto primero: The dog chases the cat.',
    },
    {
      id: 'g4-10', tipo: 'ordenar', regla: 'palabra-clave',
      palabras: ['live', 'in', 'They', 'London'],
      solucion: 'They live in London',
      explicacion: 'Sujeto, verbo y luego el sitio: They live in London.',
    },
  ],

  5: [
    {
      id: 'g5-01', tipo: 'verbo', regla: 'pasado',
      enunciado: 'Yesterday I ___ to the park.',
      opciones: ['went', 'go', 'goes'],
      correcta: 'went',
      explicacion: 'El pasado de "go" es "went": I went to the park.',
    },
    {
      id: 'g5-02', tipo: 'ser', regla: 'ser-pasado',
      enunciado: 'She ___ at home yesterday.',
      opciones: ['was', 'is', 'were'],
      correcta: 'was',
      explicacion: 'En pasado, con she: was. She was at home.',
    },
    {
      id: 'g5-03', tipo: 'ser', regla: 'ser-pasado',
      enunciado: 'They ___ happy yesterday.',
      opciones: ['was', 'were', 'are'],
      correcta: 'were',
      explicacion: 'En pasado, con they: were. They were happy.',
    },
    {
      id: 'g5-04', tipo: 'verbo', regla: 'continuo',
      enunciado: 'Look! The baby ___.',
      opciones: ['is crying', 'cries', 'cry'],
      correcta: 'is crying',
      explicacion: 'Para lo que pasa ahora: is + gerundio. The baby is crying.',
    },
    {
      id: 'g5-05', tipo: 'palabra', regla: 'comparativo',
      enunciado: 'This film is ___ than the last one.',
      opciones: ['more interesting', 'interestinger', 'more interested'],
      correcta: 'more interesting',
      explicacion: 'Los adjetivos largos comparan con "more": more interesting than.',
    },
    {
      id: 'g5-06', tipo: 'palabra', regla: 'opuestos',
      enunciado: 'The opposite of "fast" is ___.',
      opciones: ['slow', 'late', 'early'],
      correcta: 'slow',
      explicacion: 'Fast (rápido) y slow (lento) son opuestos.',
    },
    {
      id: 'g5-07', tipo: 'palabra', regla: 'oficios',
      enunciado: 'A ___ is the person who flies a plane.',
      opciones: ['pilot', 'painter', 'paramedic'],
      correcta: 'pilot',
      explicacion: 'El piloto (pilot) es quien vuela un avión.',
    },
    {
      id: 'g5-08', tipo: 'verbo', regla: 'futuro',
      enunciado: 'I ___ visit my grandparents this weekend.',
      opciones: ['am going to', 'go to', 'goes to'],
      correcta: 'am going to',
      explicacion: 'Be going to + verbo habla del futuro: I am going to visit.',
    },
    {
      id: 'g5-09', tipo: 'ordenar', regla: 'pasado',
      palabras: ['yesterday', 'I', 'played', 'chess'],
      solucion: 'I played chess yesterday',
      explicacion: 'El sujeto va primero y el tiempo al final: I played chess yesterday.',
    },
    {
      id: 'g5-10', tipo: 'ordenar', regla: 'palabra-clave',
      palabras: ['is', 'This', 'my', 'house'],
      solucion: 'This is my house',
      explicacion: 'El artículo y el sustantivo van juntos: This is my house.',
    },
  ],

  6: [
    {
      id: 'g6-01', tipo: 'verbo', regla: 'condicional',
      enunciado: 'If it ___ tomorrow, we will stay at home.',
      opciones: ['rains', 'rain', 'rained'],
      correcta: 'rains',
      explicacion: 'En la condición va el presente: if it rains, we will...',
    },
    {
      id: 'g6-02', tipo: 'verbo', regla: 'pasado',
      enunciado: 'They ___ to Rome last summer.',
      opciones: ['went', 'go', 'going'],
      correcta: 'went',
      explicacion: 'El pasado de "go" es "went": they went to Rome.',
    },
    {
      id: 'g6-03', tipo: 'ser', regla: 'ser-pasado',
      enunciado: 'It ___ cold yesterday.',
      opciones: ['was', 'is', 'were'],
      correcta: 'was',
      explicacion: 'En pasado, con "it": was. It was cold.',
    },
    {
      id: 'g6-04', tipo: 'palabra', regla: 'superlativo',
      enunciado: 'She is the ___ student in the class.',
      opciones: ['best', 'good', 'better'],
      correcta: 'best',
      explicacion: 'El superlativo de "good" es "best", con "the" delante.',
    },
    {
      id: 'g6-05', tipo: 'palabra', regla: 'modales',
      enunciado: 'You ___ wear a seatbelt in the car. It is the law.',
      opciones: ['must', 'can', 'should'],
      correcta: 'must',
      explicacion: '"Must" expresa obligación legal.',
    },
    {
      id: 'g6-06', tipo: 'palabra', regla: 'opuestos',
      enunciado: 'The opposite of "expensive" is ___.',
      opciones: ['cheap', 'costy', 'high'],
      correcta: 'cheap',
      explicacion: 'Expensive (caro) y cheap (barato) son opuestos.',
    },
    {
      id: 'g6-07', tipo: 'palabra', regla: 'oficios',
      enunciado: 'A ___ is the person who treats sick animals.',
      opciones: ['vet', 'cook', 'pilot'],
      correcta: 'vet',
      explicacion: 'El veterinario (vet) cura a los animales.',
    },
    {
      id: 'g6-08', tipo: 'palabra', regla: 'presente-perfecto',
      enunciado: 'They have ___ finished their homework.',
      opciones: ['already', 'yet', 'still'],
      correcta: 'already',
      explicacion: '"Already" va antes del participio: have already finished.',
    },
    {
      id: 'g6-09', tipo: 'ordenar', regla: 'presente-perfecto',
      palabras: ['never', 'have', 'I', 'been', 'to', 'Japan'],
      solucion: 'I have never been to Japan',
      explicacion: 'El sujeto va primero: I have never been to Japan.',
    },
    {
      id: 'g6-10', tipo: 'ordenar', regla: 'pasado',
      palabras: ['the', 'won', 'game', 'we', 'yesterday'],
      solucion: 'We won the game yesterday',
      explicacion: 'El pasado de "win" es "won": we won the game.',
    },
  ],
};

// La Radio: escuchar en inglés.
//
// Cada item tiene lo que se oye (`texto`) y, si algún día hay una grabación,
// la ruta del fichero (`audio`). Hoy `audio` es null y la voz sale del
// navegador; cuando se graben las voces, solo hay que rellenar el campo y
// soltar los ficheros en public/ingles/.
//
// Dos tipos de ronda:
//   palabra → se oye una palabra y se elige cómo se escribe.
//   frase   → se oye una frase y se elige la frase correcta.

export const ESCUCHA = {
  3: [
    {
      id: 'e3-01', tipo: 'palabra', texto: 'apple', audio: null,
      opciones: ['apple', 'ample', 'apply'],
      correcta: 'apple',
      explicacion: 'Se oye "apple": a-p-p-l-e. Es la fruta que se come.',
    },
    {
      id: 'e3-02', tipo: 'palabra', texto: 'cat', audio: null,
      opciones: ['cat', 'cot', 'cut'],
      correcta: 'cat',
      explicacion: 'Se oye "cat": el animal que maúlla.',
    },
    {
      id: 'e3-03', tipo: 'palabra', texto: 'dog', audio: null,
      opciones: ['dog', 'dig', 'dug'],
      correcta: 'dog',
      explicacion: 'Se oye "dog": el animal que ladra.',
    },
    {
      id: 'e3-04', tipo: 'palabra', texto: 'book', audio: null,
      opciones: ['book', 'boon', 'look'],
      correcta: 'book',
      explicacion: 'Se oye "book": b-o-o-k. Es lo que se lee.',
    },
    {
      id: 'e3-05', tipo: 'palabra', texto: 'sun', audio: null,
      opciones: ['sun', 'son', 'sum'],
      correcta: 'sun',
      explicacion: 'Se oye "sun": el astro que da luz de día.',
    },
    {
      id: 'e3-06', tipo: 'palabra', texto: 'milk', audio: null,
      opciones: ['milk', 'mile', 'mild'],
      correcta: 'milk',
      explicacion: 'Se oye "milk": la bebida blanca de la vaca.',
    },
    {
      id: 'e3-07', tipo: 'frase', texto: 'Good morning!', audio: null,
      opciones: ['Good morning!', 'Good night!', 'Goodbye!'],
      correcta: 'Good morning!',
      explicacion: 'Es el saludo de la mañana: "Good morning!"',
    },
    {
      id: 'e3-08', tipo: 'frase', texto: 'My name is Ana.', audio: null,
      opciones: ['My name is Ana.', 'My name is Peter.', 'I am ten.'],
      correcta: 'My name is Ana.',
      explicacion: 'Para decir tu nombre: "My name is..."',
    },
    {
      id: 'e3-09', tipo: 'frase', texto: 'I like fish.', audio: null,
      opciones: ['I like fish.', 'I like chips.', 'I like milk.'],
      correcta: 'I like fish.',
      explicacion: 'Para decir lo que te gusta: "I like..."',
    },
    {
      id: 'e3-10', tipo: 'palabra', texto: 'red', audio: null,
      opciones: ['red', 'bed', 'led'],
      correcta: 'red',
      explicacion: 'Se oye "red": el color de la sangre y de las fresas.',
    },
  ],

  4: [
    {
      id: 'e4-01', tipo: 'palabra', texto: 'school', audio: null,
      opciones: ['school', 'shoes', 'short'],
      correcta: 'school',
      explicacion: 'Se oye "school": donde se aprende.',
    },
    {
      id: 'e4-02', tipo: 'palabra', texto: 'teacher', audio: null,
      opciones: ['teacher', 'teachers', 'teach'],
      correcta: 'teacher',
      explicacion: 'Se oye "teacher": la persona que enseña en la escuela.',
    },
    {
      id: 'e4-03', tipo: 'palabra', texto: 'green', audio: null,
      opciones: ['green', 'grin', 'grand'],
      correcta: 'green',
      explicacion: 'Se oye "green": el color de la hierba.',
    },
    {
      id: 'e4-04', tipo: 'palabra', texto: 'friend', audio: null,
      opciones: ['friend', 'friends', 'fried'],
      correcta: 'friend',
      explicacion: 'Se oye "friend": la persona con la que juegas.',
    },
    {
      id: 'e4-05', tipo: 'palabra', texto: 'yellow', audio: null,
      opciones: ['yellow', 'yell', 'yeast'],
      correcta: 'yellow',
      explicacion: 'Se oye "yellow": el color del sol y de los limones.',
    },
    {
      id: 'e4-06', tipo: 'palabra', texto: 'water', audio: null,
      opciones: ['water', 'waiter', 'winter'],
      correcta: 'water',
      explicacion: 'Se oye "water": el líquido que bebemos.',
    },
    {
      id: 'e4-07', tipo: 'frase', texto: 'How are you?', audio: null,
      opciones: ['How are you?', 'How old are you?', 'How many are you?'],
      correcta: 'How are you?',
      explicacion: 'Para saludar: "How are you?" (¿cómo estás?)',
    },
    {
      id: 'e4-08', tipo: 'frase', texto: 'She is my sister.', audio: null,
      opciones: ['She is my sister.', 'He is my sister.', 'She is my brother.'],
      correcta: 'She is my sister.',
      explicacion: '"She" es ella y "he" es él.',
    },
    {
      id: 'e4-09', tipo: 'frase', texto: 'I go to school by bus.', audio: null,
      opciones: ['I go to school by bus.', 'I go to school by car.', 'I go home by bus.'],
      correcta: 'I go to school by bus.',
      explicacion: 'Para decir cómo vas: "by bus", "by car".',
    },
    {
      id: 'e4-10', tipo: 'palabra', texto: 'orange', audio: null,
      opciones: ['orange', 'organ', 'orang'],
      correcta: 'orange',
      explicacion: 'Se oye "orange": la fruta naranja... y el color.',
    },
  ],

  5: [
    {
      id: 'e5-01', tipo: 'palabra', texto: 'library', audio: null,
      opciones: ['library', 'librarian', 'liberary'],
      correcta: 'library',
      explicacion: 'Se oye "library": el sitio donde hay libros.',
    },
    {
      id: 'e5-02', tipo: 'palabra', texto: 'weather', audio: null,
      opciones: ['weather', 'wether', 'wheat'],
      correcta: 'weather',
      explicacion: 'Se oye "weather": el tiempo que hace.',
    },
    {
      id: 'e5-03', tipo: 'palabra', texto: 'because', audio: null,
      opciones: ['because', 'becouse', 'becose'],
      correcta: 'because',
      explicacion: 'Se oye "because": la palabra que explica por qué.',
    },
    {
      id: 'e5-04', tipo: 'palabra', texto: 'beautiful', audio: null,
      opciones: ['beautiful', 'beautifull', 'beauty'],
      correcta: 'beautiful',
      explicacion: 'Se oye "beautiful": muy bonito.',
    },
    {
      id: 'e5-05', tipo: 'palabra', texto: 'yesterday', audio: null,
      opciones: ['yesterday', 'yestarday', 'yesterda'],
      correcta: 'yesterday',
      explicacion: 'Se oye "yesterday": el día anterior a hoy.',
    },
    {
      id: 'e5-06', tipo: 'palabra', texto: 'usually', audio: null,
      opciones: ['usually', 'usally', 'usalley'],
      correcta: 'usually',
      explicacion: 'Se oye "usually": casi siempre.',
    },
    {
      id: 'e5-07', tipo: 'frase', texto: 'I have already finished my homework.', audio: null,
      opciones: [
        'I have already finished my homework.',
        'I have already finished my housework.',
        'I will finish my homework tomorrow.',
      ],
      correcta: 'I have already finished my homework.',
      explicacion: '"Homework" son los deberes; "housework" es la limpieza de la casa.',
    },
    {
      id: 'e5-08', tipo: 'frase', texto: 'What time does the film start?', audio: null,
      opciones: [
        'What time does the film start?',
        'What time is the film?',
        'Where does the film start?',
      ],
      correcta: 'What time does the film start?',
      explicacion: 'Para preguntar la hora de algo: "What time does...?',
    },
    {
      id: 'e5-09', tipo: 'frase', texto: 'There are twenty students in the class.', audio: null,
      opciones: [
        'There are twenty students in the class.',
        'There are twelve students in the class.',
        'There are twenty teachers in the class.',
      ],
      correcta: 'There are twenty students in the class.',
      explicacion: '"Students" son los estudiantes; "teachers", los profesores.',
    },
    {
      id: 'e5-10', tipo: 'palabra', texto: 'hungry', audio: null,
      opciones: ['hungry', 'hundry', 'hangry'],
      correcta: 'hungry',
      explicacion: 'Se oye "hungry": el que tiene hambre.',
    },
  ],

  6: [
    {
      id: 'e6-01', tipo: 'palabra', texto: 'environment', audio: null,
      opciones: ['environment', 'enviroment', 'environmnt'],
      correcta: 'environment',
      explicacion: 'Se oye "environment": el medio ambiente.',
    },
    {
      id: 'e6-02', tipo: 'palabra', texto: 'probably', audio: null,
      opciones: ['probably', 'probaly', 'probablly'],
      correcta: 'probably',
      explicacion: 'Se oye "probably": seguramente.',
    },
    {
      id: 'e6-03', tipo: 'palabra', texto: 'necessary', audio: null,
      opciones: ['necessary', 'necesary', 'neccessary'],
      correcta: 'necessary',
      explicacion: 'Se oye "necessary": necesario. Se escribe con una c y una s.',
    },
    {
      id: 'e6-04', tipo: 'palabra', texto: 'although', audio: null,
      opciones: ['although', 'allthough', 'althrough'],
      correcta: 'although',
      explicacion: 'Se oye "although": aunque.',
    },
    {
      id: 'e6-05', tipo: 'palabra', texto: 'different', audio: null,
      opciones: ['different', 'diferent', 'diffrent'],
      correcta: 'different',
      explicacion: 'Se oye "different": diferente. Lleva doble r.',
    },
    {
      id: 'e6-06', tipo: 'palabra', texto: 'restaurant', audio: null,
      opciones: ['restaurant', 'restarunt', 'restaurent'],
      correcta: 'restaurant',
      explicacion: 'Se oye "restaurant": el sitio donde se come.',
    },
    {
      id: 'e6-07', tipo: 'frase', texto: 'If it rains, we will play inside.', audio: null,
      opciones: [
        'If it rains, we will play inside.',
        'If it rains, we played inside.',
        'If it rained, we will play inside.',
      ],
      correcta: 'If it rains, we will play inside.',
      explicacion: 'En la condición va el presente: if it rains, we will...',
    },
    {
      id: 'e6-08', tipo: 'frase', texto: 'Although it was late, we finished the project.', audio: null,
      opciones: [
        'Although it was late, we finished the project.',
        'Because it was late, we finished the project.',
        'Although it was late, we started the project.',
      ],
      correcta: 'Although it was late, we finished the project.',
      explicacion: '"Although" (aunque) y "because" (porque) significan cosas distintas.',
    },
    {
      id: 'e6-09', tipo: 'frase', texto: 'You must wear a seatbelt in the car.', audio: null,
      opciones: [
        'You must wear a seatbelt in the car.',
        'You must wear a scarf in the car.',
        'You might wear a seatbelt in the car.',
      ],
      correcta: 'You must wear a seatbelt in the car.',
      explicacion: '"Must" es obligación; "might" es solo una posibilidad.',
    },
    {
      id: 'e6-10', tipo: 'frase', texto: 'She has already visited Paris twice.', audio: null,
      opciones: [
        'She has already visited Paris twice.',
        'She will visit Paris twice.',
        'She visited Paris yesterday.',
      ],
      correcta: 'She has already visited Paris twice.',
      explicacion: '"Already" con el presente perfecto: has already visited.',
    },
  ],
};

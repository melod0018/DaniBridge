/**
 * Contenido completo y modular para las clases "Grammar Build" (y juegos por habilidad
 * para Word Talk, Watch Party y Free Flow).
 *
 * Clase 1 (c1-l1): "To be + my, your, his, her" — basada en el PDF y las 17 diapositivas
 * oficiales de Starter Kit · Crossing 1, con ejemplos frescos en Expresiones y tarjetas
 * didácticas de memoria activa en Vocabulario.
 */

export const LESSON_GAMES_CATALOG = {
  order: {
    id: 'order',
    title: 'Ordenar la oración',
    description: 'Arma la oración en inglés en el orden gramatical correcto.',
    unitLabel: 'oraciones',
    icon: 'abc',
    tint: '#FEF3C7',
    iconColor: '#D97706',
  },
  fill: {
    id: 'fill',
    title: 'Completa la oración',
    description: 'Falta una palabra clave en la oración: elige la correcta.',
    unitLabel: 'oraciones',
    icon: 'scissors',
    tint: '#DBEAFE',
    iconColor: '#2563EB',
  },
  matchSentences: {
    id: 'matchSentences',
    title: 'Emparejar oraciones',
    description: 'Une cada oración en inglés con su traducción natural.',
    unitLabel: 'oraciones',
    icon: 'hearts',
    tint: '#FCE7F3',
    iconColor: '#DB2777',
  },
  speedTranslate: {
    id: 'speedTranslate',
    title: 'Traducción exprés',
    description: 'Elige la traducción correcta de cada oración, contrarreloj.',
    unitLabel: 'oraciones',
    icon: 'target',
    tint: '#FEE2E2',
    iconColor: '#DC2626',
  },
  matchWords: {
    id: 'matchWords',
    title: 'Emparejar',
    description: 'Une cada palabra en inglés con su significado.',
    unitLabel: 'palabras',
    icon: 'puzzle',
    tint: '#DCFCE7',
    iconColor: '#16A34A',
  },
  vocabQuiz: {
    id: 'vocabQuiz',
    title: 'Quiz de vocabulario',
    description: 'Opción múltiple rápida para fijar las palabras clave.',
    unitLabel: 'palabras',
    icon: 'quiz',
    tint: '#E0E7FF',
    iconColor: '#4F46E5',
  },
  dictation: {
    id: 'dictation',
    title: 'Dictado: escucha y escribe',
    description: 'Escucha cada oración en inglés y escríbela palabra por palabra.',
    unitLabel: 'oraciones',
    icon: 'headphones',
    tint: '#F3E8FF',
    iconColor: '#9333EA',
  },
};

/**
 * Mapa estricto de qué juegos corresponden a cada tipo de clase según la habilidad.
 * Checkpoint y Bridge Check NO llevan galería de juegos (son evaluación).
 */
export const GAMES_BY_LESSON_FORMAT = {
  'Grammar Build': ['order', 'fill', 'matchSentences', 'speedTranslate'],
  'Word Talk': ['matchWords', 'vocabQuiz', 'fill'],
  'Watch Party': ['dictation', 'speedTranslate'],
  'Free Flow': ['order', 'matchSentences', 'speedTranslate'],
};

/**
 * Contenido curado 100% real para Clase 1 (Starter Kit · Crossing 1 · Clase 1)
 */
const CLASE_1_DATA = {
  lessonId: 'c1-l1',
  title: 'To be + Posesivos (dueños)',
  subtitle: 'Who am I? — Decir quién eres, quiénes somos o son (y quién no es) con am, are, is y todos los posesivos',

  recordedClass: {
    platform: 'DaniCall · Clase Grabada',
    duration: '28 min',
    instructor: 'Profe Dani',
    videoUrl: '', // Pega aquí tu enlace de YouTube o .mp4 cuando lo subas
  },

  repaso: {
    heroIdea: {
      badge: 'Idea clave',
      formulaLeft: 'To be',
      formulaSymbol: '=',
      formulaRight: 'ser o estar',
      caption: 'Piensa en To be como un signo de igual (=) que conecta a una persona con un dato.',
      miniExamples: [
        { en: 'I am happy', visual: 'Yo = feliz' },
        { en: 'She is at home', visual: 'Ella = en casa' },
        { en: 'He is a chef', visual: 'Él = chef' },
      ],
    },
    disguises: [
      {
        subject: 'I',
        meaning: 'Yo',
        verb: 'am',
        contraction: "I'm",
        negative: "I'm not",
        color: '#25B8B0',
        note: 'Siempre en MAYÚSCULA',
      },
      {
        subject: 'You',
        meaning: 'Tú / Usted / Ustedes',
        verb: 'are',
        contraction: "You're",
        negative: "You aren't",
        color: '#48A9E6',
        note: 'Sirve para 1 o varias personas (siempre con are)',
      },
      {
        subject: 'He',
        meaning: 'Él',
        verb: 'is',
        contraction: "He's",
        negative: "He isn't",
        color: '#7B8DF2',
        note: 'También "He\'s not"',
      },
      {
        subject: 'She',
        meaning: 'Ella',
        verb: 'is',
        contraction: "She's",
        negative: "She isn't",
        color: '#E46A92',
        note: 'También "She\'s not"',
      },
      {
        subject: 'It',
        meaning: 'Eso / Esto (1 cosa o animal)',
        verb: 'is',
        contraction: "It's",
        negative: "It isn't",
        color: '#F29F38',
        note: '1 cosa, animal o lugar (nunca personas)',
      },
      {
        subject: 'We',
        meaning: 'Nosotros / Nosotras',
        verb: 'are',
        contraction: "We're",
        negative: "We aren't",
        color: '#10B981',
        note: 'Plural: también "We\'re not"',
      },
      {
        subject: 'They',
        meaning: 'Ellos / Ellas',
        verb: 'are',
        contraction: "They're",
        negative: "They aren't",
        color: '#8B5CF6',
        note: 'Plural: también "They\'re not"',
      },
    ],
    owners: {
      ruleTitle: 'Regla de oro del dueño (7 posesivos)',
      ruleText: 'Mira SIEMPRE al dueño, NO a la cosa. Ojo: "its" (sin apóstrofo) = su (dueño); "it\'s" (con apóstrofo) = it is.',
      items: [
        { owner: 'De mí (I)', word: 'my', sample: 'my phone', es: 'mi teléfono', color: '#25B8B0' },
        { owner: 'De ti / ustedes (You)', word: 'your', sample: 'your name', es: 'tu / su nombre (de ustedes)', color: '#48A9E6' },
        { owner: 'De él (He)', word: 'his', sample: 'his mother', es: 'su mamá (de él)', color: '#7B8DF2' },
        { owner: 'De ella (She)', word: 'her', sample: 'her dog', es: 'su perro (de ella)', color: '#E46A92' },
        { owner: 'De eso / animal (It)', word: 'its', sample: 'its name', es: 'su nombre (del perro / cosa)', color: '#F29F38' },
        { owner: 'De nosotros (We)', word: 'our', sample: 'our class', es: 'nuestra clase', color: '#10B981' },
        { owner: 'De ellos / ellas (They)', word: 'their', sample: 'their house', es: 'su casa (de ellos/as)', color: '#8B5CF6' },
      ],
    },
    recipes: [
      {
        label: 'Afirmativa',
        blocks: [
          { text: 'Quién', tone: 'blue' },
          { text: 'am / are / is', tone: 'teal' },
          { text: 'lo demás', tone: 'slate' },
        ],
        example: "She's a student. · We're friends.",
      },
      {
        label: 'Negativa',
        blocks: [
          { text: 'Quién', tone: 'blue' },
          { text: 'am / are / is', tone: 'teal' },
          { text: 'NOT', tone: 'rose' },
          { text: 'lo demás', tone: 'slate' },
        ],
        example: "I'm not a teacher. · They aren't tired.",
      },
      {
        label: 'Con dueño',
        blocks: [
          { text: 'my / your / his / her / its / our / their', tone: 'amber' },
          { text: 'cosa', tone: 'slate' },
          { text: 'is / are', tone: 'teal' },
          { text: 'dato', tone: 'slate' },
        ],
        example: 'Our class is fun. · Their house is big.',
      },
      {
        label: 'Profesiones y plural',
        blocks: [
          { text: 'Singular: a / an', tone: 'teal' },
          { text: 'ocupación', tone: 'slate' },
          { text: 'Plural: SIN a / an', tone: 'amber' },
          { text: 'ocupaciones', tone: 'slate' },
        ],
        example: "I'm a student · I'm an engineer · We are students.",
      },
    ],
    traps: [
      {
        title: '1. La edad usa To be, no "have"',
        wrong: 'I have 20 years.',
        right: "I'm 20. / I'm 20 years old.",
      },
      {
        title: '2. Nunca olvides decir QUIÉN',
        wrong: 'Is a student.',
        right: 'She is a student.',
      },
      {
        title: '3. Mira al dueño (his / her)',
        wrong: 'Carlos is here with her mother.',
        right: 'Carlos is here with his mother.',
      },
      {
        title: '4. "not" siempre va DESPUÉS',
        wrong: 'I no am a teacher.',
        right: "I'm not a teacher.",
      },
      {
        title: '5. Plural: usa "are" y SIN "a / an"',
        wrong: 'They is a students.',
        right: 'They are students.',
      },
      {
        title: '6. "its" (dueño) vs. "it\'s" (it is)',
        wrong: "It's name is Milo.",
        right: 'Its name is Milo.',
      },
    ],
  },

  // Ejemplos FRESCOS (distintos a Ana, Carlos Ruiz, Marta Díaz, Pedro, Sofía, Luis, Laura, Diego)
  expresiones: [
    {
      id: 'exp-1',
      category: 'Presentación',
      fullText: 'She is Olivia. Her last name is Torres.',
      translation: 'Ella es Olivia. Su apellido es Torres.',
      parts: [
        { text: 'She', role: 'subject' },
        { text: 'is', role: 'verb' },
        { text: 'Olivia.', role: 'normal' },
        { text: 'Her', role: 'owner' },
        { text: 'last name', role: 'normal' },
        { text: 'is', role: 'verb' },
        { text: 'Torres.', role: 'normal' },
      ],
      variants: [
        { label: 'Ella (She)', text: 'She is Olivia. Her last name is Torres.', es: 'Ella es Olivia. Su apellido es Torres.' },
        { label: 'Él (He)', text: 'He is Mateo. His last name is Silva.', es: 'Él es Mateo. Su apellido es Silva.' },
        { label: 'Yo (I)', text: 'I am Elena. My last name is Rojas.', es: 'Yo soy Elena. Mi apellido es Rojas.' },
      ],
    },
    {
      id: 'exp-2',
      category: 'Origen y edad',
      fullText: "I'm from Mexico and I'm 24 years old.",
      translation: 'Soy de México y tengo 24 años.',
      parts: [
        { text: "I'm", role: 'verb' },
        { text: 'from Mexico and', role: 'normal' },
        { text: "I'm", role: 'verb' },
        { text: '24 years old.', role: 'normal' },
      ],
      variants: [
        { label: 'Yo (I)', text: "I'm from Mexico and I'm 24 years old.", es: 'Soy de México y tengo 24 años.' },
        { label: 'Él (He)', text: "He's from Peru and he's 28 years old.", es: 'Él es de Perú y tiene 28 años.' },
        { label: 'Ella (She)', text: "She's from Chile and she's 19 years old.", es: 'Ella es de Chile y tiene 19 años.' },
      ],
    },
    {
      id: 'exp-3',
      category: 'Profesión (a / an)',
      fullText: "He's an engineer, not a doctor.",
      translation: 'Él es ingeniero, no médico.',
      parts: [
        { text: "He's", role: 'verb' },
        { text: 'an', role: 'owner' },
        { text: 'engineer,', role: 'normal' },
        { text: 'not', role: 'neg' },
        { text: 'a', role: 'owner' },
        { text: 'doctor.', role: 'normal' },
      ],
      variants: [
        { label: 'Él (He)', text: "He's an engineer, not a doctor.", es: 'Él es ingeniero, no médico.' },
        { label: 'Ella (She)', text: "She's a chef, not a nurse.", es: 'Ella es chef, no enfermera.' },
        { label: 'Tú (You)', text: "You're a student, not a teacher.", es: 'Eres estudiante, no profesor.' },
      ],
    },
    {
      id: 'exp-4',
      category: 'Negativa',
      fullText: "She isn't tired today. She's very happy.",
      translation: 'Ella no está cansada hoy. Está muy feliz.',
      parts: [
        { text: 'She', role: 'subject' },
        { text: "isn't", role: 'neg' },
        { text: 'tired today.', role: 'normal' },
        { text: "She's", role: 'verb' },
        { text: 'very happy.', role: 'normal' },
      ],
      variants: [
        { label: 'Ella (She)', text: "She isn't tired today. She's very happy.", es: 'Ella no está cansada hoy. Está muy feliz.' },
        { label: 'Yo (I)', text: "I'm not tired today. I'm very happy.", es: 'No estoy cansado hoy. Estoy muy feliz.' },
        { label: 'Tú (You)', text: "You aren't late today. You're on time.", es: 'No llegas tarde hoy. Estás a tiempo.' },
      ],
    },
    {
      id: 'exp-5',
      category: 'Dueño (his)',
      fullText: 'Mateo is at home with his mother.',
      translation: 'Mateo está en casa con su mamá.',
      parts: [
        { text: 'Mateo', role: 'subject' },
        { text: 'is', role: 'verb' },
        { text: 'at home with', role: 'normal' },
        { text: 'his', role: 'owner' },
        { text: 'mother.', role: 'normal' },
      ],
      variants: [
        { label: 'Él (his)', text: 'Mateo is at home with his mother.', es: 'Mateo está en casa con su mamá.' },
        { label: 'Ella (her)', text: 'Camila is at home with her dog.', es: 'Camila está en casa con su perro.' },
        { label: 'Yo (my)', text: "I'm at home with my friend.", es: 'Estoy en casa con mi amigo.' },
      ],
    },
    {
      id: 'exp-6',
      category: 'Dueño (your / my)',
      fullText: 'Your phone is new and my city is small.',
      translation: 'Tu teléfono es nuevo y mi ciudad es pequeña.',
      parts: [
        { text: 'Your', role: 'owner' },
        { text: 'phone', role: 'normal' },
        { text: 'is', role: 'verb' },
        { text: 'new and', role: 'normal' },
        { text: 'my', role: 'owner' },
        { text: 'city', role: 'normal' },
        { text: 'is', role: 'verb' },
        { text: 'small.', role: 'normal' },
      ],
      variants: [
        { label: 'Tu / Mi', text: 'Your phone is new and my city is small.', es: 'Tu teléfono es nuevo y mi ciudad es pequeña.' },
        { label: 'De él (His)', text: 'His restaurant is new and very nice.', es: 'Su restaurante es nuevo y muy lindo.' },
        { label: 'De ella (Her)', text: 'Her friend is very kind.', es: 'Su amiga es muy amable.' },
      ],
    },
    {
      id: 'exp-7',
      category: 'Animal / cosa (It / its)',
      fullText: "It's a cute cat. Its name is Milo.",
      translation: 'Es un gato lindo. Su nombre es Milo.',
      parts: [
        { text: "It's", role: 'verb' },
        { text: 'a cute cat.', role: 'normal' },
        { text: 'Its', role: 'owner' },
        { text: 'name', role: 'normal' },
        { text: 'is', role: 'verb' },
        { text: 'Milo.', role: 'normal' },
      ],
      variants: [
        { label: 'Animal (It / its)', text: "It's a cute cat. Its name is Milo.", es: 'Es un gato lindo. Su nombre es Milo.' },
        { label: 'Negativa (It)', text: "It isn't my phone. It's her phone.", es: 'No es mi teléfono. Es el teléfono de ella.' },
        { label: 'Lugar (It)', text: "It's a big house and it's very nice.", es: 'Es una casa grande y es muy linda.' },
      ],
    },
    {
      id: 'exp-8',
      category: 'Nosotros (We / our)',
      fullText: "We're students. Our class is very fun.",
      translation: 'Somos estudiantes. Nuestra clase es muy divertida.',
      parts: [
        { text: "We're", role: 'verb' },
        { text: 'students.', role: 'normal' },
        { text: 'Our', role: 'owner' },
        { text: 'class', role: 'normal' },
        { text: 'is', role: 'verb' },
        { text: 'very fun.', role: 'normal' },
      ],
      variants: [
        { label: 'Nosotros (We / our)', text: "We're students. Our class is very fun.", es: 'Somos estudiantes. Nuestra clase es muy divertida.' },
        { label: 'Negativa (We)', text: "We aren't tired today. We're ready.", es: 'No estamos cansados hoy. Estamos listos.' },
        { label: 'Ustedes (You plural)', text: "You're my friends. Your class is great.", es: 'Ustedes son mis amigos. Su clase es genial.' },
      ],
    },
    {
      id: 'exp-9',
      category: 'Ellos (They / their)',
      fullText: "They aren't doctors. Their house is big.",
      translation: 'Ellos no son médicos. Su casa es grande.',
      parts: [
        { text: 'They', role: 'subject' },
        { text: "aren't", role: 'neg' },
        { text: 'doctors.', role: 'normal' },
        { text: 'Their', role: 'owner' },
        { text: 'house', role: 'normal' },
        { text: 'is', role: 'verb' },
        { text: 'big.', role: 'normal' },
      ],
      variants: [
        { label: 'Ellos (They / their)', text: "They aren't doctors. Their house is big.", es: 'Ellos no son médicos. Su casa es grande.' },
        { label: 'Afirmativa (They)', text: "They're brothers. Their last name is Vega.", es: 'Ellos son hermanos. Su apellido es Vega.' },
        { label: 'Ustedes (Negativa)', text: "You aren't teachers. You're students.", es: 'Ustedes no son profesores. Son estudiantes.' },
      ],
    },
  ],

  // Vocabulario de apoyo visto en las diapositivas (NO la regla gramatical, tarjetas didácticas)
  vocabulario: [
    {
      id: 'v1-first-name',
      emoji: '🪪',
      word: 'First name',
      ipa: 'ferst néim',
      category: 'Identidad',
      example: 'My first name is Camila.',
      translation: 'Nombre de pila',
      memoryHint: '"First" = primero → el primer nombre que dices al presentarte.',
    },
    {
      id: 'v1-last-name',
      emoji: '🏷️',
      word: 'Last name',
      ipa: 'last néim',
      category: 'Identidad',
      example: 'Her last name is Torres.',
      translation: 'Apellido',
      memoryHint: '"Last" = último → el nombre que va al final.',
    },
    {
      id: 'v1-friend',
      emoji: '🤝',
      word: 'Friend',
      ipa: 'frend',
      category: 'Personas',
      example: 'You are my best friend.',
      translation: 'Amigo / Amiga',
      memoryHint: 'Igual para hombre o mujer (no cambia de género en inglés).',
    },
    {
      id: 'v1-student',
      emoji: '🎓',
      word: 'Student',
      ipa: 'stiúdent',
      category: 'Profesiones',
      example: "She's a student in Bogota.",
      translation: 'Estudiante',
      memoryHint: 'Se usa con "a": a student.',
    },
    {
      id: 'v1-teacher',
      emoji: '👩‍🏫',
      word: 'Teacher',
      ipa: 'tícher',
      category: 'Profesiones',
      example: "I'm not a teacher yet.",
      translation: 'Profesor / Profesora',
      memoryHint: 'De "teach" (enseñar) + "-er" (quien lo hace).',
    },
    {
      id: 'v1-engineer',
      emoji: '⚙️',
      word: 'Engineer',
      ipa: 'enyinír',
      category: 'Profesiones',
      example: "He's an engineer.",
      translation: 'Ingeniero / Ingeniera',
      memoryHint: 'Empieza con sonido vocal → usa "an": an engineer.',
    },
    {
      id: 'v1-nurse',
      emoji: '🩺',
      word: 'Nurse',
      ipa: 'ners',
      category: 'Profesiones',
      example: "Elena is a nurse at the clinic.",
      translation: 'Enfermero / Enfermera',
      memoryHint: 'Sonido suave "ners", sirve para hombre y mujer.',
    },
    {
      id: 'v1-chef',
      emoji: '👨‍🍳',
      word: 'Chef',
      ipa: 'shef',
      category: 'Profesiones',
      example: "Tomás is a chef. His restaurant is small.",
      translation: 'Chef / Cocinero jefe',
      memoryHint: 'Se pronuncia con "sh" suave: "shef".',
    },
    {
      id: 'v1-kind',
      emoji: '💛',
      word: 'Kind',
      ipa: 'káind',
      category: 'Cualidades',
      example: "You're very kind!",
      translation: 'Amable / Bondadoso',
      memoryHint: 'Se pronuncia "káind" (rima con "mind").',
    },
    {
      id: 'v1-tired',
      emoji: '😴',
      word: 'Tired',
      ipa: 'táierd',
      category: 'Estados',
      example: "I'm not tired today.",
      translation: 'Cansado / Cansada',
      memoryHint: 'Piensa en una llanta ("tire") sin aire → sin energía.',
    },
    {
      id: 'v1-late',
      emoji: '⏰',
      word: 'Late',
      ipa: 'léit',
      category: 'Estados',
      example: "You aren't late for class.",
      translation: 'Tarde / Retrasado',
      memoryHint: 'Con "To be" significa "llegar tarde": I am late.',
    },
    {
      id: 'v1-at-home',
      emoji: '🏠',
      word: 'At home',
      ipa: 'at jóum',
      category: 'Lugares',
      example: "Lucas is at home right now.",
      translation: 'En casa',
      memoryHint: 'Siempre va junto con "at", sin "the": at home.',
    },
    {
      id: 'v1-phone',
      emoji: '📱',
      word: 'Phone',
      ipa: 'fóun',
      category: 'Objetos',
      example: 'My phone is new.',
      translation: 'Teléfono / Celular',
      memoryHint: 'Las letras "ph" en inglés suenan como una "f".',
    },
    {
      id: 'v1-small',
      emoji: '🏡',
      word: 'Small',
      ipa: 'smol',
      category: 'Descripciones',
      example: 'Her apartment is small.',
      translation: 'Pequeño / Pequeña',
      memoryHint: 'Como la talla "S" (Small) en la ropa.',
    },
    {
      id: 'v1-dog',
      emoji: '🐶',
      word: 'Dog',
      ipa: 'dog',
      category: 'Animales',
      example: "It's a small dog. Its name is Milo.",
      translation: 'Perro',
      memoryHint: 'Para un animal usamos el pronombre "It" y el posesivo "its".',
    },
    {
      id: 'v1-cute',
      emoji: '✨',
      word: 'Cute',
      ipa: 'kiút',
      category: 'Descripciones',
      example: 'My dog is very cute.',
      translation: 'Lindo / Tierno',
      memoryHint: 'Se pronuncia "kiút", muy usado para mascotas y cosas tiernas.',
    },
    {
      id: 'v1-big',
      emoji: '🏰',
      word: 'Big',
      ipa: 'big',
      category: 'Descripciones',
      example: 'Their house is big.',
      translation: 'Grande',
      memoryHint: 'Lo opuesto de "small" (pequeño).',
    },
    {
      id: 'v1-house',
      emoji: '🏠',
      word: 'House',
      ipa: 'jáus',
      category: 'Lugares',
      example: 'Our house is small and cozy.',
      translation: 'Casa',
      memoryHint: 'La "h" suena como una "j" suave: "jáus".',
    },
    {
      id: 'v1-fun',
      emoji: '🎉',
      word: 'Fun',
      ipa: 'fan',
      category: 'Descripciones',
      example: 'Our English class is fun.',
      translation: 'Divertido / Entretenido',
      memoryHint: 'Cortita y directa: "is fun" = es divertido.',
    },
    {
      id: 'v1-brothers',
      emoji: '👦👦',
      word: 'Brothers',
      ipa: 'bráders',
      category: 'Personas',
      example: "They aren't brothers. They're friends.",
      translation: 'Hermanos',
      memoryHint: 'Al ser plural va con "are" y sin "a/an".',
    },
    {
      id: 'v1-class',
      emoji: '📚',
      word: 'Class',
      ipa: 'klas',
      category: 'Lugares',
      example: "You aren't in class today.",
      translation: 'Clase',
      memoryHint: 'Se parece a "clase" y suele ir con "our class" o "in class".',
    },
  ],

  // 4 juegos completos de Grammar Build para Clase 1
  games: {
    order: [
      {
        id: 'ord-1',
        promptEs: 'Ella es Olivia.',
        tokens: ['She', 'is', 'Olivia.'],
      },
      {
        id: 'ord-2',
        promptEs: 'Mi teléfono es nuevo.',
        tokens: ['My', 'phone', 'is', 'new.'],
      },
      {
        id: 'ord-3',
        promptEs: 'Yo no soy profesor.',
        tokens: ["I'm", 'not', 'a', 'teacher.'],
      },
      {
        id: 'ord-4',
        promptEs: 'Su apellido (de él) es Silva.',
        tokens: ['His', 'last', 'name', 'is', 'Silva.'],
      },
      {
        id: 'ord-5',
        promptEs: 'Tú eres muy amable.',
        tokens: ['You', 'are', 'very', 'kind.'],
      },
      {
        id: 'ord-6',
        promptEs: 'Él es ingeniero.',
        tokens: ["He's", 'an', 'engineer.'],
      },
      {
        id: 'ord-7',
        promptEs: 'Ella no está cansada.',
        tokens: ['She', "isn't", 'tired.'],
      },
      {
        id: 'ord-8',
        promptEs: 'Mateo está en casa con su mamá.',
        tokens: ['Mateo', 'is', 'at', 'home', 'with', 'his', 'mother.'],
      },
      {
        id: 'ord-9',
        promptEs: 'Somos estudiantes. Nuestra clase es divertida.',
        tokens: ["We're", 'students.', 'Our', 'class', 'is', 'fun.'],
      },
      {
        id: 'ord-10',
        promptEs: 'Ellos son amigos. Su casa es grande.',
        tokens: ["They're", 'friends.', 'Their', 'house', 'is', 'big.'],
      },
      {
        id: 'ord-11',
        promptEs: 'Es un perro lindo. Su nombre es Milo.',
        tokens: ["It's", 'a', 'cute', 'dog.', 'Its', 'name', 'is', 'Milo.'],
      },
      {
        id: 'ord-12',
        promptEs: 'Ustedes no son profesores.',
        tokens: ['You', "aren't", 'teachers.'],
      },
    ],

    fill: [
      {
        id: 'fill-1',
        sentenceBefore: 'I ',
        sentenceAfter: ' from Colombia.',
        hintEs: 'Soy de Colombia.',
        options: ['am', 'is', 'are'],
        answer: 'am',
        explanation: 'Con "I" (yo) siempre usamos "am".',
      },
      {
        id: 'fill-2',
        sentenceBefore: 'She ',
        sentenceAfter: ' a nurse.',
        hintEs: 'Ella es enfermera.',
        options: ['is', 'am', 'are'],
        answer: 'is',
        explanation: 'Con "He / She" usamos siempre "is".',
      },
      {
        id: 'fill-3',
        sentenceBefore: 'You ',
        sentenceAfter: ' my best friend.',
        hintEs: 'Tú eres mi mejor amigo.',
        options: ['are', 'is', 'am'],
        answer: 'are',
        explanation: 'Con "You" siempre va "are".',
      },
      {
        id: 'fill-4',
        sentenceBefore: 'Mateo is here with ',
        sentenceAfter: ' mother.',
        hintEs: 'Mateo está aquí con su mamá.',
        options: ['his', 'her', 'my'],
        answer: 'his',
        explanation: 'El dueño es Mateo (hombre), por eso usamos "his".',
      },
      {
        id: 'fill-5',
        sentenceBefore: 'Olivia is happy. ',
        sentenceAfter: ' dog is very small.',
        hintEs: 'Olivia está feliz. Su perro es muy pequeño.',
        options: ['Her', 'His', 'Your'],
        answer: 'Her',
        explanation: 'La dueña del perro es Olivia (mujer) → "Her".',
      },
      {
        id: 'fill-6',
        sentenceBefore: "I'm ",
        sentenceAfter: ' engineer.',
        hintEs: 'Soy ingeniero.',
        options: ['an', 'a', 'the'],
        answer: 'an',
        explanation: '"Engineer" empieza con sonido vocal → usamos "an".',
      },
      {
        id: 'fill-7',
        sentenceBefore: 'I ',
        sentenceAfter: ' 24 years old.',
        hintEs: 'Tengo 24 años.',
        options: ['am', 'have', 'is'],
        answer: 'am',
        explanation: '¡Trampa clásica! En inglés la edad se dice con To be ("I am 24").',
      },
      {
        id: 'fill-8',
        sentenceBefore: 'He ',
        sentenceAfter: ' a doctor. He is a chef.',
        hintEs: 'Él no es médico. Es chef.',
        options: ["isn't", 'no is', "aren't"],
        answer: "isn't",
        explanation: 'La negativa de "is" es "is not" o "isn\'t" (nunca "no is").',
      },
      {
        id: 'fill-9',
        sentenceBefore: 'You ',
        sentenceAfter: ' late. Class starts now!',
        hintEs: 'No llegas tarde. ¡La clase empieza ahora!',
        options: ["aren't", "isn't", 'not are'],
        answer: "aren't",
        explanation: 'Con "You" la negativa es "aren\'t" (o "are not").',
      },
      {
        id: 'fill-10',
        sentenceBefore: "I'm ",
        sentenceAfter: ' tired today.',
        hintEs: 'No estoy cansado hoy.',
        options: ['not', 'no', "n't"],
        answer: 'not',
        explanation: 'Con "I\'m" siempre agregamos "not" después: "I\'m not".',
      },
      {
        id: 'fill-11',
        sentenceBefore: 'We are in Starter Kit. ',
        sentenceAfter: ' teacher is Dani.',
        hintEs: 'Estamos en Starter Kit. Nuestro profesor es Dani.',
        options: ['Our', 'Their', 'His'],
        answer: 'Our',
        explanation: 'Cuando los dueños somos "We" (nosotros), usamos "Our".',
      },
      {
        id: 'fill-12',
        sentenceBefore: 'My dog is cute. ',
        sentenceAfter: ' name is Milo.',
        hintEs: 'Mi perro es lindo. Su nombre es Milo.',
        options: ['Its', "It's", 'His'],
        answer: 'Its',
        explanation: '"Its" (sin apóstrofo) indica dueño para un animal o cosa. "It\'s" significa "it is".',
      },
      {
        id: 'fill-13',
        sentenceBefore: 'They ',
        sentenceAfter: ' doctors. They are chefs.',
        hintEs: 'Ellos no son médicos. Son chefs.',
        options: ["aren't", "isn't", 'not are'],
        answer: "aren't",
        explanation: 'Con "They" (plural) la negativa siempre es "aren\'t" (o "are not") y sin "a".',
      },
      {
        id: 'fill-14',
        sentenceBefore: 'They are brothers. ',
        sentenceAfter: ' house is very big.',
        hintEs: 'Ellos son hermanos. Su casa es muy grande.',
        options: ['Their', 'Our', 'Her'],
        answer: 'Their',
        explanation: 'Cuando los dueños son "They" (ellos/ellas), el posesivo es "Their".',
      },
    ],

    matchSentences: [
      { id: 'ms-1', en: "I'm a student.", es: 'Soy estudiante.' },
      { id: 'ms-2', en: "She isn't tired.", es: 'Ella no está cansada.' },
      { id: 'ms-3', en: 'His restaurant is small.', es: 'Su restaurante (de él) es pequeño.' },
      { id: 'ms-4', en: "You're very kind.", es: 'Eres muy amable.' },
      { id: 'ms-5', en: 'Her last name is Torres.', es: 'Su apellido (de ella) es Torres.' },
      { id: 'ms-6', en: "He's an engineer.", es: 'Él es ingeniero.' },
      { id: 'ms-7', en: 'My phone is new.', es: 'Mi teléfono es nuevo.' },
      { id: 'ms-8', en: "I'm 24 years old.", es: 'Tengo 24 años.' },
      { id: 'ms-9', en: "We're students. Our class is fun.", es: 'Somos estudiantes. Nuestra clase es divertida.' },
      { id: 'ms-10', en: 'Their house is big.', es: 'Su casa (de ellos) es grande.' },
      { id: 'ms-11', en: 'Its name is Milo.', es: 'Su nombre (del perro) es Milo.' },
      { id: 'ms-12', en: "You aren't teachers.", es: 'Ustedes no son profesores.' },
    ],

    speedTranslate: [
      {
        id: 'st-1',
        en: "I'm not a teacher.",
        correct: 'No soy profesor.',
        options: ['No soy profesor.', 'Soy un profesor nuevo.', 'Él no es profesor.'],
      },
      {
        id: 'st-2',
        en: 'Her dog is at home.',
        correct: 'Su perro (de ella) está en casa.',
        options: ['Su perro (de ella) está en casa.', 'Su perro (de él) es grande.', 'Mi perro está en casa.'],
      },
      {
        id: 'st-3',
        en: "You aren't late.",
        correct: 'No llegas tarde.',
        options: ['No llegas tarde.', 'Estás cansado.', 'No eres mi amigo.'],
      },
      {
        id: 'st-4',
        en: "He's 30 years old.",
        correct: 'Él tiene 30 años.',
        options: ['Él tiene 30 años.', 'Él trabaja 30 horas.', 'Ella tiene 30 años.'],
      },
      {
        id: 'st-5',
        en: 'His mother is very kind.',
        correct: 'Su mamá (de él) es muy amable.',
        options: ['Su mamá (de él) es muy amable.', 'Su mamá (de ella) está en casa.', 'Mi mamá es enfermera.'],
      },
      {
        id: 'st-6',
        en: 'She is an engineer.',
        correct: 'Ella es ingeniera.',
        options: ['Ella es ingeniera.', 'Ella no es ingeniera.', 'Él es ingeniero.'],
      },
      {
        id: 'st-7',
        en: 'My first name is Elena.',
        correct: 'Mi nombre es Elena.',
        options: ['Mi nombre es Elena.', 'Mi apellido es Elena.', 'Su nombre es Elena.'],
      },
      {
        id: 'st-8',
        en: "We're not late, you're on time.",
        correct: 'No llegamos tarde, estás a tiempo.',
        options: ['No llegamos tarde, estás a tiempo.', 'Estás tarde para la clase.', 'No estoy en casa hoy.'],
      },
      {
        id: 'st-9',
        en: "We aren't tired. Our class is fun.",
        correct: 'No estamos cansados. Nuestra clase es divertida.',
        options: ['No estamos cansados. Nuestra clase es divertida.', 'Ellos están cansados hoy.', 'Mi clase es pequeña.'],
      },
      {
        id: 'st-10',
        en: "They're brothers. Their house is big.",
        correct: 'Ellos son hermanos. Su casa es grande.',
        options: ['Ellos son hermanos. Su casa es grande.', 'Somos hermanos. Nuestra casa es pequeña.', 'Ellos no son hermanos.'],
      },
      {
        id: 'st-11',
        en: "It's a cute dog. Its name is Milo.",
        correct: 'Es un perro lindo. Su nombre es Milo.',
        options: ['Es un perro lindo. Su nombre es Milo.', 'Él es Milo. Su perro es grande.', 'No es mi perro.'],
      },
      {
        id: 'st-12',
        en: "You're my friends.",
        correct: 'Ustedes son mis amigos.',
        options: ['Ustedes son mis amigos.', 'Ellos no son mis amigos.', 'Tú eres mi profesor.'],
      },
    ],
  },
};

/**
 * Contenido curado 100% real para Clase 2 (Starter Kit · Crossing 1 · Clase 2 · Word Talk)
 * Basado en las 19 diapositivas oficiales: "Letras, números, saludos y supervivencia"
 */
const CLASE_2_DATA = {
  lessonId: 'c1-l2',
  title: 'Letras, números, saludos y supervivencia',
  subtitle: 'Reading & Vocabulary skill · Saludos, alfabeto A–Z, números 0–20 y kit de supervivencia',

  recordedClass: {
    platform: 'DaniCall · Clase Grabada',
    duration: '25 min',
    instructor: 'Profe Dani',
    videoUrl: '',
  },

  wordMap: {
    soundTip: 'Clave de sonido: la sílaba con tilde suena más fuerte y la "h" inglesa suena como una "j" muy suave.',
    groups: [
      {
        id: 'wm-greet',
        title: 'Llegar y saludar',
        emoji: '👋',
        color: '#25B8B0',
        items: [
          { en: 'Hello / Hi', sound: 'jelóu / jái', es: 'Hola', example: 'Hi, Tom!', tip: '"Hi" es el hola cortico, de amigos.' },
          { en: 'Good morning', sound: 'gud mórning', es: 'Buenos días', example: 'Good morning, teacher.', tip: 'Imagina el primer café del día.' },
          { en: 'Good evening', sound: 'gud ívning', es: 'Buenas noches (al llegar)', example: 'Good evening, everyone!', tip: 'Úsalo cuando LLEGAS de noche.' },
          { en: 'How are you?', sound: 'jáu ar yu', es: '¿Cómo estás?', example: "How are you? I'm fine, thanks.", tip: 'Va pegado al "Hi", como "¿Qué más?".' },
          { en: "I'm fine, thanks", sound: 'áim fáin, zénks', es: 'Estoy bien, gracias', example: "I'm fine, thanks. And you?", tip: 'Respuesta bloque lista para usar.' },
        ],
      },
      {
        id: 'wm-bye',
        title: 'Conocer y despedirse',
        emoji: '🤝',
        color: '#48A9E6',
        items: [
          { en: 'Nice to meet you', sound: 'náis tu mít yu', es: 'Mucho gusto', example: 'Nice to meet you, Leo.', tip: 'Imagina un apretón de manos.' },
          { en: 'Goodbye / Bye', sound: 'gudbái / bái', es: 'Adiós / Chao', example: 'Bye, Sara!', tip: '"Bye" se dice moviendo la mano.' },
          { en: 'See you / See you tomorrow', sound: 'sí yu / sí yu tumórou', es: 'Nos vemos / Nos vemos mañana', example: 'See you tomorrow!', tip: '"See" es ver: literalmente "te veo".' },
          { en: 'Good night', sound: 'gud náit', es: 'Buenas noches (al irse / dormir)', example: 'Good night! See you tomorrow.', tip: 'SOLO al despedirte o irte a dormir.' },
        ],
      },
      {
        id: 'wm-survival',
        title: 'Kit de supervivencia',
        emoji: '🛟',
        color: '#F29F38',
        items: [
          { en: 'Sorry?', sound: 'sóri', es: '¿Perdón? / ¿Cómo?', example: 'Sorry? Room twelve?', tip: 'Sube la voz al final y acerca la oreja.' },
          { en: 'Please repeat', sound: 'plis ripít', es: 'Repite, por favor', example: 'Please repeat. Slowly.', tip: '"Repeat" se parece a "repetir".' },
          { en: 'How do you say…?', sound: 'jáu du yu séi', es: '¿Cómo se dice…?', example: 'How do you say "perro" in English?', tip: 'Tu diccionario con patas: señalas y preguntas.' },
          { en: 'Thank you / Thanks', sound: 'zénk yu / zénks', es: 'Gracias', example: 'Thanks, Ana!', tip: 'Para la "th", asoma un poquito la lengua.' },
        ],
      },
    ],
    alphabetFamilies: [
      {
        id: 'fam-ei',
        label: 'Suenan con "ei"',
        color: '#25B8B0',
        letters: [
          { l: 'A', p: 'éi' },
          { l: 'H', p: 'éich' },
          { l: 'J', p: 'yéi' },
          { l: 'K', p: 'kéi' },
        ],
      },
      {
        id: 'fam-i',
        label: 'Suenan con "i"',
        color: '#48A9E6',
        letters: [
          { l: 'B', p: 'bi' },
          { l: 'C', p: 'si' },
          { l: 'D', p: 'di' },
          { l: 'E', p: 'i' },
          { l: 'G', p: 'yi' },
          { l: 'P', p: 'pi' },
          { l: 'T', p: 'ti' },
          { l: 'V', p: 'vi*', bee: true },
          { l: 'Z', p: 'zi*', bee: true },
        ],
      },
      {
        id: 'fam-e',
        label: 'Empiezan con "e"',
        color: '#7B8DF2',
        letters: [
          { l: 'F', p: 'ef' },
          { l: 'L', p: 'el' },
          { l: 'M', p: 'em' },
          { l: 'N', p: 'en' },
          { l: 'S', p: 'es' },
          { l: 'X', p: 'eks' },
        ],
      },
      {
        id: 'fam-ai',
        label: 'Suenan con "ai"',
        color: '#E46A92',
        letters: [
          { l: 'I', p: 'ái' },
          { l: 'Y', p: 'uái' },
        ],
      },
      {
        id: 'fam-u',
        label: 'Suenan con "u"',
        color: '#F29F38',
        letters: [
          { l: 'Q', p: 'kiú' },
          { l: 'U', p: 'iú' },
          { l: 'W', p: 'dábol iu' },
        ],
      },
      {
        id: 'fam-solo',
        label: 'Van solas',
        color: '#64748B',
        letters: [
          { l: 'O', p: 'óu' },
          { l: 'R', p: 'ar' },
        ],
      },
    ],
    zonaAbejita: {
      title: 'Zona Abejita: V y Z vibran (a diferencia de B y C)',
      rules: [
        'V (vi) vs. B (bi): La V vibra como abejita (dientes superiores rozando el labio inferior: "vvv"). La B junta ambos labios, sin vibrar.',
        'Z (zi) vs. C (si): La Z vibra como abejita ("zzz"). La C suena "si" suave con aire, sin vibración.',
      ],
    },
    numbersTip: 'Truco del 13 al 19: la terminación "-teen" es como nuestro "dieci-", pero al final. En teléfonos, dilo dígito a dígito y el 0 suena "oh" (óu).',
    numbers: [
      { n: 0, en: 'zero', sound: 'zírou / oh' },
      { n: 1, en: 'one', sound: 'uán' },
      { n: 2, en: 'two', sound: 'tu' },
      { n: 3, en: 'three', sound: 'zri' },
      { n: 4, en: 'four', sound: 'for' },
      { n: 5, en: 'five', sound: 'fáiv' },
      { n: 6, en: 'six', sound: 'siks' },
      { n: 7, en: 'seven', sound: 'séven' },
      { n: 8, en: 'eight', sound: 'éit' },
      { n: 9, en: 'nine', sound: 'náin' },
      { n: 10, en: 'ten', sound: 'ten' },
      { n: 11, en: 'eleven', sound: 'iléven' },
      { n: 12, en: 'twelve', sound: 'tuélv' },
      { n: 13, en: 'thirteen', sound: 'zertín' },
      { n: 14, en: 'fourteen', sound: 'fortín' },
      { n: 15, en: 'fifteen', sound: 'fiftín' },
      { n: 16, en: 'sixteen', sound: 'sikstín' },
      { n: 17, en: 'seventeen', sound: 'seventín' },
      { n: 18, en: 'eighteen', sound: 'eitín' },
      { n: 19, en: 'nineteen', sound: 'naintín' },
      { n: 20, en: 'twenty', sound: 'tuénti' },
    ],
    traps: [
      {
        title: '1. Las vocales A, E, I cambian de sonido',
        wrong: 'Leer "E" como e española o "I" como i española.',
        right: 'A = "éi" · E = "i" · I = "ái" (La E se disfraza de I, y la I grita ¡ay!).',
      },
      {
        title: '2. Good evening vs. Good night',
        wrong: 'Decir "Good night!" al entrar a un salón a las 8 p. m.',
        right: 'Al llegar de noche: "Good evening!". Al irte o dormir: "Good night!".',
      },
      {
        title: '3. Preguntar cómo se dice una palabra',
        wrong: 'How is said "gato" in English?',
        right: 'How do you say "gato" in English?',
      },
    ],
  },

  // Lectura fresca en contexto (nombres y números NUEVOS, distintos a Ana/Ben/Julia/Harry)
  contextReading: {
    intro: 'Lee los gafetes de un evento de bienvenida en DaniBridge, la lista de contactos y el chat rápido. Toca el botón de audio para escuchar y luego responde las 4 preguntas de lectura.',
    badges: [
      { name: 'LEO', lastName: 'VEGA', room: 'Room 7', phone: '555-0142', color: '#25B8B0' },
      { name: 'SARA', lastName: 'PARK', room: 'Room 14', phone: '555-0109', color: '#48A9E6' },
      { name: 'MAX', lastName: 'CRUZ', room: 'Room 11', phone: '555-0118', color: '#7B8DF2' },
      { name: 'NORA', lastName: 'BELL', room: 'Room 19', phone: '555-0160', color: '#E46A92' },
    ],
    chatTitle: 'Chat de bienvenida · Starter Kit',
    chatAudio: "Good morning! I'm Sara Park. How are you? Hi, Sara! I'm fine, thanks. Nice to meet you! Nice to meet you too! I'm in Room fourteen. Sorry? Please repeat your room number. Room fourteen. And my phone number is five, five, five, oh, one, oh, nine. Thanks! Bye, see you tomorrow!",
    chatMessages: [
      {
        speaker: 'Sara',
        side: 'left',
        segments: [
          { text: 'Good morning!', highlight: true },
          { text: " I'm Sara Park. " },
          { text: 'How are you?', highlight: true },
        ],
      },
      {
        speaker: 'Leo',
        side: 'right',
        segments: [
          { text: 'Hi', highlight: true },
          { text: ', Sara! ' },
          { text: "I'm fine, thanks", highlight: true },
          { text: '. ' },
          { text: 'Nice to meet you!', highlight: true },
        ],
      },
      {
        speaker: 'Sara',
        side: 'left',
        segments: [
          { text: 'Nice to meet you', highlight: true },
          { text: " too! I'm in " },
          { text: 'Room fourteen', highlight: true },
          { text: '.' },
        ],
      },
      {
        speaker: 'Leo',
        side: 'right',
        segments: [
          { text: 'Sorry?', highlight: true },
          { text: ' ' },
          { text: 'Please repeat', highlight: true },
          { text: ' your room number.' },
        ],
      },
      {
        speaker: 'Sara',
        side: 'left',
        segments: [
          { text: 'Room fourteen', highlight: true },
          { text: '. And my phone number is five, five, five, ' },
          { text: 'oh', highlight: true },
          { text: ', one, ' },
          { text: 'oh', highlight: true },
          { text: ', nine.' },
        ],
      },
      {
        speaker: 'Leo',
        side: 'right',
        segments: [
          { text: 'Thanks!', highlight: true },
          { text: ' ' },
          { text: 'Bye', highlight: true },
          { text: ', ' },
          { text: 'see you tomorrow!', highlight: true },
        ],
      },
    ],
    questions: [
      {
        id: 'cr2-q1',
        question: '1. ¿Quién está en Room fourteen (14)?',
        options: ['Leo Vega', 'Sara Park', 'Max Cruz'],
        answer: 'Sara Park',
        explanation: 'En su gafete y en el chat dice: Sara Park · Room 14 (fourteen).',
      },
      {
        id: 'cr2-q2',
        question: '2. ¿Cómo se lee en voz alta el número de Nora (555-0160)?',
        options: [
          'Five, five, five, oh, one, six, oh',
          'Five, five, five, ten, sixty',
          'Five, five, five, one, six, zero, zero',
        ],
        answer: 'Five, five, five, oh, one, six, oh',
        explanation: 'Los teléfonos se leen dígito a dígito y el 0 suena "oh" (óu).',
      },
      {
        id: 'cr2-q3',
        question: '3. ¿De quién es el teléfono que termina en "one, eight"?',
        options: ['Leo Vega', 'Nora Bell', 'Max Cruz'],
        answer: 'Max Cruz',
        explanation: 'El número de Max Cruz es 555-0118 (termina en 1-8: one, eight).',
      },
      {
        id: 'cr2-q4',
        question: '4. ¿Cómo se deletrea el apellido de Leo (VEGA)?',
        options: [
          'vi*, i, yi, éi',
          'bi, ái, yéi, i',
          'vi*, éi, yi, i',
        ],
        answer: 'vi*, i, yi, éi',
        explanation: 'V vibra como abejita (vi*), E suena "i", G suena "yi" y A suena "éi".',
      },
    ],
  },

  vocabulario: [
    {
      id: 'v2-hello',
      emoji: '👋',
      word: 'Hello / Hi',
      ipa: 'jelóu / jái',
      category: 'Saludos',
      example: 'Hi, Tom! Welcome to class.',
      translation: 'Hola',
      memoryHint: '"Hi" es el hola cortico de amigos; la "h" suena como una "j" suave.',
    },
    {
      id: 'v2-good-morning',
      emoji: '☀️',
      word: 'Good morning',
      ipa: 'gud mórning',
      category: 'Saludos',
      example: 'Good morning, teacher.',
      translation: 'Buenos días',
      memoryHint: 'Imagina el primer café de la mañana.',
    },
    {
      id: 'v2-good-evening',
      emoji: '🌆',
      word: 'Good evening',
      ipa: 'gud ívning',
      category: 'Saludos',
      example: 'Good evening! Welcome to Room 12.',
      translation: 'Buenas noches (al llegar)',
      memoryHint: 'Se usa al LLEGAR en la tarde-noche, nunca para despedirte.',
    },
    {
      id: 'v2-how-are-you',
      emoji: '💬',
      word: 'How are you?',
      ipa: 'jáu ar yu',
      category: 'Saludos',
      example: "How are you? I'm fine, thanks.",
      translation: '¿Cómo estás?',
      memoryHint: 'Va pegado al "Hi", como nuestro "¿Qué más?".',
    },
    {
      id: 'v2-im-fine',
      emoji: '😊',
      word: "I'm fine, thanks",
      ipa: 'áim fáin, zénks',
      category: 'Saludos',
      example: "I'm fine, thanks. And you?",
      translation: 'Estoy bien, gracias',
      memoryHint: 'Memorízalo como un bloque completo, sin traducir palabra por palabra.',
    },
    {
      id: 'v2-nice-to-meet',
      emoji: '🤝',
      word: 'Nice to meet you',
      ipa: 'náis tu mít yu',
      category: 'Presentación',
      example: 'Nice to meet you, Leo.',
      translation: 'Mucho gusto',
      memoryHint: 'Imagina un apretón de manos cuando conoces a alguien.',
    },
    {
      id: 'v2-bye',
      emoji: '🙋',
      word: 'Goodbye / Bye',
      ipa: 'gudbái / bái',
      category: 'Despedidas',
      example: 'Bye, Sara! Have a nice day.',
      translation: 'Adiós / Chao',
      memoryHint: '"Bye" se dice moviendo la mano.',
    },
    {
      id: 'v2-see-you',
      emoji: '🗓️',
      word: 'See you tomorrow',
      ipa: 'sí yu tumórou',
      category: 'Despedidas',
      example: 'Bye! See you tomorrow.',
      translation: 'Nos vemos mañana',
      memoryHint: '"See" es ver → literalmente "te veo mañana".',
    },
    {
      id: 'v2-good-night',
      emoji: '🌙',
      word: 'Good night',
      ipa: 'gud náit',
      category: 'Despedidas',
      example: 'Good night! Sleep well.',
      translation: 'Buenas noches (al irse / dormir)',
      memoryHint: 'Es SOLO despedida nocturna o para ir a dormir.',
    },
    {
      id: 'v2-sorry',
      emoji: '👂',
      word: 'Sorry?',
      ipa: 'sóri',
      category: 'Supervivencia',
      example: 'Sorry? Room twelve?',
      translation: '¿Perdón? / ¿Cómo?',
      memoryHint: 'Sube el tono al final y acerca la oreja cuando no entendiste algo.',
    },
    {
      id: 'v2-repeat',
      emoji: '🔁',
      word: 'Please repeat',
      ipa: 'plis ripít',
      category: 'Supervivencia',
      example: 'Sorry? Please repeat. Slowly.',
      translation: 'Repite, por favor',
      memoryHint: '"Repeat" se parece muchísimo a "repetir".',
    },
    {
      id: 'v2-how-do-you-say',
      emoji: '📖',
      word: 'How do you say…?',
      ipa: 'jáu du yu séi',
      category: 'Supervivencia',
      example: 'How do you say "gato" in English?',
      translation: '¿Cómo se dice…?',
      memoryHint: 'Tu diccionario con patas: señalas y preguntas. Nunca digas "How is said".',
    },
    {
      id: 'v2-thanks',
      emoji: '🙏',
      word: 'Thank you / Thanks',
      ipa: 'zénk yu / zénks',
      category: 'Supervivencia',
      example: 'Thanks, Ana!',
      translation: 'Gracias',
      memoryHint: 'Para la "th", asoma un poquito la punta de la lengua.',
    },
    {
      id: 'v2-zero-oh',
      emoji: '0️⃣',
      word: 'Zero / Oh',
      ipa: 'zírou / óu',
      category: 'Números',
      example: 'My number is five, oh, two.',
      translation: 'Cero (0)',
      memoryHint: 'En números de teléfono, el 0 casi siempre se dice "oh" (óu).',
    },
    {
      id: 'v2-twelve',
      emoji: '🔢',
      word: 'Twelve',
      ipa: 'tuélv',
      category: 'Números',
      example: 'I am in Room twelve.',
      translation: 'Doce (12)',
      memoryHint: '11 (eleven) y 12 (twelve) son especiales antes de la familia "-teen".',
    },
    {
      id: 'v2-fifteen',
      emoji: '🎯',
      word: 'Fifteen',
      ipa: 'fiftín',
      category: 'Números',
      example: 'Julia is in Room fifteen.',
      translation: 'Quince (15)',
      memoryHint: 'Del 13 al 19 todos terminan en "-teen" (como nuestro "dieci-").',
    },
    {
      id: 'v2-twenty',
      emoji: '🏆',
      word: 'Twenty',
      ipa: 'tuénti',
      category: 'Números',
      example: 'My classroom is Room twenty.',
      translation: 'Veinte (20)',
      memoryHint: 'Cierra la cuenta del 0 al 20 con sonido claro "tuénti".',
    },
    {
      id: 'v2-room',
      emoji: '🚪',
      word: 'Room',
      ipa: 'rum',
      category: 'Lugares',
      example: 'Welcome to Room 14.',
      translation: 'Salón / Habitación',
      memoryHint: 'Se usa con el número después: Room 12, Room 15.',
    },
  ],

  // Juegos estrictamente de Reading & Vocabulary + Gramática de Clase 2
  games: {
    matchWords: [
      { id: 'c2-mw-1', en: 'Good morning', es: 'Buenos días' },
      { id: 'c2-mw-2', en: 'Good evening', es: 'Buenas noches (al llegar)' },
      { id: 'c2-mw-3', en: 'Good night', es: 'Buenas noches (al irse)' },
      { id: 'c2-mw-4', en: 'Nice to meet you', es: 'Mucho gusto' },
      { id: 'c2-mw-5', en: 'See you tomorrow', es: 'Nos vemos mañana' },
      { id: 'c2-mw-6', en: 'Sorry?', es: '¿Perdón? / ¿Cómo?' },
      { id: 'c2-mw-7', en: 'Please repeat', es: 'Repite, por favor' },
      { id: 'c2-mw-8', en: 'How do you say…?', es: '¿Cómo se dice…?' },
      { id: 'c2-mw-9', en: 'Twelve', es: 'Doce (12)' },
      { id: 'c2-mw-10', en: 'Fifteen', es: 'Quince (15)' },
      { id: 'c2-mw-11', en: 'Twenty', es: 'Veinte (20)' },
      { id: 'c2-mw-12', en: 'Thank you', es: 'Gracias' },
    ],

    vocabQuiz: [
      {
        id: 'c2-vq-1',
        word: 'Son las 8:00 a. m. y llegas a clase. ¿Qué dices?',
        correct: 'Good morning',
        options: ['Good morning', 'Good night', 'Goodbye'],
      },
      {
        id: 'c2-vq-2',
        word: 'Alguien habla muy rápido y no entendiste. ¿Qué usas?',
        correct: 'Sorry? Please repeat.',
        options: ['Sorry? Please repeat.', 'Nice to meet you.', 'See you tomorrow.'],
      },
      {
        id: 'c2-vq-3',
        word: 'Llegas a un evento a las 8:00 p. m. ¿Cuál es el saludo correcto?',
        correct: 'Good evening',
        options: ['Good evening', 'Good night', 'Bye'],
      },
      {
        id: 'c2-vq-4',
        word: '¿Cómo suena la letra "E" en el alfabeto inglés?',
        correct: 'Suena "i" (familia B, C, D, E)',
        options: ['Suena "i" (familia B, C, D, E)', 'Suena "éi" (familia A, H, J, K)', 'Suena "ái" (familia I, Y)'],
      },
      {
        id: 'c2-vq-5',
        word: '¿Cómo suena la letra "I" en inglés?',
        correct: 'Suena "ái" (como ¡ay!)',
        options: ['Suena "ái" (como ¡ay!)', 'Suena "i"', 'Suena "óu"'],
      },
      {
        id: 'c2-vq-6',
        word: '¿Qué letras pertenecen a la Zona Abejita porque vibran?',
        correct: 'V (vi) y Z (zi)',
        options: ['V (vi) y Z (zi)', 'B (bi) y C (si)', 'A (éi) y O (óu)'],
      },
      {
        id: 'c2-vq-7',
        word: 'En un número de teléfono (555-0120), ¿cómo se dice el 0?',
        correct: 'Oh (óu)',
        options: ['Oh (óu)', 'Ten', 'One'],
      },
      {
        id: 'c2-vq-8',
        word: 'Nice to meet you',
        correct: 'Mucho gusto',
        options: ['Mucho gusto', 'Nos vemos mañana', 'Repite, por favor'],
      },
      {
        id: 'c2-vq-9',
        word: '¿Qué número es "thirteen"?',
        correct: '13',
        options: ['13', '30', '3'],
      },
      {
        id: 'c2-vq-10',
        word: 'Te vas a casa a dormir a las 10:00 p. m. ¿Qué dices?',
        correct: 'Good night!',
        options: ['Good night!', 'Good evening!', 'Good morning!'],
      },
    ],

    fill: [
      {
        id: 'c2-f-1',
        sentenceBefore: "A: Hi! How are you? — B: I'm ",
        sentenceAfter: ', thanks.',
        hintEs: 'Estoy bien, gracias.',
        options: ['fine', 'twelve', 'sorry'],
        answer: 'fine',
        explanation: 'La respuesta natural a "How are you?" es "I\'m fine, thanks."',
      },
      {
        id: 'c2-f-2',
        sentenceBefore: 'A: My number is 5-0-3. — B: Sorry? Please ',
        sentenceAfter: '.',
        hintEs: '¿Perdón? Repite, por favor.',
        options: ['repeat', 'meet', 'morning'],
        answer: 'repeat',
        explanation: 'Usa "Sorry? Please repeat." cuando necesites escuchar otra vez.',
      },
      {
        id: 'c2-f-3',
        sentenceBefore: '',
        sentenceAfter: ' "gato" in English?',
        hintEs: '¿Cómo se dice "gato" en inglés?',
        options: ['How do you say', 'How is said', 'How are you'],
        answer: 'How do you say',
        explanation: '¡Evita la trampa! Siempre se pregunta "How do you say… in English?"',
      },
      {
        id: 'c2-f-4',
        sentenceBefore: 'Bye, Ana! ',
        sentenceAfter: ' you tomorrow.',
        hintEs: '¡Chao, Ana! Nos vemos mañana.',
        options: ['See', 'Say', 'Sorry'],
        answer: 'See',
        explanation: '"See you tomorrow" significa literalmente "te veo mañana".',
      },
      {
        id: 'c2-f-5',
        sentenceBefore: 'Nice to ',
        sentenceAfter: " you! I'm Leo.",
        hintEs: '¡Mucho gusto! Soy Leo.',
        options: ['meet', 'repeat', 'fine'],
        answer: 'meet',
        explanation: '"Nice to meet you" es el bloque exacto para decir "Mucho gusto".',
      },
      {
        id: 'c2-f-6',
        sentenceBefore: 'Good ',
        sentenceAfter: ', teacher! Ready for the 8 a.m. class.',
        hintEs: '¡Buenos días, profe!',
        options: ['morning', 'night', 'bye'],
        answer: 'morning',
        explanation: 'En la mañana usamos siempre "Good morning".',
      },
      {
        id: 'c2-f-7',
        sentenceBefore: 'My phone number is five, ',
        sentenceAfter: ', two (502).',
        hintEs: 'Mi número es 5-0-2 (en teléfonos el 0 suena "oh").',
        options: ['oh', 'ten', 'twelve'],
        answer: 'oh',
        explanation: 'En números de teléfono en inglés, el 0 se pronuncia "oh" (óu).',
      },
      {
        id: 'c2-f-8',
        sentenceBefore: 'Good ',
        sentenceAfter: '! Welcome to our 8 p.m. event.',
        hintEs: '¡Buenas noches! (al llegar de noche)',
        options: ['evening', 'night', 'morning'],
        answer: 'evening',
        explanation: 'Al llegar en la noche se saluda con "Good evening", no "Good night".',
      },
      {
        id: 'c2-f-9',
        sentenceBefore: 'Nora is in Room ',
        sentenceAfter: ' (19).',
        hintEs: 'Nora está en el salón diecinueve.',
        options: ['nineteen', 'nine', 'twenty'],
        answer: 'nineteen',
        explanation: 'Del 13 al 19 los números llevan "-teen": 19 = nineteen.',
      },
      {
        id: 'c2-f-10',
        sentenceBefore: '',
        sentenceAfter: ' you very much, Sara!',
        hintEs: '¡Muchas gracias, Sara!',
        options: ['Thank', 'Thanks', 'Sorry'],
        answer: 'Thank',
        explanation: 'Con "you" usamos "Thank you" (o solo "Thanks" sin "you").',
      },
    ],
  },
};

/**
 * Construye datos de respaldo limpios para cualquier otra clase Grammar Build
 * que aún no tenga material cargado por el director.
 */
function buildGenericGrammarBuild(lesson) {
  return {
    lessonId: lesson.id,
    title: lesson.topic,
    subtitle: lesson.subtitle || 'Bases y estructura gramatical',
    recordedClass: {
      platform: 'DaniCall · Clase Grabada',
      duration: '25 min',
      instructor: 'Profe Dani',
      videoUrl: '',
    },
    repaso: {
      heroIdea: {
        badge: 'Resumen visual',
        formulaLeft: lesson.topic,
        formulaSymbol: '→',
        formulaRight: 'Estructura clara',
        caption: lesson.description,
        miniExamples: [
          { en: 'I practice every day.', visual: 'Sujeto + acción' },
          { en: 'She is ready now.', visual: 'Sujeto + estado' },
        ],
      },
      disguises: [
        { subject: 'Afirmativa', meaning: 'Paso 1', verb: 'S + V', contraction: 'Orden natural', negative: 'Directo', color: '#25B8B0', note: 'Sujeto siempre visible' },
        { subject: 'Negativa', meaning: 'Paso 2', verb: 'S + aux + not', contraction: 'Contracción', negative: 'Natural', color: '#E46A92', note: 'Usa contracciones al hablar' },
      ],
      owners: null,
      recipes: [
        {
          label: 'Base',
          blocks: [
            { text: 'Sujeto', tone: 'blue' },
            { text: 'Verbo / Estructura', tone: 'teal' },
            { text: 'Complemento', tone: 'slate' },
          ],
          example: 'I practice English every day.',
        },
      ],
      traps: [
        {
          title: 'Siempre incluye el sujeto',
          wrong: 'Is very important.',
          right: 'It is very important.',
        },
      ],
    },
    expresiones: [
      {
        id: `${lesson.id}-exp-1`,
        category: 'Práctica',
        fullText: 'I practice English every morning.',
        translation: 'Practico inglés todas las mañanas.',
        parts: [
          { text: 'I', role: 'subject' },
          { text: 'practice', role: 'verb' },
          { text: 'English every morning.', role: 'normal' },
        ],
        variants: [
          { label: 'Yo (I)', text: 'I practice English every morning.', es: 'Practico inglés todas las mañanas.' },
          { label: 'Ella (She)', text: 'She practices English every morning.', es: 'Ella practica inglés todas las mañanas.' },
        ],
      },
      {
        id: `${lesson.id}-exp-2`,
        category: 'Conversación',
        fullText: 'They are ready for class today.',
        translation: 'Ellos están listos para la clase hoy.',
        parts: [
          { text: 'They', role: 'subject' },
          { text: 'are', role: 'verb' },
          { text: 'ready for class today.', role: 'normal' },
        ],
        variants: [
          { label: 'Ellos (They)', text: 'They are ready for class today.', es: 'Ellos están listos para la clase hoy.' },
          { label: 'Nosotros (We)', text: 'We are ready for class today.', es: 'Nosotros estamos listos para la clase hoy.' },
        ],
      },
    ],
    vocabulario: [],
    games: {
      order: [
        { id: `${lesson.id}-o1`, promptEs: 'Practico inglés todas las mañanas.', tokens: ['I', 'practice', 'English', 'every', 'morning.'] },
        { id: `${lesson.id}-o2`, promptEs: 'Ella está lista para la clase.', tokens: ['She', 'is', 'ready', 'for', 'class.'] },
        { id: `${lesson.id}-o3`, promptEs: 'Nosotros estudiamos juntos hoy.', tokens: ['We', 'study', 'together', 'today.'] },
      ],
      fill: [
        {
          id: `${lesson.id}-f1`,
          sentenceBefore: 'She ',
          sentenceAfter: ' ready for class.',
          hintEs: 'Ella está lista para la clase.',
          options: ['is', 'are', 'am'],
          answer: 'is',
          explanation: 'Con "She" usamos "is".',
        },
        {
          id: `${lesson.id}-f2`,
          sentenceBefore: 'We ',
          sentenceAfter: ' English every day.',
          hintEs: 'Practicamos inglés todos los días.',
          options: ['practice', 'practices', 'practicing'],
          answer: 'practice',
          explanation: 'Con "We" el verbo va en su forma base.',
        },
      ],
      matchSentences: [
        { id: `${lesson.id}-m1`, en: 'I practice every day.', es: 'Practico todos los días.' },
        { id: `${lesson.id}-m2`, en: 'She is ready now.', es: 'Ella está lista ahora.' },
        { id: `${lesson.id}-m3`, en: 'See you in class!', es: '¡Nos vemos en clase!' },
        { id: `${lesson.id}-m4`, en: 'This is very clear.', es: 'Esto está muy claro.' },
      ],
      speedTranslate: [
        {
          id: `${lesson.id}-s1`,
          en: 'She is ready for class.',
          correct: 'Ella está lista para la clase.',
          options: ['Ella está lista para la clase.', 'Ella no tiene clase.', 'Él estudia en casa.'],
        },
        {
          id: `${lesson.id}-s2`,
          en: 'I practice every morning.',
          correct: 'Practico todas las mañanas.',
          options: ['Practico todas las mañanas.', 'Duermo todas las tardes.', 'Estudio por la noche.'],
        },
      ],
    },
  };
}

export function getGrammarBuildContent(lesson) {
  if (!lesson) return null;
  if (lesson.id === 'c1-l1') return CLASE_1_DATA;
  return buildGenericGrammarBuild(lesson);
}

/**
 * Datos de juegos para clases NO Grammar Build (Word Talk, Watch Party, Free Flow).
 * Checkpoint y Bridge Check devuelven null (no llevan galería de juegos).
 */
export function getSkillGamesDataForLesson(lesson) {
  if (!lesson) return null;
  if (lesson.kind === 'checkpoint' || lesson.kind === 'bridge-check') return null;

  if (lesson.format === 'Grammar Build') {
    const gb = getGrammarBuildContent(lesson);
    return {
      gameIds: GAMES_BY_LESSON_FORMAT['Grammar Build'],
      datasets: gb.games,
    };
  }

  if (lesson.format === 'Word Talk') {
    if (lesson.id === 'c1-l2') {
      return {
        gameIds: GAMES_BY_LESSON_FORMAT['Word Talk'],
        datasets: CLASE_2_DATA.games,
      };
    }

    return {
      gameIds: GAMES_BY_LESSON_FORMAT['Word Talk'],
      datasets: {
        matchWords: [
          { id: 'wt-1', en: 'Nice to meet you', es: 'Mucho gusto' },
          { id: 'wt-2', en: 'Hometown', es: 'Ciudad natal' },
          { id: 'wt-3', en: 'On time', es: 'A tiempo / puntual' },
          { id: 'wt-4', en: 'Headphones', es: 'Audífonos' },
        ],
        vocabQuiz: [
          {
            id: 'vq-1',
            word: 'Hometown',
            correct: 'Ciudad natal',
            options: ['Ciudad natal', 'Casa grande', 'Trabajo diario'],
          },
          {
            id: 'vq-2',
            word: 'On time',
            correct: 'A tiempo / puntual',
            options: ['A tiempo / puntual', 'Llegar tarde', 'Descansar'],
          },
          {
            id: 'vq-3',
            word: 'Notebook',
            correct: 'Cuaderno',
            options: ['Cuaderno', 'Computadora', 'Escritorio'],
          },
        ],
        fill: [
          {
            id: 'wtf-1',
            sentenceBefore: 'My ',
            sentenceAfter: ' is warm and friendly.',
            hintEs: 'Mi ciudad natal es cálida y amigable.',
            options: ['hometown', 'headphones', 'deadline'],
            answer: 'hometown',
            explanation: '"Hometown" significa ciudad natal.',
          },
          {
            id: 'wtf-2',
            sentenceBefore: 'The class always starts ',
            sentenceAfter: '.',
            hintEs: 'La clase siempre empieza a tiempo.',
            options: ['on time', 'at home', 'last name'],
            answer: 'on time',
            explanation: '"On time" significa puntualmente / a tiempo.',
          },
        ],
      },
    };
  }

  if (lesson.format === 'Watch Party') {
    return {
      gameIds: GAMES_BY_LESSON_FORMAT['Watch Party'],
      datasets: {
        dictation: [
          { id: 'wp-d1', en: 'Nice to meet you', hintEs: 'Mucho gusto en conocerte.' },
          { id: 'wp-d2', en: 'Where are you from', hintEs: '¿De dónde eres?' },
          { id: 'wp-d3', en: 'She is at home', hintEs: 'Ella está en casa.' },
        ],
        speedTranslate: [
          {
            id: 'wp-s1',
            en: 'Where are you from?',
            correct: '¿De dónde eres?',
            options: ['¿De dónde eres?', '¿Cómo te llamas?', '¿Dónde trabajas?'],
          },
          {
            id: 'wp-s2',
            en: 'Sounds great, see you there!',
            correct: '¡Suena genial, nos vemos allá!',
            options: ['¡Suena genial, nos vemos allá!', 'No puedo ir hoy.', 'Escucho música en casa.'],
          },
        ],
      },
    };
  }

  // Free Flow
  return {
    gameIds: GAMES_BY_LESSON_FORMAT['Free Flow'],
    datasets: {
      order: [
        { id: 'ff-o1', promptEs: 'Hola, soy Dani. Mucho gusto.', tokens: ['Hi,', "I'm", 'Dani.', 'Nice', 'to', 'meet', 'you.'] },
        { id: 'ff-o2', promptEs: '¿Podrías repetir eso, por favor?', tokens: ['Could', 'you', 'repeat', 'that,', 'please?'] },
      ],
      matchSentences: [
        { id: 'ff-m1', en: 'Nice to meet you too!', es: '¡Mucho gusto igualmente!' },
        { id: 'ff-m2', en: 'Could you repeat that?', es: '¿Podrías repetir eso?' },
        { id: 'ff-m3', en: 'I am from Colombia.', es: 'Soy de Colombia.' },
        { id: 'ff-m4', en: 'Thanks for listening!', es: '¡Gracias por escuchar!' },
      ],
      speedTranslate: [
        {
          id: 'ff-s1',
          en: 'Could you repeat that, please?',
          correct: '¿Podrías repetir eso, por favor?',
          options: ['¿Podrías repetir eso, por favor?', '¿Puedes hablar más rápido?', 'No tengo preguntas.'],
        },
        {
          id: `${lesson.id}-ff-s2`,
          en: 'Thanks for listening!',
          correct: '¡Gracias por escuchar!',
          options: ['¡Gracias por escuchar!', '¡Hasta la próxima semana!', '¡Buena suerte hoy!'],
        },
      ],
    },
  };
}


/**
 * Configura el hub radial desplegable (botón central "Clase grabada" + 4 botones satélite)
 * para TODAS las clases regulares: Grammar Build, Word Talk, Watch Party y Free Flow.
 * Checkpoint y Bridge Check devuelven null (son evaluación pura).
 */
export function getClassHubData(lesson) {
  if (!lesson) return null;
  if (lesson.kind === 'checkpoint' || lesson.kind === 'bridge-check') return null;

  if (lesson.format === 'Grammar Build') {
    const gb = getGrammarBuildContent(lesson);
    return {
      format: 'Grammar Build',
      title: gb.title,
      subtitle: gb.subtitle,
      recordedClass: gb.recordedClass,
      satellites: [
        { id: 'repaso', label: 'Repaso', sub: 'Esquema visual', icon: 'layers', color: '#25B8B0', posClass: 'db-bloom-sat--tl' },
        { id: 'expresiones', label: 'Expresiones', sub: 'Ejemplos nuevos', icon: 'quote', color: '#48A9E6', posClass: 'db-bloom-sat--tr' },
        { id: 'vocabulario', label: 'Vocabulario', sub: 'Tarjetas activas', icon: 'book', color: '#F29F38', posClass: 'db-bloom-sat--bl' },
        { id: 'juegos', label: 'Juegos', sub: '4 retos de gramática', icon: 'gamepad', color: '#A12A48', posClass: 'db-bloom-sat--br' },
      ],
      moduleTitles: {
        grabada: 'Clase grabada',
        repaso: 'Repaso visual de la clase',
        expresiones: 'Expresiones nuevas en contexto',
        vocabulario: 'Vocabulario en memoria activa',
        juegos: 'Juegos de Grammar Build',
      },
      repaso: gb.repaso,
      expresiones: gb.expresiones,
      vocabulario: gb.vocabulario,
      gamesData: {
        gameIds: GAMES_BY_LESSON_FORMAT['Grammar Build'],
        datasets: gb.games,
      },
    };
  }

  const skillGames = getSkillGamesDataForLesson(lesson);

  if (lesson.format === 'Word Talk') {
    if (lesson.id === 'c1-l2') {
      return {
        format: 'Word Talk',
        title: CLASE_2_DATA.title,
        subtitle: CLASE_2_DATA.subtitle,
        recordedClass: CLASE_2_DATA.recordedClass,
        satellites: [
          { id: 'mapaPalabras', label: 'Mapa de palabras', sub: 'Agrupado por temas', icon: 'map', color: '#25B8B0', posClass: 'db-bloom-sat--tl' },
          { id: 'enContexto', label: 'En contexto', sub: 'Lectura y audio', icon: 'fileText', color: '#48A9E6', posClass: 'db-bloom-sat--tr' },
          { id: 'vocabulario', label: 'Vocabulario', sub: '18 tarjetas activas', icon: 'book', color: '#F29F38', posClass: 'db-bloom-sat--bl' },
          { id: 'juegos', label: 'Juegos', sub: '3 retos de lectura y vocabulario', icon: 'gamepad', color: '#A12A48', posClass: 'db-bloom-sat--br' },
        ],
        moduleTitles: {
          grabada: 'Clase grabada',
          mapaPalabras: 'Mapa visual de palabras',
          enContexto: 'Lectura en contexto',
          vocabulario: 'Vocabulario en memoria activa',
          juegos: 'Juegos de Word Talk',
        },
        wordMap: CLASE_2_DATA.wordMap,
        contextReading: CLASE_2_DATA.contextReading,
        vocabulario: CLASE_2_DATA.vocabulario,
        gamesData: skillGames,
      };
    }

    return {
      format: 'Word Talk',
      title: lesson.topic,
      subtitle: 'Reading & Vocabulary skill',
      recordedClass: {
        platform: 'DaniCall · Clase Grabada',
        duration: '25 min',
        videoUrl: '',
      },
      satellites: [
        { id: 'mapaPalabras', label: 'Mapa de palabras', sub: 'Agrupado por temas', icon: 'map', color: '#25B8B0', posClass: 'db-bloom-sat--tl' },
        { id: 'enContexto', label: 'En contexto', sub: 'Lectura y audio', icon: 'fileText', color: '#48A9E6', posClass: 'db-bloom-sat--tr' },
        { id: 'vocabulario', label: 'Vocabulario', sub: 'Tarjetas activas', icon: 'book', color: '#F29F38', posClass: 'db-bloom-sat--bl' },
        { id: 'juegos', label: 'Juegos', sub: '3 retos de vocabulario', icon: 'gamepad', color: '#A12A48', posClass: 'db-bloom-sat--br' },
      ],
      moduleTitles: {
        grabada: 'Clase grabada',
        mapaPalabras: 'Mapa visual de palabras',
        enContexto: 'Lectura en contexto',
        vocabulario: 'Vocabulario en memoria activa',
        juegos: 'Juegos de Word Talk',
      },
      wordMap: null,
      contextReading: null,
      vocabulario: [],
      gamesData: skillGames,
    };
  }

  if (lesson.format === 'Watch Party') {
    return {
      format: 'Watch Party',
      title: lesson.topic,
      subtitle: 'Listening skill · Película / Escena real',
      recordedClass: {
        platform: 'DaniCall · Watch Party',
        duration: '30 min',
        videoUrl: '',
      },
      satellites: [
        { id: 'guiaEscena', label: 'Guía de la escena', sub: 'Antes de ver', icon: 'clapperboard', color: '#25B8B0', posClass: 'db-bloom-sat--tl' },
        { id: 'frasesPeli', label: 'Frases de la peli', sub: 'Audio normal y lento', icon: 'quote', color: '#48A9E6', posClass: 'db-bloom-sat--tr' },
        { id: 'vocabulario', label: 'Vocabulario', sub: 'Palabras de la escena', icon: 'book', color: '#F29F38', posClass: 'db-bloom-sat--bl' },
        { id: 'juegos', label: 'Juegos', sub: '2 retos de oído', icon: 'gamepad', color: '#A12A48', posClass: 'db-bloom-sat--br' },
      ],
      moduleTitles: {
        grabada: 'Clase grabada · Watch Party',
        guiaEscena: 'Guía antes de ver la escena',
        frasesPeli: 'Frases clave de la película',
        vocabulario: 'Vocabulario de la escena',
        juegos: 'Juegos de Watch Party',
      },
      sceneGuide: null,
      moviePhrases: [],
      vocabulario: [],
      gamesData: skillGames,
    };
  }

  // Free Flow
  return {
    format: 'Free Flow',
    title: lesson.topic,
    subtitle: 'Speaking skill · Repaso integrador',
    recordedClass: {
      platform: 'DaniCall · Clase Grabada',
      duration: '30 min',
      videoUrl: '',
    },
    satellites: [
      { id: 'theMap', label: 'The Map', sub: 'Ruta conversacional', icon: 'compass', color: '#25B8B0', posClass: 'db-bloom-sat--tl' },
      { id: 'salvavidas', label: 'Frases salvavidas', sub: 'Conectores naturales', icon: 'lifebuoy', color: '#48A9E6', posClass: 'db-bloom-sat--tr' },
      { id: 'retoOral', label: 'Reto oral', sub: 'Practica en voz alta', icon: 'mic', color: '#F29F38', posClass: 'db-bloom-sat--bl' },
      { id: 'juegos', label: 'Juegos', sub: '3 retos de fluidez', icon: 'gamepad', color: '#A12A48', posClass: 'db-bloom-sat--br' },
    ],
    moduleTitles: {
      grabada: 'Clase grabada',
      theMap: 'The Map · Ruta conversacional',
      salvavidas: 'Frases salvavidas para hablar',
      retoOral: 'Reto oral guiado',
      juegos: 'Juegos de Free Flow',
    },
    theMapSteps: [
      { step: 1, title: 'Abre la conversación', hint: 'Saluda e introduce tu tema con una frase corta.' },
      { step: 2, title: 'Conecta lo aprendido', hint: 'Combina la gramática y el vocabulario visto en las clases anteriores.' },
      { step: 3, title: 'Cierra con naturalidad', hint: 'Haz una pregunta de vuelta o cierra con una despedida natural.' },
    ],
    lifelinePhrases: [
      { id: 'll-1', en: 'Let me think for a second...', es: 'Déjame pensar un segundo...' },
      { id: 'll-2', en: 'Could you repeat that, please?', es: '¿Podrías repetir eso, por favor?' },
      { id: 'll-3', en: 'In my case, ...', es: 'En mi caso, ...' },
    ],
    oralPrompts: [
      { id: 'or-1', prompt: `Presenta el tema "${lesson.topic}" en 30 segundos usando frases cortas.` },
      { id: 'or-2', prompt: 'Responde una pregunta natural como si estuvieras en vivo en DaniCall.' },
      { id: 'or-3', prompt: 'Hazle una pregunta relacionada a tu compañero o profesor.' },
    ],
    gamesData: skillGames,
  };
}

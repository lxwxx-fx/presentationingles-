export type L = { es: string; en: string };

export type Component = {
  id: string;
  icon: string;
  gradient: string;
  glow: string;
  accent: string;
  title: L;
  definition: L;
  long: L;
  points: { icon: string; text: L }[];
  mistakes: L[];
  example: { game: string; note: L };
};

export const components: Component[] = [
  {
    id: "mechanics",
    icon: "🎮",
    gradient: "from-fuchsia-500 to-pink-500",
    glow: "bg-fuchsia-600/30",
    accent: "text-fuchsia-300",
    title: { es: "Mecánicas", en: "Mechanics" },
    definition: {
      es: "Las reglas y acciones que definen cómo se juega: qué puede hacer el jugador y qué pasa al hacerlo.",
      en: "The rules and actions that define how the game is played: what the player can do and what happens when they do it.",
    },
    long: {
      es: "Son el corazón del juego: sin reglas claras y satisfactorias, ni el arte ni la historia salvan la experiencia. Un buen control se siente natural desde el primer minuto.",
      en: "They are the heart of the game: without clear, satisfying rules, neither art nor story can save the experience. Good controls feel natural from the very first minute.",
    },
    points: [
      {
        icon: "🕹️",
        text: {
          es: "Acciones básicas: moverse, saltar, atacar",
          en: "Core actions: move, jump, attack",
        },
      },
      {
        icon: "📏",
        text: {
          es: "Reglas y límites: qué se puede y qué no",
          en: "Rules and limits: what is and isn't allowed",
        },
      },
      {
        icon: "🔁",
        text: {
          es: "Bucle de juego: acción → reto → recompensa",
          en: "Game loop: action → challenge → reward",
        },
      },
    ],
    mistakes: [
      { es: "Añadir demasiadas acciones a la vez", en: "Adding too many actions at once" },
      { es: "Controles poco sensibles o imprecisos", en: "Unresponsive or imprecise controls" },
    ],
    example: {
      game: "Super Mario Bros.",
      note: { es: "Todo gira en torno a saltar con precisión.", en: "Everything revolves around jumping with precision." },
    },
  },
  {
    id: "narrative",
    icon: "📖",
    gradient: "from-violet-500 to-indigo-500",
    glow: "bg-violet-600/30",
    accent: "text-violet-300",
    title: { es: "Narrativa", en: "Narrative" },
    definition: {
      es: "La historia, los personajes y el mundo que dan sentido y emoción a la partida.",
      en: "The story, characters and world that give meaning and emotion to the playthrough.",
    },
    long: {
      es: "No siempre necesita cinemáticas: se cuenta a través del mundo, los objetos y las decisiones del jugador. Cuando la historia respeta el ritmo, el jugador se siente parte de ella.",
      en: "It doesn't always need cutscenes: it is told through the world, objects and the player's choices. When the story respects the pacing, the player feels part of it.",
    },
    points: [
      {
        icon: "📜",
        text: { es: "Historia y trama con giros", en: "Story and plot with twists" },
      },
      {
        icon: "🧑‍🎤",
        text: {
          es: "Personajes con motivaciones claras",
          en: "Characters with clear motivations",
        },
      },
      {
        icon: "🌍",
        text: {
          es: "Mundo y ambientación (lore)",
          en: "World and setting (lore)",
        },
      },
    ],
    mistakes: [
      { es: "Historias que interrumpen la partida", en: "Stories that interrupt the game" },
      { es: "Diálogos largos sin acción que los respalde", en: "Long dialogue with no action behind it" },
    ],
    example: {
      game: "The Last of Us",
      note: {
        es: "Emoción a través de la relación entre dos personajes.",
        en: "Emotion driven by the bond between two characters.",
      },
    },
  },
  {
    id: "aesthetics",
    icon: "🎨",
    gradient: "from-sky-500 to-cyan-400",
    glow: "bg-sky-500/30",
    accent: "text-sky-300",
    title: { es: "Estética", en: "Aesthetics" },
    definition: {
      es: "El arte visual, la paleta de colores y la atmósfera que definen la identidad del juego.",
      en: "The visual art, color palette and atmosphere that define the game's identity.",
    },
    long: {
      es: "Comunica emociones antes de que el jugador lea una palabra: el frío sugiere peligro y el cálido, seguridad. Un estilo propio hace el juego reconocible entre miles.",
      en: "It communicates emotions before the player reads a word: cool tones suggest danger, warm ones safety. A distinctive style makes a game recognizable among thousands.",
    },
    points: [
      {
        icon: "🖼️",
        text: {
          es: "Estilo visual: pixel art, realista, low-poly",
          en: "Visual style: pixel art, realistic, low-poly",
        },
      },
      {
        icon: "🌈",
        text: {
          es: "Paleta de colores e iluminación",
          en: "Color palette and lighting",
        },
      },
      {
        icon: "🧭",
        text: { es: "Dirección de arte coherente", en: "Consistent art direction" },
      },
    ],
    mistakes: [
      { es: "Copiar un estilo sin identidad propia", en: "Copying a style with no identity of its own" },
      { es: "Detalles visuales que no aportan información", en: "Visual details that convey no information" },
    ],
    example: {
      game: "Cuphead",
      note: {
        es: "Animación clásica de los años 30.",
        en: "1930s-style classic animation.",
      },
    },
  },
  {
    id: "sound",
    icon: "🎵",
    gradient: "from-emerald-500 to-teal-400",
    glow: "bg-emerald-500/30",
    accent: "text-emerald-300",
    title: { es: "Sonido y música", en: "Sound & Music" },
    definition: {
      es: "Efectos, voces y banda sonora que refuerzan el ritmo, la respuesta y la inmersión.",
      en: "Effects, voices and soundtrack that reinforce pacing, feedback and immersion.",
    },
    long: {
      es: "Es la mitad invisible del juego: solo se nota cuando falta. Un buen diseño sonoro confirma las acciones, avisa del peligro y marca el pulso de una partida tensa.",
      en: "It is the invisible half of a game: you only notice it when it is missing. Good sound design confirms actions, warns of danger and sets the pulse of a tense session.",
    },
    points: [
      {
        icon: "🎼",
        text: {
          es: "Música adaptativa que cambia con la acción",
          en: "Adaptive music that changes with the action",
        },
      },
      {
        icon: "💥",
        text: {
          es: "Efectos de sonido: respuesta inmediata",
          en: "Sound effects: immediate feedback",
        },
      },
      {
        icon: "🎙️",
        text: { es: "Voces y sonido ambiente", en: "Voice acting and ambience" },
      },
    ],
    mistakes: [
      { es: "Música que cansa tras pocos minutos", en: "Music that wears you out after minutes" },
      { es: "Efectos que no distinguen acciones distintas", en: "Effects that don't distinguish different actions" },
    ],
    example: {
      game: "Celeste",
      note: {
        es: "La música acompaña la emoción de cada nivel.",
        en: "The music mirrors the emotion of each level.",
      },
    },
  },
  {
    id: "level",
    icon: "🗺️",
    gradient: "from-lime-500 to-green-500",
    glow: "bg-lime-500/25",
    accent: "text-lime-300",
    title: { es: "Diseño de niveles", en: "Level Design" },
    definition: {
      es: "Los espacios, obstáculos y desafíos que guían la progresión y la exploración del jugador.",
      en: "The spaces, obstacles and challenges that guide the player's progression and exploration.",
    },
    long: {
      es: "Un nivel bien hecho enseña a jugar sin manual: muestra el riesgo en seguridad, lo pone a prueba y lo convierte en desafío. La geometría del espacio es el idioma del diseñador.",
      en: "A well-made level teaches the game without a manual: it shows the risk safely, tests it, then turns it into a challenge. The space is the designer's language.",
    },
    points: [
      {
        icon: "➡️",
        text: {
          es: "Flujo claro que guía al jugador",
          en: "Clear flow that guides the player",
        },
      },
      {
        icon: "📈",
        text: {
          es: "Curva de dificultad gradual",
          en: "Gradual difficulty curve",
        },
      },
      {
        icon: "🔎",
        text: { es: "Exploración y secretos", en: "Exploration and secrets" },
      },
    ],
    mistakes: [
      { es: "Niveles lineales sin descubrimiento", en: "Linear levels with no discovery" },
      { es: "Dificultad que sube de golpe", en: "Difficulty that spikes all at once" },
    ],
    example: {
      game: "Portal",
      note: {
        es: "Cada sala enseña una idea nueva.",
        en: "Every room teaches a new idea.",
      },
    },
  },
  {
    id: "ux",
    icon: "🖥️",
    gradient: "from-amber-400 to-orange-500",
    glow: "bg-amber-500/25",
    accent: "text-amber-300",
    title: { es: "Interfaz y UX", en: "UI & UX" },
    definition: {
      es: "Cómo el jugador recibe la información, toma decisiones y controla el juego.",
      en: "How the player receives information, makes decisions and controls the game.",
    },
    long: {
      es: "La interfaz traduce entre el juego y la persona: si confunde, el jugador lucha contra el menú en lugar del enemigo. La buena UX se nota cuando desaparece y todo fluye.",
      en: "The interface translates between game and person: if it confuses, the player fights the menu instead of the enemy. Good UX is noticed when it disappears and flows.",
    },
    points: [
      {
        icon: "❤️",
        text: {
          es: "HUD claro: vida, munición, mapa",
          en: "Clear HUD: health, ammo, map",
        },
      },
      {
        icon: "👆",
        text: { es: "Controles intuitivos", en: "Intuitive controls" },
      },
      {
        icon: "♿",
        text: {
          es: "Accesibilidad para todos los jugadores",
          en: "Accessibility for every player",
        },
      },
    ],
    mistakes: [
      { es: "Pantallas con demasiada información", en: "Screens with too much information" },
      { es: "Ocultar opciones clave en menús", en: "Hiding key options inside menus" },
    ],
    example: {
      game: "Hades",
      note: {
        es: "Información densa pero fácil de leer.",
        en: "Dense information that stays easy to read.",
      },
    },
  },
  {
    id: "tech",
    icon: "⚙️",
    gradient: "from-rose-500 to-red-500",
    glow: "bg-rose-600/30",
    accent: "text-rose-300",
    title: { es: "Tecnología", en: "Technology" },
    definition: {
      es: "Los motores, el código y las herramientas que hacen posible el juego.",
      en: "The engines, code and tools that make the game possible.",
    },
    long: {
      es: "Marca lo posible: un motor rápido permite prototipar en horas y probar ideas audaces. Elegir bien las herramientas ahorra meses y evita reescribir el juego a mitad de camino.",
      en: "It defines what is possible: a fast engine lets you prototype in hours and try bold ideas. Choosing the right tools saves months and avoids rewriting the game halfway.",
    },
    points: [
      {
        icon: "🧰",
        text: {
          es: "Motores: Unity, Unreal, Godot",
          en: "Engines: Unity, Unreal, Godot",
        },
      },
      {
        icon: "💻",
        text: {
          es: "Programación: C#, C++, GDScript",
          en: "Programming: C#, C++, GDScript",
        },
      },
      {
        icon: "📱",
        text: {
          es: "Plataformas: PC, consola, móvil",
          en: "Platforms: PC, console, mobile",
        },
      },
    ],
    mistakes: [
      { es: "Cambiar de motor en pleno desarrollo", en: "Switching engines in the middle of development" },
      { es: "Optimizar antes de tener el juego jugable", en: "Optimizing before the game is playable" },
    ],
    example: {
      game: "Fortnite",
      note: {
        es: "Creado con Unreal Engine.",
        en: "Built with Unreal Engine.",
      },
    },
  },
  {
    id: "balance",
    icon: "⚖️",
    gradient: "from-teal-400 to-blue-500",
    glow: "bg-teal-500/25",
    accent: "text-teal-300",
    title: { es: "Balance y progresión", en: "Balance & Progression" },
    definition: {
      es: "La dificultad, las recompensas y el ritmo que mantienen la motivación durante toda la partida.",
      en: "The difficulty, rewards and pacing that keep players motivated throughout the game.",
    },
    long: {
      es: "Decide si el jugador sigue o abandona: un reto justo produce flow y uno injusto genera frustración. Las recompensas deben responder al esfuerzo invertido.",
      en: "It decides whether the player stays or quits: a fair challenge creates flow, an unfair one breeds frustration. Rewards must answer the effort invested.",
    },
    points: [
      {
        icon: "🎯",
        text: { es: "Dificultad justa y retadora", en: "Fair and challenging difficulty" },
      },
      {
        icon: "🏆",
        text: {
          es: "Recompensas y economía del juego",
          en: "Rewards and in-game economy",
        },
      },
      {
        icon: "🌊",
        text: {
          es: "Ritmo: momentos de tensión y descanso",
          en: "Pacing: moments of tension and rest",
        },
      },
    ],
    mistakes: [
      { es: "Recompensas que el jugador ni nota", en: "Rewards the player doesn't even notice" },
      { es: "Una sola estrategia siempre ganadora", en: "A single strategy that always wins" },
    ],
    example: {
      game: "Dark Souls",
      note: {
        es: "Difícil, pero siempre justo.",
        en: "Hard, but always fair.",
      },
    },
  },
];

/* ------------------------------ extra content ------------------------------ */

export const why: L[] = [
  { es: "Decide cómo se siente jugar", en: "Decides how playing feels" },
  { es: "Crea identidad y recuerdo", en: "Creates identity and memory" },
  { es: "Define a quién llega el juego", en: "Defines who the game reaches" },
];

export const together: { pair: L; desc: L }[] = [
  {
    pair: { es: "Mecánicas + Narrativa", en: "Mechanics + Narrative" },
    desc: { es: "La historia se cuenta jugando, no solo en cinemáticas.", en: "The story is told by playing, not only in cutscenes." },
  },
  {
    pair: { es: "Estética + Sonido", en: "Aesthetics + Sound" },
    desc: { es: "Ambiente coherente que envuelve al jugador por completo.", en: "A coherent atmosphere that fully envelops the player." },
  },
  {
    pair: { es: "Niveles + Balance", en: "Level Design + Balance" },
    desc: { es: "Progresión justa que sostiene el estado de flow.", en: "Fair progression that sustains the state of flow." },
  },
  {
    pair: { es: "Interfaz + Tecnología", en: "UI + Technology" },
    desc: { es: "Respuesta rápida y clara en cada acción del jugador.", en: "Fast, clear feedback on every action the player takes." },
  },
];

export const errors: L[] = [
  { es: "Diseñar todo a la vez sin iterar", en: "Designing everything at once" },
  { es: "Añadir contenido sin probarlo", en: "Adding content untested" },
  { es: "Poner gráficos antes que el juego", en: "Graphics before gameplay" },
];

export const principles: L[] = [
  { es: "Primero divertido, después bonito", en: "Fun first, pretty later" },
  { es: "Prototipar rápido y probar pronto", en: "Prototype fast, test early" },
  { es: "El jugador siempre recibe respuesta", en: "The player always gets feedback" },
  { es: "Iterar con datos, no con suposiciones", en: "Iterate with data, not assumptions" },
];

export const process: { icon: string; title: L; note: L }[] = [
  { icon: "💡", title: { es: "Idea", en: "Idea" }, note: { es: "Concepto y público", en: "Concept and audience" } },
  { icon: "🧪", title: { es: "Prototipo", en: "Prototype" }, note: { es: "Versiones simples y rápidas", en: "Simple, fast versions" } },
  { icon: "👥", title: { es: "Pruebas", en: "Playtest" }, note: { es: "Observar jugadores reales", en: "Watching real players" } },
  { icon: "🔧", title: { es: "Iterar", en: "Iterate" }, note: { es: "Corregir y repetir", en: "Fix and repeat" } },
];

export const glossary: { es: string; en: string; icon: string }[] = [
  { es: "Jugador", en: "Player", icon: "🧑‍🎮" },
  { es: "Nivel", en: "Level", icon: "🏁" },
  { es: "Reto / Desafío", en: "Challenge", icon: "🧗" },
  { es: "Recompensa", en: "Reward", icon: "🎁" },
  { es: "Puntuación", en: "Score", icon: "🔢" },
  { es: "Personaje", en: "Character", icon: "🦸" },
  { es: "Vidas", en: "Lives", icon: "💖" },
  { es: "Jefe final", en: "Boss", icon: "👹" },
  { es: "Guardar partida", en: "Save game", icon: "💾" },
  { es: "Modo multijugador", en: "Multiplayer mode", icon: "🌐" },
  { es: "Misión", en: "Quest", icon: "🗡️" },
  { es: "Dificultad", en: "Difficulty", icon: "🔥" },
  { es: "Tutorial", en: "Tutorial", icon: "📚" },
  { es: "Logro", en: "Achievement", icon: "🏅" },
  { es: "Menú", en: "Menu", icon: "📋" },
  { es: "Actualización", en: "Patch", icon: "🔧" },
];

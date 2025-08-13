// Мокированные данные для игры про русскую тюрьму

export const gameData = {
  player: {
    id: "player1",
    name: "Владимир",
    health: 100,
    energy: 80,
    reputation: 50,
    respect: 25, // Уважение в тюремной иерархии
    authority: 10, // Авторитет среди заключенных
    money: 250,
    level: 1,
    experience: 0,
    position: { x: 100, y: 200 },
    inventory: ["сигареты", "чай", "хлеб"],
    status: "новичок", // новичок, опущенный, мужик, блатной, авторитет
    zone_knowledge: 0 // Знание зонских понятий
  },

  story: {
    introduction: "Вы попали в колонию строгого режима. Здесь действуют свои законы - зонские понятия. Выживите, найдите свое место в иерархии и, возможно, получите свободу.",
    current_chapter: 1,
    chapters: [
      {
        id: 1,
        title: "Прибытие на зону",
        description: "Первые дни в тюрьме. Знакомство с порядками и людьми.",
        objectives: ["Изучить территорию", "Познакомиться с камерными", "Не нарваться на неприятности"]
      },
      {
        id: 2,
        title: "Становление",
        description: "Определение места в тюремной иерархии.",
        objectives: ["Пройти 'прописку'", "Заработать уважение", "Выбрать свой путь"]
      },
      {
        id: 3,
        title: "Зонские дела",
        description: "Участие в тюремной жизни и конфликтах.",
        objectives: ["Участвовать в разборках", "Защитить слабых", "Наказать нарушителей понятий"]
      }
    ]
  },

  locations: [
    {
      id: "cell_block_a",
      name: "Корпус А - Камеры",
      background: "prison-corridor",
      npcs: ["guard1", "cellmate1", "vor1"],
      interactive_objects: ["bed", "sink", "window", "hidden_stash"],
      music_enabled: true,
      music_tracks: ["vladimirsky_central", "murka"]
    },
    {
      id: "canteen",
      name: "Столовая",
      background: "canteen",
      npcs: ["cook", "opushennyy1", "blatnoy1"],
      interactive_objects: ["food_line", "tables", "kitchen_knife"],
      music_enabled: false
    },
    {
      id: "yard",
      name: "Прогулочный двор",
      background: "prison-yard",
      npcs: ["guard2", "pakhan", "vor2", "opushennyy2"],
      interactive_objects: ["exercise_equipment", "benches", "secret_spot"],
      music_enabled: true,
      music_tracks: ["etap_na_sever", "gop_stop"]
    },
    {
      id: "workshop",
      name: "Швейный цех",
      background: "workshop",
      npcs: ["workshop_boss", "worker1"],
      interactive_objects: ["sewing_machines", "fabric", "tools"],
      music_enabled: false
    },
    {
      id: "medical",
      name: "Медчасть",
      background: "medical",
      npcs: ["doctor", "sick_inmate"],
      interactive_objects: ["medicines", "beds"],
      music_enabled: false
    }
  ],

  npcs: [
    {
      id: "guard1",
      name: "Сержант Иванов",
      type: "guard",
      dialogue: [
        "Эй, ты! Быстро в камеру!",
        "Не вздумай нарушать порядок!",
        "У тебя есть 2 минуты на прогулку."
      ],
      hostile: true,
      health: 120,
      status: "охранник"
    },
    {
      id: "cellmate1", 
      name: "Михалыч",
      type: "cellmate",
      dialogue: [
        "Привет, браток. Как дела?",
        "Слышал, у тебя есть сигареты?",
        "Осторожно с ментами, они сегодня злые."
      ],
      hostile: false,
      reputation_effect: 10,
      status: "мужик"
    },
    {
      id: "vor1",
      name: "Вор в законе Семён",
      type: "vor",
      dialogue: [
        "Понятия знаешь, молодой?",
        "У нас тут свои порядки.",
        "Уважать надо старших по статусу."
      ],
      hostile: false,
      special_quests: ["learn_concepts", "prove_worth"],
      status: "вор в законе",
      authority: 90
    },
    {
      id: "pakhan",
      name: "Пахан Володя",
      type: "pakhan",
      dialogue: [
        "Ну что, новенький?",
        "Здесь я главный, запомни это.",
        "Будешь уважать - будем дружить."
      ],
      hostile: false,
      special_quests: ["respect_test", "territory_dispute"],
      status: "пахан",
      authority: 95
    },
    {
      id: "blatnoy1",
      name: "Блатной Коля",
      type: "blatnoy",
      dialogue: [
        "Привет, земляк!",
        "У меня есть интересное дельце.",
        "Хочешь подзаработать?"
      ],
      hostile: false,
      status: "блатной",
      authority: 60,
      special_abilities: ["trade", "information"]
    },
    {
      id: "opushennyy1",
      name: "Опущенный Петя",
      type: "opushennyy",
      dialogue: [
        "Прости, я не хотел...",
        "Можно я принесу тебе еду?",
        "Не бей меня, пожалуйста..."
      ],
      hostile: false,
      status: "опущенный",
      authority: 5,
      can_exploit: true
    },
    {
      id: "opushennyy2",
      name: "Опущенный Игорь",
      type: "opushennyy",
      dialogue: [
        "Что скажешь, делать буду...",
        "У меня есть немного табака...",
        "Только не говори никому!"
      ],
      hostile: false,
      status: "опущенный",
      authority: 3,
      can_exploit: true
    }
  ],

  quests: [
    {
      id: "first_day",
      title: "Первый день на зоне",
      description: "Изучите правила зоны и познакомьтесь с обитателями",
      objectives: [
        "Поговорить с камерным",
        "Найти столовую и швейный цех",
        "Избегать конфликтов с мусорами"
      ],
      reward: { experience: 100, reputation: 20, zone_knowledge: 10 },
      status: "active"
    },
    {
      id: "zone_concepts",
      title: "Зонские понятия",
      description: "Изучите тюремные законы и иерархию",
      objectives: [
        "Поговорить с вором в законе",
        "Изучить тюремную иерархию",
        "Сдать экзамен по понятиям"
      ],
      reward: { zone_knowledge: 50, respect: 25, authority: 15 },
      status: "available"
    },
    {
      id: "respect_earnings",
      title: "Заработать уважение",
      description: "Покажите, что вы достойны уважения на зоне",
      objectives: [
        "Заступиться за слабого",
        "Не сломаться под давлением",
        "Проявить мужество в драке"
      ],
      reward: { experience: 200, respect: 40, authority: 25 },
      status: "locked"
    },
    {
      id: "cigarette_business",
      title: "Табачные дела",
      description: "Организуйте торговлю сигаретами",
      objectives: [
        "Найти поставщика табака",
        "Договориться с блатными",
        "Установить цены и территории"
      ],
      reward: { money: 500, authority: 20, respect: 15 },
      status: "available"
    },
    {
      id: "hierarchy_conflict",
      title: "Разборка с опущенными",
      description: "Разберитесь с нарушением иерархии",
      objectives: [
        "Выяснить причину конфликта",
        "Провести справедливое наказание",
        "Восстановить порядок"
      ],
      reward: { experience: 150, respect: 30, authority: 35 },
      status: "locked"
    }
  ],

  shansonTracks: [
    {
      id: "vladimirsky_central",
      title: "Владимирский централ",
      artist: "Михаил Круг",
      url: "#", // В реальной версии будут настоящие треки
      mood: "melancholic",
      locations: ["cell_block_a"]
    },
    {
      id: "murka", 
      title: "Мурка",
      artist: "Народная",
      url: "#",
      mood: "nostalgic",
      locations: ["cell_block_a"]
    },
    {
      id: "etap_na_sever",
      title: "Этап на север",
      artist: "Михаил Круг",
      url: "#",
      mood: "dramatic", 
      locations: ["yard"]
    },
    {
      id: "gop_stop",
      title: "Гоп-стоп",
      artist: "Александр Розенбаум",
      url: "#",
      mood: "energetic",
      locations: ["yard"]
    },
    {
      id: "kolshik",
      title: "Кольщик",
      artist: "Катя Огонёк",
      url: "#",
      mood: "emotional",
      locations: ["medical"]
    }
  ],

  combatMoves: [
    {
      id: "punch",
      name: "Удар кулаком",
      damage: 15,
      energy_cost: 10,
      description: "Простой, но эффективный удар"
    },
    {
      id: "block",
      name: "Блок",
      damage: 0,
      energy_cost: 5,
      defense: 20,
      description: "Защита от атак противника"
    },
    {
      id: "intimidate",
      name: "Запугивание",
      damage: 0,
      energy_cost: 15,
      reputation_effect: 10,
      description: "Психологическое воздействие"
    },
    {
      id: "zone_slap",
      name: "Зонская пощёчина",
      damage: 25,
      energy_cost: 20,
      authority_required: 30,
      description: "Унизительный удар по зонским понятиям"
    },
    {
      id: "shiv_attack",
      name: "Удар заточкой",
      damage: 40,
      energy_cost: 25,
      risk: 80,
      description: "Опасная атака самодельным оружием"
    }
  ],

  dialogueChoices: [
    {
      id: "respectful",
      text: "Говорить по понятиям",
      reputation_effect: 10,
      respect_effect: 5,
      energy_cost: 0
    },
    {
      id: "aggressive", 
      text: "Отвечать агрессивно",
      reputation_effect: -5,
      respect_effect: 15,
      combat_chance: 40
    },
    {
      id: "submissive",
      text: "Подчиниться и молчать",
      reputation_effect: -15,
      respect_effect: -10,
      authority_effect: -5
    },
    {
      id: "challenge",
      text: "Бросить вызов",
      reputation_effect: 5,
      respect_effect: 25,
      combat_chance: 70,
      authority_required: 20
    }
  ],

  prisonHierarchy: [
    { status: "вор в законе", authority_min: 90, color: "gold" },
    { status: "пахан", authority_min: 80, color: "purple" },
    { status: "блатной", authority_min: 60, color: "blue" },
    { status: "мужик", authority_min: 30, color: "green" },
    { status: "новичок", authority_min: 10, color: "gray" },
    { status: "опущенный", authority_min: 0, color: "red" }
  ],

  items: [
    { id: "cigarettes", name: "Сигареты", value: 50, tradeable: true },
    { id: "tea", name: "Чай", value: 30, tradeable: true },
    { id: "bread", name: "Хлеб", value: 20, tradeable: true },
    { id: "shiv", name: "Заточка", value: 200, weapon: true, illegal: true },
    { id: "phone", name: "Телефон", value: 5000, illegal: true, rare: true }
  ]
};

export const gameSettings = {
  controls: {
    mobile: true,
    touch_sensitivity: 0.8,
    button_size: "large"
  },
  audio: {
    shanson_enabled: true,
    volume: 0.6,
    location_based: true, // Музыка только в определенных локациях
    random_tracks: false
  },
  difficulty: "medium",
  language: "ru",
  graphics_style: "tyuryaga_vk" // Стиль игры Тюряга из ВК
};
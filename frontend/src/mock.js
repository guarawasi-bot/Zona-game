// Мокированные данные для игры про русскую тюрьму

export const gameData = {
  player: {
    id: "player1",
    name: "Владимир",
    health: 100,
    energy: 80,
    reputation: 50,
    money: 250,
    level: 1,
    experience: 0,
    position: { x: 100, y: 200 },
    inventory: ["сигареты", "чай", "хлеб"]
  },

  locations: [
    {
      id: "cell_block_a",
      name: "Корпус А",
      background: "prison-corridor",
      npcs: ["guard1", "inmate1", "inmate2"],
      interactive_objects: ["bed", "sink", "window"],
      music: "shanson_track_1"
    },
    {
      id: "canteen",
      name: "Столовая",
      background: "canteen",
      npcs: ["cook", "inmate3"],
      interactive_objects: ["food_line", "tables"],
      music: "shanson_track_2"
    },
    {
      id: "yard",
      name: "Прогулочный двор",
      background: "prison-yard",
      npcs: ["guard2", "boss_inmate"],
      interactive_objects: ["exercise_equipment", "benches"],
      music: "shanson_track_3"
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
        "У тебя есть 2 минуты."
      ],
      hostile: true,
      health: 120
    },
    {
      id: "inmate1", 
      name: "Михалыч",
      type: "inmate",
      dialogue: [
        "Привет, браток. Как дела?",
        "Слышал, у тебя есть сигареты?",
        "Осторожно с охранниками, они сегодня злые."
      ],
      hostile: false,
      reputation_effect: 10
    },
    {
      id: "boss_inmate",
      name: "Авторитет Василий",
      type: "boss",
      dialogue: [
        "Ну что, новенький?",
        "Понятия знаешь?", 
        "Тогда поговорим по-мужски."
      ],
      hostile: false,
      special_quests: ["respect_test", "territory_dispute"]
    }
  ],

  quests: [
    {
      id: "first_day",
      title: "Первый день",
      description: "Познакомься с камерными и изучи территорию",
      objectives: [
        "Поговори с соседом по камере",
        "Найди столовую",
        "Избегай конфликтов с охранниками"
      ],
      reward: { experience: 100, reputation: 20 },
      status: "active"
    },
    {
      id: "cigarette_trade",
      title: "Табачные дела",
      description: "Достань сигареты для Михалыча",
      objectives: [
        "Найди источник сигарет",
        "Договорись с торговцем",
        "Передай товар Михалычу"
      ],
      reward: { money: 100, reputation: 15 },
      status: "available"
    },
    {
      id: "guard_conflict",
      title: "Конфликт с властью",
      description: "Урегулируй спор с охранником",
      objectives: [
        "Выбери тактику: драка или переговоры",
        "Реши конфликт без серьезных последствий"
      ],
      reward: { experience: 150, reputation: 25 },
      status: "locked"
    }
  ],

  shansonTracks: [
    {
      id: "shanson_track_1",
      title: "Владимирский централ",
      url: "https://www.soundjay.com/misc/sounds/cell-door-slam.mp3",
      mood: "melancholic"
    },
    {
      id: "shanson_track_2", 
      title: "Мурка",
      url: "https://www.soundjay.com/misc/sounds/prison-yard.mp3",
      mood: "nostalgic"
    },
    {
      id: "shanson_track_3",
      title: "Гоп-стоп",
      url: "https://www.soundjay.com/misc/sounds/footsteps.mp3", 
      mood: "energetic"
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
    }
  ],

  dialogueChoices: [
    {
      id: "respectful",
      text: "Говорить уважительно",
      reputation_effect: 5,
      energy_cost: 0
    },
    {
      id: "aggressive", 
      text: "Отвечать агрессивно",
      reputation_effect: -10,
      combat_chance: 30
    },
    {
      id: "neutral",
      text: "Остаться нейтральным",
      reputation_effect: 0,
      energy_cost: 0
    }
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
    random_tracks: true
  },
  difficulty: "medium",
  language: "ru"
};
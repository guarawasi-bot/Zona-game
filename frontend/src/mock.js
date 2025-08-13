// Мокированные данные для игры про русскую тюрьму

// Мокированные данные для игры про русскую тюрьму

export const gameData = {
  player: {
    id: "player1",
    name: "Владимир 'Волк'",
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
    zone_knowledge: 0, // Знание зонских понятий
    current_stage: "sizo" // sizo -> etap -> zone
  },

  story: {
    introduction: "Вас приговорили к 8 годам колонии строгого режима. Впереди СИЗО, этап и сама зона. Выживите и найдите свое место в криминальной иерархии.",
    current_chapter: 1,
    chapters: [
      {
        id: 1,
        title: "СИЗО - Следственный изолятор",
        description: "Ожидание этапа. Знакомство с тюремными порядками.",
        stage: "sizo"
      },
      {
        id: 2,
        title: "Этап - Дорога на зону",
        description: "Поездка в поезде. Знакомство с будущими сокамерниками.",
        stage: "etap"
      },
      {
        id: 3,
        title: "Зона - Колония строгого режима",
        description: "Жизнь на зоне. Выживание и становление.",
        stage: "zone"
      }
    ]
  },

  locations: [
    // СИЗО локации
    {
      id: "sizo_cell",
      name: "Камера СИЗО",
      stage: "sizo",
      background: "sizo-cell",
      npcs: ["sizo_cellmate", "sizo_guard"],
      interactive_objects: ["bunk", "toilet", "window_bars"],
      music_enabled: true,
      music_tracks: ["sizo_blues", "murka"]
    },
    {
      id: "sizo_corridor",
      name: "Коридор СИЗО",
      stage: "sizo", 
      background: "sizo-corridor",
      npcs: ["sizo_guard", "investigator"],
      interactive_objects: ["doors", "bench"],
      music_enabled: false
    },
    // Этап локации
    {
      id: "train_car",
      name: "Вагон-зак",
      stage: "etap",
      background: "prison-train",
      npcs: ["etap_guard", "veteran_prisoner", "young_thief", "crazy_inmate"],
      interactive_objects: ["benches", "window", "food_bucket"],
      music_enabled: true,
      music_tracks: ["etap_na_sever", "dorogi"]
    },
    // Зона локации
    {
      id: "zone_entry",
      name: "КПП Зоны",
      stage: "zone",
      background: "zone-checkpoint",
      npcs: ["zone_guard", "registrar"],
      interactive_objects: ["metal_detector", "registration_desk"],
      music_enabled: false
    },
    {
      id: "cell_block_a",
      name: "Жилая зона - Корпус А",
      stage: "zone",
      background: "prison-corridor",
      npcs: ["cellmate_mihalych", "vor_semen", "blatnoy_kolya"],
      interactive_objects: ["bed", "sink", "window", "hidden_stash"],
      music_enabled: true,
      music_tracks: ["vladimirsky_central", "murka"]
    },
    {
      id: "canteen",
      name: "Столовая",
      stage: "zone",
      background: "canteen",
      npcs: ["cook", "opushennyy_petya", "blatnoy_kolya"],
      interactive_objects: ["food_line", "tables", "kitchen_knife"],
      music_enabled: false
    },
    {
      id: "yard",
      name: "Прогулочный двор",
      stage: "zone",
      background: "prison-yard",
      npcs: ["yard_guard", "pakhan_volodya", "vor_semen", "opushennyy_igor"],
      interactive_objects: ["exercise_equipment", "benches", "secret_spot"],
      music_enabled: true,
      music_tracks: ["etap_na_sever", "gop_stop"]
    },
    {
      id: "shizo",
      name: "ШИЗО - Штрафной изолятор",
      stage: "zone",
      background: "shizo",
      npcs: ["shizo_guard"],
      interactive_objects: ["concrete_bed", "hole_toilet"],
      music_enabled: false,
      punishment_location: true
    },
    {
      id: "workshop",
      name: "Швейный цех",
      stage: "zone", 
      background: "workshop",
      npcs: ["workshop_boss", "worker_ivan"],
      interactive_objects: ["sewing_machines", "fabric", "tools"],
      music_enabled: false
    }
  ],

  npcs: [
    // СИЗО персонажи
    {
      id: "sizo_cellmate",
      name: "Серёга 'Батон'",
      type: "sizo_inmate",
      dialogue: [
        "Ну что, браток, первый раз в камере?",
        "Тут главное - не ссать кипятком, всё будет норм.",
        "Мусора тут злые, но справедливые, по крайней мере не бьют без причины."
      ],
      hostile: false,
      status: "мужик",
      humor: ["Знаешь, чем отличается СИЗО от гостиницы? В гостинице деньги платишь за то что входишь, а тут - за то что выходишь!"]
    },
    {
      id: "sizo_guard",
      name: "Старшина Петров",
      type: "sizo_guard",
      dialogue: [
        "Быстро в камеру, хватит болтать!",
        "На свидание через неделю пойдёшь, если хорошо себя ведёшь.",
        "Тут не курорт, запомни это!"
      ],
      hostile: true,
      health: 130,
      status: "мусор"
    },
    
    // Этап персонажи  
    {
      id: "etap_guard",
      name: "Конвоир Сидоров",
      type: "convoy_guard", 
      dialogue: [
        "Сидеть тихо! Кто выссится - получит дубинкой!",
        "До зоны ещё 8 часов, терпите!",
        "Жрать будете на станции, если не будете выпендриваться."
      ],
      hostile: true,
      health: 140,
      status: "мусор"
    },
    {
      id: "veteran_prisoner",
      name: "Авторитет Коля 'Мордовский'",
      type: "veteran",
      dialogue: [
        "Слышь, новичок, на зоне будет по-другому.",
        "Запомни: никогда не стучи, не воруй у своих, уважай старших.",
        "Мать твою, если понятия не знаешь - быстро учи, а то попадёшь в опущенные."
      ],
      hostile: false,
      status: "авторитет",
      authority: 85,
      humor: ["А знаешь, чем зэк отличается от водки? Водку разбавляют водой, а зэка - сроком!"]
    },
    {
      id: "young_thief",
      name: "Пацан Витёк",
      type: "young_criminal",
      dialogue: [
        "Бля, браток, я первый раз еду на зону!",
        "Говорят там жёстко, но хуй с ним, главное не сломаться.",
        "У меня мать передачи будет слать, поделюсь если что."
      ],
      hostile: false,
      status: "новичок",
      humor: ["Чувак, знаешь что такое тюремный WiFi? Это когда сосед по камере рассказывает новости!"]
    },
    {
      id: "crazy_inmate",
      name: "Псих Гена",
      type: "mentally_ill",
      dialogue: [
        "Хе-хе, они думают я сумасшедший!",
        "А я просто притворяюсь, чтобы в психушку попасть - там легче!",
        "Мать их, всех обману, хитрый я!"
      ],
      hostile: false,
      status: "больной",
      humor: ["Доктор говорит: 'У вас шизофрения'. А я отвечаю: 'Нас двое, и мы не согласны!'"]
    },

    // Зона персонажи
    {
      id: "cellmate_mihalych", 
      name: "Михалыч 'Бородач'",
      type: "cellmate",
      dialogue: [
        "Добро пожаловать в зону, браток!",
        "Тут есть свои правила: не воруй у своих, не стучи ментам, уважай понятия.",
        "Бля, а сигареты у тебя случайно не найдётся?"
      ],
      hostile: false,
      reputation_effect: 10,
      status: "мужик",
      humor: ["Знаешь, чем заключённый отличается от чайника? Чайник свистит когда закипает, а заключённый - когда остывает!"]
    },
    {
      id: "vor_semen",
      name: "Вор в законе Семён 'Семёныч'",
      type: "vor",
      dialogue: [
        "Понятия знаешь, молодой?",
        "У нас тут свои порядки, блядь. Кто не по понятиям живёт - того в опущенные.",
        "Уважать надо старших по статусу, сука, это основа основ!"
      ],
      hostile: false,
      special_quests: ["learn_concepts", "prove_worth"],
      status: "вор в законе",
      authority: 90,
      humor: ["Приходит новичок к вору: 'Можно вопрос?' Вор: 'Можно.' 'А почему вы сидите?' Вор: 'А ты стоишь!'"]
    },
    {
      id: "pakhan_volodya",
      name: "Пахан Володя 'Бульдог'",
      type: "pakhan",
      dialogue: [
        "Ну что, новенький? Я тут главный, запомни нахуй это.",
        "Будешь уважать - будем дружить. Не будешь - пошлю в опущенные.",
        "Мать твою, здесь мои правила действуют!"
      ],
      hostile: false,
      special_quests: ["respect_test", "territory_dispute"],
      status: "пахан",
      authority: 95,
      humor: ["Сидят два зэка. Один говорит: 'Я за убийство сижу.' Второй: 'А я за кражу.' Первый: 'А что украл?' Второй: 'Сердце жены.' Первый: 'Так это же не кража!' Второй: 'Ну да, поэтому и убил её!'"]
    },
    {
      id: "blatnoy_kolya",
      name: "Блатной Коля 'Барсик'",
      type: "blatnoy",
      dialogue: [
        "Привет, земляк! Тут дела интересные крутятся.",
        "У меня есть табак, чай, сгущёнка. Всё по понятиям, блядь.",
        "Хочешь подзаработать? Есть одно дельце..."
      ],
      hostile: false,
      status: "блатной",
      authority: 60,
      special_abilities: ["trade", "information"],
      humor: ["Объявление в тюрьме: 'Меняю 3 года за убийство на 5 лет за кражу. Доплачу сгущёнкой!'"]
    },
    {
      id: "opushennyy_petya",
      name: "Опущенный Петька 'Петух'",
      type: "opushennyy",
      dialogue: [
        "Прости, я не хотел тебя беспокоить...",
        "Могу принести тебе еду из столовой...",
        "Только не бей меня, ради бога..."
      ],
      hostile: false,
      status: "опущенный",
      authority: 5,
      can_exploit: true,
      humor: ["(грустно молчит, опущенных не смешит ничего)"]
    },
    {
      id: "opushennyy_igor",
      name: "Опущенный Игорёк 'Петух второй'",
      type: "opushennyy",
      dialogue: [
        "Что прикажешь, то и делать буду...",
        "У меня есть немного табака, спрятал от других...",
        "Только не говори никому, а то побьют!"
      ],
      hostile: false,
      status: "опущенный", 
      authority: 3,
      can_exploit: true,
      humor: ["(тихо бормочет что-то себе под нос)"]
    },
    {
      id: "shizo_guard",
      name: "Надзиратель ШИЗО",
      type: "shizo_guard",
      dialogue: [
        "Нарушил режим? Получай 15 суток!",
        "Тут думать будешь о своём поведении!",
        "Жрать будешь через день, может мозги на место встанут!"
      ],
      hostile: true,
      health: 150,
      status: "мусор особый"
    },
    {
      id: "workshop_boss",
      name: "Бригадир Иван 'Золотые руки'",
      type: "workshop_boss",
      dialogue: [
        "Работать умеешь? Тут план выполнять надо.",
        "Кто хорошо работает - получает премию и уважение.",
        "Лодыри идут в ШИЗО, а трудяги живут по-человечески."
      ],
      hostile: false,
      status: "мужик",
      authority: 45,
      humor: ["В тюрьме две радости: когда приходишь и когда уходишь. Всё остальное время - работа!"]
    }
  ],

  quests: [
    // СИЗО квесты
    {
      id: "sizo_survival",
      title: "Выживание в СИЗО",
      description: "Изучите порядки следственного изолятора",
      stage: "sizo",
      objectives: [
        "Познакомиться с камерным",
        "Изучить распорядок дня",
        "Не нарваться на неприятности с мусорами"
      ],
      reward: { experience: 100, zone_knowledge: 15 },
      status: "active"
    },
    {
      id: "sizo_concepts_intro",
      title: "Первые понятия",
      description: "Изучите основы тюремных законов",
      stage: "sizo",
      objectives: [
        "Выучить базовую тюремную лексику",
        "Понять иерархию заключённых", 
        "Узнать что такое 'правильные понятия'"
      ],
      reward: { zone_knowledge: 25, respect: 10 },
      status: "available"
    },

    // Этап квесты
    {
      id: "etap_journey",
      title: "Дорога на зону",
      description: "Переживите путешествие в тюремном поезде",
      stage: "etap",
      objectives: [
        "Найти место в вагоне",
        "Познакомиться с авторитетами",
        "Избежать конфликтов в дороге"
      ],
      reward: { experience: 150, respect: 20, authority: 10 },
      status: "locked"
    },
    {
      id: "etap_stories",
      title: "Зэковские истории",
      description: "Выслушайте рассказы опытных зэков",
      stage: "etap",
      objectives: [
        "Поговорить с ветераном зоны",
        "Выучить тюремные анекдоты",
        "Понять законы выживания"
      ],
      reward: { zone_knowledge: 40, humor_points: 25 },
      status: "locked"
    },

    // Зона квесты
    {
      id: "zone_registration",
      title: "Прописка на зоне",
      description: "Пройдите официальную регистрацию на зоне",
      stage: "zone",
      objectives: [
        "Пройти медосмотр",
        "Получить спальное место",
        "Познакомиться с администрацией"
      ],
      reward: { experience: 100, money: 200 },
      status: "locked"
    },
    {
      id: "zone_hierarchy",
      title: "Место в иерархии",
      description: "Определите своё место в тюремной системе",
      stage: "zone",
      objectives: [
        "Пройти 'прописку' у авторитетов",
        "Показать знание понятий",
        "Заслужить уважение"
      ],
      reward: { respect: 40, authority: 25, status_upgrade: true },
      status: "locked"
    },
    {
      id: "shizo_punishment",
      title: "Наказание в ШИЗО",
      description: "Отбудьте наказание в штрафном изоляторе",
      stage: "zone",
      objectives: [
        "Выдержать 10 дней в ШИЗО",
        "Не сломаться психически",
        "Вернуться с достоинством"
      ],
      reward: { respect: 30, zone_knowledge: 20 },
      status: "punishment"
    },
    {
      id: "cigarette_business",
      title: "Табачные дела",
      description: "Организуйте торговлю табаком",
      stage: "zone",
      objectives: [
        "Найти поставщика табака",
        "Договориться с блатными",
        "Установить цены и территории"
      ],
      reward: { money: 500, authority: 20, respect: 15 },
      status: "locked"
    },
    {
      id: "opushennyy_conflict",
      title: "Разборка с петухами",
      description: "Урегулируйте конфликт с опущенными",
      stage: "zone",
      objectives: [
        "Выяснить кто нарушил понятия",
        "Провести справедливое наказание",
        "Восстановить порядок в камере"
      ],
      reward: { experience: 200, respect: 35, authority: 40 },
      status: "locked"
    }
  ],

  shansonTracks: [
    {
      id: "sizo_blues",
      title: "СИЗО Blues",
      artist: "Михаил Звёздный",
      mood: "depressive",
      locations: ["sizo_cell"]
    },
    {
      id: "vladimirsky_central",
      title: "Владимирский централ",
      artist: "Михаил Круг",
      mood: "melancholic",
      locations: ["cell_block_a"]
    },
    {
      id: "murka", 
      title: "Мурка",
      artist: "Народная",
      mood: "nostalgic",
      locations: ["sizo_cell", "cell_block_a"]
    },
    {
      id: "etap_na_sever",
      title: "Этап на север",
      artist: "Михаил Круг",
      mood: "dramatic", 
      locations: ["train_car", "yard"]
    },
    {
      id: "dorogi",
      title: "Дороги",
      artist: "Любэ",
      mood: "nostalgic",
      locations: ["train_car"]
    },
    {
      id: "gop_stop",
      title: "Гоп-стоп",
      artist: "Александр Розенбаум",
      mood: "energetic",
      locations: ["yard"]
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
      name: "Базар фильтровать",
      damage: 0,
      energy_cost: 15,
      reputation_effect: 10,
      description: "Психологическое давление по понятиям"
    },
    {
      id: "zone_slap",
      name: "Зонская пощёчина",
      damage: 25,
      energy_cost: 20,
      authority_required: 30,
      description: "Унизительный удар по тюремным законам"
    },
    {
      id: "shiv_attack",
      name: "Удар заточкой",
      damage: 40,
      energy_cost: 25,
      risk: 80,
      description: "Опасная атака самодельным оружием"
    },
    {
      id: "spit",
      name: "Плюнуть в лицо",
      damage: 5,
      energy_cost: 5,
      humiliation: 50,
      description: "Максимальное унижение противника"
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
      text: "Послать нахуй",
      reputation_effect: -5,
      respect_effect: 15,
      combat_chance: 60
    },
    {
      id: "submissive",
      text: "Извиниться и подчиниться",
      reputation_effect: -15,
      respect_effect: -10,
      authority_effect: -5
    },
    {
      id: "challenge",
      text: "Кинуть перчатку / вызвать на разборку",
      reputation_effect: 10,
      respect_effect: 25,
      combat_chance: 80,
      authority_required: 20
    },
    {
      id: "joke",
      text: "Разрядить обстановку шуткой",
      reputation_effect: 5,
      humor_effect: 10,
      energy_cost: 0
    }
  ],

  prisonHierarchy: [
    { status: "вор в законе", authority_min: 90, color: "#FFD700", title: "Коронованный" },
    { status: "авторитет", authority_min: 80, color: "#8B00FF", title: "Уважаемый" },
    { status: "пахан", authority_min: 75, color: "#FF1493", title: "Главный в зоне" },
    { status: "блатной", authority_min: 60, color: "#1E90FF", title: "Торговец" },
    { status: "мужик", authority_min: 30, color: "#32CD32", title: "Простой зэк" },
    { status: "новичок", authority_min: 10, color: "#808080", title: "Первоходок" },
    { status: "опущенный", authority_min: 0, color: "#8B0000", title: "Петух" }
  ],

  prisonSlang: {
    greetings: ["Салам браток!", "Как дела, земляк?", "Что слышно, мужик?"],
    insults: ["Петух!", "Сука!", "Мусор поганый!", "Стукач!"],
    expressions: [
      "По понятиям говорить",
      "Базар фильтровать", 
      "Не по масти",
      "Правильные понятия",
      "Держать фасон",
      "Крысятничать",
      "На стрёме стоять"
    ]
  },

  items: [
    { id: "cigarettes", name: "Сигареты 'Прима'", value: 50, tradeable: true },
    { id: "tea", name: "Чай краснодарский", value: 30, tradeable: true },
    { id: "bread", name: "Хлеб тюремный", value: 20, tradeable: true },
    { id: "shiv", name: "Заточка из ложки", value: 200, weapon: true, illegal: true },
    { id: "phone", name: "Мобила", value: 5000, illegal: true, rare: true },
    { id: "sgushenka", name: "Сгущёнка", value: 100, luxury: true },
    { id: "chifir", name: "Чифир", value: 75, energy_boost: 25 }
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
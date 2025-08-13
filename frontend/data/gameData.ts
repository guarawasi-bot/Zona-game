// Данные игры "ЗОНА - Русская Тюрьма"

export interface Player {
  id: string;
  name: string;
  health: number;
  energy: number;
  reputation: number;
  respect: number;
  authority: number;
  money: number;
  level: number;
  experience: number;
  position: { x: number; y: number };
  inventory: string[];
  status: string;
  zone_knowledge: number;
  current_stage: 'sizo' | 'etap' | 'zone';
}

export interface NPC {
  id: string;
  name: string;
  type: string;
  dialogue: string[];
  hostile: boolean;
  status: string;
  authority?: number;
  health?: number;
  humor?: string[];
  special_quests?: string[];
}

export interface Location {
  id: string;
  name: string;
  stage: 'sizo' | 'etap' | 'zone';
  background: string;
  npcs: string[];
  interactive_objects: string[];
  music_enabled: boolean;
  music_tracks?: string[];
}

export interface Quest {
  id: string;
  title: string;
  description: string;
  stage: 'sizo' | 'etap' | 'zone';
  objectives: string[];
  reward: {
    experience?: number;
    money?: number;
    reputation?: number;
    respect?: number;
    authority?: number;
    zone_knowledge?: number;
  };
  status: 'locked' | 'available' | 'active' | 'completed';
}

export const gameData = {
  player: {
    id: "player1",
    name: "Владимир 'Волк'",
    health: 100,
    energy: 80,
    reputation: 50,
    respect: 25,
    authority: 10,
    money: 250,
    level: 1,
    experience: 0,
    position: { x: 100, y: 200 },
    inventory: ["сигареты", "чай", "хлеб"],
    status: "новичок",
    zone_knowledge: 0,
    current_stage: "sizo" as const
  } as Player,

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
    }
  ] as Location[],

  npcs: [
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
    {
      id: "veteran_prisoner",
      name: "Авторитет Коля 'Мордовский'",
      type: "veteran",
      dialogue: [
        "Слышь, новичок, на зоне будет по-другому.",
        "Запомни: никогда не стучи, не воруй у своих, уважай старших.",
        "Если понятия не знаешь - быстро учи, а то попадёшь в опущенные."
      ],
      hostile: false,
      status: "авторитет",
      authority: 85,
      humor: ["А знаешь, чем зэк отличается от водки? Водку разбавляют водой, а зэка - сроком!"]
    },
    {
      id: "pakhan_volodya",
      name: "Пахан Володя 'Бульдог'",
      type: "pakhan",
      dialogue: [
        "Ну что, новенький? Я тут главный, запомни это.",
        "Будешь уважать - будем дружить. Не будешь - пошлю в опущенные.",
        "Здесь мои правила действуют!"
      ],
      hostile: false,
      special_quests: ["respect_test", "territory_dispute"],
      status: "пахан",
      authority: 95,
      humor: ["Сидят два зэка. Один говорит: 'Я за убийство сижу.' Второй: 'А я за кражу.' Первый: 'А что украл?' Второй: 'Сердце жены.' Первый: 'Так это же не кража!' Второй: 'Ну да, поэтому и убил её!'"]
    },
    {
      id: "vor_semen",
      name: "Вор в законе Семён 'Семёныч'",
      type: "vor",
      dialogue: [
        "Понятия знаешь, молодой?",
        "У нас тут свои порядки. Кто не по понятиям живёт - того в опущенные.",
        "Уважать надо старших по статусу, это основа основ!"
      ],
      hostile: false,
      special_quests: ["learn_concepts", "prove_worth"],
      status: "вор в законе",
      authority: 90,
      humor: ["Приходит новичок к вору: 'Можно вопрос?' Вор: 'Можно.' 'А почему вы сидите?' Вор: 'А ты стоишь!'"]
    }
  ] as NPC[],

  quests: [
    {
      id: "sizo_survival",
      title: "Выживание в СИЗО",
      description: "Изучите порядки следственного изолятора",
      stage: "sizo",
      objectives: [
        "Познакомиться с камерным",
        "Изучить распорядок дня",
        "Не нарваться на неприятности с охраной"
      ],
      reward: { experience: 100, zone_knowledge: 15 },
      status: "active"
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
      reward: { respect: 40, authority: 25 },
      status: "locked"
    }
  ] as Quest[],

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
    }
  ]
};
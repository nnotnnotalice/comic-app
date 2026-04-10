const ASSETS = {
  comicDone: "assets/comic/comic-done.png",

  story: {
    "in-door": {
      id: "in-door",
      label: "Через дверь",
      image: "assets/stories/in-door.png"
    },
    "in-teleport": {
      id: "in-teleport",
      label: "Через телепорт",
      image: "assets/stories/in-teleport.png"
    },
    "in-hole": {
      id: "in-hole",
      label: "Через провал",
      image: "assets/stories/in-hole.png"
    }
  },

  panel8: [
    {
      id: "exit-door",
      label: "Кадр 8",
      image: "assets/panel8/exit-door.png"
    },
    {
      id: "exit-teleport",
      label: "Кадр 8",
      image: "assets/panel8/exit-teleport.png"
    },
    {
      id: "exit-hole",
      label: "Кадр 8",
      image: "assets/panel8/exit-hole.png"
    }
  ],

  ending: {
    "back-home": {
      id: "back-home",
      label: "Хочет вернуться обратно."
    },
    "happy-home": {
      id: "happy-home",
      label: "Рад, что вернулся домой."
    },
    "what-happened": {
      id: "what-happened",
      label: "Не понял, что с ним произошло."
    }
  },

  action: {
    jump: {
      id: "jump",
      label: "прыгает",
      image: "assets/actions/jump.png"
    },
    lie: {
      id: "lie",
      label: "лежит",
      image: "assets/actions/lie.png"
    },
    stand: {
      id: "stand",
      label: "стоит",
      image: "assets/actions/stand.png"
    }
  },

  emotionByAction: {
    jump: [
      {
        id: "jump_emotiom_happy",
        label: "радость",
        image: "assets/emotions/jump_emotiom_happy.png"
      },
      {
        id: "jump_emotiom_angry",
        label: "злость",
        image: "assets/emotions/jump_emotiom_angry.png"
      },
      {
        id: "jump_emotiom_sad",
        label: "грусть",
        image: "assets/emotions/jump_emotiom_sad.png"
      }
    ],
    lie: [
      {
        id: "lie_emotiom_happy",
        label: "радость",
        image: "assets/emotions/lie_emotiom_happy.png"
      },
      {
        id: "lie_emotiom_sad",
        label: "грусть",
        image: "assets/emotions/lie_emotiom_sad.png"
      },
      {
        id: "lie_emotiom_angry",
        label: "злость",
        image: "assets/emotions/lie_emotiom_angry.png"
      }
    ],
    stand: [
      {
        id: "stand_emotiom_angry",
        label: "злость",
        image: "assets/emotions/stand_emotiom_angry.png"
      },
      {
        id: "stand_emotiom_sad",
        label: "грусть",
        image: "assets/emotions/stand_emotiom_sad.png"
      },
      {
        id: "stand_emotiom_happy",
        label: "радость",
        image: "assets/emotions/stand_emotiom_happy.png"
      }
    ]
  },

  /* НОВОЕ:
     Готовые сцены для превью и результата.
     Шаг 4 — сцены по действию.
     Шаг 5+ — сцены по действию + эмоции.
  */
  sceneByAction: {
  jump: "assets/actions/jump.png",
  lie: "assets/actions/lie.png",
  stand: "assets/actions/stand.png"
},

sceneByActionEmotion: {
  jump: {
    jump_emotiom_happy: "assets/emotions/jump_emotiom_happy.png",
    jump_emotiom_angry: "assets/emotions/jump_emotiom_angry.png",
    jump_emotiom_sad: "assets/emotions/jump_emotiom_sad.png"
  },
  lie: {
    lie_emotiom_happy: "assets/emotions/lie_emotiom_happy.png",
    lie_emotiom_sad: "assets/emotions/lie_emotiom_sad.png",
    lie_emotiom_angry: "assets/emotions/lie_emotiom_angry.png"
  },
  stand: {
    stand_emotiom_angry: "assets/emotions/stand_emotiom_angry.png",
    stand_emotiom_sad: "assets/emotions/stand_emotiom_sad.png",
    stand_emotiom_happy: "assets/emotions/stand_emotiom_happy.png"
  }
},

 effect: [
  {
    id: "ellement_angry",
    label: "💢 вспышка",
    image: "assets/effects/ellement_angry.png"
  },
  {
    id: "ellement_brights",
    label: "✨ блики",
    image: "assets/effects/ellement_brights.png"
  },
  {
    id: "ellement_springs",
    label: "💨 движение",
    image: "assets/effects/ellement_springs.png"
  },
  {
    id: "none",
    label: "не добавлять"
  }
],

  sound: [
  {
    id: "RRR",
    label: "РРР",
    image: "assets/sounds/RRR.png"
  },
  {
    id: "BUM",
    label: "БУМ!",
    image: "assets/sounds/BUM.png"
  },
  {
    id: "URA",
    label: "УРА!",
    image: "assets/sounds/URA.png"
  },
    {
    id: "none",
    label: "не добавлять"
  }
],

  bubble: [
  {
    id: "thought",
    label: "💭 мысль",
    image: "assets/bubbles/bubble-2.png"
  },
  {
    id: "speech",
    label: "💬 реплика",
    image: "assets/bubbles/bubble-3.png"
  },
  {
    id: "shout",
    label: "💥 крик",
    image: "assets/bubbles/bubble-1.png"
  }
],

  phrase: [
  {
    id: "window_hochu_obratno",
    label: "Хочу обратно!",
    imagesByBubble: {
      shout: "assets/windows/window_hochu_obratno-1.png",
      thought: "assets/windows/window_hochu_obratno-2.png",
      speech: "assets/windows/window_hochu_obratno-3.png"
    }
  },
  {
    id: "window_Chto_eto_bilo",
    label: "Что это было?",
    imagesByBubble: {
      shout: "assets/windows/window_Chto_eto_bilo-1.png",
      thought: "assets/windows/window_Chto_eto_bilo-2.png",
      speech: "assets/windows/window_Chto_eto_bilo-3.png"
    }
  },
  {
    id: "window_Ya_doma",
    label: "Я дома!",
    imagesByBubble: {
      shout: "assets/windows/window_Ya_doma-1.png",
      thought: "assets/windows/window_Ya_doma-2.png",
      speech: "assets/windows/window_Ya_doma-3.png"
    }
  }
]
};

const APP_STEPS = [
  {
    key: "story",
    title: "Выбери начало истории",
    hint: "Как Гриша попал на пустые страницы комикса?",
    options: [
      ASSETS.story["in-door"],
      ASSETS.story["in-teleport"],
      ASSETS.story["in-hole"]
    ]
  },

  {
    key: "panel8",
    title: "Выбери кадр для финала, чтобы он сочетался с началом",
    hint: "Выбери один из трёх кадров.",
    options: ASSETS.panel8
  },

  {
    key: "ending",
    title: "Что делает Гриша на последнем кадре?",
    hint: "Что происходит в конце?",
    options: [
      ASSETS.ending["back-home"],
      ASSETS.ending["happy-home"],
      ASSETS.ending["what-happened"]
    ]
  },

  {
    key: "action",
    title: "Выбери действие, которое подходит под описание",
    hint: "Выбери действие.",
    options: [
      ASSETS.action.jump,
      ASSETS.action.lie,
      ASSETS.action.stand
    ]
  },

  {
    key: "emotion",
    title: "Добавь эмоцию",
    hint: "Эмоции зависят от выбранного действия.",
    options: []
  },

  {
    key: "effect",
    title: "Добавь значки движения",
    hint: "Выбери дополнительный эффект.",
    options: ASSETS.effect
  },

  {
    key: "sound",
    title: "Добавь звуковой эффект",
    hint: "Это картинка со звуком, как в комиксе.",
    options: ASSETS.sound
  },

  {
    key: "bubble",
    title: "Выбери облачко мысли или речи",
    hint: "Как будет показана фраза?",
    options: ASSETS.bubble
  },

  {
    key: "phrase",
    title: "Выбери фразу для облачка",
    hint: "Здесь кнопки только с текстом.",
    options: ASSETS.phrase
  }
];

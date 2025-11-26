import type { GameScenario } from '../types/game';

export const cprScenario: GameScenario = {
  id: 'cpr-basic',
  title: 'Остановка сердца: СЛР',
  description: 'Человек потерял сознание и не дышит. Вам нужно провести сердечно-легочную реанимацию.',
  difficulty: 'beginner',
  initialPatientCondition: {
    consciousness: 'unconscious',
    breathing: false,
    pulse: false,
    bleeding: false,
    heartRate: 0,
  },
  actions: [
    {
      id: 'check-safety',
      type: 'tap',
      title: 'Проверьте безопасность',
      description: 'Убедитесь, что место происшествия безопасно для вас и пострадавшего',
      requiredTaps: 1,
      options: [
        {
          id: 'look-around',
          label: 'Осмотреть место происшествия',
          correct: true,
          feedback: 'Отлично! Всегда проверяйте безопасность перед оказанием помощи.',
        },
        {
          id: 'rush-in',
          label: 'Немедленно подбежать к пострадавшему',
          correct: false,
          feedback: 'Опасно! Сначала убедитесь в безопасности места.',
        },
      ],
    },
    {
      id: 'check-consciousness',
      type: 'tap',
      title: 'Проверьте сознание',
      description: 'Проверьте, находится ли пострадавший в сознании',
      requiredTaps: 3,
      options: [
        {
          id: 'shake-shout',
          label: 'Потрясти за плечи и окликнуть',
          correct: true,
          feedback: 'Правильно! Пострадавший не реагирует.',
        },
        {
          id: 'slap',
          label: 'Ударить по лицу',
          correct: false,
          feedback: 'Неправильно! Никогда не применяйте силу.',
        },
      ],
    },
    {
      id: 'call-emergency',
      type: 'tap',
      title: 'Вызовите скорую',
      description: 'Позвоните 112 или попросите кого-то это сделать',
      requiredTaps: 1,
      options: [
        {
          id: 'call-112',
          label: 'Позвонить 112',
          correct: true,
          feedback: 'Отлично! Профессиональная помощь уже в пути.',
        },
        {
          id: 'wait',
          label: 'Подождать и посмотреть',
          correct: false,
          feedback: 'Опасно! При остановке сердца счет идет на минуты.',
        },
      ],
    },
    {
      id: 'open-airway',
      type: 'drag',
      title: 'Откройте дыхательные пути',
      description: 'Запрокиньте голову и приподнимите подбородок',
      requiredTaps: 1,
      options: [
        {
          id: 'head-tilt',
          label: 'Запрокинуть голову назад',
          correct: true,
          feedback: 'Верно! Это открывает дыхательные пути.',
        },
      ],
    },
    {
      id: 'check-breathing',
      type: 'hold',
      title: 'Проверьте дыхание',
      description: 'Наклонитесь к лицу пострадавшего и прислушайтесь к дыханию в течение 10 секунд',
      requiredDuration: 10000,
      options: [
        {
          id: 'look-listen-feel',
          label: 'Смотреть, слушать, чувствовать',
          correct: true,
          feedback: 'Дыхание отсутствует. Начинайте СЛР!',
        },
      ],
    },
    {
      id: 'cpr-compressions',
      type: 'rhythm',
      title: 'Компрессии грудной клетки',
      description: 'Выполните 30 ритмичных нажатий на грудную клетку',
      requiredTaps: 30,
      targetBPM: 110, // 100-120 ударов в минуту
      options: [
        {
          id: 'start-compressions',
          label: 'Начать компрессии',
          correct: true,
          feedback: 'Отлично! Продолжайте ритмичные нажатия.',
        },
      ],
    },
    {
      id: 'rescue-breaths',
      type: 'sequence',
      title: 'Искусственное дыхание',
      description: 'Выполните 2 вдоха "рот в рот"',
      requiredTaps: 2,
      options: [
        {
          id: 'give-breaths',
          label: 'Сделать 2 вдоха',
          correct: true,
          feedback: 'Хорошо! Теперь продолжайте цикл 30:2',
        },
      ],
    },
    {
      id: 'continue-cpr',
      type: 'rhythm',
      title: 'Продолжайте СЛР',
      description: 'Еще один цикл: 30 компрессий',
      requiredTaps: 30,
      targetBPM: 110,
      options: [
        {
          id: 'continue',
          label: 'Продолжить СЛР',
          correct: true,
          feedback: 'Отлично! Продолжайте до прибытия скорой.',
        },
      ],
    },
  ],
  educationalContent: [
    {
      title: 'Что такое СЛР?',
      content: 'Сердечно-легочная реанимация (СЛР) - это комбинация компрессий грудной клетки и искусственного дыхания, которая помогает поддерживать кровообращение и доставку кислорода к мозгу при остановке сердца.',
    },
    {
      title: 'Почему важна скорость?',
      content: 'При остановке сердца каждая минута на счету. Без кислорода клетки мозга начинают умирать через 4-6 минут. Немедленное начало СЛР может удвоить или утроить шансы на выживание.',
    },
    {
      title: 'Правильная техника компрессий',
      content: 'Нажимайте на центр грудной клетки на глубину 5-6 см с частотой 100-120 нажатий в минуту. Полностью отпускайте грудь между нажатиями. Помните ритм песни "Stayin\' Alive" - это правильный темп!',
    },
  ],
};

type Update = {
  message: string;
  link?: { to: string; label: string };
};

export type Announcement = {
  id: string;
  items: Update[];
};

// Group changes under one unique release ID. Use null to retire the banner.
export const whatsNew: Announcement | null = {
  id: 'leadership-and-offline',
  items: [
    {
      message: 'Додали тему «Обов’язки сержанта» з квізом для самоперевірки.',
      link: { to: '/topic/leadership', label: 'Перейти до теми' },
    },
    {
      message: 'Тепер Вишкіл можна встановити на телефон і відкривати без інтернету.',
      link: { to: '/about', label: 'Як установити' },
    },
  ],
};

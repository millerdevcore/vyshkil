export type Announcement = {
  id: string;
  message: string;
  link?: { to: string; label: string };
};

// Give each new announcement a unique ID. Use null to retire the banner.
export const whatsNew: Announcement | null = {
  id: 'leadership',
  message: 'Додали тему «Обов’язки сержанта» з квізом для самоперевірки.',
  link: { to: '/topic/leadership', label: 'Перейти до теми' },
};

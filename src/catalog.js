export const news = [
  { title: 'День відкритих дверей факультету', category: 'Події' },
  { title: 'Студентський хакатон з веб-розробки', category: 'Події' },
  { title: 'Оновлений розклад заліково-екзаменаційної сесії', category: 'Навчання' },
  { title: 'Набір на вибіркові дисципліни', category: 'Навчання' },
  { title: 'Наукова конференція здобувачів освіти', category: 'Наука' },
  { title: 'Публікація статті аспірантів кафедри', category: 'Наука' },
  { title: 'Турнір факультету з настільного тенісу', category: 'Спорт' },
  { title: 'Змагання з кіберспорту серед груп', category: 'Спорт' }
];

export function getCategories(items) {
  return [...new Set(items.map(item => item.category))];
}

export function filterNews(items, query = '', category = '') {
  const q = query.trim().toLowerCase();
  return items.filter(item =>
    item.title.toLowerCase().includes(q) &&
    (category === '' || item.category === category));
}

// Добавляйте или удаляйте воспоминания только в этом массиве — логика сада сама подстроится.
// Файлы снимков кладите в public/images/photos. Для добавления фото замените src у записи.
export type PhotoMemory = {
  id: string;
  src: string;
  title: string;
  caption: string;
  story: string;
  position: { x: number; y: number; tilt: number };
  placeholder?: boolean;
};

export const photoMemories: PhotoMemory[] = [
  { id: 'memory-01', src: './images/photos/photo-01-add-your-photo.svg', title: 'Тёплый момент', caption: 'Место для твоей подписи', story: 'Замени этот текст своим коротким воспоминанием. Можно рассказать, что происходило в этот момент и почему снимок тебе дорог.', position: { x: 13, y: 29, tilt: -8 }, placeholder: true },
  { id: 'memory-02', src: './images/photos/photo-02-add-your-photo.svg', title: 'Улыбка на память', caption: 'Место для твоей подписи', story: 'Здесь будет твоя история к снимку. Например, одна небольшая деталь, которую особенно приятно вспоминать.', position: { x: 34, y: 17, tilt: 5 }, placeholder: true },
  { id: 'memory-03', src: './images/photos/photo-03-add-your-photo.svg', title: 'Наша маленькая радость', caption: 'Место для твоей подписи', story: 'Этот текст можно полностью переписать в src/data/photos.ts — никакие другие файлы менять не нужно.', position: { x: 61, y: 22, tilt: -4 }, placeholder: true },
  { id: 'memory-04', src: './images/photos/photo-04-add-your-photo.svg', title: 'Светлый день', caption: 'Место для твоей подписи', story: 'Добавь сюда несколько своих слов о фотографии. Если захочется рассказать больше, окно снимка само прокрутит длинный текст.', position: { x: 84, y: 34, tilt: 8 }, placeholder: true },
  { id: 'memory-05', src: './images/photos/photo-05-add-your-photo.svg', title: 'Кадр, который хочется сохранить', caption: 'Место для твоей подписи', story: 'Для этой карточки тоже пока стоит понятная заглушка, а не выдуманное фото пары.', position: { x: 21, y: 67, tilt: 6 }, placeholder: true },
  { id: 'memory-06', src: './images/photos/photo-06-add-your-photo.svg', title: 'Ещё один хороший миг', caption: 'Место для твоей подписи', story: 'Снимки могут быть вертикальными или горизонтальными: рамка подстраивается под пропорции изображения.', position: { x: 51, y: 72, tilt: -7 }, placeholder: true },
  { id: 'memory-07', src: './images/photos/photo-07-add-your-photo.svg', title: 'Огонёк на память', caption: 'Место для твоей подписи', story: 'Когда добавишь настоящий снимок, замени путь и придумай свою подпись и историю.', position: { x: 78, y: 68, tilt: 3 }, placeholder: true },
];

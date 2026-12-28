// Снимки, подписи и истории для сада воспоминаний.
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
  { id: 'memory-01', src: './images/photos/01-filinskaya-bay.jpg', title: 'Филинская бухта', caption: 'Наше свидание у моря', story: 'Мы добрались до Филинской бухты и провели у моря тёплый вечер, но так и не искупались — пришлось уехать «райт нау»!', position: { x: 12, y: 22, tilt: -7 } },
  { id: 'memory-02', src: './images/photos/02-plasticine-bees-bzz.jpg', title: 'Бзз', caption: 'Первое пластилиновое свидание', story: 'Мы лепили пчёлок и осьминогов, а пчёлок назвали «бзз». Наши маленькие крошки на полочке до сих пор вызывают улыбку и тёплые воспоминания.', position: { x: 37, y: 18, tilt: 5 } },
  { id: 'memory-03', src: './images/photos/03-kurshskaya-spit.jpg', title: 'Мини-путешествие по Куршской косе', caption: 'Мини-путешествие вдвоём', story: 'Мы провели целый день, путешествуя по Куршской косе. Столько дорог, видов и времени рядом — целое маленькое приключение.', position: { x: 63, y: 20, tilt: -4 } },
  { id: 'memory-04', src: './images/photos/04-lighthouse-by-the-sea.jpg', title: 'К маяку', caption: 'Ещё одна дорога к морю', story: 'Мы поехали к маяку в области, куда договорились выбраться ещё в день нашего первого свидания — в тот самый день, когда я впервые тебе написал. А закончили день вот так — близко друг к другу и никуда не спеша.', position: { x: 86, y: 27, tilt: 8 } },
  { id: 'memory-05', src: './images/photos/05-tretyakov-point-and-line.jpg', title: 'Прекрасная точка и линия', caption: 'Третьяковка · «Точка и линия»', story: 'Наша лучшая совместная выставка в Третьяковке! Правда, пока она у нас единственная. Обязательно это исправим.', position: { x: 17, y: 55, tilt: 6 } },
  { id: 'memory-06', src: './images/photos/06-webcam-before-sleep.jpg', title: 'Перед сном', caption: 'Одна из наших ночёвок', story: 'Перед сном немножко баловались перед веб-камерой. Кадры получились очень забавными — зато очень нашими.', position: { x: 43, y: 51, tilt: -7 } },
  { id: 'memory-07', src: './images/photos/07-studying-together.jpg', title: 'Наши будни', caption: 'Учёба и подготовка вместе', story: 'Всё делаем вместе. Мне дорог наш домашний уют.', position: { x: 71, y: 54, tilt: 3 } },
  { id: 'memory-08', src: './images/photos/08-dasha-sleeping.jpg', title: 'Сладко спишь, солнышко', caption: 'Сладкий домашний момент', story: 'Самые любимые кадры порой совсем тихие: моя девочка сладко спит, обняв крошку пломбира. Просто хочется любоваться и беречь этот момент.', position: { x: 32, y: 80, tilt: -5 } },
  { id: 'memory-09', src: './images/photos/09-ice-skating-date.jpg', title: 'На катке', caption: 'Наше последнее романтическое свидание', story: 'Наше последнее романтическое свидание — каток, зимний воздух и мы вдвоём. Пусть это воспоминание пока останется последним кадром нашего сада.', position: { x: 69, y: 79, tilt: 7 } },
];

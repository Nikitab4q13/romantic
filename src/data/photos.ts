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
  { id: 'memory-01', src: './images/photos/01-filinskaya-bay.jpg', title: 'Филинская бухта', caption: 'Наше свидание у моря', story: 'Мы добрались до Филинской бухты и встретили у воды этот тёплый вечер. Одно из тех свиданий, которые хочется пересматривать снова.', position: { x: 12, y: 22, tilt: -7 } },
  { id: 'memory-02', src: './images/photos/02-plasticine-bees-bzz.jpg', title: 'Наши бзз', caption: 'Первое пластилиновое свидание', story: 'Лепили пчёлок и осьминогов, а пчёлок назвали «бзз». Наши маленькие жёлтые герои до сих пор вызывают улыбку.', position: { x: 37, y: 18, tilt: 5 } },
  { id: 'memory-03', src: './images/photos/03-kurshskaya-spit.jpg', title: 'Целый день на Куршской косе', caption: 'Путешествие вдвоём', story: 'Мы провели целый день, путешествуя по Куршской косе. Столько дорог, видов и времени рядом — целое маленькое приключение.', position: { x: 63, y: 20, tilt: -4 } },
  { id: 'memory-04', src: './images/photos/04-lighthouse-by-the-sea.jpg', title: 'К морю и маяку', caption: 'Ещё одна дорога к воде', story: 'Мы поехали к маяку в области и снова оказались у моря. А закончили день вот так — близко друг к другу и никуда не спеша.', position: { x: 86, y: 27, tilt: 8 } },
  { id: 'memory-05', src: './images/photos/05-tretyakov-point-and-line.jpg', title: 'Бедная точка и линия', caption: 'Третьяковка · «Точка и линия»', story: 'Выставка нам совсем не понравилась, зато мы так с неё смеялись. Странное искусство и бедная точка с линией теперь наша общая шутка.', position: { x: 17, y: 55, tilt: 6 } },
  { id: 'memory-06', src: './images/photos/06-webcam-before-sleep.jpg', title: 'Вебкамера перед сном', caption: 'Одна из наших ночёвок', story: 'Перед сном баловались на веб-камеру. Кадр получился тёмный и смешной — зато очень наш.', position: { x: 43, y: 51, tilt: -7 } },
  { id: 'memory-07', src: './images/photos/07-studying-together.jpg', title: 'Наши обычные будни', caption: 'Учёба и подготовка вместе', story: 'Когда живём вместе, рядом есть такие вечера: учимся и готовимся каждый к своему, но всё равно вместе. Мне дорог и этот простой уют.', position: { x: 71, y: 54, tilt: 3 } },
  { id: 'memory-08', src: './images/photos/08-dasha-sleeping.jpg', title: 'Сладко спишь, солнышко', caption: 'Тихий домашний момент', story: 'Самые любимые кадры порой совсем тихие: моя девочка сладко спит, обняв подушку. Просто хочется любоваться и беречь этот момент.', position: { x: 32, y: 80, tilt: -5 } },
  { id: 'memory-09', src: './images/photos/09-ice-skating-date.jpg', title: 'Наше свидание на катке', caption: 'Последнее романтическое свидание', story: 'Наше последнее романтическое свидание — каток, зимний воздух и мы вдвоём. Пусть это воспоминание останется последним кадром нашего сада.', position: { x: 69, y: 79, tilt: 7 } },
];

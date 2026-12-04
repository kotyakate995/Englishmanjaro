// «Пещеры» — vocabulary of each camp: word topics only (the phrase shelf was removed at the teacher's request).
// A1 topics follow the Cambridge thematic vocabulary list and Skyeng’s Beginner word themes (Pre A1 Starters / A1 Movers / A2 Flyers,
// cambridgeenglish.org) adapted for adults; A2 Key topic lists back up the next camp.
// The words themselves are learned on the «Взнания» platform; the map only shows where they lie.
const CAVES = {
 a1: {
  topics: ['Знакомство: я, семья и друзья', 'Страны и национальности', 'Числа, время и даты', 'Распорядок дня', 'Дом и квартира',
   'Повседневные предметы', 'Еда и напитки', 'Одежда и цвета', 'Тело и здоровье', 'Чувства, состояния и характер', 'Город, места и дорога',
   'Магазины и покупки', 'Транспорт', 'Погода и природа', 'Работа и учёба', 'Хобби, спорт и свободное время', 'Животные и питомцы', 'Праздники']
 },
 // A2–B2 word topics: the map's own list merged with Skyeng's level overviews (Pre-Intermediate, Intermediate, Upper-Intermediate).
 a2: { topics: ['Внешность и характер', 'Семья, друзья и отношения', 'Привычки и образ жизни', 'Хобби и спорт', 'Социальные сети', 'Страхи и фобии',
   'Работа, профессии и рабочий график', 'Учёба и школа', 'Здоровье и тело', 'Дом и аренда жилья', 'Городская жизнь и общественные места',
   'Покупки и цены', 'Путешествия и транспорт', 'Погода, природа и экология', 'Праздники и события', 'Культура и история'] },
 b1: { topics: ['Отдых, хобби и темп жизни', 'Праздники и традиции', 'Семья и отношения', 'Внешность и тело', 'Еда и здоровый образ жизни',
   'Медицина и здоровье', 'Спорт', 'Шопинг и мода', 'Реклама и СМИ', 'Интернет и технологии', 'Образование и языки', 'Карьера, бизнес и навыки',
   'Города: жильё, транспорт, инфраструктура', 'Погода, природа и экология', 'Психология и чувства', 'Хорошие манеры и другие культуры',
   'Искусство и развлечения', 'Преступления', 'Успехи, провалы и цели', 'Базовые фразовые глаголы', 'Словообразование: -ful, -less, un-, -ment'] },
 b2: { topics: ['Стиль жизни и интересы', 'Таланты и способности', 'Разум и эмоции', 'Общение и социальные сети', 'Медиа и новости',
   'Сторителлинг и публичные выступления', 'Культура питания', 'Путешествия и эмиграция', 'Общество и социальные проблемы', 'Образовательные системы',
   'Карьера, собеседования и бизнес', 'Деньги и потребление', 'Наука и технологии', 'Экология', 'Будущее',
   'Коллокации: make / do / take / have', 'Фразовые глаголы', 'Идиомы на каждый день', 'Словообразование: приставки и суффиксы'] }
};
const caveOf = l => CAVES[l.id] || { topics: l.vocab };

// Cave badge position relative to its camp: clear of the trail and the label.
const CAVE_POS = { a1: [-42, -16], a2: [-18, -42], b1: [-18, -42], b2: [18, -42], c1: [-20, -40], c2: [-36, -28] };
const CHEST_SVG = `<svg class="chest" viewBox="0 0 140 124">
  <ellipse cx="70" cy="114" rx="58" ry="6" fill="rgba(0,0,0,.28)"/>
  <ellipse class="glow" cx="70" cy="50" rx="52" ry="30"/>
  <g class="coins">
   <circle cx="44" cy="56" r="7"/><circle cx="58" cy="52" r="7.5"/><circle cx="84" cy="52" r="7.5"/><circle cx="97" cy="56" r="7"/>
   <circle cx="52" cy="46" r="6"/><circle cx="90" cy="46" r="6"/><circle cx="64" cy="42" r="6"/><circle cx="78" cy="42" r="6"/>
   <path class="jewel" d="M71 26 l8 9 -8 10 -8 -10Z"/><path d="M71 26 l-8 9 h16Z" fill="#C8F1FA" opacity=".8"/>
   <path class="pearls" d="M36 58 q8 -10 18 -6 q10 4 20 -2" fill="none"/>
  </g>
  <g class="body">
   <rect class="wood" x="14" y="58" width="112" height="50" rx="4"/>
   <path class="plank" d="M14 74.5 H126 M14 91.5 H126"/>
   <path class="grain" d="M50 64 q8 -2 16 0 M84 81 q8 2 18 0 M54 98 q10 -2 18 0 M18 82 q6 -2 10 0"/>
   <rect class="iron" x="28" y="58" width="11" height="50"/><rect class="iron" x="101" y="58" width="11" height="50"/>
   <path class="iron" d="M14 98 v6 a4 4 0 0 0 4 4 h10 v-10Z M126 98 v6 a4 4 0 0 1 -4 4 h-10 v-10Z"/>
   <g class="rivet"><circle cx="33.5" cy="65" r="1.8"/><circle cx="33.5" cy="83" r="1.8"/><circle cx="33.5" cy="101" r="1.8"/>
    <circle cx="106.5" cy="65" r="1.8"/><circle cx="106.5" cy="83" r="1.8"/><circle cx="106.5" cy="101" r="1.8"/></g>
   <path class="handle" d="M10 74 a6 6 0 0 0 0 14" fill="none"/><path class="handle" d="M130 74 a6 6 0 0 1 0 14" fill="none"/>
  </g>
  <g class="lid">
   <path class="wood lidwood" d="M12 60 V42 Q12 16 70 16 Q128 16 128 42 V60Z"/>
   <path class="plank" d="M13 44 Q70 26 127 44 M15 30 Q70 14 125 30" fill="none"/>
   <path class="iron" d="M27 60 V27 Q32 24.5 38 23.5 V60Z M113 60 V27 Q108 24.5 102 23.5 V60Z"/>
   <rect class="iron rim" x="10" y="55" width="120" height="7" rx="2"/>
   <g class="rivet"><circle cx="32.5" cy="34" r="1.8"/><circle cx="32.5" cy="48" r="1.8"/><circle cx="107.5" cy="34" r="1.8"/><circle cx="107.5" cy="48" r="1.8"/></g>
  </g>
  <g class="lock"><path d="M60 54 h20 v13 q0 9 -10 13 q-10 -4 -10 -13Z"/><circle class="keyhole" cx="70" cy="63" r="2.6"/><path class="keyhole" d="M68.6 64 h2.8 l1 7 h-4.8Z"/></g>
 </svg>`;
const LANTERN_SVG = `<svg viewBox="0 0 48 64"><path class="lh" d="M16 10 a8 8 0 0 1 16 0" fill="none"/><rect class="lf" x="12" y="12" width="24" height="6" rx="2"/>
  <path class="lg" d="M14 18 h20 l-2 30 h-16Z"/><ellipse class="flame" cx="24" cy="36" rx="5" ry="8"/><rect class="lf" x="12" y="48" width="24" height="6" rx="2"/></svg>`;
// Bigger cave picture for the camp card and the intro.
const CAVE_ICON = `<svg class="cave-pic" viewBox="-24 -20 48 36">
  <path class="cv-rock" d="M-20 13 Q-21 -2 -11 -10 Q-4 -16 4 -14 Q14 -13 18 -4 Q22 4 20 13Z"/>
  <path class="cv-rock2" d="M4 -14 Q14 -13 18 -4 Q22 4 20 13 H11 Q14 0 4 -14Z"/>
  <path class="cv-crack" d="M-14 -3 l4 3 M12 -8 l-3 4" fill="none"/>
  <path class="cv-mouth" d="M-10 13 V4 Q-10 -5 0 -5 Q10 -5 10 4 V13Z"/>
  <path class="cv-glow on" d="M-7 13 V6 Q-7 -1 0 -1 Q7 -1 7 6 V13Z"/>
  <path class="cv-gem" d="M-3 8 l2.5 -3 2.5 3 -2.5 3.5Z"/><circle class="cv-gem" cx="4" cy="10" r="1.6"/><circle class="cv-gem" cx="-6" cy="11" r="1.2"/>
 </svg>`;

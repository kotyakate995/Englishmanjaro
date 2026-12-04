// Full-body mascots. Each one guides its own part of the climb (GUIDE below).
const MASCOTS = {
 surik: { name: 'Сурик', who: 'альпийский сурок', levels: 'A1–A2 · подножие и луга', land: 'по альпийским лугам', svg: `<svg class="mascot" viewBox="0 0 160 160" aria-hidden="true">
  <g class="pack">
   <rect x="94" y="80" width="34" height="48" rx="10" fill="#E0951C"/>
   <path d="M94 90 Q94 78 106 78 H118 Q130 78 130 90 V98 H94Z" fill="#C97F10"/>
   <rect x="108" y="94" width="8" height="8" rx="2" fill="#F6D38A"/>
   <path d="M106 76 Q112 66 118 76" fill="none" stroke="#C97F10" stroke-width="3.5" stroke-linecap="round"/>
   <rect x="104" y="106" width="22" height="16" rx="4" fill="#C97F10"/>
   <path d="M106 110 H124" stroke="#E0951C" stroke-width="1.5" stroke-dasharray="2 2"/>
   <rect x="96" y="126" width="34" height="11" rx="5.5" fill="#7FA8E0"/>
   <path d="M104 126 V137 M122 126 V137" stroke="#5C86C2" stroke-width="2"/>
  </g>
  <path d="M54 146 Q44 100 62 80 Q80 62 98 80 Q116 100 106 146Z" fill="#B98A5E"/>
  <ellipse cx="80" cy="118" rx="16" ry="22" fill="#E6C9A3"/>
  <path d="M68 84 Q70 100 74 122 M96 84 Q93 100 90 122" fill="none" stroke="#C97F10" stroke-width="4.5" stroke-linecap="round"/>
  <path d="M68 110 H76 M88 110 H94" stroke="#C97F10" stroke-width="3" stroke-linecap="round"/>
  <ellipse cx="66" cy="148" rx="12" ry="6" fill="#8E6440"/><ellipse cx="96" cy="148" rx="12" ry="6" fill="#8E6440"/>
  <line x1="52" y1="100" x2="44" y2="14" stroke="#6B5440" stroke-width="3.2" stroke-linecap="round"/>
  <path d="M44 15 Q56 10 70 18 Q57 24 45.5 30Z" fill="#E05A4E"/>
  <path d="M66 94 Q58 86 54 74" fill="none" stroke="#9C7149" stroke-width="10" stroke-linecap="round"/>
  <ellipse cx="51" cy="72" rx="6.5" ry="6" fill="#9C7149"/>
  <path d="M47 70 Q51 67 55 70" fill="none" stroke="#7E5A38" stroke-width="1.4" stroke-linecap="round"/>
  <ellipse cx="96" cy="104" rx="8" ry="6" transform="rotate(30 96 104)" fill="#9C7149"/>
  <circle cx="64" cy="44" r="6" fill="#9C7149"/><circle cx="96" cy="44" r="6" fill="#9C7149"/>
  <ellipse cx="80" cy="60" rx="23" ry="21" fill="#B98A5E"/>
  <ellipse cx="80" cy="69" rx="11" ry="8" fill="#E6C9A3"/>
  <ellipse cx="80" cy="64.5" rx="4" ry="3" fill="#4A3426"/>
  <rect x="77" y="71" width="6" height="5" rx="1" fill="#FFFFFF"/><line x1="80" y1="71" x2="80" y2="76" stroke="#E6C9A3" stroke-width=".8"/>
  <circle cx="71" cy="56" r="3.2" fill="#14233A"/><circle cx="89" cy="56" r="3.2" fill="#14233A"/>
  <circle cx="72" cy="55" r="1.1" fill="#fff"/><circle cx="90" cy="55" r="1.1" fill="#fff"/>
  <circle cx="66" cy="66" r="3" fill="#F2B6A0" opacity=".6"/><circle cx="94" cy="66" r="3" fill="#F2B6A0" opacity=".6"/>
 </svg>` },
 tur: { name: 'Тур', who: 'горный козлик с Кавказа', levels: 'B1–B2 · скалы и ледник', land: 'по скалам и ледникам', svg: `<svg class="mascot" viewBox="0 0 160 160" aria-hidden="true">
  <path d="M14 156 Q24 128 58 130 L104 128 Q138 126 148 156Z" fill="#B9C8D6"/>
  <path d="M30 156 Q40 140 62 140" fill="none" stroke="#9FB1C3" stroke-width="3" stroke-linecap="round"/>
  <path d="M122 90 Q134 78 132 96 Q128 100 122 98Z" fill="#E2D2B6"/>
  <rect x="98" y="106" width="10" height="26" rx="5" fill="#D9C6A5"/><rect x="110" y="104" width="10" height="27" rx="5" fill="#D9C6A5"/>
  <rect x="66" y="106" width="10" height="26" rx="5" fill="#D9C6A5"/><rect x="80" y="108" width="10" height="25" rx="5" fill="#D9C6A5"/>
  <rect x="65" y="127" width="12" height="7" rx="3" fill="#6B5440"/><rect x="79" y="128" width="12" height="7" rx="3" fill="#6B5440"/>
  <rect x="97" y="127" width="12" height="7" rx="3" fill="#6B5440"/><rect x="109" y="126" width="12" height="7" rx="3" fill="#6B5440"/>
  <ellipse cx="96" cy="98" rx="34" ry="21" fill="#EADCC4"/>
  <ellipse cx="96" cy="104" rx="22" ry="11" fill="#F4EBDB"/>
  <path d="M50 70 Q50 92 68 104 L86 100 Q74 86 74 68Z" fill="#EADCC4"/>
  <path d="M84 90 L80 110 Q84 113 89 111 L92 92Z" fill="#C97F10"/>
  <path d="M84 98 L91 99 M82 104 L90 105" stroke="#F2B245" stroke-width="1.6" stroke-linecap="round"/>
  <path d="M48 80 Q64 92 80 82 L84 90 Q64 102 50 89Z" fill="#E0951C"/>
  <path d="M52 84 Q64 92 80 86" fill="none" stroke="#F2B245" stroke-width="1.6" stroke-linecap="round"/>
  <circle cx="82" cy="87" r="4.5" fill="#C97F10"/>
  <path d="M54 46 C46 30 56 16 70 20" fill="none" stroke="#9A7650" stroke-width="7.5" stroke-linecap="round"/>
  <path d="M66 45 C64 30 76 20 88 26" fill="none" stroke="#8A6844" stroke-width="7" stroke-linecap="round"/>
  <path d="M48 34 l4 -2 M58 22 l3 3 M68 32 l4 -2 M78 22 l2 4" stroke="#7A5C3C" stroke-width="1.4" stroke-linecap="round"/>
  <ellipse cx="38" cy="56" rx="11" ry="5" transform="rotate(-20 38 56)" fill="#D9C6A5"/>
  <ellipse cx="82" cy="56" rx="11" ry="5" transform="rotate(20 82 56)" fill="#D9C6A5"/>
  <ellipse cx="38" cy="56" rx="6" ry="2.4" transform="rotate(-20 38 56)" fill="#F2C4B0"/>
  <ellipse cx="82" cy="56" rx="6" ry="2.4" transform="rotate(20 82 56)" fill="#F2C4B0"/>
  <ellipse cx="60" cy="60" rx="19" ry="18" fill="#EADCC4"/>
  <ellipse cx="60" cy="71" rx="11" ry="8" fill="#D9C6A5"/>
  <circle cx="53" cy="58" r="3.4" fill="#14233A"/><circle cx="67" cy="58" r="3.4" fill="#14233A"/>
  <circle cx="54.2" cy="56.8" r="1.1" fill="#fff"/><circle cx="68.2" cy="56.8" r="1.1" fill="#fff"/>
  <ellipse cx="56.5" cy="69.5" rx="1.6" ry="1.2" fill="#7A6048"/><ellipse cx="63.5" cy="69.5" rx="1.6" ry="1.2" fill="#7A6048"/>
  <path d="M56 74 q4 3 8 0" fill="none" stroke="#7A6048" stroke-width="1.6" stroke-linecap="round"/>
  <path d="M56 78 Q60 92 64 78Z" fill="#D9C6A5"/>
  <circle cx="46" cy="66" r="3.2" fill="#F2B6A0" opacity=".6"/><circle cx="74" cy="66" r="3.2" fill="#F2B6A0" opacity=".6"/>
 </svg>` },
 irbis: { name: 'Ирбис', who: 'снежный барс', levels: 'C1–C2 · штурм вершины', land: 'к самой вершине', svg: `<svg class="mascot" viewBox="0 0 160 160" aria-hidden="true">
  <g stroke="#8D99A8" stroke-width="1.2" stroke-linejoin="round">
   <path d="M104 138 C150 140 156 96 130 88 C120 85 116 94 124 98 C136 104 132 126 104 124Z" fill="#DDE3E9"/>
   <ellipse cx="84" cy="112" rx="32" ry="32" fill="#E9EDF1"/>
  </g>
  <circle cx="134" cy="102" r="3" fill="none" stroke="#7D8794" stroke-width="2.2"/><circle cx="138" cy="118" r="3" fill="none" stroke="#7D8794" stroke-width="2.2"/><circle cx="124" cy="130" r="3" fill="none" stroke="#7D8794" stroke-width="2.2"/>
  <ellipse cx="84" cy="122" rx="19" ry="21" fill="#FFFFFF"/>
  <circle cx="60" cy="104" r="3" fill="none" stroke="#7D8794" stroke-width="2.2"/><circle cx="108" cy="102" r="3" fill="none" stroke="#7D8794" stroke-width="2.2"/><circle cx="104" cy="120" r="3" fill="none" stroke="#7D8794" stroke-width="2.2"/><circle cx="62" cy="122" r="3" fill="none" stroke="#7D8794" stroke-width="2.2"/>
  <ellipse cx="70" cy="144" rx="12" ry="8" fill="#FFFFFF" stroke="#8D99A8" stroke-width="1.2"/><ellipse cx="98" cy="144" rx="12" ry="8" fill="#FFFFFF" stroke="#8D99A8" stroke-width="1.2"/>
  <path d="M66 144 v4 M70 144 v5 M74 144 v4 M94 144 v4 M98 144 v5 M102 144 v4" stroke="#C9D1DA" stroke-width="1.5" stroke-linecap="round"/>
  <path d="M62 86 Q84 98 106 86 L108 94 Q84 108 60 94Z" fill="#7FA8E0" stroke="#4F78B0" stroke-width="1" stroke-linejoin="round"/>
  <g stroke="#8D99A8" stroke-width="1.2">
   <circle cx="62" cy="42" r="10" fill="#E9EDF1"/><circle cx="106" cy="42" r="10" fill="#E9EDF1"/>
   <circle cx="84" cy="64" r="29" fill="#E9EDF1"/>
  </g>
  <circle cx="62" cy="42" r="5" fill="#F2C4C4"/><circle cx="106" cy="42" r="5" fill="#F2C4C4"/>
  <circle cx="66" cy="50" r="2.6" fill="none" stroke="#7D8794" stroke-width="2"/><circle cx="102" cy="50" r="2.6" fill="none" stroke="#7D8794" stroke-width="2"/><circle cx="84" cy="42" r="2.6" fill="none" stroke="#7D8794" stroke-width="2"/>
  <ellipse cx="84" cy="76" rx="13" ry="10" fill="#FFFFFF"/>
  <ellipse cx="73" cy="64" rx="4.2" ry="5" fill="#3C6E8F"/><ellipse cx="95" cy="64" rx="4.2" ry="5" fill="#3C6E8F"/>
  <circle cx="74.4" cy="62.4" r="1.4" fill="#fff"/><circle cx="96.4" cy="62.4" r="1.4" fill="#fff"/>
  <path d="M80 72 h8 l-4 4Z" fill="#E59A9A"/>
  <path d="M84 76 q-3 5 -7 3 M84 76 q3 5 7 3" fill="none" stroke="#7D8794" stroke-width="1.6" stroke-linecap="round"/>
  <circle cx="66" cy="74" r="3.2" fill="#F2C4C4" opacity=".7"/><circle cx="102" cy="74" r="3.2" fill="#F2C4C4" opacity=".7"/>
 </svg>` }
};
// Who guides which camp: Сурик at the foot, Тур on the rocks, Ирбис at the top.
const GUIDE = { a1: 'surik', a2: 'surik', b1: 'tur', b2: 'tur', c1: 'irbis', c2: 'irbis' };
const guide = l => MASCOTS[GUIDE[l.id]];

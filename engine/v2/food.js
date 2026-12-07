// Flat illustrated food for FORGE food videos (SVG strings, centred at 0,0, ~200px wide at s=1)
const FOOD={
 burger:()=>`<ellipse cx="0" cy="62" rx="118" ry="14" fill="#000" opacity=".35"/>
  <path d="M-110,40 Q-110,62 -90,62 L90,62 Q110,62 110,40 Z" fill="#d9903f"/>
  <rect x="-116" y="14" width="232" height="26" rx="12" fill="#5a2d17"/>
  <path d="M-120,10 L120,10 L104,24 L80,12 L56,26 L30,12 L6,26 L-20,12 L-44,26 L-68,12 L-92,26 Z" fill="#f2c230"/>
  <path d="M-118,4 Q-80,-12 -40,2 Q0,-14 40,2 Q80,-12 118,4 L118,10 L-118,10 Z" fill="#4caf50"/>
  <path d="M-112,0 Q-112,-86 0,-86 Q112,-86 112,0 Z" fill="#e3a24f"/>
  <g fill="#fff3d6"><ellipse cx="-40" cy="-56" rx="6" ry="3"/><ellipse cx="10" cy="-66" rx="6" ry="3"/><ellipse cx="50" cy="-46" rx="6" ry="3"/><ellipse cx="-10" cy="-40" rx="6" ry="3"/></g>`,
 fries:()=>`<ellipse cx="0" cy="70" rx="70" ry="10" fill="#000" opacity=".35"/>
  <g fill="#f6c945" stroke="#d9a51e" stroke-width="2">${[-44,-26,-8,10,28,44].map((x,i)=>`<rect x="${x-7}" y="${-70-(i%3)*14}" width="14" height="90" rx="4" transform="rotate(${(i-2.5)*4} ${x} 0)"/>`).join('')}</g>
  <path d="M-60,-10 L60,-10 L48,70 L-48,70 Z" fill="#FF6A1A"/><rect x="-36" y="18" width="72" height="8" rx="4" fill="#000" opacity=".25"/>`,
 plate:()=>`<ellipse cx="0" cy="16" rx="300" ry="84" fill="#000" opacity=".4"/><ellipse cx="0" cy="0" rx="300" ry="84" fill="#e8e8e8"/><ellipse cx="0" cy="0" rx="250" ry="66" fill="#f7f7f7"/>`,
 chicken:()=>`<path d="M-90,-6 Q-80,-52 0,-50 Q86,-46 94,-6 Q96,30 0,30 Q-96,30 -90,-6 Z" fill="#c98a4b"/>
  <g stroke="#7a4a1f" stroke-width="7" stroke-linecap="round" opacity=".8"><path d="M-50,-34 L-20,14"/><path d="M-10,-40 L20,14"/><path d="M30,-38 L60,8"/></g>`,
 potato:()=>`<ellipse cx="0" cy="0" rx="30" ry="24" fill="#e6b85c"/><ellipse cx="-8" cy="-8" rx="10" ry="6" fill="#f6d68a"/><circle cx="12" cy="6" r="3" fill="#a3762c"/>`,
 leaf:()=>`<path d="M-40,10 Q-30,-40 30,-30 Q50,0 10,24 Q-20,34 -40,10 Z" fill="#5cb85c"/><path d="M-34,12 Q0,-6 26,-24" stroke="#3d8b3d" stroke-width="3" fill="none"/>`,
 tomato:()=>`<circle r="18" fill="#e53935"/><circle cx="-5" cy="-6" r="5" fill="#ff8a80"/>`,
 berry:()=>`<circle r="13" fill="#5e35b1"/><circle cx="-4" cy="-4" r="4" fill="#9575cd"/>`,
 straw:()=>`<path d="M0,-18 Q20,-14 16,6 Q8,22 0,24 Q-8,22 -16,6 Q-20,-14 0,-18 Z" fill="#e53935"/><path d="M-10,-18 L0,-26 L10,-18 Z" fill="#4caf50"/>`,
};
Object.assign(FOOD,{
 rice:()=>`<ellipse cx="0" cy="10" rx="70" ry="22" fill="#000" opacity=".3"/><path d="M-62,0 Q-50,-48 0,-50 Q50,-48 62,0 Z" fill="#fafafa"/><g fill="#e4e4e4">${[[-30,-20],[-6,-34],[18,-22],[34,-8],[-40,-6],[4,-12]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="6" ry="3"/>`).join('')}</g>`,
 egg:()=>`<ellipse cx="0" cy="0" rx="46" ry="34" fill="#fff"/><circle cx="6" cy="-2" r="17" fill="#ffb300"/><circle cx="1" cy="-7" r="5" fill="#ffe082"/>`,
 oats:()=>`<path d="M-70,-10 L70,-10 Q66,50 0,54 Q-66,50 -70,-10 Z" fill="#FF6A1A"/><ellipse cx="0" cy="-10" rx="70" ry="16" fill="#e8d3a3"/><g fill="#c9a96a">${[-40,-18,6,30].map(x=>`<ellipse cx="${x}" cy="-12" rx="8" ry="4"/>`).join('')}</g>`,
 yogurt:()=>`<path d="M-54,-40 L54,-40 L44,50 L-44,50 Z" fill="#f5f5f5" stroke="#cfcfcf" stroke-width="3"/><rect x="-58" y="-52" width="116" height="16" rx="6" fill="#FF6A1A"/><text x="0" y="16" text-anchor="middle" font-family="I" font-weight="800" font-size="22" fill="#555">GREEK</text>`,
 popcorn:()=>`<g fill="#fff8dc" stroke="#e6d49a" stroke-width="2">${[[-34,-50],[-6,-62],[22,-52],[-20,-36],[10,-40],[36,-34]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="16"/>`).join('')}</g><path d="M-52,-30 L52,-30 L40,60 L-40,60 Z" fill="#fff"/><g fill="#FF6A1A"><path d="M-30,-30 L-18,-30 L-14,60 L-26,60 Z"/><path d="M6,-30 L18,-30 L16,60 L4,60 Z"/></g>`,
 watermelon:()=>`<path d="M-80,-10 A80,80 0 0 0 80,-10 Z" fill="#43a047"/><path d="M-70,-10 A70,70 0 0 0 70,-10 Z" fill="#fff59d"/><path d="M-64,-10 A64,64 0 0 0 64,-10 Z" fill="#ef5350"/><g fill="#222">${[[-30,10],[0,24],[28,10],[-12,36],[14,38]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="3" ry="5"/>`).join('')}</g>`,
 pizza:()=>`<path d="M0,70 L-60,-50 Q0,-74 60,-50 Z" fill="#ffca28"/><path d="M-60,-50 Q0,-74 60,-50 L56,-40 Q0,-62 -56,-40 Z" fill="#d18b3d"/><g fill="#c62828"><circle cx="-10" cy="-20" r="11"/><circle cx="18" cy="0" r="10"/><circle cx="-4" cy="26" r="9"/></g>`,
 donut:()=>`<circle r="60" fill="#d9903f"/><path d="M-56,-10 Q-50,-56 0,-58 Q52,-56 58,-6 Q40,20 0,12 Q-40,22 -56,-10 Z" fill="#f48fb1"/><circle r="20" fill="#050505"/><g stroke-width="5" stroke-linecap="round">${[[-36,-30,'#fff'],[30,-36,'#ffeb3b'],[40,-6,'#4fc3f7'],[-20,-44,'#81c784']].map(([x,y,c])=>`<path d="M${x},${y} l8,4" stroke="${c}"/>`).join('')}</g>`,
 latte:()=>`<path d="M-44,-60 L44,-60 L36,64 L-36,64 Z" fill="#f5f5f5"/><rect x="-48" y="-72" width="96" height="16" rx="6" fill="#4e342e"/><rect x="-41" y="-20" width="82" height="34" fill="#FF6A1A"/><path d="M-4,-72 L10,-100" stroke="#ddd" stroke-width="6"/>`,
 oil:()=>`<path d="M-26,-40 L26,-40 L34,70 L-34,70 Z" fill="#fdd835" opacity=".9"/><rect x="-12" y="-70" width="24" height="32" fill="#c0ca33"/><rect x="-16" y="-84" width="32" height="16" rx="4" fill="#33691e"/><rect x="-30" y="10" width="60" height="30" fill="#fff" opacity=".8"/><text x="0" y="32" text-anchor="middle" font-family="I" font-weight="800" font-size="16" fill="#555">OIL</text>`,
 sauce:()=>`<path d="M-30,-30 Q-34,70 0,72 Q34,70 30,-30 Z" fill="#e53935"/><rect x="-16" y="-60" width="32" height="32" rx="6" fill="#fafafa"/><path d="M-6,-60 L0,-80 L6,-60 Z" fill="#fafafa"/>`,
 nuts:()=>`<ellipse cx="0" cy="20" rx="70" ry="18" fill="#000" opacity=".3"/><g fill="#a1673a" stroke="#6d4322" stroke-width="2">${[[-40,0],[-14,-10],[12,2],[38,-6],[-24,14],[2,16],[28,14]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="16" ry="11"/>`).join('')}</g>`,
 choc:()=>`<rect x="-70" y="-36" width="140" height="72" rx="8" fill="#5d4037"/><g fill="#6d4c41">${[-52,-18,16,50].map(x=>[-20,12].map(y=>`<rect x="${x-14}" y="${y-12}" width="28" height="24" rx="3"/>`).join('')).join('')}</g><rect x="20" y="-40" width="56" height="80" fill="#FF6A1A"/>`,
 banana:()=>`<path d="M-70,-30 Q-60,50 60,40 Q76,36 70,24 Q-20,34 -50,-40 Z" fill="#fdd835" stroke="#c6a700" stroke-width="3"/><path d="M-70,-30 L-58,-44" stroke="#5d4037" stroke-width="6"/>`,
 shake:()=>`<path d="M-40,-60 L40,-60 L32,70 L-32,70 Z" fill="#d7ccc8"/><rect x="-44" y="-74" width="88" height="18" rx="6" fill="#222"/><rect x="-36" y="-10" width="72" height="30" fill="#FF6A1A"/>`,
 salmon:()=>`<path d="M-90,0 Q-70,-44 0,-40 Q80,-36 96,0 Q80,34 0,36 Q-70,40 -90,0 Z" fill="#ff8a65"/><g stroke="#fff" stroke-width="4" opacity=".7" fill="none"><path d="M-50,-30 Q-40,0 -50,30"/><path d="M-14,-36 Q-4,0 -14,34"/><path d="M24,-34 Q34,0 24,32"/></g>`,
 avocado:()=>`<path d="M0,-70 Q40,-60 46,10 Q48,66 0,68 Q-48,66 -46,10 Q-40,-60 0,-70 Z" fill="#7cb342"/><path d="M0,-58 Q32,-50 36,10 Q38,56 0,58 Q-38,56 -36,10 Q-32,-50 0,-58 Z" fill="#dce775"/><circle cx="0" cy="20" r="20" fill="#795548"/>`,
 bread:()=>`<path d="M-60,60 L-60,-20 Q-76,-30 -66,-52 Q-40,-76 0,-74 Q40,-76 66,-52 Q76,-30 60,-20 L60,60 Z" fill="#d7a35f"/><path d="M-48,52 L-48,-18 Q-60,-28 -52,-44 Q-30,-62 0,-62 Q30,-62 52,-44 Q60,-28 48,-18 L48,52 Z" fill="#fbe3b5"/>`,
 soda:()=>`<rect x="-34" y="-70" width="68" height="140" rx="12" fill="#e53935"/><rect x="-34" y="-70" width="68" height="14" rx="6" fill="#bdbdbd"/><rect x="-34" y="-10" width="68" height="30" fill="#fff" opacity=".85"/>`,
 water:()=>`<rect x="-30" y="-66" width="60" height="136" rx="16" fill="#81d4fa" opacity=".55" stroke="#4fc3f7" stroke-width="3"/><rect x="-14" y="-84" width="28" height="20" rx="4" fill="#0288d1"/>`,
});

Object.assign(FOOD,{
 croissant:()=>`<ellipse cx="0" cy="44" rx="120" ry="12" fill="#000" opacity=".35"/>
  <path d="M-118,22 Q-130,-6 -96,-18 Q-60,-62 0,-66 Q60,-62 96,-18 Q130,-6 118,22 Q90,30 70,10 Q40,34 0,34 Q-40,34 -70,10 Q-90,30 -118,22 Z" fill="#d98e3a"/>
  <g stroke="#9c5a1c" stroke-width="6" fill="none" stroke-linecap="round" opacity=".75"><path d="M-62,-40 Q-50,-6 -40,26"/><path d="M-20,-60 Q-12,-14 -8,32"/><path d="M20,-60 Q12,-14 8,32"/><path d="M62,-40 Q50,-6 40,26"/></g>
  <path d="M-60,-48 Q0,-70 60,-48" stroke="#f2c27a" stroke-width="8" fill="none" stroke-linecap="round" opacity=".8"/>`,
 juice:()=>`<ellipse cx="0" cy="74" rx="54" ry="9" fill="#000" opacity=".35"/>
  <path d="M-48,-76 L48,-76 L38,72 L-38,72 Z" fill="#ffffff" opacity=".18"/>
  <path d="M-44,-46 L44,-46 L37,68 L-37,68 Z" fill="#FFA726"/><path d="M-44,-46 L44,-46 L43,-34 L-43,-34 Z" fill="#FFCC80"/>
  <circle cx="40" cy="-70" r="26" fill="#FB8C00"/><circle cx="40" cy="-70" r="19" fill="#FFB74D"/><g stroke="#FB8C00" stroke-width="3"><path d="M40,-89 L40,-51"/><path d="M21,-70 L59,-70"/></g>`,
});

Object.assign(FOOD,{
 wrap:()=>`<ellipse cx="0" cy="58" rx="130" ry="12" fill="#000" opacity=".35"/>
  <path d="M-120,40 L-70,-50 Q-40,-66 -10,-50 L-60,40 Z" fill="#e8c48a" stroke="#c9a064" stroke-width="3"/>
  <ellipse cx="-40" cy="-46" rx="30" ry="14" fill="#f3d9a8" transform="rotate(25 -40 -46)"/>
  <ellipse cx="-38" cy="-46" rx="20" ry="8" fill="#c98a4b" transform="rotate(25 -38 -46)"/><circle cx="-48" cy="-50" r="5" fill="#e53935"/><circle cx="-30" cy="-42" r="4" fill="#fafafa"/>
  <path d="M0,40 L50,-50 Q80,-66 110,-50 L60,40 Z" fill="#e8c48a" stroke="#c9a064" stroke-width="3"/>
  <ellipse cx="80" cy="-46" rx="30" ry="14" fill="#f3d9a8" transform="rotate(25 80 -46)"/>
  <ellipse cx="82" cy="-46" rx="20" ry="8" fill="#c98a4b" transform="rotate(25 82 -46)"/><circle cx="72" cy="-50" r="5" fill="#e53935"/><circle cx="90" cy="-42" r="4" fill="#fafafa"/>
  <g fill="#c9a064" opacity=".7"><circle cx="-80" cy="10" r="4"/><circle cx="30" cy="0" r="4"/><circle cx="40" cy="24" r="3"/></g>`,
 tortilla:()=>`<ellipse cx="0" cy="18" rx="120" ry="30" fill="#000" opacity=".3"/><ellipse cx="0" cy="0" rx="120" ry="34" fill="#e8c48a" stroke="#c9a064" stroke-width="3"/><g fill="#c9a064" opacity=".7"><circle cx="-50" cy="-6" r="5"/><circle cx="20" cy="8" r="4"/><circle cx="60" cy="-10" r="5"/><circle cx="-10" cy="-16" r="3"/></g>`,
 cheese:()=>`<ellipse cx="0" cy="36" rx="70" ry="10" fill="#000" opacity=".3"/><circle cx="-26" cy="4" r="32" fill="#fafafa" stroke="#e0e0e0" stroke-width="3"/><circle cx="26" cy="10" r="28" fill="#f5f5f5" stroke="#e0e0e0" stroke-width="3"/><ellipse cx="-34" cy="-6" rx="10" ry="6" fill="#fff"/>`,
dressing:()=>`<ellipse cx="0" cy="44" rx="70" ry="10" fill="#000" opacity=".3"/><path d="M-60,-10 L60,-10 L48,40 L-48,40 Z" fill="#e8e8e8" stroke="#bdbdbd" stroke-width="3"/><ellipse cx="0" cy="-10" rx="60" ry="14" fill="#f3e6c4"/><path d="M-30,-14 Q-10,-24 10,-14 Q24,-8 36,-14" stroke="#e0cf9e" stroke-width="4" fill="none"/><path d="M30,-20 Q60,-70 40,-90" stroke="#bbb" stroke-width="6" fill="none" stroke-linecap="round"/>`,
 croutons:()=>`<ellipse cx="0" cy="30" rx="72" ry="12" fill="#000" opacity=".3"/><g stroke="#9c6a2f" stroke-width="3">${[[-44,0,-8],[-8,-14,12],[28,-2,-14],[-24,16,20],[14,18,6],[46,16,-4]].map(([x,y,r])=>`<rect x="${x-14}" y="${y-14}" width="28" height="28" rx="5" fill="#d9a55a" transform="rotate(${r} ${x} ${y})"/>`).join('')}</g>`,
 pbjar:()=>`<ellipse cx="0" cy="76" rx="70" ry="12" fill="#000" opacity=".35"/><rect x="-56" y="-50" width="112" height="124" rx="22" fill="#b07a3e"/><rect x="-50" y="-44" width="30" height="110" rx="12" fill="#c98f4f" opacity=".6"/><rect x="-62" y="-80" width="124" height="34" rx="10" fill="#e0e0e0"/><rect x="-56" y="-6" width="112" height="44" fill="#FF6A1A"/><text x="0" y="24" text-anchor="middle" font-family="I" font-weight="800" font-size="22" fill="#fff">PEANUT</text>`,
 beer:()=>`<ellipse cx="0" cy="76" rx="46" ry="9" fill="#000" opacity=".35"/><path d="M-40,-62 L40,-62 L32,72 L-32,72 Z" fill="#f2a71b"/><path d="M-36,-30 L36,-30 L31,60 L-31,60 Z" fill="#f7b928" opacity=".7"/><g fill="#ffe08a" opacity=".8"><circle cx="-14" cy="20" r="4"/><circle cx="8" cy="0" r="3"/><circle cx="14" cy="36" r="4"/><circle cx="-6" cy="48" r="3"/></g><path d="M-44,-58 Q-46,-84 -24,-82 Q-14,-98 4,-88 Q22,-100 34,-84 Q50,-84 44,-58 Z" fill="#fffaf0"/><rect x="-24" y="-40" width="8" height="90" rx="4" fill="#fff" opacity=".35"/>`,
 cottage:()=>`<ellipse cx="0" cy="52" rx="70" ry="10" fill="#000" opacity=".3"/><path d="M-64,-10 L64,-10 L54,48 L-54,48 Z" fill="#e3f2fd" stroke="#90caf9" stroke-width="3"/><rect x="-54" y="8" width="108" height="20" fill="#2BD46B" opacity=".8"/><g fill="#fffdf5" stroke="#e8e2cf" stroke-width="2">${[[-40,-14],[-18,-22],[6,-16],[28,-22],[46,-12],[-28,-6],[18,-6]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="11"/>`).join('')}</g>`,
 honey:()=>`<ellipse cx="0" cy="70" rx="62" ry="11" fill="#000" opacity=".35"/><path d="M-50,-40 Q-60,0 -50,64 L50,64 Q60,0 50,-40 Z" fill="#f2a51a"/><path d="M-42,-30 Q-50,0 -42,56" stroke="#ffd36b" stroke-width="10" fill="none" opacity=".6" stroke-linecap="round"/><rect x="-46" y="-62" width="92" height="26" rx="8" fill="#e0e0e0"/><rect x="-50" y="2" width="100" height="36" fill="#FF6A1A"/><text x="0" y="28" text-anchor="middle" font-family="I" font-weight="800" font-size="22" fill="#fff">HONEY</text>`,
 chips:()=>`<ellipse cx="0" cy="52" rx="82" ry="12" fill="#000" opacity=".35"/><g fill="#f4c542" stroke="#d99a1e" stroke-width="3">${[[-40,-10,-20],[-8,-24,10],[26,-12,25],[-22,6,-5],[12,2,15],[40,8,-15]].map(([x,y,r])=>`<path d="M${x-26},${y} Q${x-12},${y-20} ${x},${y-8} Q${x+12},${y-22} ${x+26},${y} Q${x+12},${y+14} ${x},${y+6} Q${x-12},${y+16} ${x-26},${y} Z" transform="rotate(${r} ${x} ${y})"/>`).join('')}</g><path d="M-80,10 L80,10 Q74,52 0,54 Q-74,52 -80,10 Z" fill="#FF6A1A"/><rect x="-80" y="8" width="160" height="8" rx="4" fill="#c4500f"/>`,
 broccoli:()=>`<rect x="-9" y="0" width="18" height="34" rx="6" fill="#7cb342"/><g fill="#2e7d32"><circle cx="-20" cy="-8" r="18"/><circle cx="0" cy="-20" r="20"/><circle cx="20" cy="-8" r="18"/><circle cx="0" cy="-2" r="16"/></g><g fill="#43a047"><circle cx="-14" cy="-14" r="6"/><circle cx="6" cy="-26" r="6"/><circle cx="18" cy="-12" r="5"/></g>`,
 none:()=>'',
});

Object.assign(FOOD,{
 wedge:()=>`<ellipse cx="0" cy="50" rx="100" ry="12" fill="#000" opacity=".35"/><path d="M-90,40 L-90,-10 L90,-50 L90,40 Z" fill="#f2b632"/><path d="M-90,-10 L90,-50 L60,-62 L-90,-24 Z" fill="#ffd25e"/><g fill="#d99a1e" opacity=".8"><circle cx="-40" cy="12" r="10"/><circle cx="20" cy="-2" r="8"/><circle cx="50" cy="22" r="12"/><circle cx="-10" cy="28" r="6"/></g>`,
 parm:()=>`<ellipse cx="0" cy="44" rx="80" ry="10" fill="#000" opacity=".35"/><path d="M-70,34 L-70,-4 L70,-34 L70,34 Z" fill="#f3e3a6"/><path d="M-70,-4 L70,-34 L50,-44 L-70,-16 Z" fill="#fff3c4"/><rect x="60" y="-34" width="10" height="68" fill="#d4b25e"/><g fill="#e2cf86"><circle cx="-30" cy="14" r="3"/><circle cx="10" cy="4" r="3"/><circle cx="34" cy="18" r="3"/></g>`,
 tuna:()=>`<ellipse cx="0" cy="48" rx="86" ry="12" fill="#000" opacity=".35"/><rect x="-78" y="-30" width="156" height="72" rx="10" fill="#b0bec5"/><rect x="-78" y="-6" width="156" height="30" fill="#0277bd"/><ellipse cx="0" cy="-30" rx="78" ry="18" fill="#cfd8dc"/><ellipse cx="0" cy="-30" rx="64" ry="12" fill="#f0c9a8"/><g stroke="#d9a07a" stroke-width="3" opacity=".8"><path d="M-40,-32 L-20,-26"/><path d="M0,-36 L22,-28"/><path d="M30,-30 L48,-26"/></g><text x="0" y="16" text-anchor="middle" font-family="I" font-weight="800" font-size="20" fill="#fff">TUNA</text>`,
 pasta:()=>`<ellipse cx="0" cy="26" rx="110" ry="20" fill="#000" opacity=".35"/><ellipse cx="0" cy="10" rx="104" ry="30" fill="#f2f2f2"/><g fill="none" stroke="#f3cf6b" stroke-width="7" stroke-linecap="round">${[[-56,0,40],[-30,-10,46],[0,-6,50],[28,-12,44],[54,0,36],[-14,6,52],[16,4,48]].map(([x,y,r])=>`<path d="M${x-r/2},${y} q${r/4},-${r/2} ${r/2},0 t${r/2},0"/>`).join('')}</g><g fill="none" stroke="#e7b94a" stroke-width="5" stroke-linecap="round" opacity=".9"><path d="M-70,-6 Q-30,-30 10,-14 Q50,2 80,-16"/><path d="M-60,10 Q-20,-12 20,4 Q50,16 70,0"/></g>`,
});

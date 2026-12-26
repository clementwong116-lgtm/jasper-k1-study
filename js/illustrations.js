// Subject-specific animated SVG illustrations for K1 learners
// Each illustration performs an action logically tied to its subject.

function wrap(inner, cls = 'svg-illus') {
  return `<svg class="${cls}" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><g filter="url(#k1Shadow)">${inner}</g></svg>`;
}

const SVGS = {
  apple: () =>
    wrap(`
      <path d="M60 32 C60 20, 68 15, 72 16" stroke="#7F4F24" stroke-width="5" stroke-linecap="round" fill="none"/>
      <path class="a-breeze" d="M62 26 C74 14, 90 18, 84 30 C76 34, 66 32, 62 26 Z" fill="#52B788" stroke="#368F66" stroke-width="2"/>
      <path d="M60 34 C40 28, 22 44, 24 68 C26 92, 44 104, 60 98 C76 104, 94 92, 96 68 C98 44, 80 28, 60 34 Z" fill="url(#gradApple)" stroke="#B81D43" stroke-width="3"/>
      <path class="a-sheen" d="M36 48 Q42 38, 52 40" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" fill="none" opacity="0.8"/>
      <circle class="a-twinkle-1" cx="84" cy="40" r="3" fill="#FFD166"/>
    `),

  boy: () =>
    wrap(`
      <g class="a-wave">
        <path d="M84 72 L102 48" stroke="#FFD6BA" stroke-width="11" stroke-linecap="round"/>
        <circle cx="104" cy="45" r="7" fill="#FFD6BA"/>
      </g>
      <path d="M36 72 L24 92" stroke="#FFD6BA" stroke-width="10" stroke-linecap="round"/>
      <rect x="40" y="68" width="40" height="34" rx="12" fill="#4CC9F0" stroke="#2A9DC2" stroke-width="3"/>
      <circle cx="60" cy="44" r="24" fill="url(#gradSkin)" stroke="#E0A988" stroke-width="2.5"/>
      <path d="M36 38 C36 18, 84 18, 84 38 C76 28, 44 28, 36 38 Z" fill="#5E3A24"/>
      <g class="a-blink">
        <circle cx="51" cy="44" r="3.2" fill="#2D3142"/>
        <circle cx="69" cy="44" r="3.2" fill="#2D3142"/>
      </g>
      <circle cx="44" cy="50" r="3.5" fill="#FF9EBB" opacity="0.6"/>
      <circle cx="76" cy="50" r="3.5" fill="#FF9EBB" opacity="0.6"/>
      <path d="M52 54 Q60 61 68 54" stroke="#2D3142" stroke-width="2.8" stroke-linecap="round" fill="none"/>
    `),

  girl: () =>
    wrap(`
      <g class="a-wave-r">
        <path d="M36 72 L18 48" stroke="#FFD6BA" stroke-width="11" stroke-linecap="round"/>
        <circle cx="16" cy="45" r="7" fill="#FFD6BA"/>
      </g>
      <path d="M84 72 L96 92" stroke="#FFD6BA" stroke-width="10" stroke-linecap="round"/>
      <path d="M38 68 L82 68 L88 104 L32 104 Z" rx="10" fill="#FF6B9D" stroke="#D64173" stroke-width="3"/>
      <circle cx="32" cy="36" r="10" fill="#5E3A24"/>
      <circle cx="88" cy="36" r="10" fill="#5E3A24"/>
      <circle cx="60" cy="44" r="24" fill="url(#gradSkin)" stroke="#E0A988" stroke-width="2.5"/>
      <path d="M36 38 C38 18, 82 18, 84 38 C74 30, 46 30, 36 38 Z" fill="#5E3A24"/>
      <g class="a-blink">
        <circle cx="51" cy="44" r="3.2" fill="#2D3142"/>
        <circle cx="69" cy="44" r="3.2" fill="#2D3142"/>
      </g>
      <circle cx="44" cy="50" r="3.5" fill="#FF9EBB" opacity="0.65"/>
      <circle cx="76" cy="50" r="3.5" fill="#FF9EBB" opacity="0.65"/>
      <path d="M52 54 Q60 61 68 54" stroke="#2D3142" stroke-width="2.8" stroke-linecap="round" fill="none"/>
    `),

  person: () =>
    wrap(`
      <g class="a-wave">
        <path d="M78 68 L98 44" stroke="#FFD6BA" stroke-width="10" stroke-linecap="round"/>
        <circle cx="100" cy="42" r="6.5" fill="#FFD6BA"/>
      </g>
      <path d="M42 68 L26 88" stroke="#FFD6BA" stroke-width="10" stroke-linecap="round"/>
      <rect x="46" y="90" width="11" height="20" rx="5" fill="#4A4E69"/>
      <rect x="63" y="90" width="11" height="20" rx="5" fill="#4A4E69"/>
      <rect x="40" y="60" width="40" height="34" rx="12" fill="#52B788" stroke="#368F66" stroke-width="3"/>
      <circle cx="60" cy="36" r="20" fill="#FFD6BA" stroke="#E0A988" stroke-width="2.5"/>
      <path d="M40 32 C42 15, 78 15, 80 32 C72 24, 48 24, 40 32 Z" fill="#3D2B1F"/>
      <g class="a-blink">
        <circle cx="52" cy="36" r="2.8" fill="#2D3142"/>
        <circle cx="68" cy="36" r="2.8" fill="#2D3142"/>
      </g>
      <path d="M53 45 Q60 51 67 45" stroke="#2D3142" stroke-width="2.5" stroke-linecap="round" fill="none"/>
    `),

  cat: () =>
    wrap(`
      <path class="a-tail-swish" d="M84 86 Q108 76 102 54" stroke="#FF9F1C" stroke-width="9" stroke-linecap="round" fill="none"/>
      <ellipse cx="60" cy="82" rx="26" ry="22" fill="#FFB347" stroke="#D97D00" stroke-width="3"/>
      <ellipse cx="60" cy="84" rx="14" ry="15" fill="#FFF3E0"/>
      <polygon points="36,36 42,16 54,30" fill="#FFB347" stroke="#D97D00" stroke-width="3" stroke-linejoin="round"/>
      <polygon points="84,36 78,16 66,30" fill="#FFB347" stroke="#D97D00" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="60" cy="46" r="24" fill="#FFB347" stroke="#D97D00" stroke-width="3"/>
      <g class="a-blink">
        <circle cx="50" cy="44" r="3.4" fill="#2D3142"/>
        <circle cx="70" cy="44" r="3.4" fill="#2D3142"/>
      </g>
      <polygon points="57,50 63,50 60,54" fill="#FF6B9D"/>
      <path d="M53 56 Q60 61 60 54 Q60 61 67 56" stroke="#2D3142" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      <line x1="28" y1="48" x2="42" y2="50" stroke="#7F4F24" stroke-width="2"/>
      <line x1="28" y1="55" x2="42" y2="54" stroke="#7F4F24" stroke-width="2"/>
      <line x1="92" y1="48" x2="78" y2="50" stroke="#7F4F24" stroke-width="2"/>
      <line x1="92" y1="55" x2="78" y2="54" stroke="#7F4F24" stroke-width="2"/>
    `),

  dog: () =>
    wrap(`
      <path class="a-tail-wag" d="M84 82 Q108 64 104 46" stroke="#DDA15E" stroke-width="10" stroke-linecap="round" fill="none"/>
      <ellipse cx="60" cy="82" rx="26" ry="22" fill="#F4A261" stroke="#C77634" stroke-width="3"/>
      <rect x="44" y="62" width="32" height="7" rx="3" fill="#EF476F"/>
      <ellipse class="a-ear" cx="35" cy="48" rx="9" ry="18" fill="#BC6C25" stroke="#8C4A15" stroke-width="2.5"/>
      <ellipse class="a-ear" cx="85" cy="48" rx="9" ry="18" fill="#BC6C25" stroke="#8C4A15" stroke-width="2.5"/>
      <circle cx="60" cy="44" r="24" fill="#F4A261" stroke="#C77634" stroke-width="3"/>
      <ellipse cx="60" cy="52" rx="12" ry="9" fill="#FFF3E0"/>
      <g class="a-blink">
        <circle cx="50" cy="40" r="3.4" fill="#2D3142"/>
        <circle cx="70" cy="40" r="3.4" fill="#2D3142"/>
      </g>
      <ellipse cx="60" cy="48" rx="4.5" ry="3.5" fill="#2D3142"/>
      <ellipse class="a-speak" cx="60" cy="57" rx="4" ry="5" fill="#FF6B9D"/>
    `),

  egg: () =>
    wrap(`
      <g class="a-peek">
        <circle cx="60" cy="36" r="16" fill="#FFD166" stroke="#D97D00" stroke-width="2.5"/>
        <circle cx="54" cy="34" r="2.5" fill="#2D3142"/>
        <circle cx="66" cy="34" r="2.5" fill="#2D3142"/>
        <polygon points="57,38 63,38 60,42" fill="#FF9F1C"/>
      </g>
      <path d="M32 68 C32 42, 46 28, 60 28 C74 28, 88 42, 88 68 C88 92, 75 104, 60 104 C45 104, 32 92, 32 68 Z" fill="#FFF3D6" stroke="#D4A373" stroke-width="3"/>
      <polyline points="35,62 48,54 58,64 70,53 85,62" fill="none" stroke="#D4A373" stroke-width="3" stroke-linejoin="round"/>
    `),

  fish: () =>
    wrap(`
      <g class="a-swim">
        <polygon class="a-tail-swish" points="82,62 106,44 106,80" fill="url(#gradGold)" stroke="#D97D00" stroke-width="3" stroke-linejoin="round"/>
        <ellipse cx="56" cy="62" rx="32" ry="22" fill="url(#gradBlue)" stroke="#2A9DC2" stroke-width="3"/>
        <path d="M48 40 Q58 24 68 42" fill="#FF9F1C" stroke="#D97D00" stroke-width="2.5"/>
        <path class="a-flap" d="M52 64 Q64 56 64 72 Z" fill="#FFD166" stroke="#D97D00" stroke-width="2"/>
        <g class="a-blink">
          <circle cx="38" cy="56" r="4" fill="#FFFFFF"/>
          <circle cx="37" cy="56" r="2.2" fill="#2D3142"/>
        </g>
        <path d="M26 66 Q32 70 36 66" stroke="#2D3142" stroke-width="2.5" stroke-linecap="round" fill="none"/>
      </g>
      <circle class="a-bubble-1" cx="18" cy="48" r="4.5" fill="#D4F1F9" stroke="#4CC9F0" stroke-width="2"/>
      <circle class="a-bubble-2" cx="14" cy="34" r="3" fill="#D4F1F9" stroke="#4CC9F0" stroke-width="1.8"/>
    `),

  hand: () =>
    wrap(`
      <g class="a-wave">
        <rect x="48" y="84" width="24" height="22" rx="8" fill="#FFD6BA" stroke="#D49A78" stroke-width="3"/>
        <path d="M36 66 L22 50 C19 46, 25 40, 30 44 L42 56 V28 C42 22, 50 22, 50 28 V50 V22 C50 16, 58 16, 58 22 V50 V24 C58 18, 66 18, 66 24 V52 V32 C66 26, 74 26, 74 32 V68 C74 82, 66 90, 56 90 C44 90, 36 80, 36 66 Z" fill="#FFD6BA" stroke="#D49A78" stroke-width="3" stroke-linejoin="round"/>
      </g>
    `),

  'ice-cream': () =>
    wrap(`
      <polygon points="40,60 80,60 60,108" fill="#F4A261" stroke="#C77634" stroke-width="3" stroke-linejoin="round"/>
      <line x1="46" y1="72" x2="70" y2="82" stroke="#C77634" stroke-width="2" opacity="0.6"/>
      <line x1="72" y1="72" x2="50" y2="84" stroke="#C77634" stroke-width="2" opacity="0.6"/>
      <circle cx="48" cy="52" r="16" fill="#FF6B9D" stroke="#D64173" stroke-width="2.5"/>
      <circle cx="72" cy="52" r="16" fill="#FFF3B0" stroke="#E0A82E" stroke-width="2.5"/>
      <circle cx="60" cy="36" r="17" fill="#FF9EBB" stroke="#D64173" stroke-width="2.5"/>
      <circle cx="60" cy="18" r="6" fill="#EF476F" stroke="#C42B50" stroke-width="2"/>
      <path class="a-twinkle-1" d="M24 34 L28 34 M26 32 L26 36" stroke="#4CC9F0" stroke-width="3" stroke-linecap="round"/>
      <path class="a-twinkle-2" d="M92 28 L98 28 M95 25 L95 31" stroke="#4CC9F0" stroke-width="3" stroke-linecap="round"/>
    `),

  jam: () =>
    wrap(`
      <rect x="34" y="38" width="52" height="62" rx="14" fill="#EF476F" stroke="#C42B50" stroke-width="3"/>
      <rect x="42" y="54" width="36" height="30" rx="6" fill="#FFF9E6" stroke="#E8E2D0" stroke-width="2"/>
      <circle cx="60" cy="69" r="8" fill="#EF476F"/>
      <path d="M56 61 L60 57 L64 61" fill="#52B788"/>
      <rect x="30" y="26" width="60" height="14" rx="6" fill="#FFD166" stroke="#D97D00" stroke-width="3"/>
      <path class="a-sheen" d="M40 44 V56" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity="0.7"/>
    `),

  key: () =>
    wrap(`
      <g class="a-key">
        <circle cx="76" cy="40" r="18" fill="none" stroke="#FFD166" stroke-width="10"/>
        <circle cx="76" cy="40" r="18" fill="none" stroke="#D97D00" stroke-width="2.5"/>
        <line x1="63" y1="53" x2="26" y2="90" stroke="#FFD166" stroke-width="10" stroke-linecap="round"/>
        <line x1="36" y1="80" x2="46" y2="90" stroke="#D97D00" stroke-width="7" stroke-linecap="round"/>
        <line x1="46" y1="70" x2="54" y2="78" stroke="#D97D00" stroke-width="7" stroke-linecap="round"/>
      </g>
      <circle class="a-twinkle-1" cx="30" cy="36" r="4" fill="#FFD166"/>
    `),

  lamb: () =>
    wrap(`
      <rect x="40" y="84" width="8" height="18" rx="4" fill="#5E3A24"/>
      <rect x="72" y="84" width="8" height="18" rx="4" fill="#5E3A24"/>
      <circle cx="46" cy="70" r="18" fill="#FFFFFF" stroke="#D8D2C0" stroke-width="3"/>
      <circle cx="74" cy="70" r="18" fill="#FFFFFF" stroke="#D8D2C0" stroke-width="3"/>
      <circle cx="60" cy="64" r="20" fill="#FFFFFF" stroke="#D8D2C0" stroke-width="3"/>
      <ellipse class="a-ear" cx="36" cy="44" rx="9" ry="5" fill="#FFE5D9" stroke="#D49A78" stroke-width="2"/>
      <ellipse class="a-ear" cx="84" cy="44" rx="9" ry="5" fill="#FFE5D9" stroke="#D49A78" stroke-width="2"/>
      <circle cx="60" cy="46" r="16" fill="#FFE5D9" stroke="#D49A78" stroke-width="2.5"/>
      <circle cx="60" cy="32" r="10" fill="#FFFFFF"/>
      <g class="a-blink">
        <circle cx="54" cy="45" r="2.6" fill="#2D3142"/>
        <circle cx="66" cy="45" r="2.6" fill="#2D3142"/>
      </g>
      <path d="M56 53 Q60 56 64 53" stroke="#2D3142" stroke-width="2" fill="none" stroke-linecap="round"/>
    `),

  milk: () =>
    wrap(`
      <path d="M24 42 L40 24 H62 L62 96 H24 Z" fill="#E3F4FC" stroke="#4CC9F0" stroke-width="3" stroke-linejoin="round"/>
      <rect x="24" y="44" width="38" height="18" fill="#4CC9F0"/>
      <polygon points="68,54 98,54 92,98 74,98" fill="#FFFFFF" stroke="#90E0EF" stroke-width="3"/>
      <path class="a-ripple" d="M71 70 Q83 66 95 70 L92 96 H74 Z" fill="#FFFDF5" stroke="#CAF0F8" stroke-width="2"/>
    `),

  nose: () =>
    wrap(`
      <path d="M60 28 C54 48, 42 64, 42 74 C42 84, 52 88, 60 88 C68 88, 78 84, 78 74 C78 64, 66 48, 60 28 Z" fill="#FFD6BA" stroke="#D49A78" stroke-width="3" stroke-linejoin="round"/>
      <ellipse cx="52" cy="76" rx="4.5" ry="3" fill="#B5654B"/>
      <ellipse cx="68" cy="76" rx="4.5" ry="3" fill="#B5654B"/>
      <path class="a-steam-1" d="M40 88 Q32 96 42 102" stroke="#4CC9F0" stroke-width="3" stroke-linecap="round" fill="none"/>
      <path class="a-steam-2" d="M80 88 Q88 96 78 102" stroke="#4CC9F0" stroke-width="3" stroke-linecap="round" fill="none"/>
    `),

  rabbit: () =>
    wrap(`
      <ellipse class="a-ear" cx="48" cy="30" rx="8" ry="20" fill="#FFFFFF" stroke="#D8D2C0" stroke-width="3"/>
      <ellipse class="a-ear" cx="72" cy="30" rx="8" ry="20" fill="#FFFFFF" stroke="#D8D2C0" stroke-width="3"/>
      <ellipse class="a-ear" cx="48" cy="32" rx="4" ry="13" fill="#FFCAD4"/>
      <ellipse class="a-ear" cx="72" cy="32" rx="4" ry="13" fill="#FFCAD4"/>
      <ellipse cx="60" cy="84" rx="22" ry="20" fill="#FFFFFF" stroke="#D8D2C0" stroke-width="3"/>
      <circle cx="60" cy="56" r="20" fill="#FFFFFF" stroke="#D8D2C0" stroke-width="3"/>
      <g class="a-blink">
        <circle cx="52" cy="53" r="3" fill="#2D3142"/>
        <circle cx="68" cy="53" r="3" fill="#2D3142"/>
      </g>
      <circle cx="60" cy="60" r="3" fill="#FF6B9D"/>
      <path d="M55 64 Q60 68 65 64" stroke="#2D3142" stroke-width="2" fill="none" stroke-linecap="round"/>
    `),

  horse: () =>
    wrap(`
      <g class="a-run">
        <path class="a-tail-swish" d="M84 68 Q104 68 100 90" stroke="#5E3A24" stroke-width="8" stroke-linecap="round" fill="none"/>
        <rect x="38" y="80" width="9" height="24" rx="4" fill="#A47148"/>
        <rect x="74" y="80" width="9" height="24" rx="4" fill="#A47148"/>
        <ellipse cx="62" cy="68" rx="26" ry="18" fill="#BC8A5F" stroke="#8B5E34" stroke-width="3"/>
        <path d="M36 62 L24 34 L42 26 L54 54 Z" fill="#BC8A5F" stroke="#8B5E34" stroke-width="3" stroke-linejoin="round"/>
        <path d="M44 26 Q56 36 52 54" stroke="#5E3A24" stroke-width="7" stroke-linecap="round" fill="none"/>
        <circle cx="34" cy="38" r="2.8" fill="#2D3142"/>
      </g>
    `),

  bird: () =>
    wrap(`
      <ellipse cx="56" cy="68" rx="24" ry="20" fill="#4CC9F0" stroke="#2A9DC2" stroke-width="3"/>
      <circle cx="72" cy="48" r="16" fill="#4CC9F0" stroke="#2A9DC2" stroke-width="3"/>
      <polygon points="86,46 100,50 86,54" fill="#FF9F1C" stroke="#D97D00" stroke-width="2"/>
      <path class="a-flap" d="M44 64 Q64 50 68 74 Q50 80 44 64 Z" fill="#90E0EF" stroke="#2A9DC2" stroke-width="2.5"/>
      <circle cx="76" cy="44" r="3" fill="#2D3142"/>
      <text class="a-bubble-1" x="96" y="34" font-size="18" fill="#FF6B9D" font-weight="bold">♪</text>
    `),

  duck: () =>
    wrap(`
      <path class="a-ripple" d="M22 96 Q40 90 60 96 Q80 102 98 96" stroke="#4CC9F0" stroke-width="4" fill="none" stroke-linecap="round"/>
      <ellipse cx="60" cy="74" rx="26" ry="20" fill="#FFD166" stroke="#D97D00" stroke-width="3"/>
      <circle cx="72" cy="44" r="17" fill="#FFD166" stroke="#D97D00" stroke-width="3"/>
      <ellipse cx="90" cy="46" rx="10" ry="5" fill="#FF9F1C" stroke="#D97D00" stroke-width="2"/>
      <path class="a-flap" d="M48 68 Q68 62 66 80 Q50 84 48 68 Z" fill="#FFE599" stroke="#D97D00" stroke-width="2"/>
      <circle cx="76" cy="40" r="3" fill="#2D3142"/>
    `),

  bread: () =>
    wrap(`
      <path class="a-steam-1" d="M44 36 Q40 26 46 18" stroke="#D4A373" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path class="a-steam-2" d="M72 36 Q68 26 74 18" stroke="#D4A373" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M24 58 C24 38, 96 38, 96 58 V90 C96 96, 90 100, 84 100 H36 C30 100, 24 96, 24 90 Z" fill="#F4A261" stroke="#C77634" stroke-width="3"/>
      <rect x="34" y="58" width="52" height="34" rx="8" fill="#FFF3D6"/>
    `),

  cake: () =>
    wrap(`
      <rect x="57" y="22" width="6" height="22" rx="2" fill="#FF6B9D"/>
      <path class="a-flame" d="M60 8 C66 15, 66 22, 60 24 C54 22, 54 15, 60 8 Z" fill="#FF9F1C"/>
      <path class="a-flame" d="M60 13 C63 17, 63 21, 60 22 C57 21, 57 17, 60 13 Z" fill="#FFD166"/>
      <rect x="26" y="44" width="68" height="52" rx="10" fill="#FFE5EC" stroke="#FF6B9D" stroke-width="3"/>
      <path d="M26 56 Q38 66 50 56 Q62 66 74 56 Q86 66 94 56 V44 H26 Z" fill="#FF9EBB"/>
      <circle cx="42" cy="40" r="6" fill="#EF476F"/>
      <circle cx="78" cy="40" r="6" fill="#EF476F"/>
    `),

  water: () =>
    wrap(`
      <polygon points="32,26 88,26 80,100 40,100" fill="#E3F4FC" stroke="#4CC9F0" stroke-width="3" stroke-linejoin="round"/>
      <path class="a-ripple" d="M36 52 Q60 44 84 52 L79 96 H41 Z" fill="#4CC9F0" opacity="0.85"/>
      <path class="a-bubble-1" d="M60 24 C65 32, 65 38, 60 38 C55 38, 55 32, 60 24 Z" fill="#2A9DC2"/>
    `),

  cookie: () =>
    wrap(`
      <circle cx="60" cy="60" r="38" fill="#DDA15E" stroke="#BC6C25" stroke-width="3.5"/>
      <circle cx="42" cy="44" r="5" fill="#5E3A24"/>
      <circle cx="74" cy="42" r="4.5" fill="#5E3A24"/>
      <circle cx="58" cy="62" r="5.5" fill="#5E3A24"/>
      <circle cx="44" cy="76" r="4.5" fill="#5E3A24"/>
      <circle cx="76" cy="74" r="5" fill="#5E3A24"/>
      <circle class="a-twinkle-1" cx="92" cy="28" r="4" fill="#FFD166"/>
    `),

  eye: () =>
    wrap(`
      <g class="a-blink">
        <ellipse cx="40" cy="60" rx="16" ry="20" fill="#FFFFFF" stroke="#2D3142" stroke-width="3"/>
        <ellipse cx="80" cy="60" rx="16" ry="20" fill="#FFFFFF" stroke="#2D3142" stroke-width="3"/>
        <circle cx="42" cy="62" r="8" fill="#5E3A24"/>
        <circle cx="82" cy="62" r="8" fill="#5E3A24"/>
        <circle cx="44" cy="58" r="3" fill="#FFFFFF"/>
        <circle cx="84" cy="58" r="3" fill="#FFFFFF"/>
      </g>
    `),

  ear: () =>
    wrap(`
      <path d="M44 26 C26 26, 20 48, 28 66 C34 80, 34 94, 48 94 C60 94, 62 82, 54 74 C46 66, 48 56, 54 50 C62 42, 58 26, 44 26 Z" fill="#FFD6BA" stroke="#D49A78" stroke-width="3"/>
      <path d="M44 38 C36 38, 34 50, 40 60" stroke="#B5654B" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path class="a-sound-1" d="M70 46 Q80 60 70 74" stroke="#4CC9F0" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path class="a-sound-2" d="M84 36 Q98 60 84 84" stroke="#4CC9F0" stroke-width="4" fill="none" stroke-linecap="round"/>
    `),

  mouth: () =>
    wrap(`
      <path d="M22 58 Q60 36 98 58 Q60 94 22 58 Z" fill="#EF476F" stroke="#C42B50" stroke-width="3"/>
      <g class="a-speak">
        <ellipse cx="60" cy="62" rx="22" ry="11" fill="#8B1E3F"/>
        <rect x="46" y="52" width="28" height="6" rx="2" fill="#FFFFFF"/>
        <ellipse cx="60" cy="68" rx="12" ry="5" fill="#FF9EBB"/>
      </g>
    `),

  head: () =>
    wrap(`
      <circle cx="60" cy="62" r="34" fill="#FFD6BA" stroke="#D49A78" stroke-width="3"/>
      <path d="M26 54 C28 24, 92 24, 94 54 C80 38, 40 38, 26 54 Z" fill="#5E3A24"/>
      <g class="a-blink">
        <circle cx="48" cy="60" r="4" fill="#2D3142"/>
        <circle cx="72" cy="60" r="4" fill="#2D3142"/>
      </g>
      <path d="M50 74 Q60 82 70 74" stroke="#2D3142" stroke-width="3" fill="none" stroke-linecap="round"/>
    `),

  foot: () =>
    wrap(`
      <g class="a-ear">
        <ellipse cx="60" cy="68" rx="18" ry="26" fill="#FFD6BA" stroke="#D49A78" stroke-width="3"/>
        <circle cx="46" cy="36" r="6" fill="#FFD6BA" stroke="#D49A78" stroke-width="2.5"/>
        <circle cx="57" cy="32" r="5" fill="#FFD6BA" stroke="#D49A78" stroke-width="2.5"/>
        <circle cx="67" cy="35" r="4.5" fill="#FFD6BA" stroke="#D49A78" stroke-width="2.5"/>
        <circle cx="75" cy="41" r="4" fill="#FFD6BA" stroke="#D49A78" stroke-width="2.5"/>
      </g>
    `),

  moon: () =>
    wrap(`
      <rect x="12" y="12" width="96" height="96" rx="22" fill="#2D3142"/>
      <path d="M68 28 C44 30, 32 54, 42 74 C52 94, 78 96, 90 80 C70 84, 54 68, 56 50 C58 38, 62 32, 68 28 Z" fill="#FFD166"/>
      <circle class="a-twinkle-1" cx="84" cy="36" r="4" fill="#FFF3B0"/>
      <circle class="a-twinkle-2" cx="92" cy="54" r="3" fill="#FFF3B0"/>
      <circle class="a-twinkle-1" cx="30" cy="34" r="3" fill="#FFF3B0"/>
    `),

  sun: () =>
    wrap(`
      <g class="a-spin">
        ${Array.from({ length: 8 }, (_, i) => {
          const a = i * 45;
          return `<line x1="60" y1="12" x2="60" y2="24" stroke="#FF9F1C" stroke-width="6" stroke-linecap="round" transform="rotate(${a} 60 60)"/>`;
        }).join('')}
      </g>
      <circle cx="60" cy="60" r="28" fill="url(#gradGold)" stroke="#FF9F1C" stroke-width="3.5"/>
      <g class="a-blink">
        <circle cx="50" cy="56" r="3.2" fill="#2D3142"/>
        <circle cx="70" cy="56" r="3.2" fill="#2D3142"/>
      </g>
      <path d="M52 67 Q60 73 68 67" stroke="#2D3142" stroke-width="2.8" fill="none" stroke-linecap="round"/>
    `),

  sky: () =>
    wrap(`
      <rect x="12" y="16" width="96" height="88" rx="22" fill="#90E0EF"/>
      <g class="a-cloud">
        <circle cx="44" cy="54" r="14" fill="#FFFFFF"/>
        <circle cx="62" cy="48" r="18" fill="#FFFFFF"/>
        <circle cx="78" cy="56" r="13" fill="#FFFFFF"/>
        <rect x="34" y="54" width="54" height="16" rx="8" fill="#FFFFFF"/>
      </g>
    `),

  stone: () =>
    wrap(`
      <path d="M22 86 C18 62, 34 38, 62 36 C86 34, 104 54, 98 84 C94 96, 26 98, 22 86 Z" fill="#ADB5BD" stroke="#6C757D" stroke-width="3"/>
      <path d="M36 56 Q52 44 70 48" stroke="#E9ECEF" stroke-width="4" stroke-linecap="round" fill="none"/>
      <circle class="a-twinkle-1" cx="76" cy="58" r="3.5" fill="#FFFFFF"/>
    `),

  mountain: () =>
    wrap(`
      <polygon points="16,96 60,24 104,96" fill="#52B788" stroke="#368F66" stroke-width="3" stroke-linejoin="round"/>
      <polygon points="46,47 60,24 74,47 65,42 60,48 54,42" fill="#FFFFFF"/>
      <g class="a-cloud">
        <ellipse cx="80" cy="46" rx="16" ry="9" fill="#FFFFFF" opacity="0.92"/>
      </g>
    `),

  flower: () =>
    wrap(`
      <line x1="60" y1="62" x2="60" y2="104" stroke="#52B788" stroke-width="6" stroke-linecap="round"/>
      <ellipse class="a-breeze" cx="46" cy="86" rx="12" ry="6" fill="#52B788"/>
      <g class="a-sprout">
        <circle cx="60" cy="34" r="13" fill="#FF6B9D"/>
        <circle cx="78" cy="48" r="13" fill="#FF6B9D"/>
        <circle cx="70" cy="68" r="13" fill="#FF6B9D"/>
        <circle cx="50" cy="68" r="13" fill="#FF6B9D"/>
        <circle cx="42" cy="48" r="13" fill="#FF6B9D"/>
        <circle cx="60" cy="52" r="12" fill="#FFD166" stroke="#FF9F1C" stroke-width="2"/>
      </g>
    `),

  grass: () =>
    wrap(`
      <g class="a-breeze">
        <path d="M36 98 Q26 60 18 40 Q38 62 48 98 Z" fill="#52B788" stroke="#368F66" stroke-width="2.5"/>
        <path d="M52 98 Q56 50 60 28 Q68 56 68 98 Z" fill="#74C69D" stroke="#368F66" stroke-width="2.5"/>
        <path d="M70 98 Q84 62 98 42 Q88 72 82 98 Z" fill="#52B788" stroke="#368F66" stroke-width="2.5"/>
      </g>
    `),

  wood: () =>
    wrap(`
      <ellipse cx="34" cy="70" rx="14" ry="20" fill="#DDA15E" stroke="#7F4F24" stroke-width="3"/>
      <path d="M34 50 H88 C96 50, 96 90, 88 90 H34" fill="#A47148" stroke="#7F4F24" stroke-width="3"/>
      <circle cx="34" cy="70" r="6" fill="none" stroke="#7F4F24" stroke-width="2"/>
      <path class="a-sprout" d="M68 50 Q72 30 86 28 Q84 44 68 50 Z" fill="#52B788" stroke="#368F66" stroke-width="2"/>
    `),

  rain: () =>
    wrap(`
      <g class="a-rain-1">
        <path d="M36 74 L32 88" stroke="#4CC9F0" stroke-width="5" stroke-linecap="round"/>
      </g>
      <g class="a-rain-2">
        <path d="M60 76 L56 92" stroke="#4CC9F0" stroke-width="5" stroke-linecap="round"/>
      </g>
      <g class="a-rain-3">
        <path d="M84 74 L80 88" stroke="#4CC9F0" stroke-width="5" stroke-linecap="round"/>
      </g>
      <circle cx="42" cy="46" r="18" fill="#CAF0F8" stroke="#4CC9F0" stroke-width="3"/>
      <circle cx="62" cy="38" r="22" fill="#CAF0F8" stroke="#4CC9F0" stroke-width="3"/>
      <circle cx="80" cy="48" r="16" fill="#CAF0F8" stroke="#4CC9F0" stroke-width="3"/>
      <rect x="34" y="46" width="54" height="20" rx="10" fill="#CAF0F8"/>
    `),

  caterpillar: () =>
    wrap(`
      <circle class="a-seg-4" cx="88" cy="68" r="12" fill="#74C69D" stroke="#368F66" stroke-width="2.5"/>
      <circle class="a-seg-3" cx="70" cy="68" r="13" fill="#52B788" stroke="#368F66" stroke-width="2.5"/>
      <circle class="a-seg-2" cx="50" cy="68" r="14" fill="#74C69D" stroke="#368F66" stroke-width="2.5"/>
      <g class="a-seg-1">
        <circle cx="30" cy="62" r="16" fill="#52B788" stroke="#368F66" stroke-width="2.5"/>
        <line x1="24" y1="48" x2="20" y2="36" stroke="#368F66" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="34" y1="48" x2="36" y2="36" stroke="#368F66" stroke-width="2.5" stroke-linecap="round"/>
        <circle cx="24" cy="60" r="2.5" fill="#2D3142"/>
        <circle cx="34" cy="60" r="2.5" fill="#2D3142"/>
      </g>
    `),

  letter: () =>
    wrap(`
      <rect x="20" y="44" width="80" height="54" rx="8" fill="#FFFDF5" stroke="#D4A373" stroke-width="3"/>
      <polyline points="20,46 60,74 100,46" fill="none" stroke="#D4A373" stroke-width="3"/>
      <path class="a-heart-pop" d="M60 46 C54 34, 38 36, 42 50 C46 58, 60 66, 60 66 C60 66, 74 58, 78 50 C82 36, 66 34, 60 46 Z" fill="#EF476F"/>
    `),

  cloth: () =>
    wrap(`
      <rect x="20" y="68" width="60" height="16" rx="6" fill="#4CC9F0" stroke="#2A9DC2" stroke-width="2.5"/>
      <rect x="20" y="50" width="60" height="16" rx="6" fill="#FFD166" stroke="#D97D00" stroke-width="2.5"/>
      <rect x="20" y="32" width="60" height="16" rx="6" fill="#FF9EBB" stroke="#D64173" stroke-width="2.5"/>
      <circle class="a-spin" cx="84" cy="76" r="16" fill="#FF6B9D" stroke="#D64173" stroke-width="2.5"/>
    `),

  fire: () =>
    wrap(`
      <line x1="34" y1="94" x2="86" y2="82" stroke="#7F4F24" stroke-width="10" stroke-linecap="round"/>
      <line x1="34" y1="82" x2="86" y2="94" stroke="#A47148" stroke-width="10" stroke-linecap="round"/>
      <path class="a-flame" d="M60 20 C84 44, 88 74, 60 86 C32 74, 36 44, 60 20 Z" fill="#FF6B00"/>
      <path class="a-flame" d="M60 40 C74 56, 74 76, 60 84 C46 76, 46 56, 60 40 Z" fill="#FFD166"/>
    `),

  field: () =>
    wrap(`
      <polygon points="14,76 60,44 106,76 60,104" fill="#A47148" stroke="#7F4F24" stroke-width="3" stroke-linejoin="round"/>
      <g class="a-breeze">
        <circle cx="44" cy="64" r="7" fill="#52B788"/>
        <circle cx="60" cy="56" r="7" fill="#52B788"/>
        <circle cx="76" cy="64" r="7" fill="#52B788"/>
        <circle cx="52" cy="76" r="7" fill="#74C69D"/>
        <circle cx="68" cy="76" r="7" fill="#74C69D"/>
      </g>
    `),

  tree: () =>
    wrap(`
      <rect x="52" y="64" width="16" height="40" rx="4" fill="#8B5E34"/>
      <circle cx="42" cy="54" r="22" fill="#52B788"/>
      <circle cx="78" cy="54" r="22" fill="#52B788"/>
      <circle cx="60" cy="36" r="26" fill="#74C69D"/>
      <ellipse class="a-leaf-fall" cx="84" cy="72" rx="6" ry="3.5" fill="#52B788"/>
    `),

  soil: () =>
    wrap(`
      <path d="M20 96 Q60 66 100 96 Z" fill="#8B5E34" stroke="#5E3A24" stroke-width="3"/>
      <g class="a-sprout">
        <line x1="60" y1="80" x2="60" y2="42" stroke="#52B788" stroke-width="5" stroke-linecap="round"/>
        <path d="M60 52 C42 36, 32 46, 46 58 Z" fill="#52B788" stroke="#368F66" stroke-width="2"/>
        <path d="M60 46 C78 30, 88 40, 74 52 Z" fill="#74C69D" stroke="#368F66" stroke-width="2"/>
      </g>
    `),

  star: () =>
    wrap(`
      <polygon class="a-twinkle-1" points="60,16 72,44 102,46 78,66 86,96 60,80 34,96 42,66 18,46 48,44" fill="url(#gradGold)" stroke="#FF9F1C" stroke-width="3.5" stroke-linejoin="round"/>
      <circle cx="52" cy="56" r="3" fill="#2D3142"/>
      <circle cx="68" cy="56" r="3" fill="#2D3142"/>
      <path d="M55 64 Q60 69 65 64" stroke="#2D3142" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    `),

  tooth: () =>
    wrap(`
      <path d="M36 32 C36 22, 54 22, 60 30 C66 22, 84 22, 84 32 C86 52, 82 92, 72 96 C66 96, 64 76, 60 76 C56 76, 54 96, 48 96 C38 92, 34 52, 36 32 Z" fill="#FFFFFF" stroke="#90E0EF" stroke-width="3"/>
      <path class="a-twinkle-1" d="M88 30 L98 30 M93 25 L93 35" stroke="#4CC9F0" stroke-width="3.5" stroke-linecap="round"/>
      <path class="a-twinkle-2" d="M24 44 L32 44 M28 40 L28 48" stroke="#FFD166" stroke-width="3" stroke-linecap="round"/>
    `),

  autumn: () =>
    wrap(`
      <g class="a-leaf-fall">
        <path d="M60 22 L68 42 L88 36 L76 56 L92 68 L70 72 L60 88 L50 72 L28 68 L44 56 L32 36 L52 42 Z" fill="#FF6B00" stroke="#C42B50" stroke-width="2.5" stroke-linejoin="round"/>
        <line x1="60" y1="74" x2="60" y2="98" stroke="#7F4F24" stroke-width="4" stroke-linecap="round"/>
      </g>
    `),

  winter: () =>
    wrap(`
      <circle class="a-snow-1" cx="24" cy="30" r="4" fill="#90E0EF"/>
      <circle class="a-snow-2" cx="94" cy="24" r="4" fill="#90E0EF"/>
      <circle class="a-snow-3" cx="36" cy="18" r="3" fill="#90E0EF"/>
      <line class="a-wave" x1="80" y1="68" x2="100" y2="52" stroke="#7F4F24" stroke-width="4" stroke-linecap="round"/>
      <circle cx="60" cy="80" r="22" fill="#FFFFFF" stroke="#90E0EF" stroke-width="3"/>
      <circle cx="60" cy="48" r="16" fill="#FFFFFF" stroke="#90E0EF" stroke-width="3"/>
      <rect x="44" y="60" width="32" height="7" rx="3" fill="#EF476F"/>
      <circle cx="54" cy="45" r="2.5" fill="#2D3142"/>
      <circle cx="66" cy="45" r="2.5" fill="#2D3142"/>
      <polygon points="60,48 72,51 60,53" fill="#FF9F1C"/>
    `),

  elephant: () =>
    wrap(`
      <ellipse cx="44" cy="54" rx="16" ry="20" fill="#ADB5BD" stroke="#6C757D" stroke-width="3"/>
      <ellipse cx="64" cy="70" rx="28" ry="22" fill="#CED4DA" stroke="#6C757D" stroke-width="3"/>
      <circle cx="48" cy="54" r="18" fill="#CED4DA" stroke="#6C757D" stroke-width="3"/>
      <path class="a-trunk" d="M32 58 Q18 66 24 80" stroke="#ADB5BD" stroke-width="9" fill="none" stroke-linecap="round"/>
      <circle class="a-bubble-1" cx="20" cy="74" r="3.5" fill="#4CC9F0"/>
      <circle cx="44" cy="48" r="3" fill="#2D3142"/>
    `),

  mouse: () =>
    wrap(`
      <g class="a-run">
        <path class="a-tail-swish" d="M84 78 Q104 68 98 54" stroke="#FF9EBB" stroke-width="4" fill="none" stroke-linecap="round"/>
        <ellipse cx="60" cy="76" rx="24" ry="16" fill="#CED4DA" stroke="#6C757D" stroke-width="3"/>
        <circle cx="44" cy="56" r="9" fill="#CED4DA" stroke="#6C757D" stroke-width="2.5"/>
        <circle cx="62" cy="56" r="9" fill="#CED4DA" stroke="#6C757D" stroke-width="2.5"/>
        <circle cx="40" cy="72" r="3" fill="#2D3142"/>
        <circle cx="34" cy="76" r="3.5" fill="#FF6B9D"/>
      </g>
    `),

  many: () =>
    wrap(`
      <g class="a-twinkle-1"><circle cx="34" cy="44" r="13" fill="#EF476F"/><circle cx="34" cy="31" r="4" fill="#52B788"/></g>
      <g class="a-twinkle-2"><circle cx="62" cy="40" r="13" fill="#EF476F"/><circle cx="62" cy="27" r="4" fill="#52B788"/></g>
      <g class="a-twinkle-1"><circle cx="88" cy="46" r="13" fill="#EF476F"/><circle cx="88" cy="33" r="4" fill="#52B788"/></g>
      <g class="a-twinkle-2"><circle cx="46" cy="74" r="13" fill="#EF476F"/><circle cx="46" cy="61" r="4" fill="#52B788"/></g>
      <g class="a-twinkle-1"><circle cx="76" cy="74" r="13" fill="#EF476F"/><circle cx="76" cy="61" r="4" fill="#52B788"/></g>
    `),

  few: () =>
    wrap(`
      <g class="a-sheen">
        <circle cx="60" cy="64" r="18" fill="#EF476F" stroke="#C42B50" stroke-width="2.5"/>
        <path d="M52 46 L60 40 L68 46 Z" fill="#52B788"/>
      </g>
    `),

  cheetah: () =>
    wrap(`
      <line x1="16" y1="54" x2="34" y2="54" stroke="#4CC9F0" stroke-width="4" stroke-linecap="round"/>
      <line x1="12" y1="68" x2="30" y2="68" stroke="#4CC9F0" stroke-width="4" stroke-linecap="round"/>
      <g class="a-run">
        <ellipse cx="64" cy="66" rx="26" ry="15" fill="#FFD166" stroke="#D97D00" stroke-width="3"/>
        <circle cx="86" cy="50" r="13" fill="#FFD166" stroke="#D97D00" stroke-width="3"/>
        <circle cx="56" cy="64" r="3" fill="#5E3A24"/>
        <circle cx="68" cy="68" r="3" fill="#5E3A24"/>
        <circle cx="90" cy="48" r="2.5" fill="#2D3142"/>
      </g>
    `),

  turtle: () =>
    wrap(`
      <g class="a-slow">
        <path d="M32 76 C32 48, 84 48, 84 76 Z" fill="#52B788" stroke="#368F66" stroke-width="3"/>
        <circle cx="92" cy="70" r="10" fill="#95D5B2" stroke="#368F66" stroke-width="2.5"/>
        <circle cx="95" cy="68" r="2.5" fill="#2D3142"/>
        <rect x="40" y="76" width="10" height="12" rx="4" fill="#95D5B2"/>
        <rect x="68" y="76" width="10" height="12" rx="4" fill="#95D5B2"/>
      </g>
    `),

  cold: () =>
    wrap(`
      <g class="a-shiver">
        <rect x="30" y="34" width="60" height="60" rx="14" fill="#CAF0F8" stroke="#4CC9F0" stroke-width="3.5"/>
        <line x1="42" y1="46" x2="54" y2="58" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>
      </g>
      <path class="a-twinkle-1" d="M24 28 L32 28 M28 24 L28 32" stroke="#4CC9F0" stroke-width="3" stroke-linecap="round"/>
      <path class="a-twinkle-2" d="M88 26 L96 26 M92 22 L92 30" stroke="#4CC9F0" stroke-width="3" stroke-linecap="round"/>
    `),

  giraffe: () =>
    wrap(`
      <rect x="44" y="80" width="8" height="24" rx="4" fill="#FFD166"/>
      <rect x="68" y="80" width="8" height="24" rx="4" fill="#FFD166"/>
      <ellipse cx="60" cy="74" rx="20" ry="14" fill="#FFD166" stroke="#D97D00" stroke-width="3"/>
      <g class="a-sprout">
        <rect x="62" y="28" width="12" height="44" rx="6" fill="#FFD166" stroke="#D97D00" stroke-width="2.5"/>
        <circle cx="70" cy="24" r="12" fill="#FFD166" stroke="#D97D00" stroke-width="2.5"/>
        <circle cx="74" cy="22" r="2.5" fill="#2D3142"/>
      </g>
      <circle cx="56" cy="72" r="3.5" fill="#A47148"/>
      <circle cx="68" cy="54" r="3" fill="#A47148"/>
    `),

  mushroom: () =>
    wrap(`
      <g class="a-sprout">
        <rect x="50" y="64" width="20" height="32" rx="8" fill="#FFF3D6" stroke="#D4A373" stroke-width="3"/>
        <path d="M28 66 C28 38, 92 38, 92 66 Z" fill="#EF476F" stroke="#C42B50" stroke-width="3"/>
        <circle cx="48" cy="54" r="5" fill="#FFFFFF"/>
        <circle cx="70" cy="50" r="6" fill="#FFFFFF"/>
      </g>
    `),

  sunrise: () =>
    wrap(`
      <g class="a-sunrise">
        <circle cx="60" cy="64" r="24" fill="#FFD166" stroke="#FF9F1C" stroke-width="3"/>
      </g>
      <path d="M12 88 Q40 62 64 88 Q88 68 108 88 V104 H12 Z" fill="#52B788" stroke="#368F66" stroke-width="3"/>
    `),
};

export function getIllustrationSvg(key, cls = '') {
  const fn = SVGS[key];
  if (!fn) return null;
  return cls && cls !== 'svg-illus' ? fn().replace('class="svg-illus"', `class="svg-illus ${cls}"`) : fn();
}

const APP_ICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120">
  <rect width="120" height="120" rx="28" fill="#E8F0E6"/>
  <circle cx="94" cy="24" r="18" fill="#F6E9CE" opacity="0.75"/>
  <circle cx="24" cy="96" r="14" fill="#F4DFE2" opacity="0.7"/>
  <g transform="translate(26, 29)">
    <rect x="0" y="10" width="68" height="62" rx="14" fill="#FFFFFF" stroke="#365140" stroke-width="3.2"/>
    <rect x="8" y="18" width="52" height="46" rx="9" fill="#FAF9F3"/>
    <line x1="20" y1="32" x2="48" y2="32" stroke="#9EB8A6" stroke-width="3.2" stroke-linecap="round"/>
    <line x1="20" y1="43" x2="42" y2="43" stroke="#C5D5C9" stroke-width="3.2" stroke-linecap="round"/>
    <line x1="20" y1="54" x2="36" y2="54" stroke="#C5D5C9" stroke-width="3.2" stroke-linecap="round"/>
    <circle cx="48" cy="52" r="5" fill="#F1C778"/>
    <path d="M34 10 C34 2, 22 -4, 17 4 C22 10, 29 10, 34 10 Z" fill="#7FB28D" stroke="#365140" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M34 10 C34 1, 47 -5, 52 3 C47 10, 39 10, 34 10 Z" fill="#9AC7A5" stroke="#365140" stroke-width="2.6" stroke-linejoin="round"/>
    <line x1="34" y1="10" x2="34" y2="20" stroke="#365140" stroke-width="2.8" stroke-linecap="round"/>
  </g>
</svg>`;

const STORAGE_KEY = "sprout_life_state_v1";

const ICONS = {
  back: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>`,
  home: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11.5L12 5l8 6.5"/><path d="M6.5 10.5V19a1 1 0 001 1h9a1 1 0 001-1v-8.5"/></svg>`,
  shield: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v5.5c0 4.5-3 8.2-7 9.5-4-1.3-7-5-7-9.5V6l7-3z"/><path d="M9.5 12.2l1.8 1.8 3.4-3.8"/></svg>`,
  plus: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>`,
  check: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.2 4.2L19 7"/></svg>`,
  trash: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16"/><path d="M9 7V5a1 1 0 011-1h4a1 1 0 011 1v2"/><path d="M7 7l1 12a1 1 0 001 1h6a1 1 0 001-1l1-12"/></svg>`,
  edit: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4l10.5-10.5a2 2 0 00-2.8-2.8L5.2 17.2 4 20z"/></svg>`,
  close: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>`,
  chevron: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>`,
  coin: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none"><circle cx="12" cy="12" r="9.5" fill="#F6D98C" stroke="#9B6E24" stroke-width="1.6"/><circle cx="12" cy="12" r="6" fill="#FCEAB5" stroke="#B68432" stroke-width="1.1"/><path d="M12 8.8c-1.2 1.2-1.8 2.4-1.8 3.5a1.8 1.8 0 003.6 0c0-1.1-.6-2.3-1.8-3.5z" fill="#9B6E24"/></svg>`,
  leaf: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19c2-7 8-12 14-14-1 7-6 13-14 14z"/><path d="M5 19l6.5-6.5"/></svg>`,
  tea: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10h12v5a5 5 0 01-5 5H9a5 5 0 01-5-5v-5z"/><path d="M16 11h1.5a2.5 2.5 0 010 5H16"/><path d="M8 6.5c0-1 1-1.5 1-2.5M12 6.5c0-1 1-1.5 1-2.5"/></svg>`,
  game: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="18" height="11" rx="5"/><path d="M7.5 12.5h3M9 11v3"/><circle cx="15" cy="11.5" r=".9" fill="currentColor"/><circle cx="17" cy="13.5" r=".9" fill="currentColor"/></svg>`,
  gift: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="9" width="16" height="11" rx="2"/><path d="M3 9h18v-2a1 1 0 00-1-1H4a1 1 0 00-1 1v2zM12 6v14"/><path d="M12 6c-1.5-2.5-4.5-2.2-4.2-.2C8 6.8 10 6.8 12 6zM12 6c1.5-2.5 4.5-2.2 4.2-.2-.2 1-2.2 1-4.2.2z"/></svg>`,
  ticket: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7a2 2 0 012-2h12a2 2 0 012 2v3a2 2 0 000 4v3a2 2 0 01-2 2H6a2 2 0 01-2-2v-3a2 2 0 000-4V7z"/><path d="M10 9v6" stroke-dasharray="2 2"/></svg>`,
  music: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 17V6l10-2v11"/><circle cx="7" cy="17.5" r="2.5"/><circle cx="17" cy="15.5" r="2.5"/></svg>`,
  book: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5.5A2.5 2.5 0 017.5 3H19v16H7.5A2.5 2.5 0 005 21V5.5z"/><path d="M5 17.5A2.5 2.5 0 017.5 15H19"/></svg>`,
  heart: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19.5s-7-4.5-7-9.8A4.2 4.2 0 0112 6.8a4.2 4.2 0 017 2.9c0 5.3-7 9.8-7 9.8z"/></svg>`,
  star: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4l2.4 5 5.6.7-4 3.9 1 5.5-5-2.7-5 2.7 1-5.5-4-3.9 5.6-.7L12 4z"/></svg>`,
  bowl: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11h16a8 8 0 01-16 0z"/><path d="M9 19h6M8 7c0-1 .8-1.4.8-2.4M12 7c0-1 .8-1.4.8-2.4"/></svg>`,
  bus: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="4" width="14" height="13" rx="3"/><path d="M5 12h14M8.5 19.5v-2.5M15.5 19.5v-2.5"/><circle cx="8.5" cy="14.5" r=".8" fill="currentColor"/><circle cx="15.5" cy="14.5" r=".8" fill="currentColor"/></svg>`,
  bag: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8h12l1 11a1.5 1.5 0 01-1.5 1.5h-11A1.5 1.5 0 015 19L6 8z"/><path d="M9 8V6.5a3 3 0 016 0V8"/></svg>`,
  send: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 4L10 15"/><path d="M21 4l-6.5 17-4.5-6-6-4.5L21 4z"/></svg>`,
  download: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7.5 11.5L12 16l4.5-4.5"/><path d="M5 19h14"/></svg>`,
  upload: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V5M7.5 9L12 4.5 16.5 9"/><path d="M5 19h14"/></svg>`,
  refresh: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a8 8 0 11-2.3-5.7"/><path d="M20 4v4.5h-4.5"/></svg>`,
};

const ART = {
  heroScene: `<svg viewBox="0 0 240 126" class="sl-art-hero" fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="122" cy="112" rx="94" ry="8" fill="#E6ECE3"/>
    <circle cx="192" cy="36" r="24" fill="#F8E9C8"/>
    <path d="M180 30 Q186 22 195 27" stroke="#E5C88B" stroke-width="2" stroke-linecap="round"/>
    <circle cx="46" cy="40" r="14" fill="#E3EEE5"/>
    <rect x="34" y="88" width="174" height="22" rx="11" fill="#F2EDE1" stroke="#3B5142" stroke-width="1.8"/>
    <rect x="74" y="48" width="84" height="58" rx="9" fill="#FFFFFF" stroke="#3B5142" stroke-width="1.8"/>
    <rect x="82" y="56" width="68" height="42" rx="5" fill="#FBFBF6"/>
    <rect x="102" y="43" width="28" height="10" rx="5" fill="#9AC4A4" stroke="#3B5142" stroke-width="1.6"/>
    <circle cx="96" cy="70" r="4" fill="#E6F1E8" stroke="#4D7E62" stroke-width="1.4"/>
    <path d="M94.2 70l1.3 1.4 2.5-2.6" stroke="#4D7E62" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
    <line x1="106" y1="70" x2="140" y2="70" stroke="#9EB3A4" stroke-width="2.6" stroke-linecap="round"/>
    <circle cx="96" cy="84" r="4" fill="#FCF0D7" stroke="#C68A38" stroke-width="1.4"/>
    <line x1="106" y1="84" x2="132" y2="84" stroke="#C8D6CB" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M48 76h22l-3 18a4 4 0 01-4 3.5h-8a4 4 0 01-4-3.5L48 76z" fill="#E9B8B4" stroke="#3B5142" stroke-width="1.7" stroke-linejoin="round"/>
    <line x1="59" y1="76" x2="59" y2="62" stroke="#4D7E62" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M59 64c-2-10-12-13-16-6 3 6 10 7 16 6z" fill="#82B48E" stroke="#3B5142" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M59 61c2-11 13-14 16-6-3 7-10 8-16 6z" fill="#A0CCA8" stroke="#3B5142" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M168 78h24v12a9 9 0 01-9 9h-6a9 9 0 01-9-9V78z" fill="#FFFFFF" stroke="#3B5142" stroke-width="1.7"/>
    <path d="M192 82h4a4 4 0 010 8h-4" stroke="#3B5142" stroke-width="1.7" stroke-linecap="round"/>
    <path d="M175 72c0-2.5 2-3.5 2-5.5M183 72c0-2.5 2-3.5 2-5.5" stroke="#B7C4B9" stroke-width="1.7" stroke-linecap="round"/>
    <circle cx="152" cy="30" r="3" fill="#E5A2AE"/>
    <circle cx="72" cy="28" r="2.6" fill="#7FB18D"/>
    <path d="M138 22l1.6 3.6 3.6 1.6-3.6 1.6-1.6 3.6-1.6-3.6-3.6-1.6 3.6-1.6 1.6-3.6z" fill="#E6B85C"/>
  </svg>`,

  tileTodo: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="32" cy="34" r="24" fill="#EAF3EC"/>
    <rect x="16" y="14" width="32" height="39" rx="7" fill="#FFFFFF" stroke="#365140" stroke-width="2.1"/>
    <rect x="25" y="10" width="14" height="7" rx="3.5" fill="#90C09B" stroke="#365140" stroke-width="1.9"/>
    <circle cx="24" cy="28" r="3.2" fill="#E0EFE3" stroke="#4D7E62" stroke-width="1.5"/>
    <path d="M22.7 28l1 1.1 2-2.2" stroke="#4D7E62" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    <line x1="31" y1="28" x2="41" y2="28" stroke="#7EA48A" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="24" cy="38" r="3.2" fill="#FCF0D7" stroke="#C5883A" stroke-width="1.5"/>
    <line x1="31" y1="38" x2="40" y2="38" stroke="#C2D0C5" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M47 45c0-6-5-9-9-6 0 5 4 8 9 6z" fill="#82B48E" stroke="#365140" stroke-width="1.6" stroke-linejoin="round"/>
  </svg>`,

  tileLedger: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="32" cy="34" r="24" fill="#FBEFEF"/>
    <circle cx="38" cy="18" r="6" fill="#F5D37E" stroke="#9B6E24" stroke-width="1.7"/>
    <circle cx="28" cy="21" r="4.8" fill="#FAE5A9" stroke="#9B6E24" stroke-width="1.6"/>
    <rect x="20" y="25" width="24" height="6" rx="3" fill="#E79EA9" stroke="#4E3539" stroke-width="1.8"/>
    <path d="M18 31h28c2 0 4 5 4 11 0 7-4.5 11-11 11H25c-6.5 0-11-4-11-11 0-6 2-11 4-11z" fill="#FFFFFF" stroke="#4E3539" stroke-width="2"/>
    <path d="M19 42h26c0 5.2-3.2 8-8.2 8H27.2c-5 0-8.2-2.8-8.2-8z" fill="#F6D5DA"/>
    <circle cx="28" cy="40" r="1.4" fill="#4E3539"/>
    <circle cx="36" cy="40" r="1.4" fill="#4E3539"/>
    <path d="M30 44c1.2 1.2 2.8 1.2 4 0" stroke="#4E3539" stroke-width="1.6" stroke-linecap="round"/>
  </svg>`,

  tileGoals: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="32" cy="34" r="24" fill="#EAF2F7"/>
    <circle cx="46" cy="20" r="6.5" fill="#F6DF9B"/>
    <path d="M12 47L26 24l10 14 7-9 10 18H12z" fill="#A9CBE0" stroke="#304A5A" stroke-width="2" stroke-linejoin="round"/>
    <path d="M22 30l4-6 4.5 6.3-3.5 2-2.2-2-2.8 1.8z" fill="#FFFFFF" opacity="0.88"/>
    <line x1="26" y1="24" x2="26" y2="11" stroke="#304A5A" stroke-width="2" stroke-linecap="round"/>
    <path d="M26 12l11 3.6L26 19.5V12z" fill="#E18D9A" stroke="#304A5A" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M10 47h44" stroke="#304A5A" stroke-width="2" stroke-linecap="round"/>
  </svg>`,

  tileStats: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="32" cy="34" r="24" fill="#FBF4E6"/>
    <rect x="14" y="34" width="9" height="16" rx="4.5" fill="#A7CBAE" stroke="#3B5142" stroke-width="1.9"/>
    <rect x="27.5" y="22" width="9" height="28" rx="4.5" fill="#F1C974" stroke="#3B5142" stroke-width="1.9"/>
    <rect x="41" y="29" width="9" height="21" rx="4.5" fill="#E8A2AE" stroke="#3B5142" stroke-width="1.9"/>
    <path d="M15 26l11-8 9 5 11-9" stroke="#4D7E62" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="46" cy="14" r="3" fill="#4D7E62"/>
  </svg>`,

  tileShop: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="32" cy="34" r="24" fill="#F1ECF7"/>
    <rect x="14" y="27" width="36" height="24" rx="5" fill="#FFFFFF" stroke="#3F364E" stroke-width="2"/>
    <rect x="20" y="34" width="12" height="10" rx="2.5" fill="#FBF4DF" stroke="#3F364E" stroke-width="1.5"/>
    <rect x="36" y="36" width="9" height="15" rx="2.5" fill="#E6DDF2" stroke="#3F364E" stroke-width="1.5"/>
    <circle cx="42.5" cy="43.5" r="1.1" fill="#3F364E"/>
    <path d="M11 23l4-9h34l4 9c0 3.8-2.6 6-5.5 6-2.1 0-3.7-1.1-4.6-2.8-1 1.7-2.6 2.8-4.7 2.8-2 0-3.6-1.1-4.5-2.8-1 1.7-2.6 2.8-4.6 2.8-2 0-3.6-1.1-4.5-2.8-1 1.7-2.6 2.8-4.6 2.8-2 0-3.5-1.1-4.4-2.8-.9 1.7-2.3 2.8-4.2 2.8-2.8 0-4.9-2.2-4.9-6z" fill="#A999C4" stroke="#3F364E" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M21 14l-1.5 11M32 14v11M43 14l1.5 11" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" opacity="0.82"/>
  </svg>`,

  tileGoodNews: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="32" cy="34" r="24" fill="#FCF3E4"/>
    <path d="M13 21c0-3 2.5-5 5.5-5H29c2.5 0 3 1.5 3 4v28c0-2-1.8-3.5-4.5-3.5H18c-2.8 0-5 1.2-5 3V21z" fill="#FFFFFF" stroke="#4D4334" stroke-width="1.9" stroke-linejoin="round"/>
    <path d="M51 21c0-3-2.5-5-5.5-5H35c-2.5 0-3 1.5-3 4v28c0-2 1.8-3.5 4.5-3.5H46c2.8 0 5 1.2 5 3V21z" fill="#FFFDF6" stroke="#4D4334" stroke-width="1.9" stroke-linejoin="round"/>
    <line x1="19" y1="26" x2="27" y2="26" stroke="#CBBFA9" stroke-width="2.1" stroke-linecap="round"/>
    <line x1="19" y1="33" x2="26" y2="33" stroke="#DDD4C3" stroke-width="2.1" stroke-linecap="round"/>
    <circle cx="42" cy="27" r="4.8" fill="#F6D57E" stroke="#9B6E24" stroke-width="1.3"/>
    <path d="M36 37c2.8-1.5 6.2-1.5 9 0" stroke="#A6BFA9" stroke-width="2.1" stroke-linecap="round"/>
    <path d="M31 15h3v15l-1.5-2-1.5 2V15z" fill="#E397A3" stroke="#4D4334" stroke-width="1.2" stroke-linejoin="round"/>
  </svg>`,

  sunIcon: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M3 12h2M19 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"/></svg>`,

  notebookCoverMotif: `<svg viewBox="0 0 40 40" width="32" height="32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M20 31V15" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity="0.65"/>
    <path d="M20 21c-2.5-8-11-9-13-3 3 5.5 9 6 13 3z" fill="currentColor" opacity="0.22" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M20 19c2.5-8 11-9 13-3-3 5.5-9 6-13 3z" fill="currentColor" opacity="0.16" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
    <circle cx="20" cy="10" r="2.2" fill="currentColor" opacity="0.55"/>
  </svg>`,

  emptySprout: `<svg viewBox="0 0 96 86" width="96" height="86" fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="48" cy="76" rx="30" ry="6" fill="#E7EEE6"/>
    <path d="M28 48h40l-4.5 22a6 6 0 01-5.8 4.8H38.3a6 6 0 01-5.8-4.8L28 48z" fill="#F3E5D8" stroke="#3B5142" stroke-width="2" stroke-linejoin="round"/>
    <rect x="24" y="42" width="48" height="8" rx="4" fill="#E5CBB5" stroke="#3B5142" stroke-width="2"/>
    <path d="M39 60c1.4-1.3 3-1.3 4.2 0M52.8 60c1.4-1.3 3-1.3 4.2 0" stroke="#3B5142" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M46 65c1.3 1.1 2.7 1.1 4 0" stroke="#3B5142" stroke-width="1.7" stroke-linecap="round"/>
    <line x1="48" y1="42" x2="48" y2="25" stroke="#4D7E62" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M48 28c-3-12-16-14-19-5 4 7 12 8 19 5z" fill="#8CC098" stroke="#3B5142" stroke-width="1.9" stroke-linejoin="round"/>
    <path d="M48 25c3-13 16-15 19-6-4 8-12 9-19 6z" fill="#AAD2B2" stroke="#3B5142" stroke-width="1.9" stroke-linejoin="round"/>
    <circle cx="71" cy="18" r="2.6" fill="#F1C974"/>
    <circle cx="24" cy="24" r="2" fill="#E79EA9"/>
  </svg>`,

  balanceScale: `<svg viewBox="0 0 84 68" width="76" height="62" fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="42" cy="60" rx="28" ry="5" fill="#F0EAE8"/>
    <line x1="42" y1="12" x2="42" y2="57" stroke="#463D3B" stroke-width="2.2" stroke-linecap="round"/>
    <rect x="28" y="54" width="28" height="6" rx="3" fill="#DECAC3" stroke="#463D3B" stroke-width="1.8"/>
    <line x1="16" y1="18" x2="68" y2="24" stroke="#463D3B" stroke-width="2.3" stroke-linecap="round"/>
    <circle cx="42" cy="21" r="4" fill="#F3CA77" stroke="#463D3B" stroke-width="1.8"/>
    <path d="M16 18l-8 17h16l-8-17z" stroke="#463D3B" stroke-width="1.4" stroke-linejoin="round"/>
    <path d="M6 35a10 7 0 0020 0H6z" fill="#F3C4CC" stroke="#463D3B" stroke-width="1.8"/>
    <path d="M68 24l-8 17h16l-8-17z" stroke="#463D3B" stroke-width="1.4" stroke-linejoin="round"/>
    <path d="M58 41a10 7 0 0020 0H58z" fill="#B5D4BC" stroke="#463D3B" stroke-width="1.8"/>
    <circle cx="16" cy="31" r="4" fill="#E88F9D"/>
    <circle cx="68" cy="37" r="4" fill="#F1C974"/>
  </svg>`,

  jar(pct) {
    const p = Math.max(4, Math.min(100, Number(pct) || 0));
    const fillH = Math.round((p / 100) * 38);
    const fillY = 58 - fillH;
    return `<svg viewBox="0 0 64 68" width="56" height="60" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="6" width="24" height="7" rx="3.5" fill="#E6C99E" stroke="#3B5142" stroke-width="1.9"/>
      <rect x="16" y="13" width="32" height="4" rx="2" fill="#D5B382" stroke="#3B5142" stroke-width="1.8"/>
      <path d="M14 20c0-3 3-4 6-4h24c3 0 6 1 6 4v31c0 7-5 11-12 11H26c-7 0-12-4-12-11V20z" fill="#FFFFFF" stroke="#3B5142" stroke-width="2"/>
      <clipPath id="jarclip-${p}">
        <path d="M16 20c0-1.5 1.5-2 4-2h24c2.5 0 4 .5 4 2v30c0 5.5-4 9-10 9H26c-6 0-10-3.5-10-9V20z"/>
      </clipPath>
      <g clip-path="url(#jarclip-${p})">
        <rect x="14" y="${fillY}" width="36" height="${fillH + 6}" fill="#F6DF9E"/>
        <ellipse cx="32" cy="${fillY}" rx="18" ry="3.2" fill="#FCEEC4"/>
        ${p >= 22 ? `<circle cx="25" cy="52" r="4.2" fill="#EFC367" stroke="#9D7226" stroke-width="1.2"/>` : ""}
        ${p >= 40 ? `<circle cx="38" cy="50" r="4.6" fill="#F3CE7E" stroke="#9D7226" stroke-width="1.2"/>` : ""}
        ${p >= 65 ? `<circle cx="31" cy="40" r="4.2" fill="#EFC367" stroke="#9D7226" stroke-width="1.2"/>` : ""}
      </g>
      <path d="M21 26v18" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" opacity="0.72"/>
    </svg>`;
  },

  goalPlant(pct) {
    const p = Math.max(0, Math.min(100, Number(pct) || 0));
    const stage = p >= 100 ? 4 : p >= 65 ? 3 : p >= 30 ? 2 : 1;
    return `<svg viewBox="0 0 56 58" width="48" height="50" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="28" cy="52" rx="18" ry="4" fill="#E7EEE6"/>
      <path d="M16 38h24l-3 12a3.5 3.5 0 01-3.4 2.8H22.4A3.5 3.5 0 0119 50L16 38z" fill="#EEDBC8" stroke="#365140" stroke-width="1.8" stroke-linejoin="round"/>
      <rect x="13" y="34" width="30" height="5.5" rx="2.7" fill="#DEC2A8" stroke="#365140" stroke-width="1.8"/>
      ${stage === 1 ? `
        <path d="M28 34c-3-4-2-9 2-9s5 5 0 9" fill="#9BC9A4" stroke="#365140" stroke-width="1.6"/>
      ` : ""}
      ${stage === 2 ? `
        <line x1="28" y1="34" x2="28" y2="20" stroke="#4D7E62" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M28 24c-2-7-10-8-12-2 2 5 8 5 12 2z" fill="#89BF95" stroke="#365140" stroke-width="1.6"/>
        <path d="M28 22c2-7 10-8 12-2-2 5-8 5-12 2z" fill="#A5D2AF" stroke="#365140" stroke-width="1.6"/>
      ` : ""}
      ${stage === 3 ? `
        <line x1="28" y1="34" x2="28" y2="14" stroke="#4D7E62" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M28 25c-2-6-10-7-12-2 2 5 8 5 12 2z" fill="#81B78E" stroke="#365140" stroke-width="1.6"/>
        <path d="M28 22c2-6 10-7 12-2-2 5-8 5-12 2z" fill="#9ECDA8" stroke="#365140" stroke-width="1.6"/>
        <circle cx="28" cy="12" r="4.5" fill="#F0B8C2" stroke="#365140" stroke-width="1.6"/>
      ` : ""}
      ${stage === 4 ? `
        <line x1="28" y1="34" x2="28" y2="15" stroke="#4D7E62" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M28 26c-2-6-11-7-12-2 2 5 8 5 12 2z" fill="#81B78E" stroke="#365140" stroke-width="1.6"/>
        <path d="M28 24c2-6 11-7 12-2-2 5-8 5-12 2z" fill="#9ECDA8" stroke="#365140" stroke-width="1.6"/>
        <circle cx="28" cy="8" r="4.2" fill="#F2AEBA"/>
        <circle cx="21.5" cy="12.5" r="4.2" fill="#F5C3CC"/>
        <circle cx="34.5" cy="12.5" r="4.2" fill="#F5C3CC"/>
        <circle cx="24" cy="18.5" r="4" fill="#F2AEBA"/>
        <circle cx="32" cy="18.5" r="4" fill="#F2AEBA"/>
        <circle cx="28" cy="13.5" r="3.6" fill="#F6D782" stroke="#9B6E24" stroke-width="1.2"/>
      ` : ""}
    </svg>`;
  },
};

function esc(v) {
  return String(v == null ? "" : v)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function uid(prefix) {
  return (prefix || "id") + "_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 6);
}

function todayStr() {
  const d = new Date();
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}

function offsetDateStr(days) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}

function fmtShortDate(s) {
  if (!s) return "";
  const parts = String(s).split("-");
  if (parts.length !== 3) return s;
  return Number(parts[1]) + "/" + Number(parts[2]);
}

function fmtNum(n) {
  const x = Number(n) || 0;
  return x % 1 === 0 ? x.toLocaleString("zh-CN") : x.toLocaleString("zh-CN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function iconForShop(kind) {
  return ICONS[kind] || ICONS.gift;
}

function iconForCategory(cat) {
  const map = {
    餐饮: ICONS.bowl,
    交通: ICONS.bus,
    购物: ICONS.bag,
    娱乐: ICONS.game,
    学习: ICONS.book,
    日用: ICONS.tea,
    健康: ICONS.heart,
    工资: ICONS.coin,
    补贴: ICONS.star,
    其他: ICONS.leaf,
  };
  return map[cat] || ICONS.leaf;
}

const EXPENSE_CATS = ["餐饮", "交通", "购物", "娱乐", "学习", "日用", "其他"];
const INCOME_CATS = ["工资", "补贴", "其他"];
const CAT_COLORS = {
  餐饮: "#D47A86",
  交通: "#5B8FA8",
  购物: "#8A7AA5",
  娱乐: "#C99345",
  学习: "#4E7E63",
  日用: "#7FA59B",
  其他: "#9DA8A0",
  工资: "#4E7E63",
  补贴: "#C99345",
};

const QUADRANTS = [
  { id: "q1", label: "紧急重要", sub: "优先完成", bg: "#FDF3F4", bd: "#F1D4D8", ink: "#A84F5E" },
  { id: "q2", label: "重要不紧急", sub: "计划推进", bg: "#F2F8F3", bd: "#D3E6D8", ink: "#3C6E52" },
  { id: "q3", label: "紧急不重要", sub: "快速处理", bg: "#FCF6EA", bd: "#EEDBB7", ink: "#996926" },
  { id: "q4", label: "不紧急不重要", sub: "稍后安排", bg: "#F1F6FA", bd: "#CFE0EC", ink: "#436E8A" },
];

const SHOP_ICON_OPTIONS = [
  { id: "tea", label: "茶饮" },
  { id: "game", label: "游戏" },
  { id: "gift", label: "礼物" },
  { id: "ticket", label: "券卡" },
  { id: "music", label: "音乐" },
  { id: "book", label: "阅读" },
  { id: "heart", label: "陪伴" },
  { id: "star", label: "特别" },
];

const SCOPE_ITEMS = [
  { key: "todos", label: "待办与习惯进度" },
  { key: "ledger", label: "记账与存钱计划" },
  { key: "buyOrNot", label: "买不买心动清单" },
  { key: "goals", label: "短期与长期目标" },
  { key: "goodNews", label: "好消息正念本子" },
  { key: "shop", label: "积分与兑换记录" },
];

const MOOD_OPTIONS = [
  { id: "sun", label: "晴朗", color: "#C5883A", bg: "#FCF2DF" },
  { id: "leaf", label: "平静", color: "#4B7D61", bg: "#E9F2EC" },
  { id: "heart", label: "温暖", color: "#C96A78", bg: "#FCEEEF" },
  { id: "star", label: "小确幸", color: "#786794", bg: "#F1EDF7" },
];

const NOTEBOOK_PALETTES = [
  {
    id: "sunset",
    bg: "#F8E1D8",
    spine: "rgba(155,96,82,0.22)",
    ink: "#4A3132",
    muted: "#845E5E",
    border: "#ECC9BF",
    dot: "#C97D71",
    ring: "#FFF7F3",
    monogramBg: "linear-gradient(145deg,#FCE7DC,#E6EAF8)",
    btnBg: "#C97D71",
  },
  {
    id: "honey",
    bg: "#FBEED1",
    spine: "rgba(154,116,58,0.22)",
    ink: "#4E3A24",
    muted: "#8B6F4B",
    border: "#EDD6AE",
    dot: "#C98D44",
    ring: "#FFFCF2",
    monogramBg: "linear-gradient(145deg,#FFF4CC,#F8D9D6)",
    btnBg: "#C98D44",
  },
  {
    id: "starry",
    bg: "#DFE4F5",
    spine: "rgba(74,88,136,0.24)",
    ink: "#2E3654",
    muted: "#626C91",
    border: "#C9D0EB",
    dot: "#7080B5",
    ring: "#F6F8FF",
    monogramBg: "linear-gradient(145deg,#E7E2F7,#C9DCF2)",
    btnBg: "#6676AA",
  },
  {
    id: "berry",
    bg: "#FBE3E6",
    spine: "rgba(158,82,94,0.22)",
    ink: "#512F36",
    muted: "#90606A",
    border: "#F0C8CF",
    dot: "#CB7182",
    ring: "#FFF7F8",
    monogramBg: "linear-gradient(145deg,#FDE2E7,#FFF1DF)",
    btnBg: "#C76D7E",
  },
  {
    id: "mint",
    bg: "#DEF0E7",
    spine: "rgba(62,114,88,0.22)",
    ink: "#254033",
    muted: "#587867",
    border: "#C2DFD1",
    dot: "#548F73",
    ring: "#F6FCF8",
    monogramBg: "linear-gradient(145deg,#DAF2EA,#EFF7DF)",
    btnBg: "#4E896D",
  },
];

const ME_PALETTE = {
  id: "me",
  bg: "#E7F1E5",
  spine: "rgba(62,102,74,0.24)",
  ink: "#243A2C",
  muted: "#5B7462",
  border: "#CBE0C9",
  dot: "#4B7D61",
  ring: "#FFFDF6",
  monogramBg: "linear-gradient(145deg,#F9F3DF,#E1F0DE)",
  btnBg: "#4B7D61",
};

function iconForMood(mood) {
  if (mood === "sun") return ART.sunIcon;
  if (mood === "heart") return ICONS.heart;
  if (mood === "star") return ICONS.star;
  return ICONS.leaf;
}

function moodMeta(mood) {
  return MOOD_OPTIONS.find((m) => m.id === mood) || MOOD_OPTIONS[1];
}

function paletteForOwner(id, idx) {
  if (id === "me") return ME_PALETTE;
  return NOTEBOOK_PALETTES[Math.abs(Number(idx) || 0) % NOTEBOOK_PALETTES.length];
}

function safeAvatarUrl(raw) {
  const s = String(raw || "").trim();
  if (!s) return "";
  if (/^(https?:\/\/|data:image\/|blob:|\/|\.\/)/i.test(s)) return s;
  return "";
}

function renderPersonaBadge(persona, nameFallback, size, extraStyle) {
  const sz = Number(size) || 26;
  const name = String((persona && persona.name) || nameFallback || "角");
  const av = persona ? safeAvatarUrl(persona.avatar) : "";
  const initial = name.slice(0, 1);
  let hash = 0;
  for (let i = 0; i < name.length; i += 1) hash = (hash * 31 + name.charCodeAt(i)) | 0;
  const pal = NOTEBOOK_PALETTES[Math.abs(hash) % NOTEBOOK_PALETTES.length];
  const fz = Math.max(10, Math.round(sz * 0.42));
  return `<span class="sl-pav" style="width:${sz}px;height:${sz}px;font-size:${fz}px;background:${pal.monogramBg};color:${pal.ink};${extraStyle || ""}">${esc(initial)}${av ? `<img src="${esc(av)}" alt="${esc(name)}" referrerpolicy="no-referrer" data-avatar-img="1" />` : ""}</span>`;
}

const GOOD_NEWS_SEEDS = [
  "抬头看见窗外云朵、阳光或天气的小变化",
  "路边偶然遇见的小动物、花草或树叶",
  "今天吃喝到的一口合胃口的小点心或饮品温度",
  "整理桌面、包包或屋子某个角落后变清爽的瞬间",
  "翻书、听歌或路过时撞见的一句合心意的话",
  "偶然听到的一段温暖或可爱的小对话",
  "时间刚刚好赶上绿灯、车次或避开一阵风的小巧合",
  "做完一件拖了几天的小事后的轻松感",
  "闻到的一种让人安心的气味（雨后、书页、皂香、木头）",
  "街角小店或常去的地方发现的一点新变化",
  "翻出的一件旧小物带来的温柔回忆",
  "傍晚放慢脚步吹风散步时的一小段安静",
  "帮别人搭了把手，或被别人顺手照顾到的小善意",
  "发呆或伸懒腰时突然想通的一个小念头",
  "指尖摸到喜欢材质（棉麻、瓷杯、纸张）的踏实感",
  "对明天或周末突然冒出来的一件小小期待",
];

function renderCoverArt(themeId, uidSuffix) {
  const gid = "slcv_" + themeId + "_" + String(uidSuffix || 0).replace(/[^a-zA-Z0-9]/g, "");
  if (themeId === "me") {
    return `<svg viewBox="0 0 260 360" preserveAspectRatio="xMidYMid slice" class="sl-nb-art" aria-hidden="true">
      <defs>
        <linearGradient id="${gid}" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stop-color="#FFF5D9"/>
          <stop offset="52%" stop-color="#EAF3E1"/>
          <stop offset="100%" stop-color="#CCE1C5"/>
        </linearGradient>
        <radialGradient id="${gid}s" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#FFEBA8" stop-opacity="0.9"/>
          <stop offset="100%" stop-color="#FFEBA8" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="260" height="360" fill="url(#${gid})"/>
      <circle cx="206" cy="64" r="64" fill="url(#${gid}s)"/>
      <circle cx="206" cy="64" r="24" fill="#FCE29C" opacity="0.72"/>
      <!-- puffy clouds -->
      <path d="M22 86 C22 76 32 70 42 74 C46 62 64 60 72 72 C82 70 90 78 88 86 Z" fill="#FFFFFF" opacity="0.82"/>
      <path d="M168 118 C168 110 176 106 184 109 C188 100 202 99 208 108 C216 106 222 112 220 118 Z" fill="#FFFFFF" opacity="0.72"/>
      <!-- gentle polka & grain -->
      <circle cx="48" cy="148" r="2.2" fill="#8BB28C" opacity="0.45"/>
      <circle cx="218" cy="158" r="2.5" fill="#D4AC6E" opacity="0.4"/>
      <circle cx="36" cy="212" r="2.6" fill="#FFFFFF" opacity="0.65"/>
      <circle cx="228" cy="216" r="2.2" fill="#FFFFFF" opacity="0.65"/>
      <!-- corner botanical leaves -->
      <path d="M10 34 Q36 22 46 56 Q24 52 10 34 Z" fill="#A9CBA6" opacity="0.55"/>
      <path d="M26 16 Q46 18 52 44 Q32 38 26 16 Z" fill="#8EB78C" opacity="0.45"/>
      <path d="M250 38 Q226 24 218 58 Q238 54 250 38 Z" fill="#A9CBA6" opacity="0.5"/>
      <!-- rolling hills -->
      <path d="M0 286 Q72 252 142 280 T260 272 L260 360 L0 360 Z" fill="#B8D5B1" opacity="0.78"/>
      <path d="M0 310 Q90 284 176 308 T260 298 L260 360 L0 360 Z" fill="#9FC59B" opacity="0.75"/>
      <!-- cute white daisies -->
      <g transform="translate(46,304)">
        <circle cx="-5" cy="0" r="4" fill="#FFFDF7"/><circle cx="5" cy="0" r="4" fill="#FFFDF7"/>
        <circle cx="0" cy="-5" r="4" fill="#FFFDF7"/><circle cx="0" cy="5" r="4" fill="#FFFDF7"/>
        <circle cx="0" cy="0" r="3.4" fill="#F0C05A"/>
      </g>
      <g transform="translate(212,298) scale(0.85)">
        <circle cx="-5" cy="0" r="4" fill="#FFFDF7"/><circle cx="5" cy="0" r="4" fill="#FFFDF7"/>
        <circle cx="0" cy="-5" r="4" fill="#FFFDF7"/><circle cx="0" cy="5" r="4" fill="#FFFDF7"/>
        <circle cx="0" cy="0" r="3.4" fill="#F0C05A"/>
      </g>
      <!-- stitched inner frame -->
      <rect x="16" y="16" width="228" height="328" rx="14" fill="none" stroke="#FFFFFF" stroke-opacity="0.72" stroke-width="1.4" stroke-dasharray="4 4"/>
    </svg>`;
  }
  if (themeId === "sunset") {
    return `<svg viewBox="0 0 260 360" preserveAspectRatio="xMidYMid slice" class="sl-nb-art" aria-hidden="true">
      <defs>
        <linearGradient id="${gid}" x1="0" y1="0" x2="0.2" y2="1">
          <stop offset="0%" stop-color="#FCE4CF"/>
          <stop offset="46%" stop-color="#F8D2D8"/>
          <stop offset="100%" stop-color="#BFD5EB"/>
        </linearGradient>
      </defs>
      <rect width="260" height="360" fill="url(#${gid})"/>
      <circle cx="62" cy="70" r="34" fill="#FFF0D6" opacity="0.62"/>
      <!-- crescent moon -->
      <path d="M206 54 A18 18 0 1 0 222 76 A14 14 0 1 1 206 54 Z" fill="#FFF7DF" opacity="0.92"/>
      <!-- 4-point sparkles -->
      <path d="M168 48 L170 55 L177 57 L170 59 L168 66 L166 59 L159 57 L166 55 Z" fill="#FFF9EA" opacity="0.9"/>
      <path d="M56 122 L57.5 127 L62.5 128.5 L57.5 130 L56 135 L54.5 130 L49.5 128.5 L54.5 127 Z" fill="#FFF9EA" opacity="0.82"/>
      <!-- soft clouds -->
      <path d="M16 102 C16 92 26 88 36 92 C42 78 62 78 68 92 C78 88 88 94 86 102 Z" fill="#FFFFFF" opacity="0.72"/>
      <path d="M172 126 C172 118 180 114 190 118 C194 108 210 108 216 118 C224 116 232 120 230 126 Z" fill="#FFFFFF" opacity="0.68"/>
      <!-- gentle ocean waves -->
      <path d="M0 284 Q65 268 130 284 T260 280 L260 360 L0 360 Z" fill="#A6C4DF" opacity="0.72"/>
      <path d="M0 306 Q65 292 130 306 T260 302 L260 360 L0 360 Z" fill="#8FB3D4" opacity="0.74"/>
      <path d="M0 330 Q65 318 130 330 T260 326 L260 360 L0 360 Z" fill="#7CA3C8" opacity="0.62"/>
      <!-- tiny paper boat -->
      <g transform="translate(196,282)">
        <polygon points="-14,0 14,0 9,7 -9,7" fill="#FFFDF8"/>
        <polygon points="0,-16 0,0 11,0" fill="#FFE8DC"/>
        <polygon points="0,-12 0,0 -8,0" fill="#FFFFFF"/>
      </g>
      <circle cx="42" cy="206" r="2.2" fill="#FFF7F0" opacity="0.75"/>
      <circle cx="222" cy="198" r="2.2" fill="#FFF7F0" opacity="0.75"/>
      <rect x="16" y="16" width="228" height="328" rx="14" fill="none" stroke="#FFFFFF" stroke-opacity="0.74" stroke-width="1.4" stroke-dasharray="4 4"/>
    </svg>`;
  }
  if (themeId === "honey") {
    return `<svg viewBox="0 0 260 360" preserveAspectRatio="xMidYMid slice" class="sl-nb-art" aria-hidden="true">
      <defs>
        <linearGradient id="${gid}" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stop-color="#FFF4C9"/>
          <stop offset="56%" stop-color="#FCE4CC"/>
          <stop offset="100%" stop-color="#F7CFD3"/>
        </linearGradient>
      </defs>
      <rect width="260" height="360" fill="url(#${gid})"/>
      <!-- soft arched window frame -->
      <path d="M36 330 L36 128 A94 94 0 0 1 224 128 L224 330 Z" fill="#FFFFFF" opacity="0.28"/>
      <!-- gingham pastel bottom band -->
      <rect x="0" y="288" width="260" height="72" fill="#F4C7C9" opacity="0.42"/>
      <g opacity="0.32" fill="#FFFFFF">
        <rect x="0" y="302" width="260" height="12"/>
        <rect x="0" y="330" width="260" height="12"/>
        <rect x="26" y="288" width="14" height="72"/>
        <rect x="78" y="288" width="14" height="72"/>
        <rect x="130" y="288" width="14" height="72"/>
        <rect x="182" y="288" width="14" height="72"/>
        <rect x="234" y="288" width="14" height="72"/>
      </g>
      <!-- cute scattered chamomile flowers -->
      <g transform="translate(46,74)">
        <circle cx="-6" cy="0" r="5" fill="#FFFDF7"/><circle cx="6" cy="0" r="5" fill="#FFFDF7"/>
        <circle cx="0" cy="-6" r="5" fill="#FFFDF7"/><circle cx="0" cy="6" r="5" fill="#FFFDF7"/>
        <circle cx="0" cy="0" r="4" fill="#EBB04A"/>
      </g>
      <g transform="translate(210,86) scale(0.85)">
        <circle cx="-6" cy="0" r="5" fill="#FFFDF7"/><circle cx="6" cy="0" r="5" fill="#FFFDF7"/>
        <circle cx="0" cy="-6" r="5" fill="#FFFDF7"/><circle cx="0" cy="6" r="5" fill="#FFFDF7"/>
        <circle cx="0" cy="0" r="4" fill="#EBB04A"/>
      </g>
      <g transform="translate(52,258) scale(0.8)">
        <circle cx="-6" cy="0" r="5" fill="#FFFDF7"/><circle cx="6" cy="0" r="5" fill="#FFFDF7"/>
        <circle cx="0" cy="-6" r="5" fill="#FFFDF7"/><circle cx="0" cy="6" r="5" fill="#FFFDF7"/>
        <circle cx="0" cy="0" r="4" fill="#EBB04A"/>
      </g>
      <!-- tiny bow at top center -->
      <g transform="translate(130,36)" fill="#E79BA2" opacity="0.82">
        <path d="M0 0 C-14 -12 -22 4 -4 6 Z"/>
        <path d="M0 0 C14 -12 22 4 4 6 Z"/>
        <circle cx="0" cy="2" r="3.5" fill="#D9818B"/>
      </g>
      <!-- tiny honey hearts -->
      <circle cx="40" cy="182" r="3" fill="#F2B89B" opacity="0.6"/>
      <circle cx="224" cy="196" r="3" fill="#F2B89B" opacity="0.6"/>
      <circle cx="204" cy="252" r="4" fill="#FFFFFF" opacity="0.65"/>
      <rect x="16" y="16" width="228" height="328" rx="14" fill="none" stroke="#FFFFFF" stroke-opacity="0.78" stroke-width="1.4" stroke-dasharray="4 4"/>
    </svg>`;
  }
  if (themeId === "starry") {
    return `<svg viewBox="0 0 260 360" preserveAspectRatio="xMidYMid slice" class="sl-nb-art" aria-hidden="true">
      <defs>
        <linearGradient id="${gid}" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stop-color="#E9E4F7"/>
          <stop offset="52%" stop-color="#D2DDF3"/>
          <stop offset="100%" stop-color="#B1C6E4"/>
        </linearGradient>
      </defs>
      <rect width="260" height="360" fill="url(#${gid})"/>
      <!-- delicate hanging stars -->
      <line x1="62" y1="16" x2="62" y2="62" stroke="#FFFFFF" stroke-opacity="0.75" stroke-width="1.2"/>
      <path d="M62 56 L64.5 64 L72.5 66.5 L64.5 69 L62 77 L59.5 69 L51.5 66.5 L59.5 64 Z" fill="#FFF9E2"/>
      <line x1="198" y1="16" x2="198" y2="82" stroke="#FFFFFF" stroke-opacity="0.75" stroke-width="1.2"/>
      <path d="M198 76 L200 82 L206 84 L200 86 L198 92 L196 86 L190 84 L196 82 Z" fill="#FFF9E2"/>
      <!-- crescent moon -->
      <path d="M136 42 A14 14 0 1 0 148 59 A11 11 0 1 1 136 42 Z" fill="#FFF8DC" opacity="0.95"/>
      <!-- soft clouds -->
      <path d="M14 116 C14 106 24 102 32 106 C38 96 54 96 60 106 C68 104 76 108 74 116 Z" fill="#FFFFFF" opacity="0.62"/>
      <path d="M174 202 C174 194 182 190 190 194 C196 184 210 184 216 194 C224 192 232 196 230 202 Z" fill="#FFFFFF" opacity="0.54"/>
      <!-- misty pine hills -->
      <path d="M0 286 Q72 256 146 286 T260 274 L260 360 L0 360 Z" fill="#9BB3D6" opacity="0.72"/>
      <path d="M0 314 Q84 290 170 314 T260 302 L260 360 L0 360 Z" fill="#829CC4" opacity="0.72"/>
      <!-- cute minimalist trees -->
      <polygon points="44,296 34,316 54,316" fill="#6F89B0" opacity="0.72"/>
      <polygon points="56,288 44,312 68,312" fill="#7B96BE" opacity="0.78"/>
      <polygon points="212,288 200,312 224,312" fill="#6F89B0" opacity="0.72"/>
      <!-- firefly specks -->
      <circle cx="42" cy="186" r="2.6" fill="#FFF8DC" opacity="0.88"/>
      <circle cx="222" cy="148" r="2.2" fill="#FFF8DC" opacity="0.85"/>
      <circle cx="114" cy="264" r="2.2" fill="#FFF8DC" opacity="0.75"/>
      <circle cx="176" cy="272" r="1.9" fill="#FFF8DC" opacity="0.72"/>
      <rect x="16" y="16" width="228" height="328" rx="14" fill="none" stroke="#FFFFFF" stroke-opacity="0.68" stroke-width="1.4" stroke-dasharray="4 4"/>
    </svg>`;
  }
  if (themeId === "berry") {
    return `<svg viewBox="0 0 260 360" preserveAspectRatio="xMidYMid slice" class="sl-nb-art" aria-hidden="true">
      <defs>
        <linearGradient id="${gid}" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stop-color="#FDE5E8"/>
          <stop offset="56%" stop-color="#FFF0E3"/>
          <stop offset="100%" stop-color="#F7D5D0"/>
        </linearGradient>
      </defs>
      <rect width="260" height="360" fill="url(#${gid})"/>
      <!-- soft vertical ribbon stripes -->
      <g fill="#FFFFFF" opacity="0.28">
        <rect x="28" y="0" width="18" height="360"/>
        <rect x="78" y="0" width="18" height="360"/>
        <rect x="128" y="0" width="18" height="360"/>
        <rect x="178" y="0" width="18" height="360"/>
        <rect x="228" y="0" width="18" height="360"/>
      </g>
      <!-- cute hand-drawn strawberries -->
      <g transform="translate(52,82) rotate(-14)">
        <path d="M0 -8 C10 -8 12 6 0 16 C-12 6 -10 -8 0 -8 Z" fill="#E88191"/>
        <path d="M-7 -8 Q0 -14 7 -8 Q2 -4 -7 -8 Z" fill="#7FB086"/>
        <circle cx="-3" cy="1" r="1.1" fill="#FFF7DF"/><circle cx="3" cy="1" r="1.1" fill="#FFF7DF"/><circle cx="0" cy="7" r="1.1" fill="#FFF7DF"/>
      </g>
      <g transform="translate(210,270) rotate(12) scale(0.92)">
        <path d="M0 -8 C10 -8 12 6 0 16 C-12 6 -10 -8 0 -8 Z" fill="#E88191"/>
        <path d="M-7 -8 Q0 -14 7 -8 Q2 -4 -7 -8 Z" fill="#7FB086"/>
        <circle cx="-3" cy="1" r="1.1" fill="#FFF7DF"/><circle cx="3" cy="1" r="1.1" fill="#FFF7DF"/><circle cx="0" cy="7" r="1.1" fill="#FFF7DF"/>
      </g>
      <!-- tiny blush petals -->
      <ellipse cx="206" cy="78" rx="8" ry="4" transform="rotate(-24 206 78)" fill="#F3B2BC" opacity="0.72"/>
      <ellipse cx="44" cy="276" rx="7" ry="3.5" transform="rotate(28 44 276)" fill="#F3B2BC" opacity="0.72"/>
      <circle cx="192" cy="128" r="3" fill="#FFFFFF" opacity="0.8"/>
      <circle cx="62" cy="218" r="3" fill="#FFFFFF" opacity="0.8"/>
      <rect x="16" y="16" width="228" height="328" rx="14" fill="none" stroke="#FFFFFF" stroke-opacity="0.78" stroke-width="1.4" stroke-dasharray="4 4"/>
    </svg>`;
  }
  return `<svg viewBox="0 0 260 360" preserveAspectRatio="xMidYMid slice" class="sl-nb-art" aria-hidden="true">
    <defs>
      <linearGradient id="${gid}" x1="0" y1="0" x2="0.4" y2="1">
        <stop offset="0%" stop-color="#DDF1EA"/>
        <stop offset="52%" stop-color="#EFF7E5"/>
        <stop offset="100%" stop-color="#CBE4D1"/>
      </linearGradient>
    </defs>
    <rect width="260" height="360" fill="url(#${gid})"/>
    <!-- diagonal sunbeams -->
    <polygon points="0,0 110,0 40,360 0,360" fill="#FFFFFF" opacity="0.22"/>
    <polygon points="150,0 220,0 140,360 80,360" fill="#FFFFFF" opacity="0.16"/>
    <!-- top trailing ivy -->
    <path d="M12 34 Q82 54 148 32 T252 46" fill="none" stroke="#7DAA8B" stroke-width="2" opacity="0.55"/>
    <ellipse cx="48" cy="48" rx="8" ry="4.5" transform="rotate(-24 48 48)" fill="#88BA97" opacity="0.75"/>
    <ellipse cx="98" cy="46" rx="7" ry="4" transform="rotate(22 98 46)" fill="#9ECAA8" opacity="0.72"/>
    <ellipse cx="182" cy="44" rx="8" ry="4.5" transform="rotate(-18 182 44)" fill="#88BA97" opacity="0.72"/>
    <!-- gentle meadow hills -->
    <path d="M0 296 Q80 266 160 294 T260 284 L260 360 L0 360 Z" fill="#A9CFB2" opacity="0.68"/>
    <circle cx="52" cy="180" r="2.8" fill="#FFFFFF" opacity="0.82"/>
    <circle cx="212" cy="212" r="3" fill="#FFFFFF" opacity="0.82"/>
    <circle cx="196" cy="144" r="2.2" fill="#82B392" opacity="0.5"/>
    <!-- cute floating butterfly -->
    <g transform="translate(204,102) rotate(-14)" fill="#FFFFFF" opacity="0.88">
      <ellipse cx="-6" cy="-2" rx="7" ry="5" transform="rotate(-20 -6 -2)"/>
      <ellipse cx="6" cy="-2" rx="7" ry="5" transform="rotate(20 6 -2)"/>
      <ellipse cx="-4" cy="5" rx="4.5" ry="3.5"/>
      <ellipse cx="4" cy="5" rx="4.5" ry="3.5"/>
    </g>
    <rect x="16" y="16" width="228" height="328" rx="14" fill="none" stroke="#FFFFFF" stroke-opacity="0.76" stroke-width="1.4" stroke-dasharray="4 4"/>
  </svg>`;
}

function renderMeMedallionArt() {
  return `<svg viewBox="0 0 64 64" style="width:50px;height:50px;" aria-hidden="true">
    <path d="M22 40 L42 40 L39 52 L25 52 Z" fill="#DC9B7E"/>
    <rect x="20" y="36" width="24" height="5" rx="2.5" fill="#E8AC8F"/>
    <path d="M32 36 L32 22" stroke="#4B7D61" stroke-width="3" stroke-linecap="round"/>
    <path d="M32 26 C22 24 18 14 26 12 C32 10 34 19 32 26 Z" fill="#77AD84"/>
    <path d="M32 22 C40 20 46 12 39 10 C33 8 31 16 32 22 Z" fill="#5D966F"/>
    <circle cx="28" cy="45" r="1.4" fill="#5A3628"/>
    <circle cx="36" cy="45" r="1.4" fill="#5A3628"/>
    <path d="M29.5 47.5 Q32 49.5 34.5 47.5" fill="none" stroke="#5A3628" stroke-width="1.3" stroke-linecap="round"/>
    <circle cx="24.5" cy="46.5" r="1.8" fill="#F0B5A5" opacity="0.7"/>
    <circle cx="39.5" cy="46.5" r="1.8" fill="#F0B5A5" opacity="0.7"/>
  </svg>`;
}

function buildVoucherData(od) {
  return {
    orderId: od.id || "",
    title: String(od.title || "小芽兑换券"),
    code: String(od.code || "SL-0000"),
    characterId: String(od.characterId || ""),
    characterName: String(od.characterName || "角色"),
    date: String(od.date || todayStr()),
    price: Number(od.price || 0),
    icon: String(od.icon || "ticket"),
    used: Boolean(od.used),
  };
}

function buildVoucherHtml(v) {
  const safe = buildVoucherData(v);
  const encoded = esc(JSON.stringify(safe));
  const statusText = safe.used ? "已核销兑现" : "待兑现票根";
  const stampColor = safe.used ? "#7B8F83" : "#C96A7D";
  const stampBg = safe.used ? "#EDF2EE" : "#FFF1F4";
  const cardBg = safe.used
    ? "linear-gradient(135deg,#F6F8F6 0%,#EEF2EF 100%)"
    : "linear-gradient(135deg,#FFFDF9 0%,#FFF4F6 100%)";
  const stubBg = safe.used ? "#E9EFEA" : "#FCEEF2";
  const borderCol = safe.used ? "#D3DDD5" : "#EED5DC";
  const iconBg = safe.used ? "#E6ECE8" : "#FFE9EF";
  const iconCol = safe.used ? "#6A7E72" : "#B55D71";
  const stubInk = safe.used ? "#6F8276" : "#A65A6D";
  const iconSvg = iconForShop(safe.icon).replace('width="20" height="20"', 'width="18" height="18"');
  const bowSvg = `<svg viewBox="0 0 24 16" width="22" height="14" fill="none" stroke="${stubInk}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="opacity:.65;"><path d="M12 8C9 3.5 3.5 3 3.5 7.5S9.5 11.5 12 8z"/><path d="M12 8c3-4.5 8.5-5 8.5-.5S14.5 11.5 12 8z"/><circle cx="12" cy="8" r="1.4" fill="${stubInk}"/></svg>`;
  return `<div data-sprout-voucher="${encoded}" style="position:relative;display:flex;align-items:stretch;max-width:288px;background:${cardBg};border:1.5px solid ${borderCol};border-radius:18px;overflow:hidden;font-family:'Nunito','Noto Sans SC',sans-serif;color:#3A2F34;box-shadow:0 8px 20px -10px rgba(168,94,114,0.28);line-height:1.38;">
  <div style="flex:1;min-width:0;padding:12px 13px;display:flex;flex-direction:column;gap:7px;">
    <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
      <span style="font-size:10px;font-weight:700;letter-spacing:.08em;color:${stubInk};opacity:.85;">小芽甜蜜兑现券</span>
      ${bowSvg}
    </div>
    <div style="display:flex;align-items:center;gap:8px;">
      <span style="display:inline-flex;align-items:center;justify-content:center;width:32px;height:32px;border-radius:11px;background:${iconBg};color:${iconCol};flex-shrink:0;box-shadow:inset 0 0 0 1px rgba(255,255,255,.7);">${iconSvg}</span>
      <span style="font-size:14px;font-weight:800;color:#33282D;word-break:break-word;">${esc(safe.title)}</span>
    </div>
    <div style="font-size:11px;color:#7D6C73;">来自 ${esc(safe.characterName)} · ${esc(fmtShortDate(safe.date))}${safe.price ? ` · ${safe.price} 积分` : ""}</div>
    <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;padding-top:4px;border-top:1px dashed ${borderCol};">
      <span style="font-size:10.5px;font-weight:700;color:${stampColor};background:${stampBg};border:1px solid ${borderCol};border-radius:999px;padding:2px 8px;">${statusText}</span>
      <span style="font-family:monospace;font-size:10.5px;color:#9A848C;">${esc(safe.code)}</span>
    </div>
  </div>
  <div style="width:42px;border-left:1.5px dashed ${borderCol};background:${stubBg};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;padding:8px 2px;font-size:10px;font-weight:800;color:${stubInk};writing-mode:vertical-rl;letter-spacing:.2em;flex-shrink:0;">兑现券</div>
</div>`;
}

function parseVoucherFromMsg(msg) {
  if (!msg) return null;
  if (msg.voucher && typeof msg.voucher === "object") return buildVoucherData(msg.voucher);
  const raw = String(msg.content || "");
  const m = raw.match(/data-sprout-voucher="([^"]+)"/);
  if (m && m[1]) {
    try {
      const decoded = m[1]
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&amp;/g, "&");
      return buildVoucherData(JSON.parse(decoded));
    } catch (e) {}
  }
  const titleM = raw.match(/「([^」]+)」/);
  const codeM = raw.match(/SL-\d+/);
  return {
    orderId: "",
    title: titleM ? titleM[1] : "小芽兑换券",
    code: codeM ? codeM[0] : "SL-0000",
    characterId: "",
    characterName: "角色",
    date: todayStr(),
    price: 0,
    icon: "ticket",
    used: false,
  };
}

function buildWishShareData(w) {
  return {
    wishId: String((w && (w.wishId || w.id)) || ""),
    title: String((w && w.title) || "小心愿"),
    note: String((w && w.note) || ""),
    verifyNote: String((w && w.verifyNote) || ""),
    characterId: String((w && w.characterId) || ""),
    characterName: String((w && w.characterName) || "TA"),
    date: String((w && w.date) || todayStr()),
    points: Number((w && w.points) || 20),
    done: Boolean(w && w.done),
  };
}

function buildWishShareHtml(w) {
  const safe = buildWishShareData(w);
  const encoded = esc(JSON.stringify(safe));
  const bg = safe.done
    ? "linear-gradient(155deg,#F3FAF5 0%,#FFFDF9 100%)"
    : "linear-gradient(155deg,#FFF5F7 0%,#FCF7FF 58%,#FFFDF9 100%)";
  const tapeBg = safe.done ? "rgba(155,204,173,0.48)" : "rgba(244,184,202,0.52)";
  const accent = safe.done ? "#4B8263" : "#B95D79";
  const pillBg = safe.done ? "#E8F4EC" : "#FCEBF0";
  const dashCol = safe.done ? "#CBE0D2" : "#EED6DE";
  const headText = safe.done ? "心愿核销纪念卡" : "心愿完成小便签";
  const footText = safe.done
    ? "这份小心愿已经盖章收藏啦"
    : "我完成你的许愿订单啦，快帮我验收呀";
  const doodle = safe.done
    ? `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="${accent}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="opacity:.75;flex-shrink:0;"><path d="M12 3l2.2 5.4L20 10.6l-5.8 2.2L12 18.2l-2.2-5.4L4 10.6l5.8-2.2L12 3z"/></svg>`
    : `<svg viewBox="0 0 24 24" width="18" height="18" fill="#F2BACB" stroke="${accent}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" style="opacity:.85;flex-shrink:0;"><path d="M12 20s-7-4.6-7-9.8A4.2 4.2 0 0 1 12 7.5a4.2 4.2 0 0 1 7 2.7c0 5.2-7 9.8-7 9.8z"/></svg>`;
  return `<div data-sprout-wish="${encoded}" style="position:relative;max-width:280px;background:${bg};border-radius:18px;padding:18px 15px 13px;font-family:'Nunito','Noto Sans SC',sans-serif;color:#3B2F37;box-shadow:0 10px 24px -12px rgba(152,96,120,0.32),0 1px 0 rgba(255,255,255,0.9) inset;line-height:1.45;margin-top:6px;">
  <div style="position:absolute;top:-7px;left:50%;transform:translateX(-50%) rotate(-2deg);width:68px;height:14px;background:${tapeBg};border-radius:3px;box-shadow:0 2px 6px rgba(120,80,96,0.12);"></div>
  <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:7px;">
    <span style="font-size:10.5px;font-weight:700;letter-spacing:.06em;color:${accent};">${headText}</span>
    ${doodle}
  </div>
  <div style="font-size:15px;font-weight:800;color:#2F252B;word-break:break-word;margin-bottom:4px;">「${esc(safe.title)}」</div>
  <div style="font-size:11px;color:#87737E;margin-bottom:${safe.note || safe.verifyNote ? "8px" : "10px"};">给 ${esc(safe.characterName)} · ${esc(fmtShortDate(safe.date))}</div>
  ${safe.note ? `<div style="font-size:12px;color:#6E5A65;background:rgba(255,255,255,0.72);border-radius:10px;padding:7px 9px;margin-bottom:8px;">${esc(safe.note)}</div>` : ""}
  ${safe.verifyNote ? `<div style="font-size:12px;color:${accent};background:${pillBg};border-radius:10px;padding:7px 9px;margin-bottom:8px;">${esc(safe.characterName)}：${esc(safe.verifyNote)}</div>` : ""}
  <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding-top:8px;border-top:1px dashed ${dashCol};">
    <span style="font-size:11px;color:#7D6773;">${footText}</span>
    <span style="font-size:10.5px;font-weight:800;color:#996926;background:#FFF4DE;border-radius:999px;padding:2px 8px;flex-shrink:0;">+${safe.points} 积分</span>
  </div>
</div>`;
}

function parseWishFromMsg(msg) {
  if (!msg) return null;
  if (msg.wish && typeof msg.wish === "object") return buildWishShareData(msg.wish);
  const raw = String(msg.content || "");
  const m = raw.match(/data-sprout-wish="([^"]+)"/);
  if (m && m[1]) {
    try {
      const decoded = m[1]
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&amp;/g, "&");
      return buildWishShareData(JSON.parse(decoded));
    } catch (e) {}
  }
  const titleM = raw.match(/「([^」]+)」/);
  if (!titleM) return null;
  return buildWishShareData({ title: titleM[1] });
}

const WISH_DOODLES = [
  `<svg viewBox="0 0 24 24" width="18" height="18" fill="#F5C2D1" stroke="#C76A87" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20s-7-4.6-7-9.8A4.2 4.2 0 0 1 12 7.5a4.2 4.2 0 0 1 7 2.7c0 5.2-7 9.8-7 9.8z"/></svg>`,
  `<svg viewBox="0 0 24 24" width="18" height="18" fill="#E6DAF8" stroke="#8A6CB2" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2.2 5.4L20 10.6l-5.8 2.2L12 18.2l-2.2-5.4L4 10.6l5.8-2.2L12 3z"/></svg>`,
  `<svg viewBox="0 0 24 16" width="22" height="15" fill="#FDE6B8" stroke="#B6833A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 8C9 3.5 3.5 3 3.5 7.5S9.5 11.5 12 8z"/><path d="M12 8c3-4.5 8.5-5 8.5-.5S14.5 11.5 12 8z"/><circle cx="12" cy="8" r="1.4" fill="#B6833A"/></svg>`,
  `<svg viewBox="0 0 24 24" width="18" height="18" fill="#D4EFE0" stroke="#538A6C" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21c0-5 2-9 7-11-5 0-7 2-7 7 0-5-2-7-7-7 5 2 7 6 7 11z"/><circle cx="12" cy="5.5" r="2"/></svg>`,
];

function createSeedState(ctx) {
  const personas = safePersonas(ctx);
  const firstChar = personas[0] || { id: "char_default", name: "小友" };
  const secondChar = personas[1] || firstChar;
  const t0 = todayStr();
  const t1 = offsetDateStr(-1);
  const t2 = offsetDateStr(-2);
  const t3 = offsetDateStr(-3);
  const t4 = offsetDateStr(-4);

  return {
    version: 1,
    points: 185,
    monthlyBudget: 2500,
    seenOverdueIds: [],
    pointLogs: [
      { id: uid("pl"), date: t4, delta: 30, reason: "完成待办与习惯" },
      { id: uid("pl"), date: t3, delta: 25, reason: "完成日常计划" },
      { id: uid("pl"), date: t2, delta: 45, reason: "达成学习小里程碑" },
      { id: uid("pl"), date: t1, delta: 35, reason: "忍住冲动消费奖励" },
      { id: uid("pl"), date: t0, delta: 50, reason: "今日任务与签到" },
    ],
    todos: [
      { id: uid("td"), title: "整理本周工作与学习清单", category: "工作", quadrant: "q1", due: t0, points: 20, done: false, doneDate: "", subtasks: [{ id: uid("st"), text: "写下三件最重要的事", done: true }, { id: uid("st"), text: "确认明天时间块", done: false }] },
      { id: uid("td"), title: "去楼下公园散步 25 分钟", category: "健康", quadrant: "q2", due: t0, points: 15, done: true, doneDate: t0, subtasks: [] },
      { id: uid("td"), title: "把换季衣物放进收纳袋", category: "生活", quadrant: "q4", due: offsetDateStr(2), points: 10, done: false, doneDate: "", subtasks: [] },
      { id: uid("td"), title: "回复快递驿站和物业消息", category: "日常", quadrant: "q3", due: t0, points: 10, done: true, doneDate: t0, subtasks: [] },
      { id: uid("td"), title: "睡前阅读 20 页纸质书", category: "学习", quadrant: "q2", due: t0, points: 15, done: false, doneDate: "", subtasks: [] },
    ],
    habits: [
      { id: uid("hb"), title: "早起喝一杯温水", points: 5, streak: 6, lastDoneDate: t0, history: [offsetDateStr(-5), offsetDateStr(-4), offsetDateStr(-3), offsetDateStr(-2), t1, t0] },
      { id: uid("hb"), title: "23:30 前放下手机", points: 10, streak: 3, lastDoneDate: t1, history: [offsetDateStr(-3), offsetDateStr(-2), t1] },
      { id: uid("hb"), title: "每日记账复盘", points: 5, streak: 4, lastDoneDate: t1, history: [offsetDateStr(-4), offsetDateStr(-3), offsetDateStr(-2), t1] },
    ],
    records: [
      { id: uid("rc"), type: "income", amount: 5200, category: "工资", date: offsetDateStr(-5), note: "本月生活与兼职收入" },
      { id: uid("rc"), type: "expense", amount: 38, category: "餐饮", date: t4, note: "午间便当" },
      { id: uid("rc"), type: "expense", amount: 64, category: "学习", date: t3, note: "插画练习本与中性笔" },
      { id: uid("rc"), type: "expense", amount: 18, category: "交通", date: t2, note: "地铁通勤" },
      { id: uid("rc"), type: "expense", amount: 52, category: "日用", date: t2, note: "洗衣液与纸巾" },
      { id: uid("rc"), type: "expense", amount: 46, category: "餐饮", date: t1, note: "晚间番茄面" },
      { id: uid("rc"), type: "expense", amount: 28, category: "娱乐", date: t0, note: "周末拿铁" },
      { id: uid("rc"), type: "expense", amount: 22, category: "餐饮", date: t0, note: "早餐三明治" },
    ],
    savings: [
      { id: uid("sv"), name: "春日短途旅行基金", current: 860, target: 2000, targetDate: offsetDateStr(60), note: "车票与民宿" },
      { id: uid("sv"), name: "降噪耳机小罐子", current: 320, target: 900, targetDate: offsetDateStr(45), note: "慢慢存下来更有成就感" },
    ],
    buyOrNot: [
      {
        id: uid("bn"),
        name: "复古陶瓷咖啡杯",
        price: 129,
        category: "日用",
        reason: "配色很像秋天的麦田，摆在桌上看心情",
        createdAt: Date.now() - 1000 * 60 * 60 * 14,
        status: "pending",
        opinions: [
          {
            characterId: firstChar.id,
            characterName: firstChar.name,
            verdict: "wait",
            reason: "先看看家里是不是已经有三个常用杯子啦，放三天还惦记再考虑。",
            suggestion: "如果这周忍住不买点心，就用省下的预算拿下它。",
          },
        ],
      },
      {
        id: uid("bn"),
        name: "限定盲盒手办全套",
        price: 399,
        category: "娱乐",
        reason: "刷视频时突然很心动",
        createdAt: Date.now() - 1000 * 60 * 60 * 52,
        status: "skipped",
        opinions: [
          {
            characterId: secondChar.id,
            characterName: secondChar.name,
            verdict: "skip",
            reason: "这笔钱都快赶上旅行基金的一半了，抽完可能新鲜两天就放角落。",
            suggestion: "省下来存进春日旅行罐子更划算。",
          },
        ],
      },
    ],
    goals: [
      {
        id: uid("gl"),
        title: "连续 14 天不熬夜",
        type: "short",
        category: "健康",
        targetDate: offsetDateStr(10),
        rewardPoints: 60,
        progress: 50,
        done: false,
        milestones: [
          { id: uid("ms"), text: "前 3 天 23:30 前上床", done: true },
          { id: uid("ms"), text: "坚持满一周", done: true },
          { id: uid("ms"), text: "周末也不超过零点", done: false },
          { id: uid("ms"), text: "完成第 14 天打卡", done: false },
        ],
      },
      {
        id: uid("gl"),
        title: "攒够旅行基金并出发一次",
        type: "long",
        category: "生活",
        targetDate: offsetDateStr(75),
        rewardPoints: 180,
        progress: 33,
        done: false,
        milestones: [
          { id: uid("ms"), text: "存到 800 元", done: true },
          { id: uid("ms"), text: "确定目的地与路线", done: false },
          { id: uid("ms"), text: "存满 2000 元出发", done: false },
        ],
      },
      {
        id: uid("gl"),
        title: "养成每周记账习惯",
        type: "short",
        category: "财务",
        targetDate: offsetDateStr(-2),
        rewardPoints: 50,
        progress: 100,
        done: true,
        milestones: [
          { id: uid("ms"), text: "记录满 7 天开销", done: true },
          { id: uid("ms"), text: "复盘一次最大支出类目", done: true },
        ],
      },
    ],
    shopItems: [
      {
        id: uid("sp"),
        source: "character",
        characterId: firstChar.id,
        characterName: firstChar.name,
        title: "专属夸夸 10 分钟券",
        price: 60,
        stock: 5,
        icon: "heart",
        desc: "凭券兑换一次认真不敷衍的夸奖和鼓励。",
      },
      {
        id: uid("sp"),
        source: "character",
        characterId: secondChar.id,
        characterName: secondChar.name,
        title: "睡前选歌伴眠电台",
        price: 80,
        stock: 3,
        icon: "music",
        desc: "为你挑三首安静舒服的曲子，陪你慢慢入睡。",
      },
      {
        id: uid("sp"),
        source: "custom",
        characterId: "",
        characterName: "我自己",
        title: "无负罪感玩游戏 1 小时",
        price: 50,
        stock: -1,
        icon: "game",
        desc: "认真完成任务后的快乐自由时间。",
      },
      {
        id: uid("sp"),
        source: "custom",
        characterId: "",
        characterName: "我自己",
        title: "给自己点一杯喜欢的奶茶",
        price: 90,
        stock: -1,
        icon: "tea",
        desc: "三分糖去冰，慢慢喝完。",
      },
    ],
    orders: [
      {
        id: uid("od"),
        itemId: "seed_od_1",
        title: "周末睡懒觉通行证",
        source: "custom",
        characterId: "",
        characterName: "我自己",
        price: 40,
        icon: "star",
        date: t2,
        used: true,
        code: "SL-2401",
      },
    ],
    goodNews: [
      {
        id: uid("gn"),
        ownerId: "me",
        ownerName: "我",
        date: t0,
        mood: "sun",
        text: "午后的阳光照到书桌角，喝了一杯温热的乌龙茶。",
        gratitude: "谢谢自己今天没有急着赶进度，留了一点慢下来的时间。",
      },
      {
        id: uid("gn"),
        ownerId: "me",
        ownerName: "我",
        date: t1,
        mood: "leaf",
        text: "散步时闻到楼下桂花树的一点清香，整个人都放松了。",
        gratitude: "生活里小小的温柔一直都在。",
      },
      {
        id: uid("gn"),
        ownerId: firstChar.id,
        ownerName: firstChar.name,
        date: t0,
        mood: "heart",
        text: "整理图纸时刚好听到一首很舒服的纯音乐，想到今天也能和你聊聊天。",
        gratitude: "和你分享日常本身就是很好的消息。",
      },
      {
        id: uid("gn"),
        ownerId: secondChar.id,
        ownerName: secondChar.name,
        date: t0,
        mood: "star",
        text: "试烤的新批次柠檬曲奇火候刚刚好，边缘脆脆的没有焦。",
        gratitude: "想留两块配热茶分给你。",
      },
    ],
    wishes: [
      {
        id: uid("ws"),
        characterId: firstChar.id,
        characterName: firstChar.name,
        title: "今晚记得喝一杯温水再休息",
        note: "忙完一天也别忘了照顾自己，喝完可以告诉我一声。",
        points: 20,
        done: false,
        date: t0,
        createdAt: Date.now() - 1000 * 60 * 90,
      },
      {
        id: uid("ws"),
        characterId: secondChar.id,
        characterName: secondChar.name,
        title: "挑一首你今天想听的歌分享给我",
        note: "我边整理明天的小点心菜单边听。",
        points: 25,
        done: false,
        date: t0,
        createdAt: Date.now() - 1000 * 60 * 40,
      },
    ],
    privacy: {
      masterEnabled: true,
      autoSyncEnabled: true,
      allowedCharacterIds: personas.map((p) => p.id),
      scopes: {
        todos: true,
        ledger: true,
        buyOrNot: true,
        goals: true,
        goodNews: true,
        shop: true,
      },
    },
  };
}

function safePersonas(ctx) {
  try {
    const list = ctx.personas && typeof ctx.personas.list === "function" ? ctx.personas.list() : [];
    return Array.isArray(list) ? list : [];
  } catch (e) {
    return [];
  }
}

function safeThreads(ctx) {
  try {
    const list = ctx.threads && typeof ctx.threads.list === "function" ? ctx.threads.list() : [];
    return Array.isArray(list) ? list : [];
  } catch (e) {
    return [];
  }
}

function buildSharedSummary(state, currency) {
  const scopes = (state.privacy && state.privacy.scopes) || {};
  const parts = [];
  const t0 = todayStr();

  if (scopes.todos) {
    const open = (state.todos || []).filter((t) => !t.done);
    const doneToday = (state.todos || []).filter((t) => t.done && t.doneDate === t0);
    parts.push("待办：今日已完成 " + doneToday.length + " 项，未完成 " + open.length + " 项" + (open.length ? "（" + open.slice(0, 4).map((t) => t.title).join("、") + "）" : ""));
    const habitsDone = (state.habits || []).filter((h) => h.lastDoneDate === t0).length;
    if ((state.habits || []).length) {
      parts.push("习惯打卡：" + habitsDone + "/" + state.habits.length);
    }
  }

  if (scopes.ledger) {
    const ym = t0.slice(0, 7);
    const monthExp = (state.records || []).filter((r) => r.type === "expense" && String(r.date).startsWith(ym)).reduce((s, r) => s + Number(r.amount || 0), 0);
    const monthInc = (state.records || []).filter((r) => r.type === "income" && String(r.date).startsWith(ym)).reduce((s, r) => s + Number(r.amount || 0), 0);
    parts.push("本月收支：支出 " + currency + fmtNum(monthExp) + "，收入 " + currency + fmtNum(monthInc) + "，预算 " + currency + fmtNum(state.monthlyBudget || 0));
    if ((state.savings || []).length) {
      parts.push("存钱计划：" + state.savings.slice(0, 3).map((sv) => sv.name + " " + currency + fmtNum(sv.current) + "/" + currency + fmtNum(sv.target)).join("；"));
    }
  }

  if (scopes.buyOrNot) {
    const pending = (state.buyOrNot || []).filter((b) => b.status === "pending");
    const saved = (state.buyOrNot || []).filter((b) => b.status === "skipped" || b.status === "skip").reduce((s, b) => s + Number(b.price || 0), 0);
    parts.push("买不买：累计忍住省下 " + currency + fmtNum(saved) + (pending.length ? "；正犹豫：" + pending.slice(0, 3).map((b) => b.name + "(" + currency + fmtNum(b.price) + ")").join("、") : "；暂无犹豫项"));
  }

  if (scopes.goals) {
    const active = (state.goals || []).filter((g) => !g.done);
    if (active.length) {
      parts.push("进行中目标：" + active.slice(0, 3).map((g) => g.title + " " + g.progress + "%").join("；"));
    }
  }

  if (scopes.goodNews) {
    const mine = (state.goodNews || []).filter((g) => g.ownerId === "me");
    if (mine.length) {
      parts.push("好消息本子（我的最近记录）：" + mine.slice(0, 2).map((g) => g.text).join("；"));
    }
  }

  if (scopes.shop) {
    const unused = (state.orders || []).filter((o) => !o.used);
    parts.push("积分商店：当前积分 " + (state.points || 0) + (unused.length ? "；待核销兑换券：" + unused.slice(0, 4).map((o) => o.title + "(券号:" + (o.code || "SL") + ")").join("、") : ""));
  }

  const openWishes = (state.wishes || []).filter((w) => !w.done);
  if (scopes.todos && openWishes.length) {
    parts.push("你的许愿订单（待用户完成）：" + openWishes.slice(0, 3).map((w) => w.title + "(+" + (w.points || 20) + "积分)").join("、"));
  }

  if (!parts.length) return "";
  let text = "【小芽日常数据】\n" + parts.map((line) => "- " + line).join("\n") + "\n（仅在自然贴合聊天时轻柔提及，不必刻意复述数据）";

  if (state.privacy && state.privacy.autoSyncEnabled !== false) {
    text += "\n\n【小芽日常联动指令】\n当用户在聊天中明确和你约定待办、让你往积分商店上新商品、你向用户下许愿订单、确认核销用户的兑换票根、或发生值得记进「你的好消息本子」的小事时，你可以在回复最末尾附加一段隐藏指令（系统会自动执行并隐藏，用户看不到标签）：\n" +
      "<sprout-sync>{\"actions\":[...]}</sprout-sync>\n支持动作类型（不要用任何 emoji）：\n" +
      "- 商店上新：{\"type\":\"shop_add\",\"title\":\"12字内\",\"price\":60,\"stock\":3,\"icon\":\"tea|game|gift|ticket|music|book|heart|star\",\"desc\":\"24字内\"}\n" +
      "- 给用户下许愿订单：{\"type\":\"wish_add\",\"title\":\"18字内\",\"note\":\"28字内\",\"points\":25}\n" +
      "- 通过验收用户的许愿订单：{\"type\":\"wish_verify\",\"title\":\"订单关键词\",\"approved\":true,\"reply\":\"一句话回应\"}\n" +
      "- 确认核销兑换票根：{\"type\":\"voucher_redeem\",\"code\":\"SL-xxxx\"}\n" +
      "- 约定待办：{\"type\":\"todo_add\",\"title\":\"16字内\",\"quadrant\":\"q1|q2|q3|q4\",\"points\":15}\n" +
      "- 写进你的好消息本：{\"type\":\"goodnote_add\",\"text\":\"40字内\",\"mood\":\"sun|leaf|heart|star\",\"gratitude\":\"可选20字内\"}\n" +
      "- 新增目标：{\"type\":\"goal_add\",\"title\":\"18字内\",\"goalType\":\"short|long\",\"rewardPoints\":60}\n" +
      "只在确实触发约定或你明确同意兑现票根/验收许愿单时输出，普通闲聊不要附带标签。";
  }

  return text;
}

function stripModelNoise(text) {
  return String(text || "")
    .replace(/<think>[\s\S]*?<\/think>/gi, "")
    .replace(/<thought>[\s\S]*?<\/thought>/gi, "")
    .replace(/```(?:json|text|markdown)?/gi, "")
    .replace(/```/g, "")
    .trim();
}

function sanitizeJsonString(raw) {
  return String(raw || "")
    .replace(/,\s*([}\]])/g, "$1")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2018\u2019]/g, "'");
}

function parseJsonLoose(text) {
  const raw = stripModelNoise(text);
  if (!raw) return null;
  const tryParse = (str) => {
    try {
      return JSON.parse(str);
    } catch (e) {}
    try {
      return JSON.parse(sanitizeJsonString(str));
    } catch (e) {}
    try {
      // Repair literal newlines inside string values
      const fixed = sanitizeJsonString(str).replace(/"([^"\\]*(?:\\.[^"\\]*)*)"/g, (m) =>
        m.replace(/\r?\n/g, "\\n")
      );
      return JSON.parse(fixed);
    } catch (e) {}
    return null;
  };

  const direct = tryParse(raw);
  if (direct) return direct;
  const objMatch = raw.match(/\{[\s\S]*\}/);
  if (objMatch) {
    const obj = tryParse(objMatch[0]);
    if (obj) return obj;
  }
  const arrMatch = raw.match(/\[[\s\S]*\]/);
  if (arrMatch) {
    const arr = tryParse(arrMatch[0]);
    if (arr) return arr;
  }
  return null;
}

function normalizeMood(val) {
  const s = String(val || "").toLowerCase();
  if (s.includes("sun") || s.includes("晴") || s.includes("明") || s.includes("暖阳")) return "sun";
  if (s.includes("heart") || s.includes("暖") || s.includes("爱") || s.includes("甜") || s.includes("感动")) return "heart";
  if (s.includes("star") || s.includes("幸") || s.includes("惊喜") || s.includes("星") || s.includes("开心")) return "star";
  return "leaf";
}

function parseGoodNewsReply(rawInput) {
  const cleaned = stripModelNoise(rawInput);
  if (!cleaned) return null;

  // 1. Try loose JSON first if it contains braces
  if (cleaned.includes("{") && cleaned.includes("}")) {
    const obj = parseJsonLoose(cleaned);
    if (obj && typeof obj === "object" && !Array.isArray(obj)) {
      const txt = obj.text || obj.content || obj.message || obj.news || obj.diary || obj.body || obj["好消息"] || obj["内容"] || "";
      const grat = obj.gratitude || obj.feeling || obj.note || obj.thought || obj["心意"] || obj["感想"] || "";
      if (String(txt).trim()) {
        return {
          mood: normalizeMood(obj.mood || obj["心情"]),
          text: String(txt).trim().slice(0, 180),
          gratitude: String(grat || "").trim().slice(0, 100),
        };
      }
    }
  }

  // 2. Try forgiving labeled plain lines (preferred reliable format!)
  const moodM = cleaned.match(/(?:心情|情绪|氛围)\s*[:：]\s*([^\n\r]+)/);
  const textM = cleaned.match(/(?:好消息|内容|记录|今日好事)\s*[:：]\s*([\s\S]*?)(?=\n\s*(?:心意|感想|备注|想说|心情|情绪)\s*[:：]|$)/);
  const gratM = cleaned.match(/(?:心意|感想|备注|想说|小感想|感谢)\s*[:：]\s*([^\n\r]+)/);

  if (textM && textM[1] && textM[1].trim()) {
    return {
      mood: normalizeMood(moodM ? moodM[1] : ""),
      text: textM[1].trim().replace(/^[「"']+|[」"']+$/g, "").slice(0, 180),
      gratitude: gratM && gratM[1] ? gratM[1].trim().replace(/^[「"']+|[」"']+$/g, "").slice(0, 100) : "",
    };
  }

  // 3. Pure prose fallback (never leak JSON punctuation)
  const fallbackLines = cleaned
    .replace(/[{}\[\]]/g, "")
    .replace(/"?(mood|text|gratitude|content)"?\s*[:：]\s*/gi, "")
    .split(/\n+/)
    .map((l) => l.trim().replace(/^[-·•*"']+|["',]+$/g, "").trim())
    .filter((l) => l && !/^(sun|leaf|heart|star|晴朗|平静|温暖|小确幸)$/i.test(l));

  if (!fallbackLines.length) return null;
  return {
    mood: normalizeMood(moodM ? moodM[1] : cleaned),
    text: fallbackLines[0].slice(0, 180),
    gratitude: fallbackLines[1] ? fallbackLines[1].slice(0, 100) : "",
  };
}

function parseWishReply(rawInput) {
  const cleaned = stripModelNoise(rawInput);
  if (!cleaned) return null;
  if (cleaned.includes("{") && cleaned.includes("}")) {
    const obj = parseJsonLoose(cleaned);
    if (obj && typeof obj === "object" && !Array.isArray(obj)) {
      const t = obj.title || obj["标题"] || obj.task || obj.wish || "";
      if (String(t).trim()) {
        return {
          title: String(t).trim().slice(0, 28),
          note: String(obj.note || obj.desc || obj["说明"] || "").trim().slice(0, 64),
          points: Math.max(10, Math.min(200, Math.round(Number(obj.points || obj["积分"]) || 25))),
        };
      }
    }
  }
  const titleM = cleaned.match(/(?:标题|任务|许愿|订单|心愿)\s*[:：]\s*([^\n\r]+)/);
  const noteM = cleaned.match(/(?:说明|备注|留言|想说|内容)\s*[:：]\s*([^\n\r]+)/);
  const ptsM = cleaned.match(/(?:积分|奖励)\s*[:：]\s*(\d+)/);
  if (titleM && titleM[1] && titleM[1].trim()) {
    return {
      title: titleM[1].trim().replace(/^[「"']+|[」"']+$/g, "").slice(0, 28),
      note: noteM && noteM[1] ? noteM[1].trim().replace(/^[「"']+|[」"']+$/g, "").slice(0, 64) : "",
      points: Math.max(10, Math.min(200, Math.round(Number(ptsM ? ptsM[1] : 25) || 25))),
    };
  }
  const lines = cleaned.replace(/[{}\[\]]/g, "").split(/\n+/).map((l) => l.trim()).filter(Boolean);
  if (!lines.length) return null;
  return { title: lines[0].slice(0, 28), note: lines[1] ? lines[1].slice(0, 64) : "", points: 25 };
}

function parseRedeemReviewReply(rawInput) {
  const cleaned = stripModelNoise(rawInput);
  if (!cleaned) return { approved: false, reply: "暂时没收到回复，晚点再问问 TA 吧" };
  const decM = cleaned.match(/(?:决定|结果|审核)\s*[:：]\s*([^\n\r]+)/);
  const repM = cleaned.match(/(?:回复|留言|说)\s*[:：]\s*([^\n\r]+)/);
  const decText = decM ? decM[1] : cleaned;
  const rejected = /拒绝|不行|不行哦|稍等|等等|明天|下次|还没|不给|no|deny|wait|later/i.test(decText);
  const approved = !rejected && /同意|可以|好呀|好啊|准了|核销|确认|兑现|没问题|ok|yes|approve/i.test(decText);
  return {
    approved,
    reply: (repM && repM[1] ? repM[1] : cleaned.replace(/(?:决定|结果|审核)\s*[:：][^\n\r]*/g, "")).trim().slice(0, 60),
  };
}

function parseWishVerifyReply(rawInput) {
  const cleaned = stripModelNoise(rawInput);
  if (!cleaned) return { approved: false, reply: "暂时没收到 TA 的验收回复，晚点再试试吧" };
  const decM = cleaned.match(/(?:决定|结果|验收)\s*[:：]\s*([^\n\r]+)/);
  const repM = cleaned.match(/(?:回复|留言|说)\s*[:：]\s*([^\n\r]+)/);
  const decText = decM ? decM[1] : cleaned;
  const rejected = /退回|没通过|不通过|不行|还差|再加油|继续|再做|先去|没完成|还没|敷衍|no|reject|wait/i.test(decText);
  const approved = !rejected && /通过|验收|完成|可以|好棒|厉害|准了|确认|过关|ok|yes|approve|pass/i.test(decText);
  return {
    approved,
    reply: (repM && repM[1] ? repM[1] : cleaned.replace(/(?:决定|结果|验收)\s*[:：][^\n\r]*/g, "")).trim().slice(0, 80),
  };
}

function calcHabitStreak(historySet, todayStrVal) {
  let streak = 0;
  let offset = historySet.has(todayStrVal) ? 0 : -1;
  while (offset > -400) {
    if (historySet.has(offsetDateStr(offset))) {
      streak += 1;
      offset -= 1;
    } else {
      break;
    }
  }
  return streak;
}

function shiftSlMonthStr(ym, delta) {
  const m = String(ym || "").match(/^(\d{4})-(\d{2})$/);
  const base = m ? new Date(Number(m[1]), Number(m[2]) - 1 + delta, 1) : new Date();
  return base.getFullYear() + "-" + String(base.getMonth() + 1).padStart(2, "0");
}

function buildSlMonthCells(ym) {
  const m = String(ym || "").match(/^(\d{4})-(\d{2})$/);
  const y = m ? Number(m[1]) : new Date().getFullYear();
  const mon = m ? Number(m[2]) - 1 : new Date().getMonth();
  const first = new Date(y, mon, 1);
  const offset = (first.getDay() + 6) % 7;
  const total = new Date(y, mon + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < offset; i += 1) cells.push(null);
  for (let d = 1; d <= total; d += 1) {
    cells.push({
      day: d,
      date: y + "-" + String(mon + 1).padStart(2, "0") + "-" + String(d).padStart(2, "0"),
    });
  }
  return cells;
}

function buildSlWeekCells(ymd) {
  const base = /^\d{4}-\d{2}-\d{2}$/.test(String(ymd || "")) ? new Date(ymd + "T00:00:00") : new Date();
  const dow = (base.getDay() + 6) % 7; // 周一 = 0
  const cells = [];
  for (let i = 0; i < 7; i += 1) {
    const dt = new Date(base.getTime() + (i - dow) * 86400000);
    cells.push({
      day: dt.getDate(),
      date: dt.getFullYear() + "-" + String(dt.getMonth() + 1).padStart(2, "0") + "-" + String(dt.getDate()).padStart(2, "0"),
    });
  }
  return cells;
}

const CSS_TEXT = `
.sl-root {
  --sl-bg: #FAF9F5;
  --sl-card: #FFFFFF;
  --sl-soft: #F2F5F1;
  --sl-line: #E6ECE5;
  --sl-ink: #25342A;
  --sl-muted: #5F7165;
  --sl-subtle: #899A8F;
  --sl-sage: #4B7D61;
  --sl-sage-soft: #E9F2EC;
  --sl-blush: #CC6B79;
  --sl-blush-soft: #FCEEEF;
  --sl-honey: #C18534;
  --sl-honey-soft: #FBF2E1;
  --sl-sky: #4E83A1;
  --sl-sky-soft: #EBF3F8;
  --sl-plum: #786794;
  --sl-plum-soft: #F1EDF7;
  position: relative;
  display: flex;
  flex-direction: column;
  min-height: 100%;
  background: var(--sl-bg);
  color: var(--sl-ink);
  font-family: "Nunito", "Noto Sans SC", -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif;
  font-size: 14px;
  line-height: 1.45;
  box-sizing: border-box;
  padding-bottom: 24px;
  font-variant-numeric: tabular-nums;
}
.sl-root *, .sl-root *::before, .sl-root *::after {
  box-sizing: border-box;
}
.sl-root :where(button) {
  font: inherit;
  color: inherit;
  cursor: pointer;
  border: 0;
  background: transparent;
  padding: 0;
  -webkit-tap-highlight-color: transparent;
}
.sl-root input, .sl-root select, .sl-root textarea {
  display: block;
  font: inherit;
  color: var(--sl-ink);
  background: var(--sl-soft);
  border: 1px solid var(--sl-line);
  border-radius: 12px;
  padding: 0 12px;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  box-sizing: border-box;
  outline: none;
  transition: border-color .16s ease, background .16s ease, box-shadow .16s ease;
}
.sl-root input:not([type="checkbox"]):not([type="radio"]),
.sl-root select {
  height: 42px;
  line-height: 40px;
  font-size: 14px;
  -webkit-appearance: none;
  appearance: none;
}
.sl-root select {
  padding-right: 32px;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%236B7C70' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 11px center;
  background-size: 12px 12px;
}
.sl-root input[type="date"] {
  padding-right: 10px;
  line-height: normal;
  min-height: 42px;
}
.sl-root input[type="date"]::-webkit-date-and-time-value {
  text-align: left;
  min-height: 1.2em;
}
.sl-root input[type="date"]::-webkit-calendar-picker-indicator {
  opacity: 0.65;
  margin-left: 2px;
  cursor: pointer;
}
.sl-root input:focus, .sl-root select:focus, .sl-root textarea:focus {
  border-color: var(--sl-sage);
  background-color: #FFFFFF;
  box-shadow: 0 0 0 3px rgba(95, 141, 114, 0.12);
}
.sl-root textarea {
  padding: 10px 12px;
  line-height: 1.45;
  resize: vertical;
  min-height: 72px;
}

.sl-topbar {
  position: sticky;
  top: 0;
  z-index: 20;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 10px 14px;
  background: rgba(250, 249, 245, 0.92);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(230, 236, 229, 0.7);
  min-height: 52px;
}
.sl-top-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  min-height: 36px;
  min-width: 36px;
  padding: 0 10px;
  border-radius: 12px;
  background: #FFFFFF;
  border: 1px solid var(--sl-line);
  color: var(--sl-ink);
  font-size: 12.5px;
  font-weight: 600;
  white-space: nowrap;
  flex-shrink: 0;
  transition: transform .15s ease, background .15s ease;
}
.sl-top-btn:active { transform: scale(0.96); }
.sl-top-btn.icon-only { padding: 0; width: 36px; }
.sl-top-title {
  font-size: 15.5px;
  font-weight: 700;
  letter-spacing: 0.01em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.sl-top-pts {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-height: 34px;
  padding: 0 10px;
  border-radius: 12px;
  background: var(--sl-honey-soft);
  color: #8D5F1D;
  font-weight: 700;
  font-size: 12.5px;
  white-space: nowrap;
  flex-shrink: 0;
}
.sl-top-pts.neg {
  background: #FDEEEF;
  color: #C25365;
}

.sl-body {
  padding: 14px 16px 24px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

/* Home Hero Card */
.sl-hero {
  background: var(--sl-card);
  border: 1px solid var(--sl-line);
  border-radius: 22px;
  padding: 16px 16px 12px;
  box-shadow: 0 6px 20px rgba(45, 70, 54, 0.04);
  display: flex;
  flex-direction: column;
  gap: 10px;
  overflow: hidden;
}
.sl-hero-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
}
.sl-hero-label {
  font-size: 12px;
  color: var(--sl-muted);
}
.sl-hero-pts {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 30px;
  font-weight: 700;
  line-height: 1.1;
  margin-top: 2px;
  color: var(--sl-ink);
}
.sl-hero-meta {
  font-size: 12px;
  color: var(--sl-muted);
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  align-items: center;
}
.sl-art-hero {
  width: 100%;
  max-height: 118px;
  display: block;
}

/* Home Module Tiles */
.sl-grid-2 {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}
.sl-tile {
  background: var(--sl-card);
  border: 1px solid var(--sl-line);
  border-radius: 20px;
  padding: 14px 13px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
  text-align: left;
  box-shadow: 0 4px 14px rgba(45, 70, 54, 0.035);
  transition: transform .16s ease, border-color .16s ease;
}
.sl-tile:active { transform: scale(0.975); }
.sl-tile:hover { border-color: #CBD9CC; }
.sl-tile-art {
  width: 54px;
  height: 54px;
  margin-bottom: 2px;
}
.sl-tile-title {
  font-size: 15px;
  font-weight: 700;
  color: var(--sl-ink);
}
.sl-tile-sub {
  font-size: 12px;
  color: var(--sl-muted);
}
.sl-tile-wide {
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding: 14px 16px;
  gap: 12px;
}
.sl-tile-wide-left {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}
.sl-tile-wide .sl-tile-art {
  width: 68px;
  height: 56px;
  margin-bottom: 0;
  flex-shrink: 0;
}

.sl-privacy-row {
  background: var(--sl-card);
  border: 1px solid var(--sl-line);
  border-radius: 16px;
  padding: 12px 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  font-size: 13px;
  text-align: left;
}
.sl-privacy-left {
  display: flex;
  align-items: center;
  gap: 9px;
  color: var(--sl-ink);
  font-weight: 600;
  min-width: 0;
}
.sl-privacy-icon {
  width: 30px;
  height: 30px;
  border-radius: 10px;
  background: var(--sl-sage-soft);
  color: var(--sl-sage);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.sl-privacy-sub {
  font-size: 12px;
  font-weight: 400;
  color: var(--sl-muted);
  white-space: nowrap;
}

/* Segmented Tabs */
.sl-seg {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: 1fr;
  background: rgba(235, 240, 234, 0.85);
  border-radius: 999px;
  padding: 4px;
  gap: 4px;
}
.sl-seg-btn {
  min-height: 36px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 700;
  color: var(--sl-muted);
  white-space: nowrap;
  transition: background .16s ease, color .16s ease, box-shadow .16s ease;
}
.sl-seg-btn.active {
  background: #FFFFFF;
  color: var(--sl-ink);
  box-shadow: 0 3px 10px -4px rgba(37, 52, 42, 0.16);
}

/* Filter Row */
.sl-filter-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.sl-filter-tabs {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 7px;
}
.sl-root .sl-ftab {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 34px;
  padding: 0 14px;
  border-radius: 999px;
  font-size: 12.5px;
  font-weight: 700;
  color: var(--sl-muted);
  white-space: nowrap;
  flex-shrink: 0;
  background: rgba(255, 255, 255, 0.82);
  border: 0;
  box-shadow: 0 3px 10px -6px rgba(45, 70, 54, 0.16);
  transition: background .15s ease, color .15s ease, box-shadow .15s ease, transform .12s ease;
}
.sl-root .sl-ftab:active {
  transform: scale(0.96);
}
.sl-root .sl-ftab.active {
  background: var(--sl-sage);
  color: #FFFFFF;
  box-shadow: 0 6px 14px -6px rgba(95, 141, 114, 0.42);
}

/* Primary Buttons */
.sl-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  min-height: 40px;
  padding: 0 16px;
  border-radius: 999px;
  border: 0;
  font-size: 13px;
  font-weight: 700;
  white-space: nowrap;
  box-shadow: 0 4px 12px -6px rgba(45, 65, 52, 0.16);
  transition: transform .14s ease, opacity .14s ease, box-shadow .14s ease;
}
.sl-btn:active { transform: scale(0.96); }
.sl-btn:disabled { opacity: 0.55; cursor: not-allowed; box-shadow: none; }
.sl-btn.primary { background: var(--sl-sage); color: #FFFFFF; box-shadow: 0 6px 14px -7px rgba(72, 118, 92, 0.5); }
.sl-btn.soft { background: rgba(255, 255, 255, 0.9); color: var(--sl-ink); box-shadow: 0 4px 12px -7px rgba(45, 65, 52, 0.2); }
.sl-btn.blush { background: var(--sl-blush-soft); color: var(--sl-blush); box-shadow: 0 4px 12px -7px rgba(186, 86, 108, 0.28); }
.sl-btn.honey { background: var(--sl-honey-soft); color: #90611D; box-shadow: 0 4px 12px -7px rgba(184, 132, 46, 0.28); }
.sl-btn.sky { background: var(--sl-sky-soft); color: var(--sl-sky); }
.sl-btn.plum { background: var(--sl-plum-soft); color: var(--sl-plum); box-shadow: 0 4px 12px -7px rgba(126, 92, 152, 0.28); }
.sl-btn.sm { min-height: 32px; padding: 0 13px; font-size: 12px; border-radius: 999px; }
.sl-btn.block { width: 100%; }

/* Cards */
.sl-card {
  background: var(--sl-card);
  border: 1px solid var(--sl-line);
  border-radius: 18px;
  padding: 14px;
  box-shadow: 0 3px 12px rgba(45, 70, 54, 0.03);
}
.sl-card-row {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
}
.sl-sec-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.sl-sec-title {
  font-size: 14px;
  font-weight: 700;
  color: var(--sl-ink);
}
.sl-muted { color: var(--sl-muted); }
.sl-subtle { color: var(--sl-subtle); }
.sl-small { font-size: 12px; }

/* Todo Items */
.sl-list {
  display: flex;
  flex-direction: column;
  gap: 9px;
}
.sl-todo-item {
  background: var(--sl-card);
  border: 1px solid var(--sl-line);
  border-radius: 16px;
  padding: 12px 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.sl-todo-main {
  display: flex;
  align-items: flex-start;
  gap: 10px;
}
.sl-check {
  width: 22px;
  height: 22px;
  margin-top: 1px;
  border-radius: 8px;
  border: 2px solid #BAC8BC;
  background: #FFFFFF;
  color: #FFFFFF;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: background .15s ease, border-color .15s ease;
}
.sl-check.checked {
  background: var(--sl-sage);
  border-color: var(--sl-sage);
}
.sl-todo-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--sl-ink);
  word-break: break-word;
}
.sl-todo-title.done {
  text-decoration: line-through;
  color: var(--sl-subtle);
}
.sl-meta-line {
  font-size: 11.5px;
  color: var(--sl-muted);
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  align-items: center;
  margin-top: 2px;
}
.sl-icon-btn {
  width: 30px;
  height: 30px;
  border-radius: 9px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--sl-subtle);
  flex-shrink: 0;
}
.sl-icon-btn:hover { background: var(--sl-soft); color: var(--sl-ink); }
.sl-subtasks {
  padding-left: 32px;
  display: flex;
  flex-direction: column;
  gap: 5px;
  border-top: 1px dashed var(--sl-line);
  padding-top: 7px;
}
.sl-sub-row {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 12.5px;
  color: var(--sl-muted);
  text-align: left;
}
.sl-sub-dot {
  width: 15px;
  height: 15px;
  border-radius: 5px;
  border: 1.6px solid #BAC8BC;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: #FFFFFF;
}
.sl-sub-dot.checked { background: var(--sl-sage); border-color: var(--sl-sage); }

/* Quadrant Grid */
.sl-quad-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}
.sl-quad {
  border-radius: 18px;
  border: 1px solid var(--sl-line);
  padding: 10px;
  min-height: 148px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.sl-quad-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 4px;
}
.sl-quad-title {
  font-size: 12.5px;
  font-weight: 700;
}
.sl-quad-sub {
  font-size: 11px;
  opacity: 0.78;
}
.sl-quad-item {
  background: rgba(255,255,255,0.92);
  border-radius: 12px;
  padding: 7px 7px 7px 8px;
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  line-height: 1.35;
  box-shadow: 0 3px 8px -6px rgba(45, 65, 52, 0.16);
}
.sl-quad-del {
  width: 22px;
  height: 22px;
  border-radius: 999px;
  color: rgba(110, 102, 110, 0.65);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: background .14s ease, color .14s ease;
}
.sl-quad-del:active {
  background: rgba(210, 96, 114, 0.14);
  color: #C25365;
}
.sl-quad-del svg {
  width: 13px;
  height: 13px;
}
.sl-quad-add {
  width: 26px;
  height: 26px;
  border-radius: 999px;
  background: rgba(255,255,255,0.88);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: 0 2px 8px -4px rgba(45, 65, 52, 0.18);
}
.sl-date-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 9px 12px;
  background: rgba(255, 255, 255, 0.88);
  border-radius: 18px;
  box-shadow: 0 6px 18px -12px rgba(68, 92, 76, 0.24);
}
.sl-date-bar-nav {
  display: flex;
  align-items: center;
  gap: 8px;
}
.sl-date-bar-label {
  font-size: 14px;
  font-weight: 800;
  color: var(--sl-ink);
  min-width: 96px;
  text-align: center;
}
.sl-av-all {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  background: linear-gradient(135deg, #FCEAF0 0%, #F2E8FA 100%);
  color: #744B82;
  font-size: 12px;
  font-weight: 800;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 3px 10px -6px rgba(122, 88, 128, 0.25);
}
.sl-av-check {
  position: absolute;
  bottom: -1px;
  right: -1px;
  width: 17px;
  height: 17px;
  border-radius: 50%;
  background: var(--sl-sage);
  color: #FFFFFF;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 6px rgba(72, 118, 92, 0.35);
  z-index: 4;
}
.sl-av-check svg {
  width: 10px;
  height: 10px;
}

/* Progress Bar */
.sl-bar {
  height: 8px;
  border-radius: 999px;
  background: #ECEFE9;
  overflow: hidden;
  width: 100%;
}
.sl-bar-fill {
  height: 100%;
  border-radius: 999px;
  background: var(--sl-sage);
  transition: width .25s ease;
}

/* Ledger summary */
.sl-ledger-hero {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  text-align: center;
}
.sl-ledger-kpi-label {
  font-size: 11.5px;
  color: var(--sl-muted);
}
.sl-ledger-kpi-val {
  font-size: 16px;
  font-weight: 700;
  margin-top: 2px;
}
.sl-record-group-head {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: var(--sl-muted);
  padding: 4px 2px 2px;
}
.sl-rec-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 0;
  border-bottom: 1px solid #F0F3EE;
}
.sl-rec-row:last-child { border-bottom: 0; padding-bottom: 2px; }
.sl-rec-icon {
  width: 34px;
  height: 34px;
  border-radius: 12px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: #FFFFFF;
}
.sl-rec-info {
  flex: 1;
  min-width: 0;
}
.sl-rec-title {
  font-size: 13.5px;
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.sl-rec-amt {
  font-size: 14px;
  font-weight: 700;
  white-space: nowrap;
}

/* Savings jar card */
.sl-jar-card {
  display: flex;
  align-items: center;
  gap: 12px;
}
.sl-jar-body {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

/* Buy or not */
.sl-bn-banner {
  background: linear-gradient(135deg, #FDF6F3 0%, #F4F7F1 100%);
  border: 1px solid var(--sl-line);
  border-radius: 20px;
  padding: 12px 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.sl-opinion {
  background: var(--sl-soft);
  border-radius: 13px;
  padding: 10px 11px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.sl-opinion-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 12.5px;
  font-weight: 700;
}
.sl-verdict {
  font-size: 11.5px;
  font-weight: 700;
}
.sl-verdict.buy { color: var(--sl-sage); }
.sl-verdict.wait { color: var(--sl-honey); }
.sl-verdict.skip { color: var(--sl-blush); }

/* Goals */
.sl-goal-card {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.sl-goal-top {
  display: flex;
  align-items: center;
  gap: 10px;
}
.sl-ms-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding-top: 6px;
  border-top: 1px dashed var(--sl-line);
}

/* Stats */
.sl-stat-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}
.sl-stat-tile {
  background: var(--sl-card);
  border: 1px solid var(--sl-line);
  border-radius: 16px;
  padding: 12px 13px;
}
.sl-stat-label { font-size: 11.5px; color: var(--sl-muted); }
.sl-stat-val { font-size: 20px; font-weight: 700; margin-top: 2px; }
.sl-legend-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12.5px;
  padding: 4px 0;
}
.sl-legend-dot {
  width: 9px;
  height: 9px;
  border-radius: 3px;
  display: inline-block;
  margin-right: 7px;
  flex-shrink: 0;
}

/* Shop */
.sl-shop-card {
  background: var(--sl-card);
  border: 1px solid var(--sl-line);
  border-radius: 18px;
  padding: 13px;
  display: flex;
  gap: 11px;
  align-items: flex-start;
}
.sl-shop-ico {
  width: 44px;
  height: 44px;
  border-radius: 14px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.sl-shop-info {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.sl-shop-title { font-size: 14px; font-weight: 700; }
.sl-shop-desc { font-size: 12px; color: var(--sl-muted); line-height: 1.4; }
.sl-shop-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-top: 6px;
}

.sl-voucher {
  background: linear-gradient(155deg, #FFFDFB 0%, #FFF7F9 100%);
  border: 0;
  border-radius: 20px;
  padding: 14px 15px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  box-shadow: 0 10px 24px -14px rgba(128, 92, 112, 0.24), 0 1px 0 rgba(255, 255, 255, 0.9) inset;
}
.sl-order-stamp {
  display: inline-flex;
  align-items: center;
  font-size: 11px;
  font-weight: 800;
  color: #6E7E74;
  background: rgba(232, 238, 234, 0.9);
  border-radius: 999px;
  padding: 4px 11px;
  letter-spacing: 0.03em;
}
.sl-jar-stamp {
  display: inline-flex;
  align-items: center;
  font-size: 11px;
  font-weight: 800;
  color: #9A6B27;
  background: #FFF3D8;
  border: 1.5px solid rgba(209, 160, 68, 0.45);
  border-radius: 999px;
  padding: 2px 10px;
  transform: rotate(-2.5deg);
  letter-spacing: 0.03em;
}

/* Privacy toggle switch */
.sl-switch {
  width: 44px;
  height: 26px;
  border-radius: 999px;
  background: #D5DDD6;
  position: relative;
  flex-shrink: 0;
  transition: background .18s ease;
}
.sl-switch.on { background: var(--sl-sage); }
.sl-switch::after {
  content: "";
  position: absolute;
  top: 3px;
  left: 3px;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: #FFFFFF;
  box-shadow: 0 2px 5px rgba(0,0,0,0.14);
  transition: transform .18s ease;
}
.sl-switch.on::after { transform: translateX(18px); }

.sl-char-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 0;
  border-bottom: 1px solid #F0F3EE;
}
.sl-char-row:last-child { border-bottom: 0; padding-bottom: 0; }
.sl-avatar {
  width: 36px;
  height: 36px;
  border-radius: 12px;
  background: var(--sl-sage-soft);
  color: var(--sl-sage);
  font-weight: 700;
  font-size: 14px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  flex-shrink: 0;
}
.sl-avatar img { width: 100%; height: 100%; object-fit: cover; }

.sl-preview-pre {
  background: var(--sl-soft);
  border: 1px solid var(--sl-line);
  border-radius: 12px;
  padding: 10px 12px;
  font-size: 11.5px;
  line-height: 1.55;
  color: var(--sl-muted);
  white-space: pre-wrap;
  word-break: break-word;
  margin: 0;
}

/* Empty state */
.sl-empty {
  text-align: center;
  padding: 24px 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  color: var(--sl-muted);
  font-size: 12.5px;
}

/* Bottom Sheet Modal inside app root */
.sl-modal-backdrop {
  position: absolute;
  inset: 0;
  background: rgba(31, 44, 35, 0.42);
  backdrop-filter: blur(2px);
  z-index: 60;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  padding: 10px;
}
.sl-modal-sheet {
  width: 100%;
  max-width: 100%;
  max-height: 88%;
  overflow-y: auto;
  overflow-x: hidden;
  background: #FFFFFF;
  border-radius: 22px;
  padding: 16px;
  box-shadow: 0 12px 36px rgba(20, 32, 24, 0.18);
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.sl-modal-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.sl-modal-title { font-size: 15.5px; font-weight: 700; }
.sl-field { display: flex; flex-direction: column; gap: 5px; min-width: 0; width: 100%; }
.sl-field label { font-size: 12px; font-weight: 600; color: var(--sl-muted); }
.sl-form-row { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; width: 100%; min-width: 0; align-items: end; }
.sl-icon-picker {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 6px;
}
.sl-icon-opt {
  min-height: 44px;
  border-radius: 12px;
  background: var(--sl-soft);
  border: 1px solid var(--sl-line);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  font-size: 10.5px;
  color: var(--sl-muted);
}
.sl-icon-opt.active {
  background: var(--sl-sage-soft);
  border-color: var(--sl-sage);
  color: var(--sl-sage);
}
.sl-inline-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  align-items: center;
}
.sl-chart-tip {
  font-size: 12px;
  color: var(--sl-muted);
  text-align: center;
  min-height: 18px;
}
.sl-toast-inline {
  position: sticky;
  bottom: 12px;
  margin: 0 auto;
  z-index: 50;
  background: #25342A;
  color: #FFFFFF;
  font-size: 12.5px;
  font-weight: 600;
  padding: 8px 14px;
  border-radius: 12px;
  width: fit-content;
  box-shadow: 0 6px 18px rgba(37, 52, 42, 0.22);
}
.sl-avatar-pick {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
}
.sl-root .sl-char-chip {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  min-height: 40px;
  max-width: 100%;
  padding: 5px 13px 5px 6px;
  border-radius: 12px;
  background: #FFFFFF;
  border: 1.5px solid var(--sl-line);
  font-size: 13px;
  font-weight: 600;
  color: var(--sl-ink);
  box-shadow: 0 1px 3px rgba(45, 70, 54, 0.04);
  transition: background .15s ease, border-color .15s ease, color .15s ease, transform .12s ease;
}
.sl-root .sl-char-chip.text-only {
  padding: 5px 14px;
}
.sl-root .sl-char-chip > span:not(.sl-pav) {
  display: inline-block;
  min-width: 0;
  max-width: 150px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.sl-root .sl-char-chip:active {
  transform: scale(0.97);
}
.sl-root .sl-char-chip.active {
  background: var(--sl-sage-soft);
  border-color: var(--sl-sage);
  color: var(--sl-sage);
  box-shadow: 0 2px 8px rgba(95, 141, 114, 0.16);
}
.sl-pav {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  overflow: hidden;
  flex-shrink: 0;
  font-weight: 700;
  border: 1.5px solid #FFFFFF;
  box-shadow: 0 1px 4px rgba(32, 46, 36, 0.12);
}
.sl-pav img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  z-index: 2;
}
.sl-wish-card {
  background: var(--sl-card);
  border: 1px solid var(--sl-line);
  border-radius: 16px;
  padding: 13px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.sl-wish-head {
  display: flex;
  align-items: flex-start;
  gap: 10px;
}
.sl-wish-note {
  font-size: 12.5px;
  line-height: 1.5;
  color: var(--sl-muted);
  background: var(--sl-soft);
  border-radius: 10px;
  padding: 8px 10px;
}

/* Date-grouped todos & overdue badges */
.sl-date-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.sl-date-group-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 6px 4px 2px;
  font-size: 12.5px;
  font-weight: 700;
  color: var(--sl-muted);
  letter-spacing: 0.02em;
}
.sl-date-group-head.overdue {
  color: #C25365;
}
.sl-date-group-head.today {
  color: var(--sl-sage);
}
.sl-date-group-cnt {
  font-size: 11px;
  font-weight: 600;
  opacity: 0.72;
}
.sl-overdue-tag {
  color: #C25365;
  font-weight: 700;
}
.sl-todo-item.overdue {
  background: #FFF9FA;
  border-color: #F4D8DE;
}

/* Todo borderless monthly/weekly calendar */
.sl-cal-card {
  background: rgba(255, 255, 255, 0.92);
  border: 0;
  border-radius: 22px;
  padding: 14px 12px 13px;
  display: flex;
  flex-direction: column;
  gap: 9px;
  box-shadow: 0 10px 26px -14px rgba(45, 70, 54, 0.16);
}
.sl-cal-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 0 4px;
}
.sl-cal-nav {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.sl-root .sl-cal-arrow {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: var(--sl-soft);
  color: var(--sl-sage);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 0;
}
.sl-root .sl-cal-arrow:active { transform: scale(0.92); }
.sl-cal-month {
  font-size: 14px;
  font-weight: 700;
  color: var(--sl-ink);
  min-width: 82px;
  text-align: center;
}
.sl-cal-actions {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}
.sl-root .sl-cal-act-btn {
  font-size: 11.5px;
  font-weight: 700;
  color: var(--sl-sage);
  background: var(--sl-sage-soft);
  padding: 4px 10px;
  border-radius: 999px;
  border: 0;
}
.sl-root .sl-cal-act-btn.muted {
  color: var(--sl-muted);
  background: var(--sl-soft);
}
.sl-cal-weekdays {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 4px;
  text-align: center;
  font-size: 11px;
  font-weight: 600;
  color: #93A298;
}
.sl-cal-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 4px;
}
.sl-cal-pad { aspect-ratio: 1; }
.sl-root .sl-cal-day {
  aspect-ratio: 1;
  border-radius: 12px;
  background: transparent;
  border: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3px;
  padding: 2px 0;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--sl-ink);
  transition: background .14s ease, transform .12s ease, color .14s ease;
}
.sl-root .sl-cal-day:active { transform: scale(0.92); }
.sl-root .sl-cal-day.today {
  background: #F1F6F2;
  color: var(--sl-sage);
  font-weight: 700;
}
.sl-root .sl-cal-day.selected {
  background: var(--sl-sage);
  color: #FFFFFF;
  font-weight: 700;
  box-shadow: 0 6px 14px -5px rgba(75, 125, 97, 0.45);
}
.sl-cal-dots {
  display: inline-flex;
  align-items: center;
  gap: 2.5px;
  height: 5px;
}
.sl-cal-dot {
  width: 4.5px;
  height: 4.5px;
  border-radius: 50%;
}
.sl-cal-dot.overdue { background: #D86475; }
.sl-cal-dot.active { background: #4B7D61; }
.sl-cal-dot.done { background: #A7C2B1; }
.sl-root .sl-cal-day.selected .sl-cal-dot.overdue { background: #FFD1D8; }
.sl-root .sl-cal-day.selected .sl-cal-dot.active { background: #FFFFFF; }
.sl-root .sl-cal-day.selected .sl-cal-dot.done { background: rgba(255, 255, 255, 0.72); }
.sl-root .sl-overdue-chip {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 9px 13px;
  border-radius: 14px;
  background: #FDF0F2;
  color: #C25365;
  font-size: 12.5px;
  font-weight: 700;
  border: 0;
}
.sl-day-title-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 2px 2px 0;
}
.sl-day-title-main {
  font-size: 14.5px;
  font-weight: 700;
  color: var(--sl-ink);
}
.sl-day-title-main.overdue { color: #C25365; }
.sl-day-title-main.today { color: var(--sl-sage); }

/* Daily habits — 7-day continuity dots, no strikethrough */
.sl-habit-card {
  background: var(--sl-card);
  border: 0;
  border-radius: 18px;
  padding: 13px 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  box-shadow: 0 6px 18px -10px rgba(45, 70, 54, 0.14);
}
.sl-habit-top {
  display: flex;
  align-items: center;
  gap: 11px;
}
.sl-habit-week {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 6px;
  padding-left: 33px;
}
.sl-h-day {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3px;
}
.sl-h-lbl {
  font-size: 10px;
  font-weight: 600;
  color: #97A69C;
}
.sl-h-lbl.today {
  color: var(--sl-sage);
  font-weight: 700;
}
.sl-h-dot {
  width: 18px;
  height: 18px;
  border-radius: 6px;
  background: #EFF3EF;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #FFFFFF;
}
.sl-h-dot.done {
  background: linear-gradient(135deg, #6EA082 0%, #4B7D61 100%);
  box-shadow: 0 3px 8px -3px rgba(75, 125, 97, 0.42);
}
.sl-h-dot.today:not(.done) {
  background: #E2ECE5;
}
.sl-h-dot svg { width: 11px; height: 11px; }

/* Wishlist horizontal borderless scrollable avatar rail */
.sl-char-scroll {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  overflow-x: auto;
  overflow-y: visible;
  flex-wrap: nowrap;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
  padding: 6px 4px 10px;
  margin: 0 -4px;
}
.sl-char-scroll::-webkit-scrollbar { display: none; }
.sl-root .sl-avatar-item {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  flex: 0 0 auto;
  width: 58px;
  padding: 2px 0;
  border: 0;
  background: transparent;
  opacity: 0.68;
  transition: opacity .16s ease, transform .14s ease;
}
.sl-root .sl-avatar-item:active { transform: scale(0.93); }
.sl-root .sl-avatar-item.active {
  opacity: 1;
}
.sl-av-ring {
  position: relative;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2px;
  transition: box-shadow .16s ease, transform .16s ease;
}
.sl-root .sl-avatar-item.active .sl-av-ring {
  box-shadow: 0 8px 18px -6px rgba(122, 91, 148, 0.42), 0 0 0 2.5px rgba(145, 114, 174, 0.45);
  transform: scale(1.04);
}
.sl-av-name {
  width: 100%;
  font-size: 11.5px;
  font-weight: 600;
  color: var(--sl-muted);
  text-align: center;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.sl-root .sl-avatar-item.active .sl-av-name {
  color: var(--sl-plum);
  font-weight: 700;
}
.sl-av-badge {
  position: absolute;
  top: -1px;
  right: -1px;
  min-width: 17px;
  height: 17px;
  padding: 0 4px;
  border-radius: 999px;
  background: #8D6CA8;
  color: #FFFFFF;
  font-size: 10px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 6px rgba(112, 79, 138, 0.35);
  z-index: 4;
}
.sl-wish-head-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 2px 2px 0;
}
.sl-wish-tabs {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px;
  background: rgba(255, 255, 255, 0.72);
  border-radius: 999px;
  align-self: flex-start;
  box-shadow: 0 4px 12px -8px rgba(122, 88, 128, 0.22);
}
.sl-wish-tab {
  border: 0;
  background: transparent;
  color: var(--sl-muted);
  font-size: 12.5px;
  font-weight: 700;
  padding: 6px 14px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  cursor: pointer;
  transition: background .16s ease, color .16s ease, box-shadow .16s ease;
}
.sl-wish-tab.active {
  background: linear-gradient(135deg, #FCEAF0 0%, #F2E8FA 100%);
  color: #6B4478;
  box-shadow: 0 3px 10px -5px rgba(132, 86, 138, 0.35);
}
.sl-wish-tab-cnt {
  font-size: 10.5px;
  font-weight: 800;
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  border-radius: 999px;
  background: rgba(125, 92, 138, 0.12);
  color: inherit;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.sl-wish-tab.active .sl-wish-tab-cnt {
  background: rgba(255, 255, 255, 0.85);
  color: #824D88;
}
.sl-wish-note-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding-top: 8px;
}
.sl-wish-note-card {
  position: relative;
  border: 0;
  border-radius: 20px;
  padding: 20px 16px 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  box-shadow: 0 12px 26px -14px rgba(122, 86, 114, 0.28), 0 1px 0 rgba(255, 255, 255, 0.85) inset;
  transition: transform .16s ease, box-shadow .16s ease;
}
.sl-wish-note-card.paper-0 {
  background: linear-gradient(160deg, #FFF5F7 0%, #FFFDFB 100%);
}
.sl-wish-note-card.paper-1 {
  background: linear-gradient(160deg, #F6F1FC 0%, #FFFDFD 100%);
}
.sl-wish-note-card.paper-2 {
  background: linear-gradient(160deg, #FFF9ED 0%, #FFFDF9 100%);
}
.sl-wish-note-card.paper-3 {
  background: linear-gradient(160deg, #F1F9F4 0%, #FFFDFB 100%);
}
.sl-wish-tape {
  position: absolute;
  top: -8px;
  left: 50%;
  transform: translateX(-50%) rotate(-2deg);
  width: 66px;
  height: 15px;
  border-radius: 3px;
  background: rgba(244, 184, 202, 0.52);
  box-shadow: 0 2px 6px rgba(120, 82, 98, 0.1);
  pointer-events: none;
}
.sl-wish-note-card.paper-1 .sl-wish-tape {
  transform: translateX(-50%) rotate(1.8deg);
  background: rgba(196, 174, 232, 0.5);
}
.sl-wish-note-card.paper-2 .sl-wish-tape {
  transform: translateX(-50%) rotate(-1.6deg);
  background: rgba(242, 207, 142, 0.5);
}
.sl-wish-note-card.paper-3 .sl-wish-tape {
  transform: translateX(-50%) rotate(2.1deg);
  background: rgba(162, 210, 180, 0.5);
}
.sl-wish-doodle {
  position: absolute;
  top: 12px;
  right: 44px;
  opacity: 0.82;
  pointer-events: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.sl-wish-note-text {
  font-size: 13px;
  line-height: 1.55;
  color: #5E4E59;
  background: rgba(255, 255, 255, 0.68);
  border-radius: 12px;
  padding: 9px 11px;
}
.sl-wish-reply {
  font-size: 12.5px;
  line-height: 1.5;
  color: #6B4D7E;
  background: rgba(241, 231, 249, 0.72);
  border-radius: 12px;
  padding: 8px 11px;
}
.sl-wish-reply.reject {
  color: #B45264;
  background: rgba(253, 233, 238, 0.85);
}
.sl-wish-divider {
  border: 0;
  border-top: 1px dashed rgba(154, 118, 146, 0.28);
  margin: 0;
}
.sl-wish-pts-pill {
  display: inline-flex;
  align-items: center;
  font-size: 11px;
  font-weight: 800;
  color: #9A6B27;
  background: #FFF3D8;
  border-radius: 999px;
  padding: 1px 8px;
}
.sl-wish-stamp {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 11px;
  font-weight: 800;
  color: #4D8265;
  background: rgba(226, 244, 233, 0.88);
  border: 1.5px solid rgba(93, 150, 118, 0.45);
  border-radius: 999px;
  padding: 3px 10px;
  transform: rotate(-3deg);
  letter-spacing: 0.04em;
  margin-right: auto;
}
.sl-wish-done-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

/* Good News — Swipeable Illustrated Diary Carousel & Open Sheet */
.sl-gn-page {
  flex: 1;
  display: flex;
  flex-direction: column;
}
.sl-nb-stage {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: stretch;
  padding: 16px 0 24px;
  gap: 18px;
}
.sl-nb-carousel {
  display: flex;
  align-items: center;
  gap: 14px;
  overflow-x: auto;
  overflow-y: visible;
  scroll-snap-type: x mandatory;
  -webkit-overflow-scrolling: touch;
  padding: 10px 14% 20px;
  scrollbar-width: none;
  scroll-behavior: smooth;
}
.sl-nb-carousel::-webkit-scrollbar {
  display: none;
}
.sl-nb-card {
  position: relative;
  flex: 0 0 100%;
  max-width: 266px;
  height: 366px;
  scroll-snap-align: center;
  scroll-snap-stop: always;
  border-radius: 14px 22px 22px 14px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  padding: 34px 22px 30px;
  text-align: center;
  border: 1px solid rgba(48, 56, 48, 0.1);
  box-shadow:
    inset 10px 0 18px rgba(42, 46, 40, 0.08),
    4px 0 0 -1px #FFFDF8,
    7px 0 0 -2px rgba(214, 209, 198, 0.9),
    0 14px 28px rgba(40, 52, 44, 0.12);
  transform: scale(0.93);
  opacity: 0.84;
  transition: transform 0.24s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.24s ease, box-shadow 0.24s ease;
}
.sl-nb-card.active {
  transform: scale(1);
  opacity: 1;
  box-shadow:
    inset 10px 0 18px rgba(42, 46, 40, 0.07),
    5px 0 0 -1px #FFFDF8,
    9px 0 0 -2px rgba(208, 203, 192, 0.95),
    0 18px 36px rgba(40, 52, 44, 0.16);
}
.sl-nb-card:active {
  transform: scale(0.975);
}
.sl-nb-art {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.sl-nb-spine {
  position: absolute;
  left: 16px;
  top: 0;
  bottom: 0;
  width: 2px;
  z-index: 1;
  pointer-events: none;
  background: linear-gradient(90deg, rgba(0, 0, 0, 0.1), rgba(255, 255, 255, 0.45));
}
.sl-nb-top-label {
  position: relative;
  z-index: 2;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.08em;
  opacity: 0.78;
}
.sl-nb-center {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
  width: 100%;
}
.sl-nb-avatar-ring {
  position: relative;
  width: 96px;
  height: 96px;
  border-radius: 50%;
  padding: 4px;
  background: rgba(255, 255, 255, 0.88);
  box-shadow: 0 8px 20px rgba(45, 48, 42, 0.12), 0 0 0 1px rgba(255, 255, 255, 0.9);
  display: flex;
  align-items: center;
  justify-content: center;
}
.sl-nb-avatar-inner {
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 30px;
  font-weight: 700;
}
.sl-nb-avatar-inner img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  z-index: 2;
}
.sl-nb-name {
  font-size: 19px;
  font-weight: 700;
  letter-spacing: 0.03em;
  line-height: 1.25;
  max-width: 196px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.sl-nb-meta {
  position: relative;
  z-index: 2;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.02em;
  padding: 5px 14px;
  border-radius: 999px;
  background: rgba(255, 253, 248, 0.72);
  backdrop-filter: blur(4px);
}
.sl-nb-nav {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 0 16px;
}
.sl-nb-arrow {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: #FFFFFF;
  border: 1px solid var(--sl-line);
  color: var(--sl-ink);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.14s ease, opacity 0.14s ease;
}
.sl-nb-arrow:disabled {
  opacity: 0.32;
  cursor: default;
}
.sl-nb-arrow:not(:disabled):active {
  transform: scale(0.92);
}
.sl-nb-dots {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
}
.sl-nb-dot {
  width: 7px;
  height: 7px;
  border-radius: 999px;
  background: rgba(75, 100, 82, 0.22);
  transition: width 0.22s ease, background 0.22s ease;
}
.sl-nb-dot.active {
  width: 22px;
}
.sl-nb-cta-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 0 24px;
}
.sl-nb-open-btn {
  min-width: 184px;
  height: 44px;
  padding: 0 24px;
  border-radius: 999px;
  color: #FFFFFF;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.02em;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  box-shadow: 0 8px 18px rgba(45, 64, 52, 0.14);
  transition: transform 0.15s ease, filter 0.15s ease;
}
.sl-nb-open-btn:active {
  transform: scale(0.97);
}
.sl-nb-hint {
  font-size: 11.5px;
  color: var(--sl-subtle);
}

/* Small avatar inside opened journal header */
.sl-ic-owner-chip {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
}
.sl-ic-mini-av {
  position: relative;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  overflow: hidden;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 700;
  flex-shrink: 0;
  border: 1.5px solid #FFFFFF;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
}
.sl-ic-mini-av img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

/* Open Journal Sheet (full height, zero spiral rings) */
.sl-ic-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 18px 0;
}
.sl-ic-text-tabs {
  display: flex;
  align-items: center;
  gap: 16px;
}
.sl-ic-tab {
  font-size: 13px;
  font-weight: 600;
  color: var(--sl-subtle);
  padding: 6px 0;
  border-bottom: 1.5px solid transparent;
  white-space: nowrap;
}
.sl-ic-tab.active {
  color: var(--sl-ink);
  border-bottom-color: var(--sl-ink);
}
.sl-ic-action-link {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--sl-sage);
  padding: 6px 10px;
  border-radius: 8px;
  background: transparent;
  white-space: nowrap;
}
.sl-ic-action-link:hover { background: var(--sl-soft); }
.sl-ic-action-link:disabled { opacity: 0.5; cursor: default; }

.sl-ic-date-strip {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 18px 4px;
  gap: 8px;
}
.sl-ic-date-btn {
  font-size: 12px;
  color: var(--sl-muted);
  padding: 4px 8px;
  border-radius: 8px;
}
.sl-ic-date-btn:hover { background: var(--sl-soft); color: var(--sl-ink); }

.sl-ic-sheet-wrap {
  flex: 1;
  padding: 12px 16px 24px;
  display: flex;
  flex-direction: column;
}
.sl-ic-sheet {
  flex: 1;
  min-height: 430px;
  background: #FDFCF9;
  border: 1px solid #EAE6DD;
  border-radius: 16px;
  padding: 20px 20px 28px;
  display: flex;
  flex-direction: column;
  box-shadow: 0 2px 12px rgba(45, 42, 36, 0.03);
}
.sl-ic-sheet-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  padding-bottom: 14px;
  border-bottom: 1px solid #EFECE5;
  margin-bottom: 6px;
}
.sl-ic-sheet-title {
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.04em;
}
.sl-ic-sheet-count {
  font-size: 11.5px;
  color: var(--sl-subtle);
}
.sl-ic-entry {
  padding: 18px 0;
  border-bottom: 1px solid #F1EEE7;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.sl-ic-entry:last-child { border-bottom: 0; }
.sl-ic-entry-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
}
.sl-ic-date-lockup {
  display: flex;
  align-items: baseline;
  gap: 8px;
}
.sl-ic-day {
  font-size: 24px;
  font-weight: 700;
  line-height: 1;
  letter-spacing: -0.02em;
  color: var(--sl-ink);
}
.sl-ic-month-mood {
  font-size: 12px;
  color: var(--sl-subtle);
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.sl-ic-prose {
  font-size: 14.5px;
  line-height: 1.78;
  color: #2B332E;
  letter-spacing: 0.01em;
  word-break: break-word;
}
.sl-ic-grat {
  font-size: 12.5px;
  line-height: 1.6;
  color: #7A766D;
  padding-top: 2px;
}
.sl-ic-empty {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  gap: 10px;
  padding: 40px 12px;
  color: var(--sl-subtle);
  font-size: 13px;
  line-height: 1.6;
}
.sl-mood-picker {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 6px;
}
.sl-mood-opt {
  min-height: 44px;
  border-radius: 12px;
  border: 1px solid var(--sl-line);
  background: var(--sl-soft);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  font-size: 11px;
  font-weight: 600;
  color: var(--sl-muted);
}
.sl-mood-opt.active {
  border-color: var(--sl-sage);
  background: var(--sl-sage-soft);
  color: var(--sl-sage);
}

/* Mindfulness breathing full-viewport centered overlay */
@keyframes slBreathFade {
  from { opacity: 0; }
  to { opacity: 1; }
}
@keyframes slBreathPulse {
  0%, 100% { transform: scale(0.92); opacity: 0.35; }
  50% { transform: scale(1.24); opacity: 0.14; }
}
.sl-breath-backdrop {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: radial-gradient(circle at 50% 42%, #F5FAF4 0%, #E7F0E6 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 28px 24px;
  animation: slBreathFade 0.22s ease;
}
.sl-breath-card {
  position: relative;
  width: 100%;
  max-width: 312px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 20px;
}
.sl-breath-close-top {
  position: fixed;
  top: 16px;
  right: 16px;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.85);
  border: 1px solid rgba(75, 125, 97, 0.16);
  color: #365242;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.sl-breath-title {
  font-size: 16px;
  font-weight: 700;
  color: #254030;
  letter-spacing: 0.04em;
}
.sl-breath-stage {
  position: relative;
  width: 196px;
  height: 196px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.sl-breath-halo {
  position: absolute;
  inset: 8px;
  border-radius: 50%;
  background: #A9CFB3;
  animation: slBreathPulse 4s ease-in-out infinite;
  pointer-events: none;
}
.sl-breath-orb {
  position: relative;
  z-index: 2;
  width: 128px;
  height: 128px;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 32%, #FFFFFF, #A4CCA9);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  color: #234230;
  box-shadow: 0 12px 32px rgba(75, 125, 97, 0.24);
  transform: scale(0.92);
  transition: transform 3.7s cubic-bezier(0.37, 0, 0.63, 1);
}
.sl-breath-orb.inhale { transform: scale(1.22); }
.sl-breath-orb.hold { transform: scale(1.22); }
.sl-breath-orb.exhale { transform: scale(0.86); }
.sl-breath-phase {
  font-size: 14.5px;
  font-weight: 700;
  line-height: 1.2;
}
.sl-breath-sec {
  font-size: 22px;
  font-weight: 700;
  line-height: 1;
  opacity: 0.78;
}
.sl-breath-meta {
  font-size: 12.5px;
  color: #5C7464;
  line-height: 1.6;
}

/* Chat Ticket Stub Bubble & Stationery Wish Note Bubble */
.sl-ticket {
  display: flex;
  align-items: stretch;
  width: 100%;
  max-width: 294px;
  background: linear-gradient(135deg, #FFFDF9 0%, #FFF4F6 100%);
  border: 1.5px solid #EED5DC;
  border-radius: 18px;
  overflow: hidden;
  color: #3A2F34;
  box-shadow: 0 8px 20px -10px rgba(168, 94, 114, 0.28);
  font-family: "Nunito", "Noto Sans SC", sans-serif;
  position: relative;
}
.sl-ticket.used {
  background: linear-gradient(135deg, #F6F8F6 0%, #EEF2EF 100%);
  border-color: #D3DDD5;
  opacity: 0.9;
}
.sl-ticket-main {
  flex: 1;
  min-width: 0;
  padding: 12px 13px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.sl-ticket-kicker {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: #A65A6D;
}
.sl-ticket.used .sl-ticket-kicker {
  color: #6F8276;
}
.sl-ticket-head {
  display: flex;
  align-items: center;
  gap: 8px;
}
.sl-ticket-ico {
  width: 32px;
  height: 32px;
  border-radius: 11px;
  background: #FFE9EF;
  color: #B55D71;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.sl-ticket.used .sl-ticket-ico {
  background: #E6ECE8;
  color: #6A7E72;
}
.sl-ticket-title {
  font-size: 14px;
  font-weight: 800;
  line-height: 1.3;
  color: #33282D;
}
.sl-ticket-meta {
  font-size: 11px;
  color: #7D6C73;
}
.sl-ticket-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  margin-top: 2px;
  padding-top: 5px;
  border-top: 1px dashed #EED5DC;
}
.sl-ticket.used .sl-ticket-foot {
  border-top-color: #D3DDD5;
}
.sl-ticket-stamp {
  font-size: 10.5px;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 999px;
  background: #FFF1F4;
  border: 1px solid #EED5DC;
  color: #C96A7D;
}
.sl-ticket.used .sl-ticket-stamp {
  background: #EDF2EE;
  border-color: #C8D4CA;
  color: #6F8276;
}
.sl-ticket-stub {
  width: 66px;
  border-left: 1.5px dashed #EED5DC;
  background: #FCEEF2;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 8px 5px;
  flex-shrink: 0;
}
.sl-ticket.used .sl-ticket-stub {
  background: #E9EFEA;
  border-left-color: #CDD7CF;
}
.sl-ticket-btn {
  border: 0;
  background: #C96A7D;
  color: #FFFFFF;
  font-size: 10.5px;
  font-weight: 700;
  padding: 5px 8px;
  border-radius: 999px;
  cursor: pointer;
  white-space: nowrap;
  box-shadow: 0 3px 8px -3px rgba(173, 77, 98, 0.45);
}
.sl-ticket-btn:disabled {
  background: #B8C4BC;
  box-shadow: none;
  cursor: default;
}
.sl-chat-note {
  position: relative;
  width: 100%;
  max-width: 286px;
  margin-top: 7px;
  border-radius: 18px;
  padding: 18px 15px 13px;
  background: linear-gradient(155deg, #FFF5F7 0%, #FCF7FF 58%, #FFFDF9 100%);
  color: #3B2F37;
  font-family: "Nunito", "Noto Sans SC", sans-serif;
  box-shadow: 0 10px 24px -12px rgba(152, 96, 120, 0.32), 0 1px 0 rgba(255, 255, 255, 0.9) inset;
  line-height: 1.45;
}
.sl-chat-note.done {
  background: linear-gradient(155deg, #F3FAF5 0%, #FFFDF9 100%);
}
.sl-chat-note-tape {
  position: absolute;
  top: -7px;
  left: 50%;
  transform: translateX(-50%) rotate(-2deg);
  width: 66px;
  height: 14px;
  border-radius: 3px;
  background: rgba(244, 184, 202, 0.52);
  box-shadow: 0 2px 6px rgba(120, 80, 96, 0.12);
}
.sl-chat-note.done .sl-chat-note-tape {
  background: rgba(155, 204, 173, 0.48);
  transform: translateX(-50%) rotate(1.8deg);
}
.sl-chat-note-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.06em;
  color: #B95D79;
  margin-bottom: 6px;
}
.sl-chat-note.done .sl-chat-note-head {
  color: #4B8263;
}
.sl-chat-note-title {
  font-size: 15px;
  font-weight: 800;
  color: #2F252B;
  word-break: break-word;
  margin-bottom: 3px;
}
.sl-chat-note-meta {
  font-size: 11px;
  color: #87737E;
  margin-bottom: 8px;
}
.sl-chat-note-body {
  font-size: 12px;
  color: #6E5A65;
  background: rgba(255, 255, 255, 0.72);
  border-radius: 10px;
  padding: 7px 9px;
  margin-bottom: 8px;
}
.sl-chat-note-reply {
  font-size: 12px;
  color: #B95D79;
  background: #FCEBF0;
  border-radius: 10px;
  padding: 7px 9px;
  margin-bottom: 8px;
}
.sl-chat-note.done .sl-chat-note-reply {
  color: #4B8263;
  background: #E8F4EC;
}
.sl-chat-note-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-top: 8px;
  border-top: 1px dashed #EED6DE;
  font-size: 11px;
  color: #7D6773;
}
.sl-chat-note.done .sl-chat-note-foot {
  border-top-color: #CBE0D2;
}
.sl-chat-note-pts {
  font-size: 10.5px;
  font-weight: 800;
  color: #996926;
  background: #FFF4DE;
  border-radius: 999px;
  padding: 2px 8px;
  flex-shrink: 0;
}
`;

export default {
  manifest: {
    id: "puff-sprout-life",
    name: "小芽日常",
    engine: "puff",
    apiVersion: 1,
    version: "1.1.0",
    author: "Sprout",
    description: "待办（列表/四象限/习惯）、记账与存钱、买不买角色参谋、短长期目标、统计图表、好消息正念本子、积分商店、聊天票根气泡与角色主动上新同步。",
    permissions: ["kv", "personas", "threads", "rows", "model", "prompt"],
    settings: [
      { key: "masterShare", label: "允许角色读取数据", type: "boolean", default: true, description: "总开关，关闭后所有角色都无法在聊天中读取小芽日常" },
      { key: "autoSyncChat", label: "允许角色聊天自动同步", type: "boolean", default: true, description: "允许已勾选角色在聊天中主动上新商品、约定待办、记录好消息本子" },
      { key: "currency", label: "货币符号", type: "text", default: "¥" },
      { key: "coolingHours", label: "买不买冷静期（小时）", type: "number", default: 72 },
      { key: "resistBonus", label: "忍住不买奖励积分", type: "number", default: 20 },
      { key: "showDeskStrip", label: "桌面底部显示进度条", type: "boolean", default: false },
    ],
    app: {
      name: "小芽日常",
      letter: "芽",
      icon: APP_ICON_SVG,
    },
  },

  setup(ctx) {
    const cleanups = [];
    const safeRun = (fn) => {
      try {
        const res = fn();
        if (typeof res === "function") cleanups.push(res);
      } catch (e) {
        if (ctx.kit && ctx.kit.log) ctx.kit.log("warn", e);
      }
    };

    const getPref = (key, fallback) => {
      try {
        const v = ctx.kit.prefs.get(key);
        return v === undefined || v === null || v === "" ? fallback : v;
      } catch (e) {
        return fallback;
      }
    };

    const loadState = () => {
      try {
        const saved = ctx.kit.kv.get(STORAGE_KEY);
        if (saved && typeof saved === "object" && saved.version === 1) {
          if (!saved.privacy) saved.privacy = { masterEnabled: true, autoSyncEnabled: true, allowedCharacterIds: [], scopes: { todos: true, ledger: true, buyOrNot: true, goals: true, goodNews: true, shop: true } };
          if (saved.privacy.autoSyncEnabled === undefined) saved.privacy.autoSyncEnabled = true;
          if (!saved.privacy.scopes) saved.privacy.scopes = { todos: true, ledger: true, buyOrNot: true, goals: true, goodNews: true, shop: true };
          if (saved.privacy.scopes.goodNews === undefined) saved.privacy.scopes.goodNews = true;
          if (!Array.isArray(saved.pointLogs)) saved.pointLogs = [];
          if (!Array.isArray(saved.goodNews)) saved.goodNews = [];
          if (!Array.isArray(saved.wishes)) saved.wishes = [];
          if (!Array.isArray(saved.seenOverdueIds)) saved.seenOverdueIds = [];
          if (Array.isArray(saved.habits)) {
            saved.habits.forEach((h) => {
              if (!Array.isArray(h.history)) {
                const hist = [];
                if (h.lastDoneDate) {
                  const len = Math.max(1, Math.min(30, Number(h.streak) || 1));
                  const baseD = new Date(h.lastDoneDate + "T00:00:00");
                  if (!isNaN(baseD.getTime())) {
                    for (let i = len - 1; i >= 0; i -= 1) {
                      const d = new Date(baseD.getTime() - i * 86400000);
                      hist.push(d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"));
                    }
                  }
                }
                h.history = hist;
              }
            });
          }
          if (Array.isArray(saved.buyOrNot)) {
            saved.buyOrNot.forEach((b) => {
              if (b && b.status === "skip") b.status = "skipped";
            });
          }
          return saved;
        }
      } catch (e) {}
      const seed = createSeedState(ctx);
      saveState(seed);
      return seed;
    };

    const saveState = (st) => {
      try {
        ctx.kit.kv.set(STORAGE_KEY, st);
      } catch (e) {}
    };

    const emitUpdated = () => {
      try {
        if (ctx.kit && ctx.kit.bus && typeof ctx.kit.bus.emit === "function") {
          ctx.kit.bus.emit("sprout:updated", { t: Date.now() });
        }
      } catch (e) {}
    };

    const isCharacterAllowed = (st, charId) => {
      if (!charId) return false;
      if (getPref("masterShare", true) === false) return false;
      if (!st.privacy || !st.privacy.masterEnabled) return false;
      return Array.isArray(st.privacy.allowedCharacterIds) && st.privacy.allowedCharacterIds.includes(charId);
    };

    const canAutoSync = (st, charId) => {
      if (!isCharacterAllowed(st, charId)) return false;
      if (getPref("autoSyncChat", true) === false) return false;
      return st.privacy && st.privacy.autoSyncEnabled !== false;
    };

    const resolveCharFromSession = (sessionId) => {
      if (!sessionId) return null;
      try {
        const th = ctx.threads && typeof ctx.threads.get === "function" ? ctx.threads.get(sessionId) : null;
        if (th && !th.isGroup && th.characterId) {
          const p = ctx.personas && typeof ctx.personas.get === "function" ? ctx.personas.get(th.characterId) : null;
          return p || { id: th.characterId, name: th.title || "角色", summary: "" };
        }
      } catch (e) {}
      const sid = String(sessionId);
      if (sid.includes(":") && !sid.startsWith("group:")) {
        const parts = sid.split(":");
        const cid = parts[parts.length - 1];
        const p = safePersonas(ctx).find((x) => x.id === cid);
        return p || { id: cid, name: "角色", summary: "" };
      }
      return null;
    };

    const applyAction = (st, action, ch) => {
      if (!action || typeof action !== "object") return "";
      const type = String(action.type || "").trim();
      if (type === "shop_add") {
        const title = String(action.title || "").trim().slice(0, 20);
        if (!title) return "";
        const icon = SHOP_ICON_OPTIONS.some((o) => o.id === action.icon) ? action.icon : "gift";
        st.shopItems.unshift({
          id: uid("sp"),
          source: "character",
          characterId: ch.id,
          characterName: ch.name,
          title,
          price: Math.max(1, Math.round(Number(action.price) || 60)),
          stock: action.stock === -1 ? -1 : Math.max(1, Math.min(20, Math.round(Number(action.stock) || 3))),
          icon,
          desc: String(action.desc || "").slice(0, 60),
        });
        return ch.name + " 上新了「" + title + "」";
      }
      if (type === "todo_add") {
        const title = String(action.title || "").trim().slice(0, 32);
        if (!title) return "";
        const q = QUADRANTS.some((x) => x.id === action.quadrant) ? action.quadrant : "q2";
        st.todos.unshift({
          id: uid("td"),
          title,
          category: String(action.category || "约定"),
          quadrant: q,
          due: /^\d{4}-\d{2}-\d{2}$/.test(String(action.due || "")) ? action.due : todayStr(),
          points: Math.max(5, Math.min(200, Math.round(Number(action.points) || 15))),
          done: false,
          doneDate: "",
          subtasks: [],
        });
        return "已同步约定待办「" + title + "」";
      }
      if (type === "goodnote_add") {
        const text = String(action.text || "").trim().slice(0, 140);
        if (!text) return "";
        const mood = MOOD_OPTIONS.some((m) => m.id === action.mood) ? action.mood : "heart";
        st.goodNews.unshift({
          id: uid("gn"),
          ownerId: ch.id,
          ownerName: ch.name,
          date: /^\d{4}-\d{2}-\d{2}$/.test(String(action.date || "")) ? action.date : todayStr(),
          mood,
          text,
          gratitude: String(action.gratitude || "").slice(0, 80),
        });
        return ch.name + " 写下了一条好消息";
      }
      if (type === "goal_add") {
        const title = String(action.title || "").trim().slice(0, 32);
        if (!title) return "";
        const gtype = action.goalType === "long" ? "long" : "short";
        st.goals.unshift({
          id: uid("gl"),
          title,
          type: gtype,
          category: String(action.category || "成长"),
          targetDate: offsetDateStr(gtype === "long" ? 60 : 14),
          rewardPoints: Math.max(10, Math.min(500, Math.round(Number(action.rewardPoints) || 60))),
          progress: 0,
          done: false,
          milestones: [],
        });
        return "已同步新目标「" + title + "」";
      }
      if (type === "wish_add") {
        const title = String(action.title || "").trim().slice(0, 28);
        if (!title) return "";
        if (!Array.isArray(st.wishes)) st.wishes = [];
        st.wishes.unshift({
          id: uid("ws"),
          characterId: ch.id,
          characterName: ch.name,
          title,
          note: String(action.note || action.desc || "").trim().slice(0, 64),
          points: Math.max(10, Math.min(200, Math.round(Number(action.points) || 25))),
          done: false,
          date: todayStr(),
          createdAt: Date.now(),
        });
        return ch.name + " 发来许愿单「" + title + "」";
      }
      if (type === "wish_verify") {
        const kw = String(action.title || "").trim();
        const approved = action.approved !== false;
        const reply = String(action.reply || "").trim().slice(0, 80);
        const ws = (st.wishes || []).find((w) => !w.done && (!w.characterId || w.characterId === ch.id || w.characterName === ch.name) && (!kw || String(w.title || "").includes(kw)));
        if (!ws) return "";
        ws.verifyNote = reply;
        if (approved) {
          ws.done = true;
          ws.doneDate = todayStr();
          ws.verifiedBy = "character";
          const pts = Math.max(5, Math.round(Number(ws.points) || 20));
          addPoints(st, pts, "完成" + ch.name + "的许愿单");
          return ch.name + " 已验收通过「" + ws.title + "」，+" + pts + " 积分";
        }
        ws.verifyStatus = "rejected";
        return ch.name + " 退回了「" + ws.title + "」";
      }
      if (type === "voucher_redeem") {
        const code = String(action.code || "").trim().toUpperCase();
        if (!code) return "";
        const target = (st.orders || []).find((o) => String(o.code || "").toUpperCase() === code && !o.used);
        if (!target) return "";
        target.used = true;
        target.redeemedBy = "character";
        target.redeemedAt = todayStr();
        return ch.name + " 已确认核销「" + target.title + "」";
      }
      return "";
    };

    const parseAttr = (raw, key) => {
      const m = raw.match(new RegExp(key + '="([^"]*)"'));
      return m ? m[1] : "";
    };

    const addPoints = (st, delta, reason) => {
      const d = Math.round(Number(delta) || 0);
      if (!d) return;
      st.points = (Number(st.points) || 0) + d;
      const t0 = todayStr();
      const existing = st.pointLogs.find((p) => p.date === t0 && p.reason === reason);
      if (existing) {
        existing.delta += d;
      } else {
        st.pointLogs.push({ id: uid("pl"), date: t0, delta: d, reason: reason || "日常奖励" });
      }
    };

    const applyOverduePenalties = (st) => {
      const t0 = todayStr();
      let count = 0;
      let totalPenalty = 0;
      (st.todos || []).forEach((t) => {
        if (!t || t.done || !t.due || t.due >= t0 || t.penalizedOverdue) return;
        const penalty = Math.max(1, Math.round(Number(t.points) || 10));
        t.penalizedOverdue = true;
        t.overduePenalty = penalty;
        t.penalizedDate = t0;
        addPoints(st, -penalty, "待办逾期扣分");
        count += 1;
        totalPenalty += penalty;
      });
      if (count > 0) saveState(st);
      return { count, totalPenalty };
    };

    // Inject scoped styles
    safeRun(() => ctx.ui.css(CSS_TEXT));

    // Inject character-scoped data & sync directive into system prompt hint
    safeRun(() =>
      ctx.pipe.rewrite("prompt.hint", (p) => {
        try {
          if (!p || !p.characterId || p.isGroup) return p;
          const st = loadState();
          if (!isCharacterAllowed(st, p.characterId)) return p;
          const summary = buildSharedSummary(st, String(getPref("currency", "¥")));
          if (summary) {
            p.hint = p.hint ? String(p.hint) + "\n\n" + summary : summary;
          }
        } catch (e) {}
        return p;
      }, { order: 120 })
    );

    // Execute hidden <sprout-sync> / <sprout-item> / <sprout-todo> / <sprout-goodnote> directives from model replies
    safeRun(() =>
      ctx.pipe.rewrite("model.raw", (p) => {
        try {
          if (!p || !p.text) return p;
          const raw = String(p.text);
          const hasTag = /<sprout-(?:sync|item|todo|goodnote|wish|redeem)\b/i.test(raw);
          if (!hasTag) return p;
          const ch = resolveCharFromSession(p.sessionId);
          const st = loadState();
          const allowed = ch && canAutoSync(st, ch.id);
          const notes = [];

          // Strip <sprout-sync>...</sprout-sync>
          let cleaned = raw.replace(/<sprout-sync>([\s\S]*?)<\/sprout-sync>/gi, (_, inner) => {
            if (allowed) {
              const parsed = parseJsonLoose(inner);
              const actions = Array.isArray(parsed)
                ? parsed
                : parsed && Array.isArray(parsed.actions)
                ? parsed.actions
                : parsed && parsed.type
                ? [parsed]
                : [];
              actions.forEach((act) => {
                const msg = applyAction(st, act, ch);
                if (msg) notes.push(msg);
              });
            }
            return "";
          });

          // Shorthand self-closing tags
          cleaned = cleaned.replace(/<sprout-item\s+([^>]*?)\/?>/gi, (_, attrs) => {
            if (allowed) {
              const msg = applyAction(st, { type: "shop_add", title: parseAttr(attrs, "title"), price: parseAttr(attrs, "price"), stock: parseAttr(attrs, "stock"), icon: parseAttr(attrs, "icon"), desc: parseAttr(attrs, "desc") }, ch);
              if (msg) notes.push(msg);
            }
            return "";
          });
          cleaned = cleaned.replace(/<sprout-todo\s+([^>]*?)\/?>/gi, (_, attrs) => {
            if (allowed) {
              const msg = applyAction(st, { type: "todo_add", title: parseAttr(attrs, "title"), quadrant: parseAttr(attrs, "quadrant"), points: parseAttr(attrs, "points"), due: parseAttr(attrs, "due") }, ch);
              if (msg) notes.push(msg);
            }
            return "";
          });
          cleaned = cleaned.replace(/<sprout-goodnote\s+([^>]*?)\/?>/gi, (_, attrs) => {
            if (allowed) {
              const msg = applyAction(st, { type: "goodnote_add", text: parseAttr(attrs, "text"), mood: parseAttr(attrs, "mood"), gratitude: parseAttr(attrs, "gratitude"), date: parseAttr(attrs, "date") }, ch);
              if (msg) notes.push(msg);
            }
            return "";
          });
          cleaned = cleaned.replace(/<sprout-wish\s+([^>]*?)(?:\/>|>([\s\S]*?)<\/sprout-wish>)/gi, (_, attrs, inner) => {
            if (allowed) {
              const msg = applyAction(st, { type: "wish_add", title: parseAttr(attrs, "title"), points: parseAttr(attrs, "points"), note: (inner || parseAttr(attrs, "note") || "").trim() }, ch);
              if (msg) notes.push(msg);
            }
            return "";
          });
          cleaned = cleaned.replace(/<sprout-redeem\s+([^>]*?)\/?>/gi, (_, attrs) => {
            if (allowed) {
              const msg = applyAction(st, { type: "voucher_redeem", code: parseAttr(attrs, "code") }, ch);
              if (msg) notes.push(msg);
            }
            return "";
          });

          if (notes.length) {
            saveState(st);
            emitUpdated();
            try {
              if (ctx.ui && typeof ctx.ui.toast === "function") {
                ctx.ui.toast(notes.join(" · "), { durationMs: 2600 });
              }
            } catch (e) {}
          }
          p.text = cleaned.trim();
        } catch (e) {}
        return p;
      }, { order: 60 })
    );

    // Rich interactive perforated ticket stub bubble in chat
    safeRun(() => {
      if (!ctx.ui || typeof ctx.ui.bubbleType !== "function") return;
      return ctx.ui.bubbleType("sprout_voucher", (el, msg) => {
        const v = parseVoucherFromMsg(msg);
        if (!v) return;
        const st = loadState();
        const linked = (st.orders || []).find((o) => (v.orderId && o.id === v.orderId) || (v.code && o.code === v.code));
        const isUsed = linked ? Boolean(linked.used) : Boolean(v.used);

        const wrap = document.createElement("div");
        wrap.className = "sl-ticket" + (isUsed ? " used" : "");
        const isCharOrder = Boolean(linked ? linked.source === "character" && linked.characterId : v.characterId);
        const bowSvg = `<svg viewBox="0 0 24 16" width="22" height="14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="opacity:.65;"><path d="M12 8C9 3.5 3.5 3 3.5 7.5S9.5 11.5 12 8z"/><path d="M12 8c3-4.5 8.5-5 8.5-.5S14.5 11.5 12 8z"/><circle cx="12" cy="8" r="1.4" fill="currentColor"/></svg>`;
        wrap.innerHTML = `<div class="sl-ticket-main">
          <div class="sl-ticket-kicker"><span>小芽甜蜜兑现券</span>${bowSvg}</div>
          <div class="sl-ticket-head">
            <span class="sl-ticket-ico">${iconForShop(v.icon)}</span>
            <span class="sl-ticket-title">${esc(v.title)}</span>
          </div>
          <div class="sl-ticket-meta">来自 ${esc(v.characterName)} · ${esc(fmtShortDate(v.date))}${v.price ? " · " + v.price + " 积分" : ""}</div>
          <div class="sl-ticket-foot">
            <span class="sl-ticket-stamp">${isUsed ? "已核销兑现" : (isCharOrder ? "待 TA 核销" : "待兑现票根")}</span>
            <span style="font-family:monospace;font-size:10.5px;color:#9A848C;">${esc(v.code)}</span>
          </div>
        </div>
        <div class="sl-ticket-stub">
          <span style="font-size:10px;color:${isUsed ? "#6F8276" : "#A65A6D"};font-weight:800;">兑现券</span>
          <button type="button" class="sl-ticket-btn" ${isUsed ? "disabled" : ""}>${isUsed ? "已用" : (isCharOrder ? "请 TA 核销" : "核销")}</button>
        </div>`;

        const btn = wrap.querySelector(".sl-ticket-btn");
        if (btn && !isUsed) {
          btn.onclick = async () => {
            if (isCharOrder) {
              if (!ctx.model || typeof ctx.model.ask !== "function") {
                try {
                  if (ctx.ui && ctx.ui.toast) ctx.ui.toast("请在聊天中让 TA 确认核销，券号：" + v.code, { durationMs: 2400 });
                } catch (e) {}
                return;
              }
              btn.disabled = true;
              btn.textContent = "核销中";
              try {
                const ch = safePersonas(ctx).find((p) => p.id === (linked ? linked.characterId : v.characterId)) || { name: v.characterName, summary: "" };
                const res = await ctx.model.ask({
                  system: `你是「${ch.name}」。${ch.summary ? "人设：" + ch.summary : ""}\n用户向你出示了一张积分商店兑换票根，请你决定现在是否同意核销兑现。不要用 emoji。\n严格按两行格式输出：\n决定：同意（或 稍等）\n回复：一句符合人设的简短回应`,
                  prompt: `票根：${v.title}（券号 ${v.code}，花费 ${v.price || 0} 积分）。请问现在可以核销吗？`,
                  temperature: 0.7,
                  maxTokens: 160,
                });
                const raw = typeof res === "string" ? res : (res && (res.text || res.content || res.message)) || "";
                const review = parseRedeemReviewReply(raw);
                if (!review.approved) {
                  btn.disabled = false;
                  btn.textContent = "请 TA 核销";
                  try {
                    if (ctx.ui && ctx.ui.toast) ctx.ui.toast(ch.name + "：" + (review.reply || "先等一下再核销哦"), { durationMs: 2600 });
                  } catch (e) {}
                  return;
                }
                const latest = loadState();
                const target = (latest.orders || []).find((o) => (v.orderId && o.id === v.orderId) || (v.code && o.code === v.code));
                if (target) {
                  target.used = true;
                  target.redeemedBy = "character";
                  target.redeemedAt = todayStr();
                  saveState(latest);
                  emitUpdated();
                }
                const nextV = Object.assign({}, v, { used: true });
                try {
                  if (ctx.rows && typeof ctx.rows.patch === "function" && msg && msg.id) {
                    ctx.rows.patch(msg.id, { content: buildVoucherHtml(nextV), voucher: nextV });
                  }
                } catch (e) {}
                wrap.classList.add("used");
                const stamp = wrap.querySelector(".sl-ticket-stamp");
                if (stamp) stamp.textContent = "已核销兑现";
                btn.textContent = "已用";
                btn.disabled = true;
                try {
                  if (ctx.ui && ctx.ui.toast) ctx.ui.toast(ch.name + " 已核销：" + (review.reply || "兑现成功"), { durationMs: 2600 });
                } catch (e) {}
              } catch (e) {
                btn.disabled = false;
                btn.textContent = "请 TA 核销";
              }
              return;
            }
            const latest = loadState();
            const target = (latest.orders || []).find((o) => (v.orderId && o.id === v.orderId) || (v.code && o.code === v.code));
            if (target) {
              target.used = true;
              saveState(latest);
              emitUpdated();
            }
            const nextV = Object.assign({}, v, { used: true });
            try {
              if (ctx.rows && typeof ctx.rows.patch === "function" && msg && msg.id) {
                ctx.rows.patch(msg.id, { content: buildVoucherHtml(nextV), voucher: nextV });
              }
            } catch (e) {}
            wrap.classList.add("used");
            const stamp = wrap.querySelector(".sl-ticket-stamp");
            if (stamp) stamp.textContent = "已核销兑现";
            btn.textContent = "已用";
            btn.disabled = true;
            try {
              if (ctx.ui && ctx.ui.toast) ctx.ui.toast("票根已核销", { durationMs: 1800 });
            } catch (e) {}
          };
        }

        el.innerHTML = "";
        el.appendChild(wrap);
      });
    });

    // Cute stationery wish note bubble in chat
    safeRun(() => {
      if (!ctx.ui || typeof ctx.ui.bubbleType !== "function") return;
      return ctx.ui.bubbleType("sprout_wish_note", (el, msg) => {
        const w = parseWishFromMsg(msg);
        if (!w) return;
        const wrap = document.createElement("div");
        wrap.className = "sl-chat-note" + (w.done ? " done" : "");
        const doodle = w.done
          ? `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2.2 5.4L20 10.6l-5.8 2.2L12 18.2l-2.2-5.4L4 10.6l5.8-2.2L12 3z"/></svg>`
          : `<svg viewBox="0 0 24 24" width="18" height="18" fill="#F2BACB" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20s-7-4.6-7-9.8A4.2 4.2 0 0 1 12 7.5a4.2 4.2 0 0 1 7 2.7c0 5.2-7 9.8-7 9.8z"/></svg>`;
        wrap.innerHTML = `<div class="sl-chat-note-tape"></div>
          <div class="sl-chat-note-head"><span>${w.done ? "心愿核销纪念卡" : "心愿完成小便签"}</span>${doodle}</div>
          <div class="sl-chat-note-title">「${esc(w.title)}」</div>
          <div class="sl-chat-note-meta">给 ${esc(w.characterName)} · ${esc(fmtShortDate(w.date))}</div>
          ${w.note ? `<div class="sl-chat-note-body">${esc(w.note)}</div>` : ""}
          ${w.verifyNote ? `<div class="sl-chat-note-reply">${esc(w.characterName)}：${esc(w.verifyNote)}</div>` : ""}
          <div class="sl-chat-note-foot">
            <span>${w.done ? "这份小心愿已经盖章收藏啦" : "我完成你的许愿订单啦，快帮我验收呀"}</span>
            <span class="sl-chat-note-pts">+${w.points || 20} 积分</span>
          </div>`;
        el.innerHTML = "";
        el.appendChild(wrap);
      });
    });

    // Optional quiet desktop strip
    safeRun(() =>
      ctx.ui.place("desk.strip", (el) => {
        el.innerHTML = "";
        if (!getPref("showDeskStrip", false)) return;
        const st = loadState();
        const t0 = todayStr();
        const todayTodos = (st.todos || []).filter((t) => t.due === t0);
        const doneTodos = todayTodos.filter((t) => t.done).length;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = "小芽日常 · 今日 " + doneTodos + "/" + todayTodos.length + " · " + (st.points || 0) + " 积分";
        btn.style.cssText = "border:1px solid rgba(75,125,97,.18);background:rgba(255,255,255,.82);backdrop-filter:blur(8px);border-radius:12px;padding:6px 12px;font-size:12px;color:#25342A;font-weight:600;cursor:pointer;";
        btn.onclick = () => {
          try {
            ctx.os.open("extapp:puff-sprout-life");
          } catch (e) {}
        };
        el.appendChild(btn);
      })
    );

    // Fullscreen Desktop App
    safeRun(() =>
      ctx.ui.appPage((hostEl, helpers) => {
        const closeApp = helpers && typeof helpers.close === "function" ? helpers.close : () => {};
        let state = loadState();
        const _overdueInit = applyOverduePenalties(state);

        const view = {
          page: "home", // home | todo | ledger | goals | stats | goodnews | shop | privacy
          todoMode: "list", // list | quad | habit | wish
          todoFilter: "all", // all | active | done
          todoSelectedDate: todayStr(),
          todoCalMonth: todayStr().slice(0, 7),
          todoCalCollapsed: false,
          selectedWishCharId: "",
          wishTab: "open", // open | done
          askingWish: false,
          verifyingWishId: "",
          ledgerTab: "book", // book | savings | buy
          ledgerFilter: "all", // all | expense | income
          ledgerMonth: todayStr().slice(0, 7),
          savingTab: "active", // active | archived
          goalTab: "short", // short | long | done
          statsRange: "7d", // 7d | month | all
          statsPickedDay: "",
          goodNewsOwnerId: "", // "" = bookshelf carousel, "me" = my notebook, else persona id
          goodNewsCarouselIdx: 0,
          goodNewsDate: todayStr(),
          goodNewsShowAllDates: true,
          lastGnSeedIdx: -1,
          writingCharNote: false,
          breathTimer: null,
          breathPhase: "慢慢吸气",
          breathSec: 4,
          breathRound: 1,
          breathClass: "",
          shopTab: "char", // char | custom | orders
          orderTab: "unused", // unused | used
          shopCharFilter: "all",
          selectedRefereeIds: [],
          askingBuyId: "",
          redeemingOrderId: "",
          restockingShop: false,
          modal: null,
          showPromptPreview: false,
        };

        const currency = () => String(getPref("currency", "¥") || "¥");

        const notify = (msg) => {
          try {
            if (ctx.ui && typeof ctx.ui.toast === "function") {
              ctx.ui.toast(msg, { durationMs: 2000 });
              return;
            }
          } catch (e) {}
          const old = root.querySelector(".sl-toast-inline");
          if (old) old.remove();
          const div = document.createElement("div");
          div.className = "sl-toast-inline";
          div.textContent = msg;
          root.appendChild(div);
          setTimeout(() => { if (div.parentNode) div.remove(); }, 1900);
        };

        const persist = () => {
          saveState(state);
        };

        const root = document.createElement("div");
        root.className = "sl-root";
        hostEl.innerHTML = "";
        hostEl.appendChild(root);

        function allowedPersonas() {
          const all = safePersonas(ctx);
          if (getPref("masterShare", true) === false || !state.privacy || !state.privacy.masterEnabled) return [];
          const allowed = state.privacy.allowedCharacterIds || [];
          return all.filter((p) => allowed.includes(p.id));
        }

        function ensureSelectedReferees() {
          const ap = allowedPersonas();
          const pool = ap.length ? ap : safePersonas(ctx);
          view.selectedRefereeIds = view.selectedRefereeIds.filter((id) => pool.some((p) => p.id === id));
          if (!view.selectedRefereeIds.length && pool.length) {
            view.selectedRefereeIds = pool.slice(0, 2).map((p) => p.id);
          }
          return pool;
        }

        // ---------- Page Renderers ----------
        function renderTopbar(title, rightHtml) {
          const leftHtml =
            view.page === "home"
              ? `<button class="sl-top-btn" data-act="close-app">${ICONS.home}<span>返回桌面</span></button>`
              : `<button class="sl-top-btn icon-only" data-act="go-home" aria-label="返回主页">${ICONS.back}</button>`;
          return `<div class="sl-topbar">
            ${leftHtml}
            <div class="sl-top-title">${esc(title)}</div>
            <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">${rightHtml || `<div style="width:36px;"></div>`}</div>
          </div>`;
        }

        function renderHome() {
          const t0 = todayStr();
          const allTodos = state.todos || [];
          const doneCount = allTodos.filter((t) => t.done).length;
          const pendingBuy = (state.buyOrNot || []).filter((b) => b.status === "pending").length;
          const savedTotal = (state.buyOrNot || []).filter((b) => b.status === "skipped" || b.status === "skip").reduce((s, b) => s + Number(b.price || 0), 0);
          const totalSavingJar = (state.savings || []).reduce((s, sv) => s + Number(sv.current || 0), 0);
          const activeGoals = (state.goals || []).filter((g) => !g.done).length;
          const personas = safePersonas(ctx);
          const allowedCount =
            getPref("masterShare", true) === false || !state.privacy.masterEnabled
              ? 0
              : personas.filter((p) => (state.privacy.allowedCharacterIds || []).includes(p.id)).length;
          const ym = t0.slice(0, 7);
          const monthExp = (state.records || []).filter((r) => r.type === "expense" && String(r.date).startsWith(ym)).reduce((s, r) => s + Number(r.amount || 0), 0);
          const cur = currency();
          const dateLabel = new Date().toLocaleDateString("zh-CN", { month: "long", day: "numeric", weekday: "short" });

          return `${renderTopbar("小芽日常", `<button class="sl-top-btn icon-only" data-act="go" data-page="privacy" aria-label="角色权限">${ICONS.shield}</button>`)}
          <div class="sl-body">
            <div class="sl-hero">
              <div class="sl-hero-top">
                <div>
                  <div class="sl-hero-label">可用积分 · ${esc(dateLabel)}</div>
                  <div class="sl-hero-pts">${ICONS.coin}<span>${fmtNum(state.points || 0)}</span></div>
                </div>
                <button class="sl-btn soft sm" data-act="go" data-page="shop">去兑换</button>
              </div>
              <div class="sl-hero-meta">
                <span>待办 ${doneCount}/${allTodos.length}</span>
                <span>·</span>
                <span>本月支出 ${cur}${fmtNum(monthExp)}</span>
                <span>·</span>
                <span>已存 ${cur}${fmtNum(totalSavingJar)}</span>
              </div>
              ${ART.heroScene}
            </div>

            <div class="sl-grid-2">
              <button class="sl-tile" data-act="go" data-page="todo">
                <div class="sl-tile-art">${ART.tileTodo}</div>
                <div class="sl-tile-title">待办事项</div>
                <div class="sl-tile-sub">列表 / 四象限 · ${allTodos.length - doneCount} 项待办</div>
              </button>

              <button class="sl-tile" data-act="go" data-page="ledger">
                <div class="sl-tile-art">${ART.tileLedger}</div>
                <div class="sl-tile-title">记账与买不买</div>
                <div class="sl-tile-sub">${pendingBuy ? pendingBuy + " 件待参谋 · " : ""}已省 ${cur}${fmtNum(savedTotal)}</div>
              </button>

              <button class="sl-tile" data-act="go" data-page="goals">
                <div class="sl-tile-art">${ART.tileGoals}</div>
                <div class="sl-tile-title">目标清单</div>
                <div class="sl-tile-sub">短期与长期 · ${activeGoals} 个进行中</div>
              </button>

              <button class="sl-tile" data-act="go" data-page="stats">
                <div class="sl-tile-art">${ART.tileStats}</div>
                <div class="sl-tile-title">数据统计</div>
                <div class="sl-tile-sub">收支趋势与积分成长</div>
              </button>

              <button class="sl-tile" data-act="open-goodnews-shelf">
                <div class="sl-tile-art">${ART.tileGoodNews}</div>
                <div class="sl-tile-title">好消息本子</div>
                <div class="sl-tile-sub">我的与角色 · ${(state.goodNews || []).length} 条记录</div>
              </button>

              <button class="sl-tile" data-act="go" data-page="shop">
                <div class="sl-tile-art">${ART.tileShop}</div>
                <div class="sl-tile-title">积分商店</div>
                <div class="sl-tile-sub">角色好物 · ${(state.orders || []).filter((o) => !o.used).length} 张待兑现</div>
              </button>
            </div>

            <button class="sl-privacy-row" data-act="go" data-page="privacy">
              <div class="sl-privacy-left">
                <span class="sl-privacy-icon">${ICONS.shield}</span>
                <span>角色数据可见权限</span>
              </div>
              <span class="sl-privacy-sub">${allowedCount ? "已允许 " + allowedCount + " 位" : "未允许角色"}</span>
            </button>
          </div>`;
        }

        function renderTodo() {
          const mode = view.todoMode;
          const t0 = todayStr();
          const t1 = offsetDateStr(1);
          const ptsCls = (state.points || 0) < 0 ? "sl-top-pts neg" : "sl-top-pts";
          let content = "";

          const renderTodoCard = (t) => {
            const q = QUADRANTS.find((x) => x.id === t.quadrant) || QUADRANTS[1];
            const subs = Array.isArray(t.subtasks) ? t.subtasks : [];
            const isOverdue = !t.done && Boolean(t.due && t.due < t0);
            return `<div class="sl-todo-item ${isOverdue ? "overdue" : ""}">
              <div class="sl-todo-main">
                <button class="sl-check ${t.done ? "checked" : ""}" data-act="toggle-todo" data-id="${esc(t.id)}" aria-label="完成待办">${t.done ? ICONS.check : ""}</button>
                <div style="flex:1;min-width:0;">
                  <div class="sl-todo-title ${t.done ? "done" : ""}">${esc(t.title)}</div>
                  <div class="sl-meta-line">
                    <span style="color:${q.ink};font-weight:600;">${esc(q.label)}</span>
                    <span>·</span>
                    <span>${esc(t.category || "日常")}</span>
                    ${t.due ? `<span>·</span><span style="${isOverdue ? "color:#C25365;font-weight:700;" : ""}">${esc(fmtShortDate(t.due))}</span>` : ""}
                    <span>·</span>
                    <span style="color:#996926;font-weight:600;">+${t.points || 10} 积分</span>
                    ${isOverdue && t.penalizedOverdue ? `<span>·</span><span class="sl-overdue-tag">逾期扣 ${t.overduePenalty || t.points || 10}</span>` : ""}
                  </div>
                </div>
                <button class="sl-icon-btn" data-act="edit-todo" data-id="${esc(t.id)}" aria-label="编辑">${ICONS.edit}</button>
                <button class="sl-icon-btn" data-act="del-todo" data-id="${esc(t.id)}" aria-label="删除">${ICONS.trash}</button>
              </div>
              ${subs.length ? `<div class="sl-subtasks">${subs.map((st) => `
                <button class="sl-sub-row" data-act="toggle-subtask" data-tid="${esc(t.id)}" data-sid="${esc(st.id)}">
                  <span class="sl-sub-dot ${st.done ? "checked" : ""}">${st.done ? ICONS.check : ""}</span>
                  <span style="${st.done ? "text-decoration:line-through;opacity:.65;" : ""}">${esc(st.text)}</span>
                </button>`).join("")}</div>` : ""}
            </div>`;
          };

          if (mode === "list") {
            const selDate = view.todoSelectedDate || t0;
            const calYm = view.todoCalMonth || selDate.slice(0, 7);
            const allTodos = state.todos || [];

            // 统计每天的状态圆点（逾期 / 待办 / 仅完成）；点击查看过的逾期任务不再重复弹红字提醒
            const seenOverdueSet = new Set(Array.isArray(state.seenOverdueIds) ? state.seenOverdueIds : []);
            const dayStats = {};
            const overdueDates = [];
            let otherOverdueCnt = 0;
            allTodos.forEach((t) => {
              const key = t.due || t0;
              if (!dayStats[key]) dayStats[key] = { overdue: 0, active: 0, done: 0 };
              if (t.done) {
                dayStats[key].done += 1;
              } else if (t.due && t.due < t0) {
                dayStats[key].overdue += 1;
                if (t.due !== selDate && !seenOverdueSet.has(t.id)) {
                  otherOverdueCnt += 1;
                  overdueDates.push(t.due);
                }
              } else {
                dayStats[key].active += 1;
              }
            });
            overdueDates.sort((a, b) => a.localeCompare(b));

            const calCells = view.todoCalCollapsed ? buildSlWeekCells(selDate) : buildSlMonthCells(calYm);
            const ymMatch = String(calYm).match(/^(\d{4})-(\d{2})$/);
            const monthTitle = ymMatch ? `${Number(ymMatch[1])}年 ${Number(ymMatch[2])}月` : calYm;

            const calendarHtml = `<div class="sl-cal-card">
              <div class="sl-cal-head">
                <div class="sl-cal-nav">
                  <button type="button" class="sl-cal-arrow" data-act="todo-cal-prev" aria-label="上个月"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg></button>
                  <span class="sl-cal-month">${esc(monthTitle)}</span>
                  <button type="button" class="sl-cal-arrow" data-act="todo-cal-next" aria-label="下个月"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg></button>
                </div>
                <div class="sl-cal-actions">
                  ${selDate !== t0 ? `<button type="button" class="sl-cal-act-btn" data-act="todo-cal-today">今天</button>` : ""}
                  <button type="button" class="sl-cal-act-btn muted" data-act="todo-cal-toggle">${view.todoCalCollapsed ? "展开月历" : "收起"}</button>
                </div>
              </div>
              <div class="sl-cal-weekdays">
                ${["一", "二", "三", "四", "五", "六", "日"].map((w) => `<span>${w}</span>`).join("")}
              </div>
              <div class="sl-cal-grid">
                ${calCells.map((cell) => {
                  if (!cell) return `<div class="sl-cal-pad"></div>`;
                  const st = dayStats[cell.date];
                  const isSel = cell.date === selDate;
                  const isToday = cell.date === t0;
                  const dots = [];
                  if (st) {
                    if (st.overdue > 0) dots.push("overdue");
                    else if (st.active > 0) dots.push("active");
                    else if (st.done > 0) dots.push("done");
                  }
                  return `<button type="button" class="sl-cal-day ${isSel ? "selected" : ""} ${isToday && !isSel ? "today" : ""}" data-act="todo-cal-pick" data-date="${cell.date}" aria-label="${cell.date}">
                    <span>${cell.day}</span>
                    <span class="sl-cal-dots">${dots.map((cls) => `<span class="sl-cal-dot ${cls}"></span>`).join("")}</span>
                  </button>`;
                }).join("")}
              </div>
            </div>`;

            const overdueHintHtml = otherOverdueCnt > 0
              ? `<button type="button" class="sl-overdue-chip" data-act="todo-jump-overdue" data-date="${overdueDates[0]}"><span>另有 ${otherOverdueCnt} 项逾期未完成（已自动扣积分）</span><span>去查看 ›</span></button>`
              : "";

            // 仅显示选中这一天的待办（未设日期的默认归入今天）
            const dayAll = allTodos.filter((t) => (t.due ? t.due === selDate : selDate === t0));
            const dayActive = dayAll.filter((t) => !t.done);
            const dayDone = dayAll.filter((t) => t.done);
            const dayTitlePrefix = selDate === t0 ? "今天 · " : selDate === t1 ? "明天 · " : selDate === offsetDateStr(-1) ? "昨天 · " : "";
            const dayTitleCls = dayActive.some(() => selDate < t0) ? "overdue" : selDate === t0 ? "today" : "";
            const dayTitleSuffix = (selDate < t0 && dayActive.length) ? " · 已逾期" : "";

            content = `${calendarHtml}${overdueHintHtml}
              <div class="sl-day-title-row">
                <div class="sl-day-title-main ${dayTitleCls}">${esc(dayTitlePrefix + fmtShortDate(selDate) + dayTitleSuffix)}</div>
                <div class="sl-small sl-muted">${dayDone.length}/${dayAll.length} 已完成</div>
              </div>
              <div class="sl-filter-row">
                <div class="sl-filter-tabs">
                  <button class="sl-ftab ${view.todoFilter === "all" ? "active" : ""}" data-act="todo-filter" data-val="all">全部</button>
                  <button class="sl-ftab ${view.todoFilter === "active" ? "active" : ""}" data-act="todo-filter" data-val="active">进行中</button>
                  <button class="sl-ftab ${view.todoFilter === "done" ? "active" : ""}" data-act="todo-filter" data-val="done">已完成</button>
                </div>
                <button class="sl-btn primary sm" data-act="open-todo-modal" data-quad="q2">${ICONS.plus}<span>新增</span></button>
              </div>`;

            let visible = dayAll;
            if (view.todoFilter === "active") visible = dayActive;
            if (view.todoFilter === "done") visible = dayDone;

            if (!visible.length) {
              content += `<div class="sl-empty">${ART.emptySprout}<div>${selDate === t0 ? "今天" : fmtShortDate(selDate)} 暂时没有${view.todoFilter === "done" ? "已完成" : view.todoFilter === "active" ? "待完成" : ""}任务</div></div>`;
            } else if (view.todoFilter === "all" && dayActive.length && dayDone.length) {
              content += `<div class="sl-date-group">
                <div class="sl-date-group-head ${selDate < t0 ? "overdue" : selDate === t0 ? "today" : ""}"><span>待完成</span><span class="sl-date-group-cnt">${dayActive.length} 项</span></div>
                <div class="sl-list">${dayActive.map(renderTodoCard).join("")}</div>
              </div>
              <div class="sl-date-group">
                <div class="sl-date-group-head"><span>已完成</span><span class="sl-date-group-cnt">${dayDone.length} 项</span></div>
                <div class="sl-list">${dayDone.map(renderTodoCard).join("")}</div>
              </div>`;
            } else {
              content += `<div class="sl-list">${visible.map(renderTodoCard).join("")}</div>`;
            }
          } else if (mode === "quad") {
            const selDate = view.todoSelectedDate || t0;
            const dayLabel = (selDate === t0 ? "今天 · " : selDate === t1 ? "明天 · " : selDate === offsetDateStr(-1) ? "昨天 · " : "") + fmtShortDate(selDate);
            const dayTodos = (state.todos || []).filter((t) => (t.due ? t.due === selDate : selDate === t0));
            content = `<div class="sl-date-bar">
              <div class="sl-date-bar-nav">
                <button type="button" class="sl-cal-arrow" data-act="todo-day-prev" aria-label="前一天"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg></button>
                <span class="sl-date-bar-label">${esc(dayLabel)}</span>
                <button type="button" class="sl-cal-arrow" data-act="todo-day-next" aria-label="后一天"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg></button>
              </div>
              <div class="sl-cal-actions">
                ${selDate !== t0 ? `<button type="button" class="sl-cal-act-btn" data-act="todo-cal-today">今天</button>` : `<span class="sl-small sl-muted">${dayTodos.filter((x) => x.done).length}/${dayTodos.length} 已完成</span>`}
              </div>
            </div>
            <div class="sl-quad-grid">${QUADRANTS.map((q) => {
              const qItems = dayTodos.filter((t) => t.quadrant === q.id);
              return `<div class="sl-quad" style="background:${q.bg};border:0;box-shadow:0 8px 20px -14px rgba(45,65,52,0.18);">
                <div class="sl-quad-head">
                  <div>
                    <div class="sl-quad-title" style="color:${q.ink};">${esc(q.label)}</div>
                    <div class="sl-quad-sub" style="color:${q.ink};">${esc(q.sub)} · ${qItems.filter((x) => !x.done).length}</div>
                  </div>
                  <button class="sl-quad-add" style="color:${q.ink};" data-act="open-todo-modal" data-quad="${q.id}" aria-label="添加到此象限">${ICONS.plus}</button>
                </div>
                ${qItems.length ? qItems.map((t) => {
                  const isOver = !t.done && Boolean(t.due && t.due < t0);
                  return `<div class="sl-quad-item">
                    <button class="sl-check ${t.done ? "checked" : ""}" style="width:18px;height:18px;border-radius:999px;flex-shrink:0;" data-act="toggle-todo" data-id="${esc(t.id)}" aria-label="完成待办">${t.done ? ICONS.check : ""}</button>
                    <button type="button" style="flex:1;min-width:0;text-align:left;word-break:break-word;${t.done ? "text-decoration:line-through;opacity:.6;" : (isOver ? "color:#C25365;font-weight:700;" : "")}" data-act="edit-todo" data-id="${esc(t.id)}">${esc(t.title)}</button>
                    <button type="button" class="sl-quad-del" data-act="del-todo" data-id="${esc(t.id)}" aria-label="删除">${ICONS.trash}</button>
                  </div>`;
                }).join("") : `<div style="font-size:11.5px;color:${q.ink};opacity:.55;padding-top:8px;">暂无任务</div>`}
              </div>`;
            }).join("")}</div>`;
          } else if (mode === "wish") {
            const allPersonas = safePersonas(ctx);
            const pool = allowedPersonas().length ? allowedPersonas() : allPersonas;
            if (!view.selectedWishCharId && pool.length) view.selectedWishCharId = pool[0].id;
            const activeChar = pool.find((p) => p.id === view.selectedWishCharId) || pool[0] || null;
            if (activeChar && view.selectedWishCharId !== activeChar.id) view.selectedWishCharId = activeChar.id;

            const allWishes = state.wishes || [];
            const charWishes = activeChar
              ? allWishes.filter((w) => w.characterId === activeChar.id || (!w.characterId && w.characterName === activeChar.name))
              : allWishes;
            const openWishes = charWishes.filter((w) => !w.done).sort((a, b) => Number(b.createdAt || 0) - Number(a.createdAt || 0));
            const doneWishes = charWishes.filter((w) => w.done).sort((a, b) => Number(b.createdAt || 0) - Number(a.createdAt || 0));
            const openCnt = openWishes.length;
            const doneCnt = doneWishes.length;
            const wishTab = view.wishTab === "done" ? "done" : "open";
            const visibleWishes = wishTab === "done" ? doneWishes : openWishes;

            const avatarRailHtml = pool.length ? `<div class="sl-char-scroll" role="tablist" aria-label="切换角色">
              ${pool.map((p) => {
                const active = Boolean(activeChar && activeChar.id === p.id);
                const pendingCnt = allWishes.filter((w) => !w.done && (w.characterId === p.id || (!w.characterId && w.characterName === p.name))).length;
                return `<button type="button" class="sl-avatar-item ${active ? "active" : ""}" data-act="pick-wish-char" data-id="${esc(p.id)}" aria-label="${esc(p.name)}">
                  <span class="sl-av-ring">
                    ${renderPersonaBadge(p, p.name, 42)}
                    ${pendingCnt > 0 ? `<span class="sl-av-badge">${pendingCnt > 9 ? "9+" : pendingCnt}</span>` : ""}
                  </span>
                  <span class="sl-av-name">${esc(p.name)}</span>
                </button>`;
              }).join("")}
            </div>` : `<div class="sl-small sl-muted" style="padding:8px 2px;">请先在权限页勾选角色</div>`;

            content = `${avatarRailHtml}
              <div class="sl-wish-head-bar">
                <div style="min-width:0;">
                  <div style="font-size:14.5px;font-weight:800;color:var(--sl-plum);">${activeChar ? esc(activeChar.name) + " 的许愿单" : "角色许愿单"}</div>
                  <div class="sl-small sl-muted">${openCnt ? `${openCnt} 张待完成便签 · 需 TA 验收得积分` : "完成真实行动后请 TA 验收得积分"}</div>
                </div>
                <div class="sl-inline-actions" style="flex-shrink:0;">
                  <button class="sl-btn plum sm" ${view.askingWish || !activeChar ? "disabled" : ""} data-act="ask-char-wish">${view.askingWish ? "下单中..." : "请 TA 下单"}</button>
                  <button class="sl-btn soft sm" data-act="open-wish-modal" aria-label="手动记许愿单">${ICONS.plus}</button>
                </div>
              </div>
              <div class="sl-wish-tabs" role="tablist" aria-label="许愿单分类">
                <button type="button" class="sl-wish-tab ${wishTab === "open" ? "active" : ""}" data-act="wish-tab" data-val="open">待完成<span class="sl-wish-tab-cnt">${openCnt}</span></button>
                <button type="button" class="sl-wish-tab ${wishTab === "done" ? "active" : ""}" data-act="wish-tab" data-val="done">已核销<span class="sl-wish-tab-cnt">${doneCnt}</span></button>
              </div>`;

            if (!visibleWishes.length) {
              const emptyText = wishTab === "done"
                ? (activeChar ? `${esc(activeChar.name)} 还没有已核销的心愿便签` : "还没有已核销的心愿便签")
                : (activeChar ? `${esc(activeChar.name)} 暂时没有待完成的心愿便签，点「请 TA 下单」试试吧` : "还没有待完成的许愿订单");
              content += `<div class="sl-empty">${ART.emptySprout}<div>${emptyText}</div></div>`;
            } else {
              content += `<div class="sl-wish-note-list">${visibleWishes.map((w, idx) => {
                const ch = allPersonas.find((p) => p.id === w.characterId) || allPersonas.find((p) => p.name === w.characterName);
                const isVerifying = view.verifyingWishId === w.id;
                const paperIdx = w.done ? 3 : (idx % 3);
                const doodle = WISH_DOODLES[w.done ? 3 : (idx % 3)];
                return `<div class="sl-wish-note-card paper-${paperIdx}">
                  <span class="sl-wish-tape" aria-hidden="true"></span>
                  <span class="sl-wish-doodle" aria-hidden="true">${doodle}</span>
                  <div class="sl-wish-head">
                    ${renderPersonaBadge(ch, w.characterName, 38)}
                    <div style="flex:1;min-width:0;padding-right:26px;">
                      <div style="font-size:15px;font-weight:800;color:#332830;line-height:1.35;">${esc(w.title)}</div>
                      <div class="sl-meta-line" style="margin-top:4px;">
                        <span>${esc(fmtShortDate(w.date))}</span>
                        <span class="sl-wish-pts-pill">+${w.points || 20} 积分</span>
                      </div>
                    </div>
                    <button class="sl-icon-btn" data-act="del-wish" data-id="${esc(w.id)}" aria-label="删除许愿单">${ICONS.trash}</button>
                  </div>
                  ${w.note ? `<div class="sl-wish-note-text">${esc(w.note)}</div>` : ""}
                  ${w.verifyNote ? `<div class="sl-wish-reply ${w.done ? "" : "reject"}">${esc(w.characterName || "TA")}：${esc(w.verifyNote)}</div>` : ""}
                  <hr class="sl-wish-divider" />
                  ${w.done
                    ? `<div class="sl-wish-done-row">
                         <span class="sl-wish-stamp">已核销 · 盖章</span>
                         <button class="sl-btn soft sm" data-act="notify-wish-done" data-id="${esc(w.id)}">${ICONS.send}<span>发纪念卡</span></button>
                       </div>`
                    : `<div class="sl-inline-actions" style="justify-content:flex-end;">
                         <button class="sl-btn soft sm" data-act="notify-wish-done" data-id="${esc(w.id)}">${ICONS.send}<span>告诉 TA</span></button>
                         <button class="sl-btn plum sm" ${isVerifying ? "disabled" : ""} data-act="open-wish-verify" data-id="${esc(w.id)}">${isVerifying ? "验收中..." : "请 TA 验收"}</button>
                       </div>`}
                </div>`;
              }).join("")}</div>`;
            }
          } else {
            const habits = state.habits || [];
            const weekLabels = ["日", "一", "二", "三", "四", "五", "六"];
            const last7 = [];
            for (let i = -6; i <= 0; i += 1) {
              const ds = offsetDateStr(i);
              const dt = new Date(ds + "T00:00:00");
              last7.push({ date: ds, label: i === 0 ? "今" : weekLabels[dt.getDay()], isToday: i === 0 });
            }
            content = `<div class="sl-sec-head">
              <div class="sl-sec-title">每日小习惯</div>
              <button class="sl-btn primary sm" data-act="open-habit-modal">${ICONS.plus}<span>新增习惯</span></button>
            </div>`;
            if (!habits.length) {
              content += `<div class="sl-empty">${ART.emptySprout}<div>添加每天想坚持的小习惯吧</div></div>`;
            } else {
              content += `<div class="sl-list">${habits.map((h) => {
                const histSet = new Set(Array.isArray(h.history) ? h.history : (h.lastDoneDate ? [h.lastDoneDate] : []));
                const doneToday = histSet.has(t0) || h.lastDoneDate === t0;
                const streak = calcHabitStreak(histSet, t0);
                return `<div class="sl-habit-card">
                  <div class="sl-habit-top">
                    <button class="sl-check ${doneToday ? "checked" : ""}" style="border-radius:50%;" data-act="toggle-habit" data-id="${esc(h.id)}" aria-label="打卡习惯">${doneToday ? ICONS.check : ""}</button>
                    <div style="flex:1;min-width:0;">
                      <div class="sl-todo-title">${esc(h.title)}</div>
                      <div class="sl-meta-line">
                        <span style="color:${doneToday ? "var(--sl-sage)" : "var(--sl-muted)"};font-weight:700;">连续 ${streak} 天</span>
                        <span>·</span>
                        <span>${doneToday ? "今日已打卡" : "今日待打卡"}</span>
                        <span>·</span>
                        <span style="color:#996926;font-weight:600;">+${h.points || 5} 积分</span>
                      </div>
                    </div>
                    <button class="sl-icon-btn" data-act="del-habit" data-id="${esc(h.id)}" aria-label="删除习惯">${ICONS.trash}</button>
                  </div>
                  <div class="sl-habit-week">
                    ${last7.map((d) => {
                      const ok = histSet.has(d.date);
                      return `<div class="sl-h-day">
                        <span class="sl-h-lbl ${d.isToday ? "today" : ""}">${d.label}</span>
                        <span class="sl-h-dot ${ok ? "done" : ""} ${d.isToday ? "today" : ""}">${ok ? ICONS.check : ""}</span>
                      </div>`;
                    }).join("")}
                  </div>
                </div>`;
              }).join("")}</div>`;
            }
          }

          return `${renderTopbar("待办事项", `<span class="${ptsCls}">${ICONS.coin}${fmtNum(state.points || 0)}</span>`)}
          <div class="sl-body">
            <div class="sl-seg">
              <button class="sl-seg-btn ${mode === "list" ? "active" : ""}" data-act="todo-mode" data-val="list">列表</button>
              <button class="sl-seg-btn ${mode === "quad" ? "active" : ""}" data-act="todo-mode" data-val="quad">四象限</button>
              <button class="sl-seg-btn ${mode === "habit" ? "active" : ""}" data-act="todo-mode" data-val="habit">习惯</button>
              <button class="sl-seg-btn ${mode === "wish" ? "active" : ""}" data-act="todo-mode" data-val="wish">许愿单</button>
            </div>
            ${content}
          </div>`;
        }

        function renderLedger() {
          const tab = view.ledgerTab;
          const cur = currency();
          const t0 = todayStr();
          const ym = t0.slice(0, 7);
          let content = "";

          if (tab === "book") {
            const curYm = t0.slice(0, 7);
            const activeYm = view.ledgerMonth || curYm;
            const ymMatch = String(activeYm).match(/^(\d{4})-(\d{2})$/);
            const ymTitle = ymMatch ? `${Number(ymMatch[1])}年 ${Number(ymMatch[2])}月` : activeYm;
            const isCurMonth = activeYm === curYm;
            const prefix = isCurMonth ? "本月" : "当月";

            const monthRecs = (state.records || []).filter((r) => String(r.date || "").startsWith(activeYm));
            const exp = monthRecs.filter((r) => r.type === "expense").reduce((s, r) => s + Number(r.amount || 0), 0);
            const inc = monthRecs.filter((r) => r.type === "income").reduce((s, r) => s + Number(r.amount || 0), 0);
            const budget = Number(state.monthlyBudget || 0);
            const pct = budget > 0 ? Math.min(100, Math.round((exp / budget) * 100)) : 0;

            content += `<div class="sl-date-bar">
              <div class="sl-date-bar-nav">
                <button type="button" class="sl-cal-arrow" data-act="ledger-month-prev" aria-label="上个月"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg></button>
                <span class="sl-date-bar-label">${esc(ymTitle)}</span>
                <button type="button" class="sl-cal-arrow" data-act="ledger-month-next" aria-label="下个月"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg></button>
              </div>
              <div class="sl-cal-actions">
                ${!isCurMonth ? `<button type="button" class="sl-cal-act-btn" data-act="ledger-month-now">本月</button>` : `<span class="sl-small sl-muted">${monthRecs.length} 笔</span>`}
              </div>
            </div>`;

            content += `<div class="sl-card" style="display:flex;flex-direction:column;gap:11px;border:0;box-shadow:0 8px 22px -14px rgba(55,80,62,0.2);">
              <div class="sl-ledger-hero">
                <div><div class="sl-ledger-kpi-label">${prefix}支出</div><div class="sl-ledger-kpi-val" style="color:var(--sl-blush);">${cur}${fmtNum(exp)}</div></div>
                <div><div class="sl-ledger-kpi-label">${prefix}收入</div><div class="sl-ledger-kpi-val" style="color:var(--sl-sage);">${cur}${fmtNum(inc)}</div></div>
                <div><div class="sl-ledger-kpi-label">${prefix}结余</div><div class="sl-ledger-kpi-val">${cur}${fmtNum(inc - exp)}</div></div>
              </div>
              <div>
                <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--sl-muted);margin-bottom:5px;">
                  <span>预算已用 ${pct}%</span>
                  <button style="color:var(--sl-sage);font-weight:700;" data-act="open-budget-modal">调整预算 ${cur}${fmtNum(budget)}</button>
                </div>
                <div class="sl-bar"><div class="sl-bar-fill" style="width:${pct}%;background:${pct >= 90 ? "var(--sl-blush)" : pct >= 70 ? "var(--sl-honey)" : "var(--sl-sage)"};"></div></div>
              </div>
            </div>`;

            content += `<div class="sl-filter-row">
              <div class="sl-filter-tabs">
                <button class="sl-ftab ${view.ledgerFilter === "all" ? "active" : ""}" data-act="ledger-filter" data-val="all">全部</button>
                <button class="sl-ftab ${view.ledgerFilter === "expense" ? "active" : ""}" data-act="ledger-filter" data-val="expense">支出</button>
                <button class="sl-ftab ${view.ledgerFilter === "income" ? "active" : ""}" data-act="ledger-filter" data-val="income">收入</button>
              </div>
              <button class="sl-btn primary sm" data-act="open-record-modal">${ICONS.plus}<span>记一笔</span></button>
            </div>`;

            let recs = monthRecs.slice();
            if (view.ledgerFilter !== "all") recs = recs.filter((r) => r.type === view.ledgerFilter);
            recs.sort((a, b) => String(b.date).localeCompare(String(a.date)));

            if (!recs.length) {
              content += `<div class="sl-empty">${ART.emptySprout}<div>${esc(ymTitle)} 还没有${view.ledgerFilter === "expense" ? "支出" : view.ledgerFilter === "income" ? "收入" : ""}记账记录</div></div>`;
            } else {
              const groups = {};
              recs.forEach((r) => {
                if (!groups[r.date]) groups[r.date] = [];
                groups[r.date].push(r);
              });
              content += Object.keys(groups).sort((a, b) => b.localeCompare(a)).map((d) => {
                const list = groups[d];
                const dayExp = list.filter((r) => r.type === "expense").reduce((s, r) => s + Number(r.amount || 0), 0);
                const dayLabel = d === t0 ? "今天" : d === offsetDateStr(-1) ? "昨天" : fmtShortDate(d);
                return `<div class="sl-card" style="padding:10px 13px;border:0;box-shadow:0 6px 18px -12px rgba(55,80,62,0.16);">
                  <div class="sl-record-group-head"><span>${esc(dayLabel)} · ${esc(d)}</span><span>${dayExp ? "支出 " + cur + fmtNum(dayExp) : ""}</span></div>
                  ${list.map((r) => {
                    const bg = CAT_COLORS[r.category] || "#6B8B77";
                    return `<div class="sl-rec-row">
                      <div class="sl-rec-icon" style="background:${bg};">${iconForCategory(r.category)}</div>
                      <div class="sl-rec-info">
                        <div class="sl-rec-title">${esc(r.note || r.category)}</div>
                        <div class="sl-small sl-muted">${esc(r.category)}</div>
                      </div>
                      <div class="sl-rec-amt" style="color:${r.type === "income" ? "var(--sl-sage)" : "var(--sl-ink)"};">${r.type === "income" ? "+" : "-"}${cur}${fmtNum(r.amount)}</div>
                      <button class="sl-icon-btn" data-act="del-record" data-id="${esc(r.id)}" aria-label="删除">${ICONS.trash}</button>
                    </div>`;
                  }).join("")}
                </div>`;
              }).join("");
            }
          } else if (tab === "savings") {
            const allJars = state.savings || [];
            const isArchivedJar = (sv) => Boolean(sv && (sv.archived || (Number(sv.target) > 0 && Number(sv.current) >= Number(sv.target))));
            const activeJars = allJars.filter((sv) => !isArchivedJar(sv));
            const archivedJars = allJars.filter((sv) => isArchivedJar(sv));
            const sTab = view.savingTab === "archived" ? "archived" : "active";
            const visibleJars = sTab === "archived" ? archivedJars : activeJars;

            content += `<div class="sl-sec-head">
              <div class="sl-sec-title">存钱小罐子</div>
              <button class="sl-btn primary sm" data-act="open-saving-modal">${ICONS.plus}<span>新建计划</span></button>
            </div>
            <div class="sl-wish-tabs" role="tablist" aria-label="存钱罐分类">
              <button type="button" class="sl-wish-tab ${sTab === "active" ? "active" : ""}" data-act="saving-tab" data-val="active">进行中<span class="sl-wish-tab-cnt">${activeJars.length}</span></button>
              <button type="button" class="sl-wish-tab ${sTab === "archived" ? "active" : ""}" data-act="saving-tab" data-val="archived">已存满归档<span class="sl-wish-tab-cnt">${archivedJars.length}</span></button>
            </div>`;
            if (!visibleJars.length) {
              content += `<div class="sl-empty">${ART.emptySprout}<div>${sTab === "archived" ? "存满的小罐子会自动归档在这里纪念哦" : "建一个存钱罐，慢慢攒出心愿吧"}</div></div>`;
            } else {
              content += `<div class="sl-list">${visibleJars.map((sv) => {
                const pct = sv.target > 0 ? Math.min(100, Math.round((sv.current / sv.target) * 100)) : 0;
                const remain = Math.max(0, sv.target - sv.current);
                const full = isArchivedJar(sv);
                let dailyTip = "";
                if (sv.targetDate && remain > 0) {
                  const days = Math.max(1, Math.ceil((new Date(sv.targetDate).getTime() - Date.now()) / 86400000));
                  dailyTip = "建议每天存 " + cur + fmtNum(Math.ceil(remain / days));
                } else if (full) {
                  dailyTip = sv.archivedAt ? `归档于 ${fmtShortDate(sv.archivedAt)}` : "目标达成";
                }
                return `<div class="sl-card sl-jar-card" style="border:0;${full ? "background:linear-gradient(155deg,#FFFDF7 0%,#FFF7E6 100%);" : ""}box-shadow:0 8px 22px -14px rgba(85,72,48,0.22);">
                  <div style="flex-shrink:0;">${ART.jar(pct)}</div>
                  <div class="sl-jar-body">
                    <div class="sl-card-row">
                      <div style="font-weight:800;font-size:14.5px;display:flex;align-items:center;gap:7px;flex-wrap:wrap;">
                        <span>${esc(sv.name)}</span>
                        ${full ? `<span class="sl-jar-stamp">已存满 · 归档</span>` : ""}
                      </div>
                      <button class="sl-icon-btn" data-act="del-saving" data-id="${esc(sv.id)}" aria-label="删除">${ICONS.trash}</button>
                    </div>
                    <div class="sl-small sl-muted">${cur}${fmtNum(sv.current)} / ${cur}${fmtNum(sv.target)} · ${pct}%${dailyTip ? " · " + esc(dailyTip) : ""}</div>
                    <div class="sl-bar"><div class="sl-bar-fill" style="width:${pct}%;background:#D9AA4E;"></div></div>
                    <div class="sl-inline-actions" style="margin-top:4px;">
                      ${!full ? `<button class="sl-btn honey sm" data-act="open-jar-adjust" data-id="${esc(sv.id)}" data-mode="add">存一笔</button>` : ""}
                      <button class="sl-btn soft sm" data-act="open-jar-adjust" data-id="${esc(sv.id)}" data-mode="take">取出</button>
                    </div>
                  </div>
                </div>`;
              }).join("")}</div>`;
            }
          } else {
            const list = state.buyOrNot || [];
            const savedTotal = list.filter((b) => b.status === "skipped" || b.status === "skip").reduce((s, b) => s + Number(b.price || 0), 0);
            const pool = ensureSelectedReferees();
            const coolingH = Number(getPref("coolingHours", 72)) || 72;

            content += `<div class="sl-bn-banner">
              <div>
                <div class="sl-small sl-muted">累计忍住省下</div>
                <div style="font-size:24px;font-weight:700;color:var(--sl-sage);margin-top:1px;">${cur}${fmtNum(savedTotal)}</div>
                <div class="sl-small sl-muted" style="margin-top:2px;">写下心动好物，让角色替你参谋</div>
              </div>
              ${ART.balanceScale}
            </div>`;

            content += `<div class="sl-card" style="display:flex;flex-direction:column;gap:8px;border:0;box-shadow:0 8px 22px -14px rgba(80,68,95,0.2);">
              <div class="sl-sec-head">
                <div class="sl-small" style="font-weight:700;">参与参谋的角色</div>
                <button class="sl-btn primary sm" data-act="open-buy-modal">${ICONS.plus}<span>记下心动项</span></button>
              </div>
              ${pool.length ? `<div class="sl-char-scroll" role="tablist" aria-label="选择参谋角色">${pool.map((p) => {
                const picked = view.selectedRefereeIds.includes(p.id);
                return `<button type="button" class="sl-avatar-item ${picked ? "active" : ""}" data-act="toggle-referee" data-id="${esc(p.id)}" aria-label="${esc(p.name)}">
                  <span class="sl-av-ring">
                    ${renderPersonaBadge(p, p.name, 42)}
                    ${picked ? `<span class="sl-av-check">${ICONS.check}</span>` : ""}
                  </span>
                  <span class="sl-av-name">${esc(p.name)}</span>
                </button>`;
              }).join("")}</div>` : `<div class="sl-small sl-muted">当前没有可用角色，请先在权限页勾选。</div>`}
            </div>`;

            if (!list.length) {
              content += `<div class="sl-empty">${ART.emptySprout}<div>最近很理性，还没有纠结想买的东西</div></div>`;
            } else {
              content += `<div class="sl-list">${list.slice().sort((a, b) => (a.status === "pending" ? -1 : 1) - (b.status === "pending" ? -1 : 1) || (b.createdAt - a.createdAt)).map((item) => {
                const elapsedH = Math.floor((Date.now() - Number(item.createdAt || Date.now())) / 3600000);
                const leftH = Math.max(0, coolingH - elapsedH);
                const statusText = item.status === "bought" ? "已决定购买" : (item.status === "skipped" || item.status === "skip") ? "已忍住省下" : (leftH > 0 ? "冷静期剩余 " + leftH + " 小时" : "冷静期已过");
                const isAsking = view.askingBuyId === item.id;
                return `<div class="sl-card" style="display:flex;flex-direction:column;gap:9px;">
                  <div class="sl-card-row">
                    <div style="min-width:0;flex:1;">
                      <div style="font-size:15px;font-weight:700;">${esc(item.name)}</div>
                      <div class="sl-meta-line">
                        <span style="color:var(--sl-blush);font-weight:700;">${cur}${fmtNum(item.price)}</span>
                        <span>·</span>
                        <span>${esc(item.category || "购物")}</span>
                        <span>·</span>
                        <span>${esc(statusText)}</span>
                      </div>
                      ${item.reason ? `<div class="sl-small sl-muted" style="margin-top:4px;">心动原因：${esc(item.reason)}</div>` : ""}
                    </div>
                    <button class="sl-icon-btn" data-act="del-buy" data-id="${esc(item.id)}" aria-label="删除">${ICONS.trash}</button>
                  </div>

                  ${(item.opinions || []).length ? `<div style="display:flex;flex-direction:column;gap:7px;">${item.opinions.map((op) => {
                    const vLabel = op.verdict === "buy" ? "值得买" : op.verdict === "skip" ? "别买啦" : "再忍忍";
                    const opP = safePersonas(ctx).find((p) => p.id === op.characterId || p.name === op.characterName);
                    return `<div class="sl-opinion">
                      <div class="sl-opinion-head">
                        <span style="display:inline-flex;align-items:center;gap:6px;">${renderPersonaBadge(opP, op.characterName, 22)}<span>${esc(op.characterName)}</span></span>
                        <span class="sl-verdict ${esc(op.verdict || "wait")}">${vLabel}</span>
                      </div>
                      <div class="sl-small" style="color:var(--sl-ink);line-height:1.45;">${esc(op.reason)}</div>
                      ${op.suggestion ? `<div class="sl-small sl-muted">建议：${esc(op.suggestion)}</div>` : ""}
                    </div>`;
                  }).join("")}</div>` : ""}

                  ${item.status === "pending" ? `<div class="sl-inline-actions">
                    <button class="sl-btn primary sm" ${isAsking ? "disabled" : ""} data-act="ask-buy" data-id="${esc(item.id)}">${isAsking ? "参谋中..." : "请他们参谋"}</button>
                    <button class="sl-btn honey sm" data-act="decide-buy" data-id="${esc(item.id)}" data-decision="skip">忍住不买</button>
                    <button class="sl-btn blush sm" data-act="decide-buy" data-id="${esc(item.id)}" data-decision="bought">还是买了</button>
                  </div>` : ""}
                </div>`;
              }).join("")}</div>`;
            }
          }

          return `${renderTopbar("记账与买不买", `<span class="${(state.points || 0) < 0 ? "sl-top-pts neg" : "sl-top-pts"}">${ICONS.coin}${fmtNum(state.points || 0)}</span>`)}
          <div class="sl-body">
            <div class="sl-seg">
              <button class="sl-seg-btn ${tab === "book" ? "active" : ""}" data-act="ledger-tab" data-val="book">每日账本</button>
              <button class="sl-seg-btn ${tab === "savings" ? "active" : ""}" data-act="ledger-tab" data-val="savings">存钱计划</button>
              <button class="sl-seg-btn ${tab === "buy" ? "active" : ""}" data-act="ledger-tab" data-val="buy">买不买</button>
            </div>
            ${content}
          </div>`;
        }

        function renderGoals() {
          const tab = view.goalTab;
          let list = (state.goals || []).slice();
          if (tab === "short") list = list.filter((g) => !g.done && g.type === "short");
          else if (tab === "long") list = list.filter((g) => !g.done && g.type === "long");
          else list = list.filter((g) => g.done);

          let content = `<div class="sl-sec-head">
            <div class="sl-sec-title">${tab === "short" ? "短期目标" : tab === "long" ? "长期目标" : "已达成"}</div>
            <button class="sl-btn primary sm" data-act="open-goal-modal" data-type="${tab === "long" ? "long" : "short"}">${ICONS.plus}<span>新增目标</span></button>
          </div>`;

          if (!list.length) {
            content += `<div class="sl-empty">${ART.emptySprout}<div>种下一颗小目标的种子吧</div></div>`;
          } else {
            content += `<div class="sl-list">${list.map((g) => {
              const pct = g.done ? 100 : Math.max(0, Math.min(100, Number(g.progress) || 0));
              const ms = Array.isArray(g.milestones) ? g.milestones : [];
              return `<div class="sl-card sl-goal-card">
                <div class="sl-goal-top">
                  <div style="flex-shrink:0;">${ART.goalPlant(pct)}</div>
                  <div style="flex:1;min-width:0;">
                    <div class="sl-card-row">
                      <div style="font-size:15px;font-weight:700;">${esc(g.title)}</div>
                      <button class="sl-icon-btn" data-act="del-goal" data-id="${esc(g.id)}" aria-label="删除">${ICONS.trash}</button>
                    </div>
                    <div class="sl-meta-line">
                      <span>${g.type === "long" ? "长期" : "短期"}</span>
                      <span>·</span>
                      <span>${esc(g.category || "成长")}</span>
                      ${g.targetDate ? `<span>·</span><span>目标 ${esc(fmtShortDate(g.targetDate))}</span>` : ""}
                      <span>·</span>
                      <span style="color:#996926;font-weight:600;">+${g.rewardPoints || 50} 积分</span>
                    </div>
                    <div style="display:flex;align-items:center;gap:8px;margin-top:7px;">
                      <div class="sl-bar" style="flex:1;"><div class="sl-bar-fill" style="width:${pct}%;background:${g.done ? "var(--sl-sage)" : "var(--sl-sky)"};"></div></div>
                      <span class="sl-small" style="font-weight:700;">${pct}%</span>
                    </div>
                  </div>
                </div>

                ${ms.length ? `<div class="sl-ms-list">${ms.map((m) => `
                  <button class="sl-sub-row" data-act="toggle-milestone" data-gid="${esc(g.id)}" data-mid="${esc(m.id)}">
                    <span class="sl-sub-dot ${m.done ? "checked" : ""}">${m.done ? ICONS.check : ""}</span>
                    <span style="${m.done ? "text-decoration:line-through;opacity:.65;" : ""}">${esc(m.text)}</span>
                  </button>`).join("")}</div>` : ""}

                <div class="sl-inline-actions" style="justify-content:space-between;">
                  <button class="sl-btn soft sm" data-act="open-milestone-modal" data-gid="${esc(g.id)}">${ICONS.plus}<span>里程碑</span></button>
                  <div class="sl-inline-actions">
                    ${!g.done ? `<button class="sl-btn soft sm" data-act="bump-goal" data-id="${esc(g.id)}">+10%</button>` : ""}
                    <button class="sl-btn ${g.done ? "soft" : "primary"} sm" data-act="toggle-goal-done" data-id="${esc(g.id)}">${g.done ? "恢复进行" : "标记达成"}</button>
                  </div>
                </div>
              </div>`;
            }).join("")}</div>`;
          }

          return `${renderTopbar("目标清单", `<span class="${(state.points || 0) < 0 ? "sl-top-pts neg" : "sl-top-pts"}">${ICONS.coin}${fmtNum(state.points || 0)}</span>`)}
          <div class="sl-body">
            <div class="sl-seg">
              <button class="sl-seg-btn ${tab === "short" ? "active" : ""}" data-act="goal-tab" data-val="short">短期目标</button>
              <button class="sl-seg-btn ${tab === "long" ? "active" : ""}" data-act="goal-tab" data-val="long">长期目标</button>
              <button class="sl-seg-btn ${tab === "done" ? "active" : ""}" data-act="goal-tab" data-val="done">已达成</button>
            </div>
            ${content}
          </div>`;
        }

        function renderStats() {
          const cur = currency();
          const range = view.statsRange;
          const t0 = todayStr();
          const ym = t0.slice(0, 7);
          const inRange = (dateStr) => {
            if (range === "all") return true;
            if (range === "month") return String(dateStr || "").startsWith(ym);
            return String(dateStr || "") >= offsetDateStr(-6);
          };

          const expRecords = (state.records || []).filter((r) => r.type === "expense" && inRange(r.date));
          const totalExp = expRecords.reduce((s, r) => s + Number(r.amount || 0), 0);
          const doneTodos = (state.todos || []).filter((t) => t.done && (!t.doneDate || inRange(t.doneDate))).length;
          const savedCount = (state.buyOrNot || []).filter((b) => b.status === "skipped" || b.status === "skip").length;
          const boughtCount = (state.buyOrNot || []).filter((b) => b.status === "bought").length;
          const savedMoney = (state.buyOrNot || []).filter((b) => b.status === "skipped" || b.status === "skip").reduce((s, b) => s + Number(b.price || 0), 0);

          // 7-day daily expense bar chart
          const days = [];
          for (let i = 6; i >= 0; i--) {
            const ds = offsetDateStr(-i);
            const sum = (state.records || []).filter((r) => r.type === "expense" && r.date === ds).reduce((s, r) => s + Number(r.amount || 0), 0);
            const pts = (state.pointLogs || []).filter((p) => p.date === ds).reduce((s, p) => s + Math.max(0, Number(p.delta || 0)), 0);
            days.push({ date: ds, label: ds.slice(5).replace("-", "/"), exp: sum, pts });
          }
          const maxExp = Math.max(50, ...days.map((d) => d.exp));
          const barW = 24;
          const gap = 16;
          const chartW = days.length * barW + (days.length - 1) * gap + 20;
          const barSvg = `<svg viewBox="0 0 ${chartW} 118" style="width:100%;height:auto;display:block;">
            ${days.map((d, idx) => {
              const x = 10 + idx * (barW + gap);
              const h = Math.max(d.exp > 0 ? 8 : 3, Math.round((d.exp / maxExp) * 76));
              const y = 92 - h;
              const active = view.statsPickedDay === d.date;
              return `<g data-act="pick-stat-day" data-day="${d.date}" style="cursor:pointer;">
                <rect x="${x}" y="12" width="${barW}" height="80" rx="8" fill="#F4F6F3"/>
                <rect x="${x}" y="${y}" width="${barW}" height="${h}" rx="8" fill="${active ? "#CC6B79" : d.exp > 0 ? "#E3A3AC" : "#DCE5DD"}"/>
                <text x="${x + barW / 2}" y="110" text-anchor="middle" font-size="10" fill="#6F8075">${d.label}</text>
              </g>`;
            }).join("")}
          </svg>`;

          const pickedObj = days.find((d) => d.date === view.statsPickedDay) || days[days.length - 1];

          // Category donut
          const catMap = {};
          expRecords.forEach((r) => { catMap[r.category || "其他"] = (catMap[r.category || "其他"] || 0) + Number(r.amount || 0); });
          const catEntries = Object.entries(catMap).sort((a, b) => b[1] - a[1]);
          const R = 42;
          const C = 2 * Math.PI * R;
          let offset = 0;
          const donutSvg = `<svg viewBox="0 0 110 110" width="110" height="110" style="flex-shrink:0;">
            <circle cx="55" cy="55" r="${R}" fill="none" stroke="#EDF1EC" stroke-width="15"/>
            ${totalExp > 0 ? catEntries.map(([cat, amt]) => {
              const frac = amt / totalExp;
              const dash = frac * C;
              const seg = `<circle cx="55" cy="55" r="${R}" fill="none" stroke="${CAT_COLORS[cat] || "#8A9C90"}" stroke-width="15" stroke-dasharray="${dash} ${C - dash}" stroke-dashoffset="${-offset}" transform="rotate(-90 55 55)"/>`;
              offset += dash;
              return seg;
            }).join("") : ""}
            <text x="55" y="52" text-anchor="middle" font-size="10" fill="#6F8075">支出</text>
            <text x="55" y="66" text-anchor="middle" font-size="12.5" font-weight="700" fill="#25342A">${cur}${fmtNum(Math.round(totalExp))}</text>
          </svg>`;

          // Points area line chart
          const maxPts = Math.max(20, ...days.map((d) => d.pts));
          const ptsCoords = days.map((d, i) => {
            const x = 16 + i * ((268) / 6);
            const y = 78 - Math.round((d.pts / maxPts) * 58);
            return { x, y, ...d };
          });
          const linePath = ptsCoords.map((p, i) => (i === 0 ? "M" : "L") + p.x + " " + p.y).join(" ");
          const areaPath = linePath + ` L${ptsCoords[ptsCoords.length - 1].x} 84 L${ptsCoords[0].x} 84 Z`;
          const ptsSvg = `<svg viewBox="0 0 300 104" style="width:100%;height:auto;display:block;">
            <path d="${areaPath}" fill="rgba(75,125,97,0.12)"/>
            <path d="${linePath}" fill="none" stroke="#4B7D61" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
            ${ptsCoords.map((p) => `<circle cx="${p.x}" cy="${p.y}" r="3.6" fill="#FFFFFF" stroke="#4B7D61" stroke-width="2"/><text x="${p.x}" y="98" text-anchor="middle" font-size="9.5" fill="#6F8075">${p.label}</text>`).join("")}
          </svg>`;

          // Quadrant distribution
          const qTotal = Math.max(1, (state.todos || []).length);
          const qRows = QUADRANTS.map((q) => {
            const n = (state.todos || []).filter((t) => t.quadrant === q.id).length;
            const pct = Math.round((n / qTotal) * 100);
            return `<div style="display:flex;align-items:center;gap:8px;font-size:12px;">
              <span style="width:74px;color:var(--sl-muted);flex-shrink:0;">${esc(q.label)}</span>
              <div class="sl-bar" style="flex:1;"><div class="sl-bar-fill" style="width:${pct}%;background:${q.ink};"></div></div>
              <span style="width:24px;text-align:right;font-weight:700;">${n}</span>
            </div>`;
          }).join("");

          return `${renderTopbar("数据统计", "")}
          <div class="sl-body">
            <div class="sl-seg">
              <button class="sl-seg-btn ${range === "7d" ? "active" : ""}" data-act="stats-range" data-val="7d">近 7 天</button>
              <button class="sl-seg-btn ${range === "month" ? "active" : ""}" data-act="stats-range" data-val="month">本月</button>
              <button class="sl-seg-btn ${range === "all" ? "active" : ""}" data-act="stats-range" data-val="all">全部</button>
            </div>

            <div class="sl-stat-grid">
              <div class="sl-stat-tile"><div class="sl-stat-label">完成待办</div><div class="sl-stat-val" style="color:var(--sl-sage);">${doneTodos}</div></div>
              <div class="sl-stat-tile"><div class="sl-stat-label">本期支出</div><div class="sl-stat-val" style="color:var(--sl-blush);">${cur}${fmtNum(totalExp)}</div></div>
              <div class="sl-stat-tile"><div class="sl-stat-label">忍住省下</div><div class="sl-stat-val" style="color:var(--sl-honey);">${cur}${fmtNum(savedMoney)}</div></div>
              <div class="sl-stat-tile"><div class="sl-stat-label">当前积分</div><div class="sl-stat-val">${fmtNum(state.points || 0)}</div></div>
            </div>

            <div class="sl-card" style="display:flex;flex-direction:column;gap:6px;">
              <div class="sl-sec-head"><div class="sl-sec-title">近 7 日支出</div><div class="sl-small sl-muted">${pickedObj ? esc(pickedObj.label) + " · " + cur + fmtNum(pickedObj.exp) : ""}</div></div>
              ${barSvg}
            </div>

            <div class="sl-card" style="display:flex;flex-direction:column;gap:10px;">
              <div class="sl-sec-title">支出分类占比</div>
              <div style="display:flex;align-items:center;gap:14px;">
                ${donutSvg}
                <div style="flex:1;min-width:0;">
                  ${catEntries.length ? catEntries.map(([cat, amt]) => `<div class="sl-legend-row">
                    <span><i class="sl-legend-dot" style="background:${CAT_COLORS[cat] || "#8A9C90"};"></i>${esc(cat)}</span>
                    <span style="font-weight:600;">${Math.round((amt / Math.max(1, totalExp)) * 100)}% · ${cur}${fmtNum(amt)}</span>
                  </div>`).join("") : `<div class="sl-small sl-muted">暂无支出数据</div>`}
                </div>
              </div>
            </div>

            <div class="sl-card" style="display:flex;flex-direction:column;gap:6px;">
              <div class="sl-sec-head"><div class="sl-sec-title">近 7 日积分成长</div><div class="sl-small sl-muted">累计 +${days.reduce((s, d) => s + d.pts, 0)}</div></div>
              ${ptsSvg}
            </div>

            <div class="sl-card" style="display:flex;flex-direction:column;gap:9px;">
              <div class="sl-sec-title">待办象限分布</div>
              ${qRows}
            </div>

            <div class="sl-card" style="display:flex;justify-content:space-between;align-items:center;">
              <div>
                <div class="sl-sec-title">买不买决策记录</div>
                <div class="sl-small sl-muted" style="margin-top:2px;">忍住 ${savedCount} 次 · 理性购买 ${boughtCount} 次</div>
              </div>
              <div style="font-size:18px;font-weight:700;color:var(--sl-sage);">${cur}${fmtNum(savedMoney)}</div>
            </div>
          </div>`;
        }

        function renderShop() {
          const tab = view.shopTab;
          const pool = allowedPersonas();
          const allPersonas = safePersonas(ctx);
          const toneMap = {
            tea: ["var(--sl-honey-soft)", "var(--sl-honey)"],
            game: ["var(--sl-sky-soft)", "var(--sl-sky)"],
            gift: ["var(--sl-plum-soft)", "var(--sl-plum)"],
            ticket: ["var(--sl-blush-soft)", "var(--sl-blush)"],
            music: ["var(--sl-sky-soft)", "var(--sl-sky)"],
            book: ["var(--sl-sage-soft)", "var(--sl-sage)"],
            heart: ["var(--sl-blush-soft)", "var(--sl-blush)"],
            star: ["var(--sl-honey-soft)", "var(--sl-honey)"],
          };

          let content = "";

          if (tab === "char") {
            let items = (state.shopItems || []).filter((i) => i.source === "character");
            const sellers = Array.from(new Set(items.map((i) => i.characterName).filter(Boolean)));
            if (view.shopCharFilter !== "all") items = items.filter((i) => i.characterName === view.shopCharFilter);

            content += `<div class="sl-card" style="display:flex;align-items:center;justify-content:space-between;gap:10px;background:linear-gradient(135deg,#F6F3FA 0%,#FFFFFF 100%);">
              <div>
                <div style="font-size:13.5px;font-weight:700;color:var(--sl-plum);">角色小铺补货</div>
                <div class="sl-small sl-muted">${pool.length ? "已连接 " + pool.length + " 位允许的角色" : "可在权限页勾选角色"}</div>
              </div>
              <div class="sl-inline-actions">
                <button class="sl-btn plum sm" ${view.restockingShop ? "disabled" : ""} data-act="restock-shop">${view.restockingShop ? "上新中..." : "请角色上新"}</button>
                <button class="sl-btn soft sm" data-act="open-shop-modal" data-source="character">${ICONS.plus}</button>
              </div>
            </div>`;

            const allCharItems = (state.shopItems || []).filter((i) => i.source === "character");
            if (sellers.length > 1) {
              content += `<div class="sl-char-scroll" role="tablist" aria-label="按角色筛选">
                <button type="button" class="sl-avatar-item ${view.shopCharFilter === "all" ? "active" : ""}" data-act="shop-char-filter" data-val="all" aria-label="全部">
                  <span class="sl-av-ring">
                    <span class="sl-av-all">全部</span>
                  </span>
                  <span class="sl-av-name">全部</span>
                </button>
                ${sellers.map((n) => {
                  const sp = allPersonas.find((p) => p.name === n);
                  const active = view.shopCharFilter === n;
                  const cnt = allCharItems.filter((i) => i.characterName === n).length;
                  return `<button type="button" class="sl-avatar-item ${active ? "active" : ""}" data-act="shop-char-filter" data-val="${esc(n)}" aria-label="${esc(n)}">
                    <span class="sl-av-ring">
                      ${renderPersonaBadge(sp, n, 42)}
                      ${cnt > 0 ? `<span class="sl-av-badge">${cnt > 9 ? "9+" : cnt}</span>` : ""}
                    </span>
                    <span class="sl-av-name">${esc(n)}</span>
                  </button>`;
                }).join("")}
              </div>`;
            }

            if (!items.length) {
              content += `<div class="sl-empty">${ART.emptySprout}<div>货架空空的，请角色来上新吧</div></div>`;
            } else {
              content += `<div class="sl-list">${items.map((it) => {
                const [bg, fg] = toneMap[it.icon] || toneMap.gift;
                const soldOut = it.stock === 0;
                const sellerP = allPersonas.find((p) => p.id === it.characterId || p.name === it.characterName);
                return `<div class="sl-shop-card">
                  <div class="sl-shop-ico" style="background:${bg};color:${fg};">${iconForShop(it.icon)}</div>
                  <div class="sl-shop-info">
                    <div class="sl-card-row">
                      <div class="sl-shop-title">${esc(it.title)}</div>
                      <button class="sl-icon-btn" data-act="del-shop-item" data-id="${esc(it.id)}" aria-label="下架">${ICONS.trash}</button>
                    </div>
                    <div class="sl-meta-line" style="margin-top:0;align-items:center;">
                      ${renderPersonaBadge(sellerP, it.characterName, 18)}
                      <span style="color:var(--sl-plum);font-weight:600;">${esc(it.characterName || "角色")}</span>
                      <span>·</span>
                      <span>${it.stock === -1 ? "不限量" : "剩余 " + it.stock + " 份"}</span>
                    </div>
                    ${it.desc ? `<div class="sl-shop-desc">${esc(it.desc)}</div>` : ""}
                    <div class="sl-shop-foot">
                      <span style="display:inline-flex;align-items:center;gap:4px;font-weight:700;color:#8D5F1D;">${ICONS.coin}${it.price}</span>
                      <button class="sl-btn ${soldOut ? "soft" : "primary"} sm" ${soldOut ? "disabled" : ""} data-act="buy-item" data-id="${esc(it.id)}">${soldOut ? "已兑完" : "兑换"}</button>
                    </div>
                  </div>
                </div>`;
              }).join("")}</div>`;
            }
          } else if (tab === "custom") {
            const items = (state.shopItems || []).filter((i) => i.source === "custom");
            content += `<div class="sl-sec-head">
              <div class="sl-sec-title">给自己的小奖励</div>
              <button class="sl-btn primary sm" data-act="open-shop-modal" data-source="custom">${ICONS.plus}<span>添加奖励</span></button>
            </div>`;
            if (!items.length) {
              content += `<div class="sl-empty">${ART.emptySprout}<div>添加玩游戏一小时或一杯奶茶之类的小奖励</div></div>`;
            } else {
              content += `<div class="sl-list">${items.map((it) => {
                const [bg, fg] = toneMap[it.icon] || toneMap.star;
                return `<div class="sl-shop-card">
                  <div class="sl-shop-ico" style="background:${bg};color:${fg};">${iconForShop(it.icon)}</div>
                  <div class="sl-shop-info">
                    <div class="sl-card-row">
                      <div class="sl-shop-title">${esc(it.title)}</div>
                      <button class="sl-icon-btn" data-act="del-shop-item" data-id="${esc(it.id)}" aria-label="删除">${ICONS.trash}</button>
                    </div>
                    ${it.desc ? `<div class="sl-shop-desc">${esc(it.desc)}</div>` : ""}
                    <div class="sl-shop-foot">
                      <span style="display:inline-flex;align-items:center;gap:4px;font-weight:700;color:#8D5F1D;">${ICONS.coin}${it.price}</span>
                      <button class="sl-btn primary sm" data-act="buy-item" data-id="${esc(it.id)}">兑换</button>
                    </div>
                  </div>
                </div>`;
              }).join("")}</div>`;
            }
          } else {
            const allOrders = (state.orders || []).slice();
            const unusedOrders = allOrders.filter((od) => !od.used);
            const usedOrders = allOrders.filter((od) => od.used);
            const oTab = view.orderTab === "used" ? "used" : "unused";
            const visibleOrders = oTab === "used" ? usedOrders : unusedOrders;

            content += `<div class="sl-wish-tabs" role="tablist" aria-label="兑换记录分类">
              <button type="button" class="sl-wish-tab ${oTab === "unused" ? "active" : ""}" data-act="order-tab" data-val="unused">未使用<span class="sl-wish-tab-cnt">${unusedOrders.length}</span></button>
              <button type="button" class="sl-wish-tab ${oTab === "used" ? "active" : ""}" data-act="order-tab" data-val="used">已使用<span class="sl-wish-tab-cnt">${usedOrders.length}</span></button>
            </div>`;

            if (!visibleOrders.length) {
              content += `<div class="sl-empty">${ART.emptySprout}<div>${oTab === "used" ? "还没有已使用的兑换记录" : "目前没有待使用的礼物票根"}</div></div>`;
            } else {
              content += `<div class="sl-list">${visibleOrders.map((od) => {
                const [bg, fg] = toneMap[od.icon] || toneMap.ticket;
                const odP = allPersonas.find((p) => p.id === od.characterId || p.name === od.characterName);
                const isChar = od.source === "character" && Boolean(od.characterId || odP);
                const isRedeeming = view.redeemingOrderId === od.id;
                const statusLabel = od.used
                  ? (isChar ? "TA 已核销" : "已使用")
                  : (isChar ? (od.sentAt ? "待 TA 核销" : "待发送核销") : "待使用");
                return `<div class="sl-voucher" style="${od.used ? "opacity:.82;" : ""}">
                  <div style="display:flex;align-items:center;gap:10px;">
                    ${isChar ? renderPersonaBadge(odP, od.characterName, 38) : `<div class="sl-shop-ico" style="width:38px;height:38px;border-radius:12px;background:${bg};color:${fg};">${iconForShop(od.icon)}</div>`}
                    <div style="flex:1;min-width:0;">
                      <div style="font-size:14px;font-weight:700;">${esc(od.title)}</div>
                      <div class="sl-meta-line" style="margin-top:0;">
                        <span>${esc(od.characterName || "我自己")}</span>
                        <span>·</span>
                        <span>${esc(fmtShortDate(od.date))}</span>
                        <span>·</span>
                        <span>${esc(od.code || "SL")}</span>
                      </div>
                    </div>
                    <span class="sl-small" style="font-weight:700;white-space:nowrap;color:${od.used ? "var(--sl-subtle)" : (isChar ? "var(--sl-plum)" : "var(--sl-sage)")};">${statusLabel}</span>
                  </div>
                  ${od.redeemNote ? `<div class="sl-wish-note" style="font-size:12px;">${esc(od.characterName || "角色")}：${esc(od.redeemNote)}</div>` : ""}
                  <div class="sl-inline-actions" style="justify-content:flex-end;">
                    ${isChar
                      ? (!od.used ? `
                        <button class="sl-btn soft sm" data-act="send-voucher" data-id="${esc(od.id)}">${ICONS.send}<span>${od.sentAt ? "再次发送" : "发给角色"}</span></button>
                        <button class="sl-btn plum sm" ${isRedeeming ? "disabled" : ""} data-act="request-redeem" data-id="${esc(od.id)}">${isRedeeming ? "审核中..." : "请 TA 核销"}</button>
                      ` : `<span class="sl-order-stamp">已由角色核销</span>`)
                      : (!od.used
                        ? `<button class="sl-btn primary sm" data-act="toggle-order" data-id="${esc(od.id)}">标记已用</button>`
                        : `<span class="sl-order-stamp">已使用 · 不可恢复</span>`)}
                  </div>
                </div>`;
              }).join("")}</div>`;
            }
          }

          return `${renderTopbar("积分商店", `<span class="${(state.points || 0) < 0 ? "sl-top-pts neg" : "sl-top-pts"}">${ICONS.coin}${fmtNum(state.points || 0)}</span>`)}
          <div class="sl-body">
            <div class="sl-seg">
              <button class="sl-seg-btn ${tab === "char" ? "active" : ""}" data-act="shop-tab" data-val="char">角色货架</button>
              <button class="sl-seg-btn ${tab === "custom" ? "active" : ""}" data-act="shop-tab" data-val="custom">我的奖励</button>
              <button class="sl-seg-btn ${tab === "orders" ? "active" : ""}" data-act="shop-tab" data-val="orders">兑换记录</button>
            </div>
            ${content}
          </div>`;
        }

        function buildNotebookDeck() {
          const personas = safePersonas(ctx);
          const allNotes = state.goodNews || [];
          const myNotes = allNotes.filter((g) => g.ownerId === "me");
          const myToday = myNotes.filter((g) => g.date === todayStr()).length;
          const deck = [
            {
              ownerId: "me",
              name: "我的本子",
              topLabel: "PERSONAL DIARY",
              meta: myNotes.length + " 篇" + (myToday ? " · 今日已记" : " · 今日未记"),
              avatar: "",
              pal: paletteForOwner("me", 0),
              isMe: true,
            },
          ];
          personas.forEach((p, idx) => {
            const list = allNotes.filter((g) => g.ownerId === p.id);
            const latest = list.slice().sort((a, b) => String(b.date).localeCompare(String(a.date)))[0];
            deck.push({
              ownerId: p.id,
              name: p.name,
              topLabel: latest ? fmtShortDate(latest.date) : "GOOD NEWS",
              meta: list.length + " 篇",
              avatar: safeAvatarUrl(p.avatar),
              pal: paletteForOwner(p.id, idx),
              isMe: false,
            });
          });
          return deck;
        }

        function renderGoodNews() {
          const personas = safePersonas(ctx);
          const allNotes = state.goodNews || [];
          const ownerId = view.goodNewsOwnerId;

          // Swipeable Illustrated Diary Carousel (我的本子 first by default)
          if (!ownerId) {
            const deck = buildNotebookDeck();
            const safeIdx = Math.max(0, Math.min(view.goodNewsCarouselIdx || 0, deck.length - 1));
            view.goodNewsCarouselIdx = safeIdx;
            const activeItem = deck[safeIdx];

            return `${renderTopbar("好消息", `<button type="button" class="sl-top-btn" data-act="open-breath">呼吸</button>`)}
            <div class="sl-nb-stage">
              <div class="sl-nb-carousel" id="sl-nb-carousel" role="region" aria-label="选择日记本">
                ${deck.map((item, idx) => {
                  const pal = item.pal;
                  const isActive = idx === safeIdx;
                  const initial = String(item.name || "友").slice(0, 1);
                  const avMarkup = item.isMe
                    ? renderMeMedallionArt()
                    : `<span style="color:${pal.ink};">${esc(initial)}</span>${item.avatar ? `<img src="${esc(item.avatar)}" alt="${esc(item.name)}" referrerpolicy="no-referrer" data-avatar-img="1" />` : ""}`;
                  return `<button type="button" class="sl-nb-card ${isActive ? "active" : ""}" style="background:${pal.bg};border-color:${pal.border};color:${pal.ink};" data-act="nb-card-tap" data-idx="${idx}" data-owner="${esc(item.ownerId)}">
                    ${renderCoverArt(pal.id, idx)}
                    <span class="sl-nb-spine"></span>
                    <div class="sl-nb-top-label" style="color:${pal.muted};">${esc(item.topLabel)}</div>
                    <div class="sl-nb-center">
                      <div class="sl-nb-avatar-ring">
                        <div class="sl-nb-avatar-inner" style="background:${pal.monogramBg};">${avMarkup}</div>
                      </div>
                      <div class="sl-nb-name">${esc(item.name)}</div>
                    </div>
                    <div class="sl-nb-meta" style="color:${pal.muted};">${esc(item.meta)}</div>
                  </button>`;
                }).join("")}
              </div>

              <div class="sl-nb-nav">
                <button type="button" class="sl-nb-arrow" data-act="nb-shift" data-delta="-1" ${safeIdx <= 0 ? "disabled" : ""} aria-label="上一本">${ICONS.back}</button>
                <div class="sl-nb-dots" id="sl-nb-dots">
                  ${deck.map((item, idx) => `<button type="button" class="sl-nb-dot ${idx === safeIdx ? "active" : ""}" style="${idx === safeIdx ? "background:" + item.pal.dot + ";" : ""}" data-act="nb-jump" data-idx="${idx}" aria-label="${esc(item.name)}"></button>`).join("")}
                </div>
                <button type="button" class="sl-nb-arrow" data-act="nb-shift" data-delta="1" ${safeIdx >= deck.length - 1 ? "disabled" : ""} aria-label="下一本">${ICONS.chevron}</button>
              </div>

              <div class="sl-nb-cta-wrap">
                <button type="button" class="sl-nb-open-btn" id="sl-nb-open-btn" style="background:${activeItem.pal.btnBg};" data-act="open-notebook" data-owner="${esc(activeItem.ownerId)}">
                  <span>打开「${esc(activeItem.name)}」</span>
                </button>
                <div class="sl-nb-hint">${deck.length > 1 ? "左右滑动切换笔记本" : "轻点封面打开本子"}</div>
              </div>
            </div>`;
          }

          // Opened Journal Sheet
          const isMe = ownerId === "me";
          const ownerPersona = isMe ? null : personas.find((p) => p.id === ownerId);
          const ownerName = isMe ? "我的本子" : (ownerPersona ? ownerPersona.name : "角色");
          const ownerIdx = Math.max(0, personas.findIndex((p) => p.id === ownerId));
          const pal = paletteForOwner(ownerId, ownerIdx);
          const ownerAvatar = ownerPersona ? safeAvatarUrl(ownerPersona.avatar) : "";

          let entries = allNotes.filter((g) => g.ownerId === ownerId);
          if (!view.goodNewsShowAllDates) {
            entries = entries.filter((g) => g.date === view.goodNewsDate);
          }
          entries = entries.slice().sort((a, b) => String(b.date).localeCompare(String(a.date)));

          const fmtEditorialDate = (ds) => {
            const parts = String(ds || todayStr()).split("-");
            const day = parts[2] ? String(Number(parts[2])) : "";
            const month = parts[1] ? Number(parts[1]) + "月" : "";
            let wk = "";
            try {
              wk = new Date(ds + "T12:00:00").toLocaleDateString("zh-CN", { weekday: "short" });
            } catch (e) {}
            return { day, sub: [month, wk].filter(Boolean).join(" · ") };
          };

          const miniAv = isMe
            ? ""
            : `<span class="sl-ic-mini-av" style="background:${pal.monogramBg};color:${pal.ink};">${esc(String(ownerName).slice(0, 1))}${ownerAvatar ? `<img src="${esc(ownerAvatar)}" alt="${esc(ownerName)}" referrerpolicy="no-referrer" data-avatar-img="1" />` : ""}</span>`;

          return `<div class="sl-topbar">
            <button type="button" class="sl-top-btn icon-only" data-act="close-notebook" aria-label="返回书架">${ICONS.back}</button>
            <div class="sl-top-title"><span class="sl-ic-owner-chip">${miniAv}<span>${esc(ownerName)}</span></span></div>
            <button type="button" class="sl-top-btn icon-only" data-act="open-gn-modal" aria-label="记一条">${ICONS.plus}</button>
          </div>
          <div class="sl-gn-page">
            <div class="sl-ic-toolbar">
              <div class="sl-ic-text-tabs">
                <button class="sl-ic-tab ${view.goodNewsShowAllDates ? "active" : ""}" data-act="gn-filter-mode" data-val="all">全部</button>
                <button class="sl-ic-tab ${!view.goodNewsShowAllDates ? "active" : ""}" data-act="gn-filter-mode" data-val="day">按日</button>
              </div>
              ${isMe
                ? `<button class="sl-ic-action-link" data-act="open-breath">正念呼吸</button>`
                : `<button class="sl-ic-action-link" style="color:${pal.dot};" ${view.writingCharNote ? "disabled" : ""} data-act="ask-char-goodnote">${view.writingCharNote ? "书写中..." : "让 TA 写一页"}</button>`}
            </div>

            ${!view.goodNewsShowAllDates ? `<div class="sl-ic-date-strip">
              <button class="sl-ic-date-btn" data-act="gn-shift-date" data-delta="-1">前一天</button>
              <input type="date" id="sl-gn-pick-date" value="${esc(view.goodNewsDate)}" style="width:auto;padding:4px 8px;font-size:12px;background:transparent;border-color:#E5E2D9;" />
              <button class="sl-ic-date-btn" data-act="gn-shift-date" data-delta="1">后一天</button>
            </div>` : ""}

            <div class="sl-ic-sheet-wrap">
              <div class="sl-ic-sheet">
                <div class="sl-ic-sheet-head">
                  <span class="sl-ic-sheet-title" style="color:${pal.muted};">${isMe ? "随记" : esc(ownerName) + "的随记"}</span>
                  <span class="sl-ic-sheet-count">${view.goodNewsShowAllDates ? entries.length + " 篇" : esc(view.goodNewsDate)}</span>
                </div>

                ${entries.length ? entries.map((gn) => {
                  const mm = moodMeta(gn.mood);
                  const dInfo = fmtEditorialDate(gn.date);
                  return `<article class="sl-ic-entry">
                    <div class="sl-ic-entry-head">
                      <div class="sl-ic-date-lockup">
                        <span class="sl-ic-day">${esc(dInfo.day)}</span>
                        <span class="sl-ic-month-mood">
                          <span>${esc(dInfo.sub)}</span>
                          <span>·</span>
                          <span style="color:${mm.color};">${mm.label}</span>
                        </span>
                      </div>
                      <button class="sl-icon-btn" style="width:26px;height:26px;opacity:.55;" data-act="del-goodnote" data-id="${esc(gn.id)}" aria-label="删除">${ICONS.trash}</button>
                    </div>
                    <div class="sl-ic-prose">${esc(gn.text)}</div>
                    ${gn.gratitude ? `<div class="sl-ic-grat">— ${esc(gn.gratitude)}</div>` : ""}
                  </article>`;
                }).join("") : `<div class="sl-ic-empty">
                  <div>${isMe ? "这一页还留着白<br />记下今天一件微小的开心事" : "这一页还是空的"}</div>
                  ${isMe
                    ? `<button class="sl-btn soft sm" data-act="open-gn-modal">写下第一条</button>`
                    : `<button class="sl-btn soft sm" ${view.writingCharNote ? "disabled" : ""} data-act="ask-char-goodnote">${view.writingCharNote ? "书写中..." : "让 TA 写一页"}</button>`}
                </div>`}
              </div>
            </div>
          </div>`;
        }

        function renderPrivacy() {
          const personas = safePersonas(ctx);
          const masterOn = Boolean(state.privacy && state.privacy.masterEnabled && getPref("masterShare", true) !== false);
          const autoSyncOn = Boolean(state.privacy && state.privacy.autoSyncEnabled !== false && getPref("autoSyncChat", true) !== false);
          const allowed = (state.privacy && state.privacy.allowedCharacterIds) || [];
          const scopes = (state.privacy && state.privacy.scopes) || {};
          const previewText = buildSharedSummary(state, currency());

          return `${renderTopbar("角色数据权限", "")}
          <div class="sl-body">
            <div class="sl-card" style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
              <div>
                <div style="font-size:14.5px;font-weight:700;">允许角色查看本应用数据</div>
                <div class="sl-small sl-muted" style="margin-top:2px;">关闭后，任何角色聊天时都读不到小芽日常</div>
              </div>
              <button class="sl-switch ${masterOn ? "on" : ""}" data-act="toggle-master-privacy" aria-label="总开关"></button>
            </div>

            <div class="sl-card" style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
              <div>
                <div style="font-size:14.5px;font-weight:700;">允许角色在聊天中主动同步</div>
                <div class="sl-small sl-muted" style="margin-top:2px;">可自动上新商店、记下约定待办、写进自己的好消息本</div>
              </div>
              <button class="sl-switch ${autoSyncOn ? "on" : ""}" data-act="toggle-autosync-privacy" aria-label="聊天自动同步开关"></button>
            </div>

            <div class="sl-card">
              <div class="sl-sec-head" style="margin-bottom:6px;">
                <div class="sl-sec-title">选择允许查看的角色</div>
                <div class="sl-inline-actions">
                  <button class="sl-ftab active" data-act="allow-all-chars">全选</button>
                  <button class="sl-ftab" data-act="clear-all-chars">清空</button>
                </div>
              </div>
              ${personas.length ? personas.map((p) => {
                const checked = allowed.includes(p.id);
                const avHtml = p.avatar && (String(p.avatar).startsWith("http") || String(p.avatar).startsWith("data:"))
                  ? `<img src="${esc(p.avatar)}" alt="${esc(p.name)}" />`
                  : esc(String(p.name || "角").slice(0, 1));
                return `<div class="sl-char-row" style="${masterOn ? "" : "opacity:.55;"}">
                  <div style="display:flex;align-items:center;gap:10px;min-width:0;flex:1;">
                    ${renderPersonaBadge(p, p.name, 38)}
                    <div style="min-width:0;">
                      <div style="font-size:13.5px;font-weight:700;">${esc(p.name)}</div>
                      <div class="sl-small sl-muted" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(p.summary || "暂无简介")}</div>
                    </div>
                  </div>
                  <button class="sl-check ${checked ? "checked" : ""}" data-act="toggle-char-perm" data-id="${esc(p.id)}" aria-label="勾选 ${esc(p.name)}">${checked ? ICONS.check : ""}</button>
                </div>`;
              }).join("") : `<div class="sl-small sl-muted" style="padding:10px 0;">暂未检测到角色列表</div>`}
            </div>

            <div class="sl-card">
              <div class="sl-sec-title" style="margin-bottom:6px;">允许分享的内容范围</div>
              ${SCOPE_ITEMS.map((s) => {
                const on = Boolean(scopes[s.key]);
                return `<div class="sl-char-row" style="padding:8px 0;">
                  <span style="font-size:13.5px;">${esc(s.label)}</span>
                  <button class="sl-check ${on ? "checked" : ""}" data-act="toggle-scope" data-key="${s.key}">${on ? ICONS.check : ""}</button>
                </div>`;
              }).join("")}
            </div>

            <div class="sl-card" style="display:flex;flex-direction:column;gap:8px;">
              <div class="sl-sec-head">
                <div class="sl-sec-title">共享摘要预览</div>
                <button class="sl-ftab active" data-act="toggle-preview">${view.showPromptPreview ? "收起" : "查看"}</button>
              </div>
              ${view.showPromptPreview ? `<pre class="sl-preview-pre">${esc(masterOn && previewText ? previewText : "当前未开启共享或未勾选任何内容范围")}</pre>` : `<div class="sl-small sl-muted">勾选后的角色会在单聊时轻柔参考这份摘要</div>`}
            </div>

            <div class="sl-card" style="display:flex;flex-direction:column;gap:8px;">
              <div class="sl-sec-title">数据备份与管理</div>
              <div class="sl-inline-actions">
                <button class="sl-btn soft sm" data-act="export-json">${ICONS.download}<span>导出备份</span></button>
                <button class="sl-btn soft sm" data-act="open-import-modal">${ICONS.upload}<span>导入备份</span></button>
                <button class="sl-btn soft sm" data-act="open-reset-confirm">${ICONS.refresh}<span>重置示例</span></button>
                <button class="sl-btn blush sm" data-act="open-clear-confirm">${ICONS.trash}<span>清空数据</span></button>
              </div>
            </div>
          </div>`;
        }

        // ---------- Modal Renderer ----------
        function renderModal() {
          const m = view.modal;
          if (!m) return "";
          let title = "";
          let body = "";

          if (m.type === "todo") {
            const d = m.data || {};
            title = d.id ? "编辑待办" : "新增待办";
            body = `
              <div class="sl-field"><label>内容</label><input id="sl-f-title" value="${esc(d.title || "")}" placeholder="写下要完成的事情" /></div>
              <div class="sl-form-row">
                <div class="sl-field"><label>分类</label><select id="sl-f-cat">${["日常", "工作", "学习", "健康", "生活"].map((c) => `<option ${d.category === c ? "selected" : ""}>${c}</option>`).join("")}</select></div>
                <div class="sl-field"><label>完成积分</label><input id="sl-f-pts" type="number" min="1" max="500" value="${esc(d.points || 15)}" /></div>
              </div>
              <div class="sl-form-row">
                <div class="sl-field"><label>四象限</label><select id="sl-f-quad">${QUADRANTS.map((q) => `<option value="${q.id}" ${d.quadrant === q.id ? "selected" : ""}>${q.label}</option>`).join("")}</select></div>
                <div class="sl-field"><label>截止日期（逾期扣积分）</label><input id="sl-f-due" type="date" value="${esc(d.due || todayStr())}" /></div>
              </div>
              <div class="sl-field"><label>子步骤（可选，每行一条）</label><textarea id="sl-f-subs" placeholder="比如：准备材料">${esc((d.subtasks || []).map((x) => x.text).join("\n"))}</textarea></div>
              <button class="sl-btn primary block" data-act="save-todo">${d.id ? "保存修改" : "添加待办"}</button>
            `;
          } else if (m.type === "habit") {
            title = "新增习惯";
            body = `
              <div class="sl-field"><label>习惯名称</label><input id="sl-h-title" placeholder="例如：每天喝够 8 杯水" /></div>
              <div class="sl-field"><label>每日打卡积分</label><input id="sl-h-pts" type="number" min="1" max="100" value="5" /></div>
              <button class="sl-btn primary block" data-act="save-habit">添加习惯</button>
            `;
          } else if (m.type === "record") {
            title = "记一笔";
            const rtype = m.rtype || "expense";
            const cats = rtype === "income" ? INCOME_CATS : EXPENSE_CATS;
            body = `
              <div class="sl-seg">
                <button class="sl-seg-btn ${rtype === "expense" ? "active" : ""}" data-act="switch-rtype" data-val="expense">支出</button>
                <button class="sl-seg-btn ${rtype === "income" ? "active" : ""}" data-act="switch-rtype" data-val="income">收入</button>
              </div>
              <div class="sl-form-row">
                <div class="sl-field"><label>金额（${esc(currency())}）</label><input id="sl-r-amt" type="number" step="0.01" placeholder="0" value="${esc(m.amount || "")}" /></div>
                <div class="sl-field"><label>分类</label><select id="sl-r-cat">${cats.map((c) => `<option>${c}</option>`).join("")}</select></div>
              </div>
              <div class="sl-form-row">
                <div class="sl-field"><label>日期</label><input id="sl-r-date" type="date" value="${esc(m.date || todayStr())}" /></div>
                <div class="sl-field"><label>备注</label><input id="sl-r-note" placeholder="简短记录" value="${esc(m.note || "")}" /></div>
              </div>
              <button class="sl-btn primary block" data-act="save-record">保存账目</button>
            `;
          } else if (m.type === "budget") {
            title = "调整月度预算";
            body = `
              <div class="sl-field"><label>每月预算总额（${esc(currency())}）</label><input id="sl-b-val" type="number" min="0" value="${esc(state.monthlyBudget || 2500)}" /></div>
              <button class="sl-btn primary block" data-act="save-budget">保存预算</button>
            `;
          } else if (m.type === "saving") {
            title = "新建存钱计划";
            body = `
              <div class="sl-field"><label>计划名称</label><input id="sl-sv-name" placeholder="例如：买一台相机" /></div>
              <div class="sl-form-row">
                <div class="sl-field"><label>目标金额</label><input id="sl-sv-target" type="number" min="1" placeholder="1000" /></div>
                <div class="sl-field"><label>已存金额</label><input id="sl-sv-cur" type="number" min="0" value="0" /></div>
              </div>
              <div class="sl-field"><label>期望达成日期</label><input id="sl-sv-date" type="date" value="${offsetDateStr(60)}" /></div>
              <button class="sl-btn primary block" data-act="save-saving">创建罐子</button>
            `;
          } else if (m.type === "jarAdjust") {
            title = m.mode === "take" ? "从罐子取出" : "往罐子存一笔";
            body = `
              <div class="sl-field"><label>金额（${esc(currency())}）</label><input id="sl-ja-amt" type="number" min="1" step="0.01" placeholder="50" /></div>
              <button class="sl-btn primary block" data-act="save-jar-adjust">${m.mode === "take" ? "确认取出" : "确认存入"}</button>
            `;
          } else if (m.type === "buy") {
            title = "写下心动想买的东西";
            body = `
              <div class="sl-field"><label>物品名称</label><input id="sl-bn-name" placeholder="例如：新出的针织开衫" /></div>
              <div class="sl-form-row">
                <div class="sl-field"><label>价格（${esc(currency())}）</label><input id="sl-bn-price" type="number" step="0.01" placeholder="199" /></div>
                <div class="sl-field"><label>分类</label><select id="sl-bn-cat">${EXPENSE_CATS.map((c) => `<option>${c}</option>`).join("")}</select></div>
              </div>
              <div class="sl-field"><label>为什么心动</label><textarea id="sl-bn-reason" placeholder="写下真实想法，角色会更懂你"></textarea></div>
              <button class="sl-btn primary block" data-act="save-buy">放进买不买清单</button>
            `;
          } else if (m.type === "goal") {
            title = "新增目标";
            body = `
              <div class="sl-field"><label>目标名称</label><input id="sl-g-title" placeholder="例如：三个月读完 6 本书" /></div>
              <div class="sl-form-row">
                <div class="sl-field"><label>类型</label><select id="sl-g-type"><option value="short" ${m.gtype === "short" ? "selected" : ""}>短期目标</option><option value="long" ${m.gtype === "long" ? "selected" : ""}>长期目标</option></select></div>
                <div class="sl-field"><label>达成奖励积分</label><input id="sl-g-pts" type="number" min="10" value="${m.gtype === "long" ? 150 : 60}" /></div>
              </div>
              <div class="sl-form-row">
                <div class="sl-field"><label>分类</label><select id="sl-g-cat">${["健康", "学习", "工作", "生活", "财务"].map((c) => `<option>${c}</option>`).join("")}</select></div>
                <div class="sl-field"><label>目标日期</label><input id="sl-g-date" type="date" value="${offsetDateStr(m.gtype === "long" ? 90 : 14)}" /></div>
              </div>
              <div class="sl-field"><label>里程碑（可选，每行一条）</label><textarea id="sl-g-ms" placeholder="第 1 步...\n第 2 步..."></textarea></div>
              <button class="sl-btn primary block" data-act="save-goal">种下目标</button>
            `;
          } else if (m.type === "milestone") {
            title = "添加里程碑";
            body = `
              <div class="sl-field"><label>步骤内容</label><input id="sl-ms-text" placeholder="拆小一点更容易完成" /></div>
              <button class="sl-btn primary block" data-act="save-milestone">添加</button>
            `;
          } else if (m.type === "shop") {
            const isChar = m.source === "character";
            const personas = safePersonas(ctx);
            const pickedIcon = m.icon || (isChar ? "gift" : "game");
            title = isChar ? "帮角色上架好物" : "添加我的奖励";
            body = `
              <div class="sl-field"><label>商品名称</label><input id="sl-sp-title" placeholder="${isChar ? "例如：晚安语音小故事" : "例如：玩游戏一小时"}" /></div>
              ${isChar ? `<div class="sl-field"><label>所属角色</label><select id="sl-sp-char">${personas.length ? personas.map((p) => `<option value="${esc(p.id)}">${esc(p.name)}</option>`).join("") : `<option value="char_default">小友</option>`}</select></div>` : ""}
              <div class="sl-form-row">
                <div class="sl-field"><label>所需积分</label><input id="sl-sp-price" type="number" min="1" value="${isChar ? 80 : 50}" /></div>
                <div class="sl-field"><label>库存（-1 为不限量）</label><input id="sl-sp-stock" type="number" value="${isChar ? 3 : -1}" /></div>
              </div>
              <div class="sl-field"><label>小图标</label><div class="sl-icon-picker">${SHOP_ICON_OPTIONS.map((o) => `<button class="sl-icon-opt ${pickedIcon === o.id ? "active" : ""}" data-act="pick-shop-icon" data-icon="${o.id}">${iconForShop(o.id)}<span>${o.label}</span></button>`).join("")}</div></div>
              <div class="sl-field"><label>简介</label><textarea id="sl-sp-desc" placeholder="简短描述兑换内容"></textarea></div>
              <button class="sl-btn primary block" data-act="save-shop-item">确认上架</button>
            `;
          } else if (m.type === "import") {
            title = "导入 JSON 备份";
            body = `
              <div class="sl-field"><label>粘贴导出的备份文本</label><textarea id="sl-imp-text" style="min-height:120px;" placeholder="{ ... }"></textarea></div>
              <button class="sl-btn primary block" data-act="confirm-import">恢复数据</button>
            `;
          } else if (m.type === "confirmReset") {
            title = "重置为示例数据？";
            body = `<div class="sl-small sl-muted">当前记录会被示例内容替换，可以先导出一份备份。</div>
              <div class="sl-form-row"><button class="sl-btn soft" data-act="close-modal">取消</button><button class="sl-btn primary" data-act="do-reset">确认重置</button></div>`;
          } else if (m.type === "goodnote") {
            const isMe = m.ownerId === "me";
            const pickedMood = m.mood || "sun";
            title = isMe ? "记录今天的好消息" : "帮 TA 记一页好消息";
            body = `
              <div class="sl-field"><label>日期</label><input id="sl-gn-date" type="date" value="${esc(m.date || todayStr())}" /></div>
              <div class="sl-field"><label>此刻心情</label><div class="sl-mood-picker">${MOOD_OPTIONS.map((mo) => `<button class="sl-mood-opt ${pickedMood === mo.id ? "active" : ""}" data-act="pick-gn-mood" data-mood="${mo.id}" style="${pickedMood === mo.id ? "background:" + mo.bg + ";color:" + mo.color + ";border-color:" + mo.color + ";" : ""}">${iconForMood(mo.id)}<span>${mo.label}</span></button>`).join("")}</div></div>
              <div class="sl-field"><label>发生的好消息</label><textarea id="sl-gn-text" placeholder="哪怕是一阵微风、一杯热茶，也可以写下来">${esc(m.text || "")}</textarea></div>
              <div class="sl-field"><label>想留下的心意或感谢（可选）</label><input id="sl-gn-grat" placeholder="简短一句就好" value="${esc(m.gratitude || "")}" /></div>
              <button class="sl-btn primary block" data-act="save-goodnote">写进本子</button>
            `;
          } else if (m.type === "breath") {
            return `<div class="sl-breath-backdrop" data-act="backdrop-close" role="dialog" aria-modal="true" aria-label="正念深呼吸">
              <button type="button" class="sl-breath-close-top" data-act="close-modal" aria-label="关闭">${ICONS.close}</button>
              <div class="sl-breath-card">
                <div class="sl-breath-title">正念深呼吸</div>
                <div class="sl-breath-stage">
                  <div class="sl-breath-halo"></div>
                  <div class="sl-breath-orb ${esc(view.breathClass)}" id="sl-breath-orb">
                    <span class="sl-breath-phase" id="sl-breath-phase">${esc(view.breathPhase || "慢慢吸气")}</span>
                    <span class="sl-breath-sec" id="sl-breath-sec">${esc(String(view.breathSec || 4))}</span>
                  </div>
                </div>
                <div class="sl-breath-meta">
                  <div>吸气 4 秒 · 屏住 4 秒 · 呼气 4 秒</div>
                  <div id="sl-breath-round" style="margin-top:4px;opacity:0.85;">第 ${esc(String(view.breathRound || 1))} 轮</div>
                </div>
                <button type="button" class="sl-btn primary sm" data-act="close-modal" style="min-width:136px;border-radius:999px;">回到本子</button>
              </div>
            </div>`;
          } else if (m.type === "wish") {
            const personas = safePersonas(ctx);
            const pickedCharId = m.characterId || view.selectedWishCharId || (personas[0] && personas[0].id) || "";
            title = "记录角色许愿订单";
            body = `
              <div class="sl-field"><label>来自哪个角色</label>
                <div class="sl-avatar-pick">${personas.length ? personas.map((p) => `<button type="button" class="sl-char-chip ${pickedCharId === p.id ? "active" : ""}" data-act="pick-modal-wish-char" data-id="${esc(p.id)}">${renderPersonaBadge(p, p.name, 22)}<span>${esc(p.name)}</span></button>`).join("") : `<span class="sl-small sl-muted">暂无角色</span>`}</div>
              </div>
              <div class="sl-field"><label>订单内容</label><input id="sl-ws-title" value="${esc(m.title || "")}" placeholder="例如：睡前把明天要穿的衣服准备好" /></div>
              <div class="sl-field"><label>TA 的留言（可选）</label><textarea id="sl-ws-note" placeholder="简短一句叮嘱或约定">${esc(m.note || "")}</textarea></div>
              <div class="sl-field"><label>完成奖励积分</label><input id="sl-ws-pts" type="number" min="5" max="200" value="${esc(m.points || 25)}" /></div>
              <button class="sl-btn primary block" data-act="save-wish">添加到许愿单</button>
            `;
          } else if (m.type === "wishVerify") {
            const ws = (state.wishes || []).find((x) => x.id === m.wishId);
            title = "提交给 " + ((ws && ws.characterName) || "TA") + " 验收";
            body = `
              <div class="sl-small sl-muted">${ws ? esc(ws.title) + " · 验收通过可得 +" + (ws.points || 20) + " 积分" : ""}</div>
              <div class="sl-field"><label>写一句给 TA 的完成汇报（选填）</label><textarea id="sl-wv-report" placeholder="例如：我已经认真做好啦，快来看看吧"></textarea></div>
              <button class="sl-btn plum block" data-act="submit-wish-verify" data-id="${esc(m.wishId || "")}">发送验收申请</button>
            `;
          } else if (m.type === "confirmClear") {
            title = "清空全部数据？";
            body = `<div class="sl-small sl-muted">积分、待办、账本、目标、好消息本子、许愿单与商店记录都会清空。</div>
              <div class="sl-form-row"><button class="sl-btn soft" data-act="close-modal">取消</button><button class="sl-btn blush" data-act="do-clear">确认清空</button></div>`;
          }

          return `<div class="sl-modal-backdrop" data-act="backdrop-close">
            <div class="sl-modal-sheet" role="dialog" aria-modal="true">
              <div class="sl-modal-head">
                <div class="sl-modal-title">${esc(title)}</div>
                <button class="sl-icon-btn" data-act="close-modal" aria-label="关闭">${ICONS.close}</button>
              </div>
              ${body}
            </div>
          </div>`;
        }

        let nbScrollRaf = null;
        function syncCarouselActiveUI(nextIdx) {
          const deck = buildNotebookDeck();
          const safeIdx = Math.max(0, Math.min(nextIdx, deck.length - 1));
          view.goodNewsCarouselIdx = safeIdx;
          const activeItem = deck[safeIdx];
          const cards = root.querySelectorAll(".sl-nb-card");
          cards.forEach((c, i) => {
            if (c.classList) c.classList.toggle("active", i === safeIdx);
          });
          const dots = root.querySelectorAll(".sl-nb-dot");
          dots.forEach((d, i) => {
            const on = i === safeIdx;
            if (d.classList) d.classList.toggle("active", on);
            if (d.style) d.style.background = on ? deck[i].pal.dot : "";
          });
          const openBtn = root.querySelector("#sl-nb-open-btn");
          if (openBtn && activeItem) {
            openBtn.setAttribute("data-owner", activeItem.ownerId);
            openBtn.style.background = activeItem.pal.btnBg;
            openBtn.innerHTML = `<span>打开「${esc(activeItem.name)}」</span>`;
          }
          const prevBtn = root.querySelector('.sl-nb-arrow[data-delta="-1"]');
          const nextBtn = root.querySelector('.sl-nb-arrow[data-delta="1"]');
          if (prevBtn) prevBtn.disabled = safeIdx <= 0;
          if (nextBtn) nextBtn.disabled = safeIdx >= deck.length - 1;
        }

        function scrollCarouselTo(idx, smooth) {
          const track = root.querySelector("#sl-nb-carousel");
          if (!track) return;
          const cards = track.querySelectorAll(".sl-nb-card");
          const target = cards[idx];
          if (!target) return;
          const left = target.offsetLeft - (track.clientWidth - target.offsetWidth) / 2;
          try {
            track.scrollTo({ left: Math.max(0, left), behavior: smooth ? "smooth" : "auto" });
          } catch (e) {
            track.scrollLeft = Math.max(0, left);
          }
          syncCarouselActiveUI(idx);
        }

        function bindCarouselScroll() {
          const track = root.querySelector("#sl-nb-carousel");
          if (!track) return;
          scrollCarouselTo(view.goodNewsCarouselIdx || 0, false);
          track.addEventListener("scroll", () => {
            if (nbScrollRaf) return;
            const raf = typeof requestAnimationFrame === "function" ? requestAnimationFrame : (fn) => setTimeout(fn, 16);
            nbScrollRaf = raf(() => {
              nbScrollRaf = null;
              const cards = track.querySelectorAll(".sl-nb-card");
              if (!cards.length) return;
              const center = track.scrollLeft + track.clientWidth / 2;
              let bestIdx = 0;
              let bestDist = Infinity;
              cards.forEach((card, i) => {
                const cardCenter = card.offsetLeft + card.offsetWidth / 2;
                const d = Math.abs(cardCenter - center);
                if (d < bestDist) { bestDist = d; bestIdx = i; }
              });
              if (bestIdx !== view.goodNewsCarouselIdx) {
                syncCarouselActiveUI(bestIdx);
              }
            });
          }, { passive: true });
        }

        function render() {
          let html = "";
          if (view.page === "home") html = renderHome();
          else if (view.page === "todo") html = renderTodo();
          else if (view.page === "ledger") html = renderLedger();
          else if (view.page === "goals") html = renderGoals();
          else if (view.page === "stats") html = renderStats();
          else if (view.page === "goodnews") html = renderGoodNews();
          else if (view.page === "shop") html = renderShop();
          else if (view.page === "privacy") html = renderPrivacy();
          root.innerHTML = html + renderModal();
          if (view.page === "goodnews" && !view.goodNewsOwnerId) {
            bindCarouselScroll();
          }
        }

        async function askCharacterGoodNews() {
          const ownerId = view.goodNewsOwnerId;
          if (!ownerId || ownerId === "me") return;
          const ch = safePersonas(ctx).find((p) => p.id === ownerId);
          if (!ch) return;
          if (!ctx.model || typeof ctx.model.ask !== "function") {
            notify("当前宿主未提供模型接口");
            return;
          }
          view.writingCharNote = true;
          render();
          try {
            const targetDate = view.goodNewsDate || todayStr();
            const existingAll = (state.goodNews || []).filter((g) => g.ownerId === ch.id);
            const existingToday = existingAll.filter((g) => g.date === targetDate);
            const existingRecent = existingAll.filter((g) => g.date !== targetDate);
            const avoidList = existingToday.concat(existingRecent).slice(0, 10).map((g, i) => (i + 1) + ". " + g.text);
            let seedIdx = Math.floor(Math.random() * GOOD_NEWS_SEEDS.length);
            if (seedIdx === view.lastGnSeedIdx && GOOD_NEWS_SEEDS.length > 1) {
              seedIdx = (seedIdx + 1 + Math.floor(Math.random() * (GOOD_NEWS_SEEDS.length - 1))) % GOOD_NEWS_SEEDS.length;
            }
            view.lastGnSeedIdx = seedIdx;
            const freshAngle = GOOD_NEWS_SEEDS[seedIdx];

            const res = await ctx.model.ask({
              system: `你是「${ch.name}」。${ch.summary ? "人设：" + ch.summary : ""}\n请在自己的「好消息本子」里用第一人称写一条【全新的、和以前完全不同的】今天值得开心的小事。语言克制温柔，细节具体有画面感，不要用任何 emoji，不要加引号或代码块。\n严格按下面三行格式输出：\n心情：晴朗（或 平静 / 温暖 / 小确幸）\n好消息：一句话或两句话写今天开心的小事\n心意：简短一句感想`,
              prompt: `日期：${targetDate}。\n本次必须切换的新角度灵感：${freshAngle}。\n${avoidList.length ? "【以下内容已经写过，严禁重复、改写或再提同样的物品和场景】：\n" + avoidList.join("\n") + "\n" : ""}请避开常见套话，直接写一件今天刚发生的、崭新的小事。`,
              temperature: 0.96,
              maxTokens: 260,
            });
            const raw = typeof res === "string" ? res : (res && (res.text || res.content || res.message)) || "";
            const parsed = parseGoodNewsReply(raw);
            if (!parsed || !parsed.text) {
              notify("这次回复为空，请再点一次");
            } else {
              state.goodNews.unshift({
                id: uid("gn"),
                ownerId: ch.id,
                ownerName: ch.name,
                date: targetDate,
                mood: parsed.mood,
                text: parsed.text,
                gratitude: parsed.gratitude,
              });
              persist();
              notify(ch.name + " 已写下新的一页");
            }
          } catch (e) {
            const errMsg = e && e.message ? String(e.message).slice(0, 22) : "";
            notify(errMsg ? "生成失败：" + errMsg : "生成失败，请稍后重试");
          }
          view.writingCharNote = false;
          render();
        }

        async function askCharacterWishOrder() {
          const allPersonas = safePersonas(ctx);
          const pool = allowedPersonas().length ? allowedPersonas() : allPersonas;
          const ch = pool.find((p) => p.id === view.selectedWishCharId) || pool[0];
          if (!ch) { notify("请先在权限页勾选角色"); return; }
          if (!ctx.model || typeof ctx.model.ask !== "function") { notify("当前宿主未提供模型接口"); return; }
          view.askingWish = true;
          render();
          try {
            const existTitles = (state.wishes || []).slice(0, 8).map((w) => w.title);
            const res = await ctx.model.ask({
              system: `你是「${ch.name}」。${ch.summary ? "人设：" + ch.summary : ""}\n请向用户下一个可爱、轻松、贴合日常的「许愿订单」（比如提醒照顾自己、分享一件小事、完成一个小动作）。不要用任何 emoji，不要加引号或代码块。\n严格按下面三行格式输出：\n标题：18字以内的任务标题\n说明：28字以内的温柔留言\n积分：20到45之间的数字`,
              prompt: `今天是 ${todayStr()}。${existTitles.length ? "已存在订单（不要重复）：" + existTitles.join("、") + "。" : ""}请给用户下一个新的许愿订单。`,
              temperature: 0.92,
              maxTokens: 200,
            });
            const raw = typeof res === "string" ? res : (res && (res.text || res.content || res.message)) || "";
            const parsed = parseWishReply(raw);
            if (!parsed || !parsed.title) {
              notify("这次没有生成成功，再试一次");
            } else {
              if (!Array.isArray(state.wishes)) state.wishes = [];
              state.wishes.unshift({
                id: uid("ws"),
                characterId: ch.id,
                characterName: ch.name,
                title: parsed.title,
                note: parsed.note,
                points: parsed.points,
                done: false,
                date: todayStr(),
                createdAt: Date.now(),
              });
              persist();
              notify(ch.name + " 下了一张新许愿单");
            }
          } catch (e) {
            notify("下单失败，请稍后重试");
          }
          view.askingWish = false;
          render();
        }

        async function requestWishVerify(wishId, reportText) {
          const ws = (state.wishes || []).find((x) => x.id === wishId);
          if (!ws || ws.done) return;
          if (!ctx.model || typeof ctx.model.ask !== "function") {
            notify("请在聊天里告诉 " + (ws.characterName || "TA") + " 让 TA 帮你验收通过哦");
            return;
          }
          const ch = safePersonas(ctx).find((p) => p.id === ws.characterId || p.name === ws.characterName) || { id: ws.characterId, name: ws.characterName || "角色", summary: "" };
          view.verifyingWishId = ws.id;
          view.modal = null;
          render();
          try {
            const rep = String(reportText || "").trim();
            const res = await ctx.model.ask({
              system: `你是「${ch.name}」。${ch.summary ? "人设：" + ch.summary : ""}\n你之前向用户下了一张「许愿订单」，现在用户来请你验收是否真的完成了。请你认真根据人设与用户的汇报判断：如果用户明显还没做、在敷衍或开玩笑，可以温柔退回提醒继续做；如果用户认真做好了就通过并发放积分。不要用任何 emoji。\n严格按两行格式输出：\n决定：通过（或 退回）\n回复：一句贴合人设的回应`,
              prompt: `许愿订单：${ws.title}（${ws.note || "无附加说明"}，奖励 +${ws.points || 20} 积分）\n用户的汇报：${rep || "（用户说已经完成啦，请你验收）"}`,
              temperature: 0.72,
              maxTokens: 180,
            });
            const raw = typeof res === "string" ? res : (res && (res.text || res.content || res.message)) || "";
            const parsed = parseWishVerifyReply(raw);
            ws.verifyNote = parsed.reply || "";
            if (parsed.approved) {
              ws.done = true;
              ws.doneDate = todayStr();
              ws.verifiedBy = "character";
              const pts = Math.max(5, Math.round(Number(ws.points) || 20));
              addPoints(state, pts, "完成" + (ws.characterName || ch.name) + "的许愿单");
              persist();
              notify(ch.name + " 验收通过啦，+" + pts + " 积分");
            } else {
              ws.verifyStatus = "rejected";
              persist();
              notify(ch.name + " 暂时没通过，看看留言吧");
            }
          } catch (e) {
            notify("验收请求失败，稍后重试或在聊天里告诉 TA");
          }
          view.verifyingWishId = "";
          render();
        }

        async function requestOrderRedeem(orderId) {
          const od = (state.orders || []).find((x) => x.id === orderId);
          if (!od || od.used) return;
          if (!ctx.model || typeof ctx.model.ask !== "function") {
            notify("请在聊天中让 " + (od.characterName || "角色") + " 确认核销，券号：" + od.code);
            return;
          }
          const ch = safePersonas(ctx).find((p) => p.id === od.characterId || p.name === od.characterName) || { id: od.characterId, name: od.characterName || "角色", summary: "" };
          view.redeemingOrderId = od.id;
          render();
          try {
            const res = await ctx.model.ask({
              system: `你是「${ch.name}」。${ch.summary ? "人设：" + ch.summary : ""}\n用户正在请求你核销一张积分商店兑换券。你可以根据心情与人设决定现在同意核销，或者请用户稍等。不要用任何 emoji。\n严格按两行格式输出：\n决定：同意（或 稍等）\n回复：一句符合人设的简短回应`,
              prompt: `兑换券：${od.title}（券号 ${od.code}，${od.price || 0} 积分，${od.sentAt ? "已在聊天发过票根" : "准备直接兑换"}）。请审核是否核销。`,
              temperature: 0.72,
              maxTokens: 160,
            });
            const raw = typeof res === "string" ? res : (res && (res.text || res.content || res.message)) || "";
            const review = parseRedeemReviewReply(raw);
            od.redeemNote = review.reply || "";
            if (review.approved) {
              od.used = true;
              od.redeemedBy = "character";
              od.redeemedAt = todayStr();
              persist();
              notify(ch.name + " 已确认核销「" + od.title + "」");
            } else {
              persist();
              notify(ch.name + " 暂未核销：" + (review.reply || "晚点再试"));
            }
          } catch (e) {
            notify("审核请求失败，请稍后重试");
          }
          view.redeemingOrderId = "";
          render();
        }

        function stopBreathTimer() {
          if (view.breathTimer) {
            clearInterval(view.breathTimer);
            view.breathTimer = null;
          }
        }

        function syncBreathDom() {
          const orb = root.querySelector("#sl-breath-orb");
          const ph = root.querySelector("#sl-breath-phase");
          const sc = root.querySelector("#sl-breath-sec");
          const rd = root.querySelector("#sl-breath-round");
          if (orb) orb.className = "sl-breath-orb " + (view.breathClass || "");
          if (ph) ph.textContent = view.breathPhase;
          if (sc) sc.textContent = String(view.breathSec);
          if (rd) rd.textContent = "第 " + String(view.breathRound) + " 轮";
        }

        function startBreathTimer() {
          stopBreathTimer();
          const steps = [
            { label: "慢慢吸气", cls: "inhale" },
            { label: "轻轻屏住", cls: "hold" },
            { label: "缓缓呼气", cls: "exhale" },
          ];
          let idx = 0;
          let sec = 4;
          view.breathRound = 1;
          view.breathPhase = steps[0].label;
          view.breathSec = sec;
          view.breathClass = "";
          const triggerInitial = () => {
            view.breathClass = steps[0].cls;
            syncBreathDom();
          };
          if (typeof requestAnimationFrame === "function") requestAnimationFrame(() => setTimeout(triggerInitial, 40));
          else setTimeout(triggerInitial, 40);
          view.breathTimer = setInterval(() => {
            sec -= 1;
            if (sec <= 0) {
              idx += 1;
              if (idx >= steps.length) {
                idx = 0;
                view.breathRound += 1;
              }
              sec = 4;
              view.breathPhase = steps[idx].label;
              view.breathClass = steps[idx].cls;
            }
            view.breathSec = sec;
            syncBreathDom();
          }, 1000);
        }

        // ---------- Async AI Actions (Puff ctx.model.ask) ----------
        async function askCharactersAboutItem(itemId) {
          const item = (state.buyOrNot || []).find((b) => b.id === itemId);
          if (!item) return;
          const pool = ensureSelectedReferees();
          const chosen = pool.filter((p) => view.selectedRefereeIds.includes(p.id));
          if (!chosen.length) {
            notify("请先选择至少一位参谋角色");
            return;
          }
          if (!ctx.model || typeof ctx.model.ask !== "function") {
            notify("当前宿主未提供模型接口");
            return;
          }

          view.askingBuyId = itemId;
          render();

          const cur = currency();
          const monthExp = (state.records || []).filter((r) => r.type === "expense" && String(r.date).startsWith(todayStr().slice(0, 7))).reduce((s, r) => s + Number(r.amount || 0), 0);
          const savingInfo = (state.savings || []).slice(0, 2).map((s) => s.name + " " + cur + fmtNum(s.current) + "/" + cur + fmtNum(s.target)).join("；");

          const newOpinions = [];
          for (const ch of chosen) {
            try {
              const res = await ctx.model.ask({
                system: `你是「${ch.name}」。${ch.summary ? "人设：" + ch.summary : ""}\n请完全贴合你的语气帮用户理性判断一件心动商品值不值得买。只返回纯 JSON 对象：{"verdict":"buy"|"wait"|"skip","reason":"40字内贴合人设的判断","suggestion":"30字内实用小建议"}`,
                prompt: `心动物品：${item.name}\n价格：${cur}${fmtNum(item.price)}\n分类：${item.category}\n心动原因：${item.reason || "突然很喜欢"}\n本月已支出：${cur}${fmtNum(monthExp)} / 预算 ${cur}${fmtNum(state.monthlyBudget || 0)}\n存钱计划：${savingInfo || "暂无"}`,
                temperature: 0.85,
                maxTokens: 260,
              });
              const text = typeof res === "string" ? res : (res && (res.text || res.content)) || "";
              const parsed = parseJsonLoose(text);
              const verdict = parsed && ["buy", "wait", "skip"].includes(parsed.verdict) ? parsed.verdict : "wait";
              newOpinions.push({
                characterId: ch.id,
                characterName: ch.name,
                verdict,
                reason: (parsed && parsed.reason) ? String(parsed.reason) : String(text || "先冷静想一想吧。").slice(0, 80),
                suggestion: (parsed && parsed.suggestion) ? String(parsed.suggestion) : "隔三天再看看是否仍然想要。",
              });
            } catch (e) {
              newOpinions.push({
                characterId: ch.id,
                characterName: ch.name,
                verdict: "wait",
                reason: "刚才没连上思路，不过贵的东西先缓一缓总没错。",
                suggestion: "稍后再点一次重试。",
              });
            }
          }

          item.opinions = newOpinions;
          view.askingBuyId = "";
          persist();
          render();
          notify("角色们已给出建议");
        }

        async function restockCharacterShop() {
          const ap = allowedPersonas();
          const pool = ap.length ? ap : safePersonas(ctx);
          if (!pool.length) {
            notify("请先在权限页勾选角色");
            return;
          }
          if (!ctx.model || typeof ctx.model.ask !== "function") {
            notify("当前宿主未提供模型接口");
            return;
          }
          const ch = pool[Math.floor(Math.random() * pool.length)];
          view.restockingShop = true;
          render();
          try {
            const res = await ctx.model.ask({
              system: `你是「${ch.name}」。${ch.summary ? "人设：" + ch.summary : ""}\n请给用户的积分商店上新 2 件有趣、温暖、贴合你人设的小商品（如陪伴券、小礼物、共同活动）。不要用任何 emoji。只返回纯 JSON 数组：[{"title":"12字内","price":正整数（无上限，可按人设随意定价，贴心平价或故意开个高价都行）,"stock":1到5,"icon":"tea|game|gift|ticket|music|book|heart|star","desc":"24字内"}]`,
              prompt: `用户当前积分：${state.points || 0}。请上新 2 件商品。`,
              temperature: 0.9,
              maxTokens: 320,
            });
            const text = typeof res === "string" ? res : (res && (res.text || res.content)) || "";
            const arr = parseJsonLoose(text);
            const list = Array.isArray(arr) ? arr : (arr && Array.isArray(arr.items) ? arr.items : []);
            if (list.length) {
              list.slice(0, 3).forEach((raw) => {
                const icon = SHOP_ICON_OPTIONS.some((o) => o.id === raw.icon) ? raw.icon : "gift";
                state.shopItems.unshift({
                  id: uid("sp"),
                  source: "character",
                  characterId: ch.id,
                  characterName: ch.name,
                  title: String(raw.title || ch.name + "的小礼物").slice(0, 20),
                  price: Math.max(1, Math.round(Number(raw.price) || 60)),
                  stock: Math.max(1, Math.min(20, Math.round(Number(raw.stock) || 3))),
                  icon,
                  desc: String(raw.desc || "").slice(0, 60),
                });
              });
              persist();
              notify(ch.name + " 上新了 " + Math.min(3, list.length) + " 件商品");
            } else {
              notify("上新内容解析失败，请再试一次");
            }
          } catch (e) {
            notify("角色上新失败，请稍后重试");
          }
          view.restockingShop = false;
          render();
        }

        // ---------- Delegated Event Handling ----------
        const onClick = (ev) => {
          const el = ev.target.closest("[data-act]");
          if (!el) return;
          const act = el.getAttribute("data-act");

          if (act === "backdrop-close") {
            if (ev.target === el) {
              stopBreathTimer();
              view.modal = null;
              render();
            }
            return;
          }

          if (act === "close-app") {
            stopBreathTimer();
            closeApp();
            return;
          }
          if (act === "go-home") {
            stopBreathTimer();
            view.page = "home";
            view.modal = null;
            render();
            return;
          }
          if (act === "go") {
            stopBreathTimer();
            view.page = el.getAttribute("data-page") || "home";
            view.modal = null;
            render();
            return;
          }
          if (act === "close-modal") {
            stopBreathTimer();
            view.modal = null;
            render();
            return;
          }

          // Todo
          if (act === "todo-mode") { view.todoMode = el.getAttribute("data-val"); render(); return; }
          if (act === "todo-filter") { view.todoFilter = el.getAttribute("data-val"); render(); return; }
          if (act === "todo-cal-prev" || act === "todo-cal-next") {
            const delta = act === "todo-cal-prev" ? -1 : 1;
            if (view.todoCalCollapsed) {
              const shifted = new Date((view.todoSelectedDate || todayStr()) + "T00:00:00");
              shifted.setDate(shifted.getDate() + delta * 7);
              const nextDate = shifted.getFullYear() + "-" + String(shifted.getMonth() + 1).padStart(2, "0") + "-" + String(shifted.getDate()).padStart(2, "0");
              view.todoSelectedDate = nextDate;
              view.todoCalMonth = nextDate.slice(0, 7);
            } else {
              view.todoCalMonth = shiftSlMonthStr(view.todoCalMonth || todayStr().slice(0, 7), delta);
              const t0 = todayStr();
              view.todoSelectedDate = t0.startsWith(view.todoCalMonth) ? t0 : `${view.todoCalMonth}-01`;
            }
            render();
            return;
          }
          if (act === "todo-day-prev" || act === "todo-day-next") {
            const delta = act === "todo-day-prev" ? -1 : 1;
            const shifted = new Date((view.todoSelectedDate || todayStr()) + "T00:00:00");
            shifted.setDate(shifted.getDate() + delta);
            const nextDate = shifted.getFullYear() + "-" + String(shifted.getMonth() + 1).padStart(2, "0") + "-" + String(shifted.getDate()).padStart(2, "0");
            view.todoSelectedDate = nextDate;
            view.todoCalMonth = nextDate.slice(0, 7);
            render();
            return;
          }
          if (act === "todo-cal-today") {
            const t0 = todayStr();
            view.todoSelectedDate = t0;
            view.todoCalMonth = t0.slice(0, 7);
            render();
            return;
          }
          if (act === "todo-cal-toggle") {
            view.todoCalCollapsed = !view.todoCalCollapsed;
            render();
            return;
          }
          if (act === "todo-cal-pick" || act === "todo-jump-overdue") {
            const picked = el.getAttribute("data-date");
            if (act === "todo-jump-overdue") {
              const t0 = todayStr();
              const seenSet = new Set(Array.isArray(state.seenOverdueIds) ? state.seenOverdueIds : []);
              (state.todos || []).forEach((t) => {
                if (!t.done && t.due && t.due < t0 && t.id) seenSet.add(t.id);
              });
              state.seenOverdueIds = Array.from(seenSet);
              persist();
              view.todoFilter = "active";
            }
            if (picked) {
              view.todoSelectedDate = picked;
              view.todoCalMonth = picked.slice(0, 7);
            }
            render();
            return;
          }
          if (act === "open-todo-modal") {
            view.modal = { type: "todo", data: { quadrant: el.getAttribute("data-quad") || "q2", points: 15, due: view.todoSelectedDate || todayStr() } };
            render();
            return;
          }
          if (act === "edit-todo") {
            const t = state.todos.find((x) => x.id === el.getAttribute("data-id"));
            if (t) { view.modal = { type: "todo", data: t }; render(); }
            return;
          }
          if (act === "save-todo") {
            const title = (root.querySelector("#sl-f-title")?.value || "").trim();
            if (!title) { notify("请填写待办内容"); return; }
            const category = root.querySelector("#sl-f-cat")?.value || "日常";
            const points = Math.max(1, Math.min(500, Math.round(Number(root.querySelector("#sl-f-pts")?.value) || 10)));
            const quadrant = root.querySelector("#sl-f-quad")?.value || "q2";
            const due = root.querySelector("#sl-f-due")?.value || todayStr();
            const subsRaw = (root.querySelector("#sl-f-subs")?.value || "").split("\n").map((s) => s.trim()).filter(Boolean);
            const editId = view.modal && view.modal.data && view.modal.data.id;
            const t0 = todayStr();
            if (editId) {
              const t = state.todos.find((x) => x.id === editId);
              if (t) {
                t.title = title; t.category = category; t.points = points; t.quadrant = quadrant; t.due = due;
                t.subtasks = subsRaw.map((text, idx) => ({ id: (t.subtasks[idx] && t.subtasks[idx].id) || uid("st"), text, done: Boolean(t.subtasks[idx] && t.subtasks[idx].text === text && t.subtasks[idx].done) }));
                if (t.penalizedOverdue && due >= t0 && !t.done) {
                  addPoints(state, Number(t.overduePenalty) || 10, "延期免扣退回");
                  t.penalizedOverdue = false;
                  t.overduePenalty = 0;
                  t.penalizedDate = "";
                }
              }
            } else {
              state.todos.unshift({ id: uid("td"), title, category, quadrant, due, points, done: false, doneDate: "", subtasks: subsRaw.map((text) => ({ id: uid("st"), text, done: false })) });
            }
            const ov = applyOverduePenalties(state);
            if (ov.count > 0) notify("已逾期，倒扣 " + ov.totalPenalty + " 积分");
            view.modal = null;
            persist();
            render();
            return;
          }
          if (act === "toggle-todo") {
            const t = state.todos.find((x) => x.id === el.getAttribute("data-id"));
            if (!t) return;
            t.done = !t.done;
            t.doneDate = t.done ? todayStr() : "";
            addPoints(state, t.done ? (t.points || 10) : -(t.points || 10), "完成待办");
            notify(t.done ? "完成待办，+" + (t.points || 10) + " 积分" : "已撤回积分");
            persist();
            render();
            return;
          }
          if (act === "del-todo") {
            state.todos = state.todos.filter((x) => x.id !== el.getAttribute("data-id"));
            persist();
            render();
            return;
          }
          if (act === "toggle-subtask") {
            const t = state.todos.find((x) => x.id === el.getAttribute("data-tid"));
            const st = t && (t.subtasks || []).find((x) => x.id === el.getAttribute("data-sid"));
            if (st) { st.done = !st.done; persist(); render(); }
            return;
          }
          if (act === "open-habit-modal") { view.modal = { type: "habit" }; render(); return; }
          if (act === "save-habit") {
            const title = (root.querySelector("#sl-h-title")?.value || "").trim();
            if (!title) { notify("请填写习惯名称"); return; }
            const points = Math.max(1, Math.min(100, Math.round(Number(root.querySelector("#sl-h-pts")?.value) || 5)));
            state.habits.push({ id: uid("hb"), title, points, streak: 0, lastDoneDate: "", history: [] });
            view.modal = null;
            persist();
            render();
            return;
          }
          if (act === "toggle-habit") {
            const h = state.habits.find((x) => x.id === el.getAttribute("data-id"));
            if (!h) return;
            const t0 = todayStr();
            if (!Array.isArray(h.history)) {
              h.history = h.lastDoneDate ? [h.lastDoneDate] : [];
            }
            const idx = h.history.indexOf(t0);
            if (idx >= 0) {
              h.history.splice(idx, 1);
              const set = new Set(h.history);
              h.streak = calcHabitStreak(set, t0);
              h.lastDoneDate = h.history.length ? h.history.slice().sort().pop() : "";
              addPoints(state, -(h.points || 5), "习惯打卡");
              notify("已取消今日打卡");
            } else {
              h.history.push(t0);
              const set = new Set(h.history);
              h.streak = calcHabitStreak(set, t0);
              h.lastDoneDate = t0;
              addPoints(state, h.points || 5, "习惯打卡");
              notify("连续打卡 " + h.streak + " 天，+" + (h.points || 5) + " 积分");
            }
            persist();
            render();
            return;
          }
          if (act === "del-habit") {
            state.habits = state.habits.filter((x) => x.id !== el.getAttribute("data-id"));
            persist();
            render();
            return;
          }

          // Ledger
          if (act === "ledger-tab") { view.ledgerTab = el.getAttribute("data-val"); render(); return; }
          if (act === "ledger-filter") { view.ledgerFilter = el.getAttribute("data-val"); render(); return; }
          if (act === "ledger-month-prev" || act === "ledger-month-next") {
            const delta = act === "ledger-month-prev" ? -1 : 1;
            view.ledgerMonth = shiftSlMonthStr(view.ledgerMonth || todayStr().slice(0, 7), delta);
            render();
            return;
          }
          if (act === "ledger-month-now") {
            view.ledgerMonth = todayStr().slice(0, 7);
            render();
            return;
          }
          if (act === "saving-tab") {
            view.savingTab = el.getAttribute("data-val") === "archived" ? "archived" : "active";
            render();
            return;
          }
          if (act === "open-record-modal") {
            const curYm = todayStr().slice(0, 7);
            const ym = view.ledgerMonth || curYm;
            view.modal = { type: "record", rtype: "expense", date: ym === curYm ? todayStr() : `${ym}-01` };
            render();
            return;
          }
          if (act === "switch-rtype") {
            view.modal.rtype = el.getAttribute("data-val");
            view.modal.amount = root.querySelector("#sl-r-amt")?.value || "";
            view.modal.note = root.querySelector("#sl-r-note")?.value || "";
            view.modal.date = root.querySelector("#sl-r-date")?.value || todayStr();
            render();
            return;
          }
          if (act === "save-record") {
            const amount = Number(root.querySelector("#sl-r-amt")?.value);
            if (!amount || amount <= 0) { notify("请输入正确金额"); return; }
            const category = root.querySelector("#sl-r-cat")?.value || "其他";
            const date = root.querySelector("#sl-r-date")?.value || todayStr();
            const note = (root.querySelector("#sl-r-note")?.value || "").trim();
            state.records.unshift({ id: uid("rc"), type: view.modal.rtype || "expense", amount, category, date, note });
            view.modal = null;
            persist();
            render();
            notify("已记下一笔");
            return;
          }
          if (act === "del-record") {
            state.records = state.records.filter((x) => x.id !== el.getAttribute("data-id"));
            persist();
            render();
            return;
          }
          if (act === "open-budget-modal") { view.modal = { type: "budget" }; render(); return; }
          if (act === "save-budget") {
            state.monthlyBudget = Math.max(0, Number(root.querySelector("#sl-b-val")?.value) || 0);
            view.modal = null;
            persist();
            render();
            return;
          }
          if (act === "open-saving-modal") { view.modal = { type: "saving" }; render(); return; }
          if (act === "save-saving") {
            const name = (root.querySelector("#sl-sv-name")?.value || "").trim();
            const target = Number(root.querySelector("#sl-sv-target")?.value);
            if (!name || !target || target <= 0) { notify("请填写名称与目标金额"); return; }
            const current = Math.max(0, Number(root.querySelector("#sl-sv-cur")?.value) || 0);
            const targetDate = root.querySelector("#sl-sv-date")?.value || offsetDateStr(60);
            const isFull = target > 0 && current >= target;
            state.savings.unshift({ id: uid("sv"), name, target, current, targetDate, archived: isFull, archivedAt: isFull ? todayStr() : "" });
            view.modal = null;
            persist();
            render();
            if (isFull) notify(`「${name}」已存满，已归档啦`);
            return;
          }
          if (act === "del-saving") {
            state.savings = state.savings.filter((x) => x.id !== el.getAttribute("data-id"));
            persist();
            render();
            return;
          }
          if (act === "open-jar-adjust") {
            view.modal = { type: "jarAdjust", id: el.getAttribute("data-id"), mode: el.getAttribute("data-mode") };
            render();
            return;
          }
          if (act === "save-jar-adjust") {
            const amt = Number(root.querySelector("#sl-ja-amt")?.value);
            if (!amt || amt <= 0) { notify("请输入正确金额"); return; }
            const sv = state.savings.find((x) => x.id === view.modal.id);
            let toastMsg = "罐子金额已更新";
            if (sv) {
              if (view.modal.mode === "take") {
                sv.current = Math.max(0, sv.current - amt);
                if (sv.target > 0 && sv.current < sv.target && sv.archived) {
                  sv.archived = false;
                  sv.archivedAt = "";
                  toastMsg = `已取出，${sv.name} 已回到进行中`;
                }
              } else {
                sv.current += amt;
                addPoints(state, 5, "存钱打卡");
                if (sv.target > 0 && sv.current >= sv.target && !sv.archived) {
                  sv.archived = true;
                  sv.archivedAt = todayStr();
                  toastMsg = `恭喜！「${sv.name}」已存满并自动归档`;
                }
              }
            }
            view.modal = null;
            persist();
            render();
            notify(toastMsg);
            return;
          }

          // Buy or not
          if (act === "toggle-referee") {
            const id = el.getAttribute("data-id");
            if (view.selectedRefereeIds.includes(id)) view.selectedRefereeIds = view.selectedRefereeIds.filter((x) => x !== id);
            else view.selectedRefereeIds.push(id);
            render();
            return;
          }
          if (act === "open-buy-modal") { view.modal = { type: "buy" }; render(); return; }
          if (act === "save-buy") {
            const name = (root.querySelector("#sl-bn-name")?.value || "").trim();
            const price = Number(root.querySelector("#sl-bn-price")?.value);
            if (!name || !price || price <= 0) { notify("请填写物品名称和价格"); return; }
            const category = root.querySelector("#sl-bn-cat")?.value || "购物";
            const reason = (root.querySelector("#sl-bn-reason")?.value || "").trim();
            state.buyOrNot.unshift({ id: uid("bn"), name, price, category, reason, createdAt: Date.now(), status: "pending", opinions: [] });
            view.modal = null;
            persist();
            render();
            return;
          }
          if (act === "del-buy") {
            state.buyOrNot = state.buyOrNot.filter((x) => x.id !== el.getAttribute("data-id"));
            persist();
            render();
            return;
          }
          if (act === "ask-buy") { askCharactersAboutItem(el.getAttribute("data-id")); return; }
          if (act === "decide-buy") {
            const item = state.buyOrNot.find((x) => x.id === el.getAttribute("data-id"));
            const rawDecision = el.getAttribute("data-decision");
            const decision = rawDecision === "skip" ? "skipped" : rawDecision;
            if (!item) return;
            item.status = decision;
            if (decision === "skipped") {
              const bonus = Math.max(0, Math.round(Number(getPref("resistBonus", 20)) || 20));
              addPoints(state, bonus, "忍住不买奖励");
              notify("成功忍住省下 " + currency() + fmtNum(item.price) + (bonus ? "，+" + bonus + " 积分" : ""));
            } else if (decision === "bought") {
              state.records.unshift({ id: uid("rc"), type: "expense", amount: item.price, category: item.category || "购物", date: todayStr(), note: "买不买清单：" + item.name });
              notify("已自动记入今日账本");
            }
            persist();
            render();
            return;
          }

          // Goals
          if (act === "goal-tab") { view.goalTab = el.getAttribute("data-val"); render(); return; }
          if (act === "open-goal-modal") { view.modal = { type: "goal", gtype: el.getAttribute("data-type") || "short" }; render(); return; }
          if (act === "save-goal") {
            const title = (root.querySelector("#sl-g-title")?.value || "").trim();
            if (!title) { notify("请填写目标名称"); return; }
            const type = root.querySelector("#sl-g-type")?.value || "short";
            const rewardPoints = Math.max(5, Math.round(Number(root.querySelector("#sl-g-pts")?.value) || 60));
            const category = root.querySelector("#sl-g-cat")?.value || "生活";
            const targetDate = root.querySelector("#sl-g-date")?.value || offsetDateStr(14);
            const msRaw = (root.querySelector("#sl-g-ms")?.value || "").split("\n").map((s) => s.trim()).filter(Boolean);
            state.goals.unshift({ id: uid("gl"), title, type, category, targetDate, rewardPoints, progress: 0, done: false, milestones: msRaw.map((text) => ({ id: uid("ms"), text, done: false })) });
            view.goalTab = type;
            view.modal = null;
            persist();
            render();
            return;
          }
          if (act === "del-goal") {
            state.goals = state.goals.filter((x) => x.id !== el.getAttribute("data-id"));
            persist();
            render();
            return;
          }
          if (act === "open-milestone-modal") { view.modal = { type: "milestone", gid: el.getAttribute("data-gid") }; render(); return; }
          if (act === "save-milestone") {
            const text = (root.querySelector("#sl-ms-text")?.value || "").trim();
            if (!text) return;
            const g = state.goals.find((x) => x.id === view.modal.gid);
            if (g) {
              g.milestones.push({ id: uid("ms"), text, done: false });
              const doneN = g.milestones.filter((x) => x.done).length;
              g.progress = Math.round((doneN / g.milestones.length) * 100);
            }
            view.modal = null;
            persist();
            render();
            return;
          }
          if (act === "toggle-milestone") {
            const g = state.goals.find((x) => x.id === el.getAttribute("data-gid"));
            const m = g && g.milestones.find((x) => x.id === el.getAttribute("data-mid"));
            if (m) {
              m.done = !m.done;
              const doneN = g.milestones.filter((x) => x.done).length;
              g.progress = g.milestones.length ? Math.round((doneN / g.milestones.length) * 100) : g.progress;
              persist();
              render();
            }
            return;
          }
          if (act === "bump-goal") {
            const g = state.goals.find((x) => x.id === el.getAttribute("data-id"));
            if (g) { g.progress = Math.min(100, (Number(g.progress) || 0) + 10); persist(); render(); }
            return;
          }
          if (act === "toggle-goal-done") {
            const g = state.goals.find((x) => x.id === el.getAttribute("data-id"));
            if (!g) return;
            g.done = !g.done;
            if (g.done) {
              g.progress = 100;
              addPoints(state, g.rewardPoints || 50, "达成目标");
              notify("目标达成，+" + (g.rewardPoints || 50) + " 积分");
            } else {
              addPoints(state, -(g.rewardPoints || 50), "达成目标");
            }
            persist();
            render();
            return;
          }

          // Stats
          if (act === "stats-range") { view.statsRange = el.getAttribute("data-val"); render(); return; }
          if (act === "pick-stat-day") { view.statsPickedDay = el.getAttribute("data-day"); render(); return; }

          // Shop
          if (act === "shop-tab") { view.shopTab = el.getAttribute("data-val"); render(); return; }
          if (act === "order-tab") { view.orderTab = el.getAttribute("data-val") === "used" ? "used" : "unused"; render(); return; }
          if (act === "shop-char-filter") { view.shopCharFilter = el.getAttribute("data-val"); render(); return; }
          if (act === "restock-shop") { restockCharacterShop(); return; }
          if (act === "open-shop-modal") { view.modal = { type: "shop", source: el.getAttribute("data-source") || "custom", icon: "game" }; render(); return; }
          if (act === "pick-shop-icon") { view.modal.icon = el.getAttribute("data-icon"); render(); return; }
          if (act === "save-shop-item") {
            const title = (root.querySelector("#sl-sp-title")?.value || "").trim();
            if (!title) { notify("请填写商品名称"); return; }
            const price = Math.max(1, Math.round(Number(root.querySelector("#sl-sp-price")?.value) || 50));
            const stockRaw = Number(root.querySelector("#sl-sp-stock")?.value);
            const stock = isNaN(stockRaw) || stockRaw < 0 ? -1 : Math.round(stockRaw);
            const desc = (root.querySelector("#sl-sp-desc")?.value || "").trim();
            const isChar = view.modal.source === "character";
            let charId = "";
            let charName = "我自己";
            if (isChar) {
              charId = root.querySelector("#sl-sp-char")?.value || "";
              const found = safePersonas(ctx).find((p) => p.id === charId);
              charName = found ? found.name : "小友";
            }
            state.shopItems.unshift({ id: uid("sp"), source: view.modal.source, characterId: charId, characterName: charName, title, price, stock, icon: view.modal.icon || "gift", desc });
            view.modal = null;
            persist();
            render();
            return;
          }
          if (act === "del-shop-item") {
            state.shopItems = state.shopItems.filter((x) => x.id !== el.getAttribute("data-id"));
            persist();
            render();
            return;
          }
          if (act === "buy-item") {
            const it = state.shopItems.find((x) => x.id === el.getAttribute("data-id"));
            if (!it) return;
            if (it.stock === 0) { notify("已经兑完啦"); return; }
            if ((state.points || 0) < it.price) { notify("积分还差 " + (it.price - (state.points || 0))); return; }
            state.points -= it.price;
            if (it.stock > 0) it.stock -= 1;
            const code = "SL-" + Math.floor(1000 + Math.random() * 9000);
            state.orders.unshift({ id: uid("od"), itemId: it.id, title: it.title, source: it.source, characterId: it.characterId, characterName: it.characterName, price: it.price, icon: it.icon, date: todayStr(), used: false, code });
            persist();
            render();
            notify("兑换成功，已放进兑换记录");
            return;
          }
          if (act === "toggle-order") {
            const od = state.orders.find((x) => x.id === el.getAttribute("data-id"));
            if (!od) return;
            if (od.source === "character" && od.characterId) {
              notify("角色兑换券需由角色本人核销哦");
              return;
            }
            if (od.used) {
              notify("已使用的兑换记录不能恢复待用哦");
              return;
            }
            od.used = true;
            od.usedAt = todayStr();
            persist();
            render();
            notify("已标记为已使用");
            return;
          }
          if (act === "request-redeem") {
            requestOrderRedeem(el.getAttribute("data-id"));
            return;
          }
          if (act === "send-voucher") {
            const od = state.orders.find((x) => x.id === el.getAttribute("data-id"));
            if (!od) return;
            const threads = safeThreads(ctx);
            const match = threads.find((th) => !th.isGroup && th.characterId === od.characterId);
            if (match && ctx.rows && typeof ctx.rows.push === "function") {
              try {
                const vData = buildVoucherData(od);
                const htmlTicket = buildVoucherHtml(vData);
                ctx.rows.push({
                  sessionId: match.id,
                  role: "user",
                  mediaType: "sprout_voucher",
                  voucher: vData,
                  content: htmlTicket,
                });
                od.sentAt = Date.now();
                persist();
                render();
                notify("已将兑现票根发给 " + od.characterName);
              } catch (e) {
                notify("发送失败，请手动在聊天中兑现");
              }
            } else {
              notify("未找到与该角色的单聊，券号：" + od.code);
            }
            return;
          }

          // Character Wish Orders inside Todo
          if (act === "pick-wish-char") {
            view.selectedWishCharId = el.getAttribute("data-id") || "";
            render();
            return;
          }
          if (act === "wish-tab") {
            view.wishTab = el.getAttribute("data-val") === "done" ? "done" : "open";
            render();
            return;
          }
          if (act === "ask-char-wish") {
            askCharacterWishOrder();
            return;
          }
          if (act === "open-wish-modal") {
            const personas = safePersonas(ctx);
            view.modal = { type: "wish", characterId: view.selectedWishCharId || (personas[0] && personas[0].id) || "", points: 25 };
            render();
            return;
          }
          if (act === "pick-modal-wish-char") {
            if (view.modal) {
              view.modal.characterId = el.getAttribute("data-id") || "";
              view.modal.title = root.querySelector("#sl-ws-title")?.value || "";
              view.modal.note = root.querySelector("#sl-ws-note")?.value || "";
              view.modal.points = root.querySelector("#sl-ws-pts")?.value || 25;
              render();
            }
            return;
          }
          if (act === "save-wish") {
            const title = (root.querySelector("#sl-ws-title")?.value || "").trim();
            if (!title) { notify("请填写许愿订单内容"); return; }
            const note = (root.querySelector("#sl-ws-note")?.value || "").trim();
            const pts = Math.max(5, Math.min(200, Math.round(Number(root.querySelector("#sl-ws-pts")?.value) || 25)));
            const cid = (view.modal && view.modal.characterId) || view.selectedWishCharId || "";
            const ch = safePersonas(ctx).find((p) => p.id === cid) || safePersonas(ctx)[0];
            if (!Array.isArray(state.wishes)) state.wishes = [];
            state.wishes.unshift({
              id: uid("ws"),
              characterId: ch ? ch.id : "",
              characterName: ch ? ch.name : "角色",
              title: title.slice(0, 28),
              note: note.slice(0, 64),
              points: pts,
              done: false,
              date: todayStr(),
              createdAt: Date.now(),
            });
            view.modal = null;
            persist();
            render();
            notify("已添加许愿订单");
            return;
          }
          if (act === "open-wish-verify") {
            const wid = el.getAttribute("data-id") || "";
            if (!wid) return;
            view.modal = { type: "wishVerify", wishId: wid };
            render();
            return;
          }
          if (act === "submit-wish-verify") {
            const wid = el.getAttribute("data-id") || (view.modal && view.modal.wishId) || "";
            const rep = root.querySelector("#sl-wv-report")?.value || "";
            requestWishVerify(wid, rep);
            return;
          }
          if (act === "notify-wish-done") {
            const ws = (state.wishes || []).find((x) => x.id === el.getAttribute("data-id"));
            if (!ws) return;
            const match = safeThreads(ctx).find((th) => !th.isGroup && th.characterId === ws.characterId);
            if (match && ctx.rows && typeof ctx.rows.push === "function") {
              try {
                const wData = buildWishShareData(ws);
                ctx.rows.push({
                  sessionId: match.id,
                  role: "user",
                  mediaType: "sprout_wish_note",
                  wish: wData,
                  content: buildWishShareHtml(wData),
                });
                notify((ws.done ? "已把心愿纪念卡发给 " : "已把心愿便签发给 ") + (ws.characterName || "角色"));
              } catch (e) {
                notify("发送失败，可以在聊天里告诉 TA");
              }
            } else {
              notify("未找到与该角色的单聊");
            }
            return;
          }
          if (act === "del-wish") {
            state.wishes = (state.wishes || []).filter((x) => x.id !== el.getAttribute("data-id"));
            persist();
            render();
            return;
          }

          // Good News
          if (act === "open-goodnews-shelf") { view.page = "goodnews"; view.goodNewsOwnerId = ""; view.goodNewsCarouselIdx = 0; view.modal = null; render(); return; }
          if (act === "nb-card-tap") {
            const idx = Number(el.getAttribute("data-idx") || 0);
            const owner = el.getAttribute("data-owner") || "me";
            if (idx === view.goodNewsCarouselIdx) {
              view.page = "goodnews";
              view.goodNewsOwnerId = owner;
              view.modal = null;
              render();
            } else {
              scrollCarouselTo(idx, true);
            }
            return;
          }
          if (act === "nb-shift") {
            const delta = Number(el.getAttribute("data-delta") || 0);
            const deckLen = buildNotebookDeck().length;
            const next = Math.max(0, Math.min(deckLen - 1, (view.goodNewsCarouselIdx || 0) + delta));
            scrollCarouselTo(next, true);
            return;
          }
          if (act === "nb-jump") {
            const idx = Number(el.getAttribute("data-idx") || 0);
            scrollCarouselTo(idx, true);
            return;
          }
          if (act === "open-notebook") { view.page = "goodnews"; view.goodNewsOwnerId = el.getAttribute("data-owner") || "me"; view.modal = null; render(); return; }
          if (act === "close-notebook") { stopBreathTimer(); view.goodNewsOwnerId = ""; view.modal = null; render(); return; }
          if (act === "gn-filter-mode") { view.goodNewsShowAllDates = el.getAttribute("data-val") === "all"; render(); return; }
          if (act === "gn-shift-date") {
            const delta = Number(el.getAttribute("data-delta") || 0);
            const base = new Date(view.goodNewsDate + "T12:00:00");
            base.setDate(base.getDate() + delta);
            view.goodNewsDate = base.getFullYear() + "-" + String(base.getMonth() + 1).padStart(2, "0") + "-" + String(base.getDate()).padStart(2, "0");
            render();
            return;
          }
          if (act === "open-gn-modal") {
            view.modal = { type: "goodnote", ownerId: view.goodNewsOwnerId || "me", date: view.goodNewsDate || todayStr(), mood: "sun" };
            render();
            return;
          }
          if (act === "pick-gn-mood") {
            view.modal.mood = el.getAttribute("data-mood");
            view.modal.text = root.querySelector("#sl-gn-text")?.value || "";
            view.modal.gratitude = root.querySelector("#sl-gn-grat")?.value || "";
            view.modal.date = root.querySelector("#sl-gn-date")?.value || todayStr();
            render();
            return;
          }
          if (act === "save-goodnote") {
            const text = (root.querySelector("#sl-gn-text")?.value || "").trim();
            if (!text) { notify("请写下一件小好事"); return; }
            const date = root.querySelector("#sl-gn-date")?.value || todayStr();
            const gratitude = (root.querySelector("#sl-gn-grat")?.value || "").trim();
            const ownerId = view.modal.ownerId || "me";
            const ownerP = ownerId === "me" ? null : safePersonas(ctx).find((p) => p.id === ownerId);
            const alreadyToday = ownerId === "me" && (state.goodNews || []).some((g) => g.ownerId === "me" && g.date === date);
            state.goodNews.unshift({
              id: uid("gn"),
              ownerId,
              ownerName: ownerId === "me" ? "我" : (ownerP ? ownerP.name : "角色"),
              date,
              mood: view.modal.mood || "sun",
              text,
              gratitude,
            });
            if (ownerId === "me" && !alreadyToday) {
              addPoints(state, 10, "好消息正念记录");
              notify("已记进好消息本，+10 积分");
            } else {
              notify("已记进本子");
            }
            view.goodNewsDate = date;
            view.modal = null;
            persist();
            render();
            return;
          }
          if (act === "del-goodnote") {
            state.goodNews = state.goodNews.filter((g) => g.id !== el.getAttribute("data-id"));
            persist();
            render();
            return;
          }
          if (act === "ask-char-goodnote") { askCharacterGoodNews(); return; }
          if (act === "open-breath") {
            view.modal = { type: "breath" };
            startBreathTimer();
            render();
            return;
          }

          // Privacy
          if (act === "toggle-master-privacy") {
            state.privacy.masterEnabled = !state.privacy.masterEnabled;
            try { ctx.kit.prefs.set("masterShare", state.privacy.masterEnabled); } catch (e) {}
            persist();
            render();
            return;
          }
          if (act === "toggle-autosync-privacy") {
            state.privacy.autoSyncEnabled = state.privacy.autoSyncEnabled === false ? true : false;
            try { ctx.kit.prefs.set("autoSyncChat", state.privacy.autoSyncEnabled); } catch (e) {}
            persist();
            render();
            return;
          }
          if (act === "toggle-char-perm") {
            const id = el.getAttribute("data-id");
            const arr = state.privacy.allowedCharacterIds || [];
            state.privacy.allowedCharacterIds = arr.includes(id) ? arr.filter((x) => x !== id) : arr.concat([id]);
            persist();
            render();
            return;
          }
          if (act === "allow-all-chars") {
            state.privacy.allowedCharacterIds = safePersonas(ctx).map((p) => p.id);
            persist();
            render();
            return;
          }
          if (act === "clear-all-chars") {
            state.privacy.allowedCharacterIds = [];
            persist();
            render();
            return;
          }
          if (act === "toggle-scope") {
            const key = el.getAttribute("data-key");
            state.privacy.scopes[key] = !state.privacy.scopes[key];
            persist();
            render();
            return;
          }
          if (act === "toggle-preview") {
            view.showPromptPreview = !view.showPromptPreview;
            render();
            return;
          }
          if (act === "export-json") {
            const txt = JSON.stringify(state, null, 2);
            try {
              if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(txt).then(() => notify("备份 JSON 已复制到剪贴板")).catch(() => notify("复制失败，请手动导出"));
                return;
              }
            } catch (e) {}
            notify("当前环境不支持剪贴板");
            return;
          }
          if (act === "open-import-modal") { view.modal = { type: "import" }; render(); return; }
          if (act === "confirm-import") {
            try {
              const raw = root.querySelector("#sl-imp-text")?.value || "";
              const parsed = JSON.parse(raw);
              if (!parsed || typeof parsed !== "object") throw new Error("bad");
              state = Object.assign(createSeedState(ctx), parsed, { version: 1 });
              persist();
              view.modal = null;
              render();
              notify("备份已恢复");
            } catch (e) {
              notify("JSON 格式不正确");
            }
            return;
          }
          if (act === "open-reset-confirm") { view.modal = { type: "confirmReset" }; render(); return; }
          if (act === "open-clear-confirm") { view.modal = { type: "confirmClear" }; render(); return; }
          if (act === "do-reset") {
            state = createSeedState(ctx);
            persist();
            view.modal = null;
            render();
            notify("已重置为示例数据");
            return;
          }
          if (act === "do-clear") {
            const keepPrivacy = state.privacy;
            state = { version: 1, points: 0, monthlyBudget: 2000, pointLogs: [], todos: [], habits: [], wishes: [], records: [], savings: [], buyOrNot: [], goals: [], goodNews: [], shopItems: [], orders: [], privacy: keepPrivacy };
            persist();
            view.modal = null;
            render();
            notify("已清空全部数据");
            return;
          }
        };

        const onChange = (ev) => {
          if (ev.target && ev.target.id === "sl-gn-pick-date" && ev.target.value) {
            view.goodNewsDate = ev.target.value;
            render();
          }
        };

        const unBus = ctx.kit && ctx.kit.bus && typeof ctx.kit.bus.on === "function"
          ? ctx.kit.bus.on("sprout:updated", () => {
              state = loadState();
              render();
            })
          : null;

        const onImgError = (ev) => {
          const t = ev.target;
          if (t && t.tagName === "IMG" && t.getAttribute && t.getAttribute("data-avatar-img") === "1") {
            t.style.display = "none";
          }
        };

        root.addEventListener("click", onClick);
        root.addEventListener("change", onChange);
        root.addEventListener("error", onImgError, true);
        render();
        if (_overdueInit && _overdueInit.count > 0) {
          setTimeout(() => notify("有 " + _overdueInit.count + " 项待办逾期，已倒扣 " + _overdueInit.totalPenalty + " 积分"), 180);
        }

        return () => {
          stopBreathTimer();
          root.removeEventListener("click", onClick);
          root.removeEventListener("change", onChange);
          root.removeEventListener("error", onImgError, true);
          if (typeof unBus === "function") unBus();
        };
      })
    );

    if (ctx.kit && ctx.kit.prefs && typeof ctx.kit.prefs.onChange === "function") {
      safeRun(() =>
        ctx.kit.prefs.onChange(() => {
          // Host will re-render desk.strip / read latest prefs dynamically
        })
      );
    }

    return () => {
      while (cleanups.length) {
        const fn = cleanups.pop();
        try { fn(); } catch (e) {}
      }
    };
  },
};

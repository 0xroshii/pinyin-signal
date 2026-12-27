// Pinyin Signal — Thai (th-TH) 6-Wave Phonetics & Reading Progression + Soundboard
// Tones: 1=Mid (33), 2=Low (21), 3=Falling (41), 4=High (35/45), 5=Rising (214)
(function (root) {
  const TONES = [
    { id: 1, name: 'Mid Tone (สามัญ)', short: 'T1 Mid', mark: 'a', contour: '33', exPy: 'maa', exHz: 'มา', exEn: 'come', speak: 'มา', cue: 'Steady, relaxed middle pitch — flat and neutral like normal speaking voice.' },
    { id: 2, name: 'Low Tone (เอก)', short: 'T2 Low', mark: 'à', contour: '21', exPy: 'khàa', exHz: 'ข่า', exEn: 'galangal', speak: 'ข่า', cue: 'Starts low and sinks gently downward — calm, deep, and heavy.' },
    { id: 3, name: 'Falling Tone (โท)', short: 'T3 Fall', mark: 'â', contour: '41', exPy: 'mâi', exHz: 'ไม่', exEn: 'no / not', speak: 'ไม่', cue: 'Peaks high then drops sharply down — like an emphatic "Oh!" or "No!".' },
    { id: 4, name: 'High Tone (ตรี)', short: 'T4 High', mark: 'á', contour: '45', exPy: 'máa', exHz: 'ม้า', exEn: 'horse', speak: 'ม้า', cue: 'Stays bright and high with a tiny upward flick at the end.' },
    { id: 5, name: 'Rising Tone (จัตวา)', short: 'T5 Rise', mark: 'ǎ', contour: '214', exPy: 'mǎa', exHz: 'หมา', exEn: 'dog', speak: 'หมา', cue: 'Dips low first then scoops clearly up — like asking "really?".' }
  ];

  const WAVES = [
    { id: 'tones', num: 1, short: 'W1 Tones', title: 'The 5 Thai Tones', mode: 'choice', desc: 'Hear classic minimal pairs (maa / khaa / mai) and lock onto all 5 Thai pitch contours.', badge: '5 TONES' },
    { id: 'liars', num: 2, short: 'W2 Traps', title: 'Romanization & Aspiration', mode: 'choice', desc: 'Unmask ph (NOT f!), th (NOT this!), bp/dt unaspirated stops & initial ng.', badge: 'TRAPS' },
    { id: 'triplets', num: 3, short: 'W3 Vowels', title: 'Short vs Long Vowels', mode: 'choice', desc: 'Train your ear for a/aa, i/ii, u/uu, o/oo, ue/uee where length flips meaning.', badge: 'LENGTH' },
    { id: 'finals', num: 4, short: 'W4 Script', title: 'Core Script & Classes', mode: 'choice', desc: 'Decode starter Mid/High/Low Thai consonants and left/above/below vowels.', badge: 'SCRIPT' },
    { id: 'forge', num: 5, short: 'W5 Forge', title: 'Thai Syllable Forge', mode: 'forge', desc: 'Hear spoken Thai and assemble Initial + Vowel + Tone on the acoustic deck.', badge: 'BUILD' },
    { id: 'street', num: 6, short: 'W6 Street', title: 'Bangkok Survival Phrases', mode: 'choice', desc: 'Decode high-frequency street Thai: sà-wàt-dii, thâo-rài, mâi phèt, a-ròi mâak.', badge: 'LIVE' }
  ];

  const ITEMS = {
    tones: [
      { id: 'th-t-maa1', speak: 'มา', py: 'maa', segs: [['maa', 1]], hz: 'มา', en: 'come', tone: 1, trap: 'th-tone-mid',
        choices: [{ py: 'maa', hz: 'มา', en: 'come (Mid)', t: 1 }, { py: 'máa', hz: 'ม้า', en: 'horse (High)', t: 4 }, { py: 'mǎa', hz: 'หมา', en: 'dog (Rising)', t: 5 }, { py: 'mâa', hz: 'ม่า', en: '(Falling)', t: 3 }],
        tip: 'maa (มา come) holds a relaxed flat Mid tone — contrast with high máa (horse) and rising mǎa (dog).' },
      { id: 'th-t-maa4', speak: 'ม้า', py: 'máa', segs: [['máa', 4]], hz: 'ม้า', en: 'horse', tone: 4, trap: 'th-tone-high',
        choices: [{ py: 'máa', hz: 'ม้า', en: 'horse (High)', t: 4 }, { py: 'maa', hz: 'มา', en: 'come (Mid)', t: 1 }, { py: 'mǎa', hz: 'หมา', en: 'dog (Rising)', t: 5 }, { py: 'màa', hz: 'หม่า', en: '(Low)', t: 2 }],
        tip: 'máa (ม้า horse) rides bright and high — never dips low like mǎa (dog).' },
      { id: 'th-t-maa5', speak: 'หมา', py: 'mǎa', segs: [['mǎa', 5]], hz: 'หมา', en: 'dog', tone: 5, trap: 'th-tone-rise',
        choices: [{ py: 'mǎa', hz: 'หมา', en: 'dog (Rising)', t: 5 }, { py: 'máa', hz: 'ม้า', en: 'horse (High)', t: 4 }, { py: 'maa', hz: 'มา', en: 'come (Mid)', t: 1 }, { py: 'mâa', hz: 'ม่า', en: '(Falling)', t: 3 }],
        tip: 'mǎa (หมา dog): dips down low first, then scoops clearly upward like asking "dog?".' },
      { id: 'th-t-mai3', speak: 'ไม่', py: 'mâi', segs: [['mâi', 3]], hz: 'ไม่', en: 'no / not', tone: 3, trap: 'th-tone-fall',
        choices: [{ py: 'mâi', hz: 'ไม่', en: 'no / not (Falling)', t: 3 }, { py: 'mài', hz: 'ใหม่', en: 'new (Low)', t: 2 }, { py: 'mái', hz: 'ไม้', en: 'wood (High)', t: 4 }, { py: 'mǎi', hz: 'ไหม', en: 'silk / ? (Rising)', t: 5 }],
        tip: 'mâi (ไม่ not) peaks high and drops sharply — you hear it constantly in mâi pen rai!' },
      { id: 'th-t-mai2', speak: 'ใหม่', py: 'mài', segs: [['mài', 2]], hz: 'ใหม่', en: 'new', tone: 2, trap: 'th-tone-low',
        choices: [{ py: 'mài', hz: 'ใหม่', en: 'new (Low)', t: 2 }, { py: 'mâi', hz: 'ไม่', en: 'not (Falling)', t: 3 }, { py: 'mǎi', hz: 'ไหม', en: 'silk (Rising)', t: 5 }, { py: 'mái', hz: 'ไม้', en: 'wood (High)', t: 4 }],
        tip: 'mài (ใหม่ new) starts low and stays calmly down — gentler than the sharp cliff of mâi (not).' },
      { id: 'th-t-mai5', speak: 'ไหม', py: 'mǎi', segs: [['mǎi', 5]], hz: 'ไหม', en: 'silk / (yes-no ?)', tone: 5, trap: 'th-tone-rise',
        choices: [{ py: 'mǎi', hz: 'ไหม', en: 'question / silk (Rising)', t: 5 }, { py: 'mâi', hz: 'ไม่', en: 'not (Falling)', t: 3 }, { py: 'mài', hz: 'ใหม่', en: 'new (Low)', t: 2 }, { py: 'mái', hz: 'ไม้', en: 'wood (High)', t: 4 }],
        tip: 'mǎi (ไหม) rises at the end — Thai literally puts this rising tone word at the end of yes/no questions!' },
      { id: 'th-t-khaa2', speak: 'ข่า', py: 'khàa', segs: [['khàa', 2]], hz: 'ข่า', en: 'galangal root', tone: 2, trap: 'th-tone-low',
        choices: [{ py: 'khàa', hz: 'ข่า', en: 'galangal (Low)', t: 2 }, { py: 'khaa', hz: 'คา', en: 'stuck (Mid)', t: 1 }, { py: 'khâa', hz: 'ค่า', en: 'value (Falling)', t: 3 }, { py: 'khǎa', hz: 'ขา', en: 'leg (Rising)', t: 5 }],
        tip: 'khàa (ข่า galangal, in tom kha soup!): steady low sinking tone.' },
      { id: 'th-t-khaa3', speak: 'ข้าว', py: 'khâao', segs: [['khâao', 3]], hz: 'ข้าว', en: 'rice', tone: 3, trap: 'th-tone-fall',
        choices: [{ py: 'khâao', hz: 'ข้าว', en: 'rice (Falling)', t: 3 }, { py: 'khǎao', hz: 'ขาว', en: 'white (Rising)', t: 5 }, { py: 'khàao', hz: 'ข่าว', en: 'news (Low)', t: 2 }, { py: 'khaao', hz: 'คาว', en: 'fishy (Mid)', t: 1 }],
        tip: 'khâao (ข้าว rice) falls cleanly from high; khǎao (white) scoops up; khàao (news) stays low!' },
      { id: 'th-t-klai3', speak: 'ใกล้', py: 'klâi', segs: [['klâi', 3]], hz: 'ใกล้', en: 'near', tone: 3, trap: 'th-tone-fall',
        choices: [{ py: 'klâi', hz: 'ใกล้', en: 'near (Falling)', t: 3 }, { py: 'klai', hz: 'ไกล', en: 'far (Mid)', t: 1 }, { py: 'klài', hz: '—', en: '(Low)', t: 2 }, { py: 'klǎi', hz: '—', en: '(Rising)', t: 5 }],
        tip: 'klâi (ใกล้ near) drops sharply in Falling tone; klai (ไกล far) stays flat Mid — big taxi distinction!' }
    ],

    liars: [
      { id: 'th-l-ph', speak: 'เผ็ด', py: 'phèt', segs: [['phèt', 2]], hz: 'เผ็ด', en: 'spicy', tone: 2, trap: 'th-ph-not-f',
        choices: [{ py: 'phèt', hz: 'เผ็ด', en: 'spicy (puffy P)', t: 2 }, { py: 'fèt', hz: 'เฟ็ด', en: '(English F guess)', t: 2 }, { py: 'bpèt', hz: 'เป็ด', en: 'duck (no-puff bp)', t: 2 }, { py: 'bèt', hz: 'เบ็ด', en: 'hook (b)', t: 2 }],
        tip: 'PH IS NEVER "F"! In Thai romanization, ph = English "p" with a strong puff of air (like "pie"). phèt = spicy!' },
      { id: 'th-l-th', speak: 'ไทย', py: 'thai', segs: [['thai', 1]], hz: 'ไทย', en: 'Thai', tone: 1, trap: 'th-th-not-eng',
        choices: [{ py: 'thai', hz: 'ไทย', en: 'Thai (puffy T)', t: 1 }, { py: 'dtai', hz: 'ไต', en: 'kidney (no-puff dt)', t: 1 }, { py: 'sai', hz: 'ไซ', en: '(S sound)', t: 1 }, { py: 'dai', hz: 'ได', en: '(D sound)', t: 1 }],
        tip: 'TH IS NEVER English "this/think"! Thai "th" is a crisp aspirated "t" with a puff of air (like "top").' },
      { id: 'th-l-bp', speak: 'ไป', py: 'bpai', segs: [['bpai', 1]], hz: 'ไป', en: 'go', tone: 1, trap: 'th-bp-vs-ph',
        choices: [{ py: 'bpai', hz: 'ไป', en: 'go (no-puff bp)', t: 1 }, { py: 'phai', hz: 'ภัย', en: 'danger (puffy ph)', t: 1 }, { py: 'bai', hz: 'ใบ', en: 'leaf (voiced b)', t: 1 }, { py: 'fai', hz: 'ไฟ', en: 'fire (f)', t: 1 }],
        tip: 'bp (ป): unaspirated P — put your hand in front of your mouth and feel ZERO air puff (like the p in "spin").' },
      { id: 'th-l-dt', speak: 'ตา', py: 'dtaa', segs: [['dtaa', 1]], hz: 'ตา', en: 'eye', tone: 1, trap: 'th-dt-vs-th',
        choices: [{ py: 'dtaa', hz: 'ตา', en: 'eye (no-puff dt)', t: 1 }, { py: 'thaa', hz: 'ทา', en: 'apply (puffy th)', t: 1 }, { py: 'daa', hz: 'ดา', en: '(voiced d)', t: 1 }, { py: 'taa', hz: 'ถา', en: '(aspirated)', t: 5 }],
        tip: 'dt (ต): unaspirated T — sounds halfway between d and t (like the t in "stop"), zero breath puff!' },
      { id: 'th-l-k-kh', speak: 'ไข่', py: 'khài', segs: [['khài', 2]], hz: 'ไข่', en: 'egg', tone: 2, trap: 'th-k-vs-kh',
        choices: [{ py: 'khài', hz: 'ไข่', en: 'egg (puffy kh)', t: 2 }, { py: 'kài', hz: 'ไก่', en: 'chicken (no-puff k)', t: 2 }, { py: 'hài', hz: 'ให้', en: 'give (h)', t: 3 }, { py: 'chài', hz: 'ใช่', en: 'yes (ch)', t: 3 }],
        tip: 'khài (ไข่ egg) has a strong puff of air; kài (ไก่ chicken) has ZERO puff (hard g/k like "sky")!' },
      { id: 'th-l-kai', speak: 'ไก่', py: 'kài', segs: [['kài', 2]], hz: 'ไก่', en: 'chicken', tone: 2, trap: 'th-k-vs-kh',
        choices: [{ py: 'kài', hz: 'ไก่', en: 'chicken (no-puff k)', t: 2 }, { py: 'khài', hz: 'ไข่', en: 'egg (puffy kh)', t: 2 }, { py: 'kâi', hz: '—', en: '(Falling)', t: 3 }, { py: 'gâi', hz: 'ใกล้', en: 'near (kl)', t: 3 }],
        tip: 'k (ก) in Thai is unaspirated — hold your breath cleanly so no puff escapes -> kài (chicken).' },
      { id: 'th-l-ng', speak: 'เงิน', py: 'ngoen', segs: [['ngoen', 1]], hz: 'เงิน', en: 'money', tone: 1, trap: 'th-initial-ng',
        choices: [{ py: 'ngoen', hz: 'เงิน', en: 'money (initial ng)', t: 1 }, { py: 'noen', hz: 'เนิน', en: 'hill (plain n)', t: 1 }, { py: 'goen', hz: 'เกิน', en: 'exceed (k/g)', t: 1 }, { py: 'khoen', hz: 'เขิน', en: 'shy (kh)', t: 5 }],
        tip: 'Initial NG (ง): say "sing-er", drop the "si", and start straight on the nasal "ng" -> ngoen (money)!' },
      { id: 'th-l-phom', speak: 'ผม', py: 'phǒm', segs: [['phǒm', 5]], hz: 'ผม', en: 'I (male) / hair', tone: 5, trap: 'th-ph-not-f',
        choices: [{ py: 'phǒm', hz: 'ผม', en: 'I / hair (puffy ph)', t: 5 }, { py: 'fǒm', hz: '—', en: '(F trap!)', t: 5 }, { py: 'bpǒm', hz: 'ปม', en: 'knot (no-puff)', t: 1 }, { py: 'pôm', hz: '—', en: '(Falling)', t: 3 }],
        tip: 'phǒm (ผม): puffy "p" (never "f") + short o + Rising tone! Used every single day by male speakers.' }
    ],

    triplets: [
      { id: 'th-v-fan', speak: 'ฝัน', py: 'fǎn', segs: [['fǎn', 5]], hz: 'ฝัน', en: 'dream (short a)', tone: 5, trap: 'th-short-a',
        choices: [{ py: 'fǎn', hz: 'ฝัน', en: 'dream (short a)', t: 5 }, { py: 'fǎan', hz: 'ฝาน', en: 'slice (long aa)', t: 5 }, { py: 'fan', hz: 'ฟัน', en: 'tooth (Mid)', t: 1 }, { py: 'fâan', hz: 'ฟ่าน', en: '(Falling aa)', t: 3 }],
        tip: 'Short "a" snaps shut immediately (fǎn = dream); long "aa" holds twice as long (fǎan = slice)!' },
      { id: 'th-v-sip', speak: 'สิบ', py: 'sìp', segs: [['sìp', 2]], hz: 'สิบ', en: 'ten (short i)', tone: 2, trap: 'th-short-i',
        choices: [{ py: 'sìp', hz: 'สิบ', en: 'ten (short i)', t: 2 }, { py: 'sǐi', hz: 'สี', en: 'color (long ii)', t: 5 }, { py: 'sìi', hz: 'สี่', en: 'four (long ii)', t: 2 }, { py: 'sîp', hz: '—', en: '(Falling)', t: 3 }],
        tip: 'sìp (สิบ ten) clips short and ends on an unreleased -p; sǐi (color) and sìi (four) stretch long "ii".' },
      { id: 'th-v-sii', speak: 'สี่', py: 'sìi', segs: [['sìi', 2]], hz: 'สี่', en: 'four (long ii)', tone: 2, trap: 'th-long-ii',
        choices: [{ py: 'sìi', hz: 'สี่', en: 'four (long ii)', t: 2 }, { py: 'sìp', hz: 'สิบ', en: 'ten (short i)', t: 2 }, { py: 'sǐi', hz: 'สี', en: 'color (Rising)', t: 5 }, { py: 'sîi', hz: 'ซี่', en: 'rib (Falling)', t: 3 }],
        tip: 'Hold the "ee" vowel twice as long on a calm Low tone -> sìi (สี่ four).' },
      { id: 'th-v-khun', speak: 'ขุ่น', py: 'khùn', segs: [['khùn', 2]], hz: 'ขุ่น', en: 'cloudy (short u)', tone: 2, trap: 'th-short-u',
        choices: [{ py: 'khùn', hz: 'ขุ่น', en: 'cloudy (short u)', t: 2 }, { py: 'khûu', hz: 'คู่', en: 'pair (long uu)', t: 3 }, { py: 'khun', hz: 'คุณ', en: 'you (Mid)', t: 1 }, { py: 'khǔun', hz: '—', en: '(Rising uu)', t: 5 }],
        tip: 'Short u (khùn) cuts cleanly; long uu (khûu = pair) lingers on the "oo" sound.' },
      { id: 'th-v-khuu', speak: 'คู่', py: 'khûu', segs: [['khûu', 3]], hz: 'คู่', en: 'pair / couple (long uu)', tone: 3, trap: 'th-long-uu',
        choices: [{ py: 'khûu', hz: 'คู่', en: 'pair (long uu)', t: 3 }, { py: 'khùn', hz: 'ขุ่น', en: 'cloudy (short u)', t: 2 }, { py: 'khun', hz: 'คุณ', en: 'you (Mid)', t: 1 }, { py: 'khúu', hz: 'คู้', en: 'bent (High)', t: 4 }],
        tip: 'khûu (คู่ pair): puffy kh + stretched long "uu" + Falling tone.' },
      { id: 'th-v-khon', speak: 'คน', py: 'khon', segs: [['khon', 1]], hz: 'คน', en: 'person (short o)', tone: 1, trap: 'th-short-o',
        choices: [{ py: 'khon', hz: 'คน', en: 'person (short o)', t: 1 }, { py: 'khoon', hz: 'โคน', en: 'base (long oo)', t: 1 }, { py: 'khǒn', hz: 'ขน', en: 'fur (Rising)', t: 5 }, { py: 'khôn', hz: 'ข้น', en: 'thick (Falling)', t: 3 }],
        tip: 'khon (คน person) has a quick tucked short "o" (implied vowel in Thai script!) vs stretched khoon (โคน).' },
      { id: 'th-v-nueng', speak: 'หนึ่ง', py: 'nùeng', segs: [['nùeng', 2]], hz: 'หนึ่ง', en: 'one (short ue)', tone: 2, trap: 'th-ue',
        choices: [{ py: 'nùeng', hz: 'หนึ่ง', en: 'one (short ue)', t: 2 }, { py: 'mǔean', hz: 'เหมือน', en: 'same (long uea)', t: 5 }, { py: 'nûng', hz: 'นุ่ง', en: 'wear (short u)', t: 3 }, { py: 'nǎng', hz: 'หนัง', en: 'movie (short a)', t: 5 }],
        tip: 'Thai "ue" (อึ/อือ): smile wide while trying to say "oo"! nùeng (หนึ่ง one) keeps it short on a Low tone.' },
      { id: 'th-v-duem', speak: 'ดื่ม', py: 'dùem', segs: [['dùem', 2]], hz: 'ดื่ม', en: 'drink (long uee)', tone: 2, trap: 'th-ue',
        choices: [{ py: 'dùem', hz: 'ดื่ม', en: 'drink (long uee)', t: 2 }, { py: 'dùek', hz: 'ดึก', en: 'late night (short)', t: 2 }, { py: 'duu', hz: 'ดู', en: 'watch (long uu)', t: 1 }, { py: 'dii', hz: 'ดี', en: 'good (long ii)', t: 1 }],
        tip: 'dùem (ดื่ม drink): hold that unrounded smiling "uee" vowel long on a Low tone!' }
    ],

    finals: [
      { id: 'th-s-kokai', speak: 'ไก่', py: 'ก · kài (Mid class)', segs: [['ก', 1], ['kài', 2]], hz: 'ก · ไก่', en: 'Mid-class K (chicken)', tone: 2, trap: 'th-class-mid',
        choices: [{ py: 'ก (k / g · Mid)', hz: 'ไก่', en: 'no-puff K (chicken)', t: 1 }, { py: 'ข (kh · High)', hz: 'ไข่', en: 'puffy KH (egg)', t: 5 }, { py: 'ค (kh · Low)', hz: 'ควาย', en: 'puffy KH (buffalo)', t: 1 }, { py: 'ด (d · Mid)', hz: 'เด็ก', en: 'D (child)', t: 1 }],
        tip: 'ก (gor gai, chicken): beaks left with NO circle loop! Anchor Mid-class letter -> unaspirated k.' },
      { id: 'th-s-khokhai', speak: 'ไข่', py: 'ข · khài (High class)', segs: [['ข', 5], ['khài', 2]], hz: 'ข · ไข่', en: 'High-class KH (egg)', tone: 2, trap: 'th-class-high',
        choices: [{ py: 'ข (kh · High)', hz: 'ไข่', en: 'puffy KH (egg)', t: 5 }, { py: 'ก (k · Mid)', hz: 'ไก่', en: 'no-puff K (chicken)', t: 1 }, { py: 'ช (ch · Low)', hz: 'ช้าง', en: 'CH (elephant)', t: 1 }, { py: 'ส (s · High)', hz: 'เสือ', en: 'S (tiger)', t: 5 }],
        tip: 'ข (khor khai, egg): tiny loop at top-left, open cup shape. High-class letters naturally carry Rising tone on live syllables!' },
      { id: 'th-s-popla', speak: 'ปลา', py: 'ป · bplaa (Mid class)', segs: [['ป', 1], ['bplaa', 1]], hz: 'ป · ปลา', en: 'Mid-class BP (fish)', tone: 1, trap: 'th-class-mid',
        choices: [{ py: 'ป (bp · Mid)', hz: 'ปลา', en: 'tall tail BP (fish)', t: 1 }, { py: 'บ (b · Mid)', hz: 'ใบไม้', en: 'short B (leaf)', t: 1 }, { py: 'พ (ph · Low)', hz: 'พาน', en: 'W-shape PH', t: 1 }, { py: 'ฝ (f · High)', hz: 'ฝา', en: 'tall F (lid)', t: 5 }],
        tip: 'ป (bpor bplaa, fish) looks like บ (leaf) with a tall fishing-rod tail shooting up on the right!' },
      { id: 'th-s-honam', speak: 'หมา', py: 'ห · silent tone-shifter', segs: [['ห', 5], ['mǎa', 5]], hz: 'ห · หมา', en: 'Silent ห lifts Low -> High class', tone: 5, trap: 'th-honam',
        choices: [{ py: 'ห (silent High-shifter)', hz: 'หมา', en: 'makes ม (m) Rising!', t: 5 }, { py: 'ม (m · Low)', hz: 'มา', en: 'plain M (Mid)', t: 1 }, { py: 'น (n · Low)', hz: 'หนู', en: 'plain N', t: 1 }, { py: 'อ (silent carrier)', hz: 'อ่าง', en: 'vowel carrier', t: 1 }],
        tip: 'ห นำ (leading H): silent ห in front of ม/น/ง/ล borrows High-class tone rules — turning maa into Rising mǎa (dog)!' },
      { id: 'th-s-sara-e', speak: 'ทะเล', py: 'เ- · written BEFORE', segs: [['เ-', 1], ['thá-lee', 1]], hz: 'เ- · ทะเล', en: 'Long "ee" sits to the LEFT', tone: 1, trap: 'th-vowel-left',
        choices: [{ py: 'เ- (long ee, left)', hz: 'ทะเล', en: 'written BEFORE consonant', t: 1 }, { py: '-า (long aa, right)', hz: 'มา', en: 'written AFTER', t: 1 }, { py: '-ี (long ii, above)', hz: 'ดี', en: 'sits ABOVE', t: 1 }, { py: '-ู (long uu, below)', hz: 'ดู', en: 'sits BELOW', t: 1 }],
        tip: 'Thai vowels orbit the consonant! เ- stands on the LEFT even though you pronounce it AFTER the consonant (เล = lee).' },
      { id: 'th-s-sara-ii', speak: 'ดี', py: '-ี · written ABOVE', segs: [['-ี', 1], ['dii', 1]], hz: '-ี · ดี', en: 'Long "ii" hat above letter', tone: 1, trap: 'th-vowel-above',
        choices: [{ py: '-ี (long ii, above)', hz: 'ดี', en: 'hat + tick ABOVE (good)', t: 1 }, { py: '-ู (long uu, below)', hz: 'ดู', en: 'hook BELOW (watch)', t: 1 }, { py: 'ไ- (ai, left)', hz: 'ไป', en: 'tall wand LEFT (go)', t: 1 }, { py: '-า (long aa, right)', hz: 'ตา', en: 'cane RIGHT (eye)', t: 1 }],
        tip: '-ี (sara ii) sits directly on top of the consonant like a cap with a vertical tick: ด + ี = ดี (dii, good).' },
      { id: 'th-s-sara-ai', speak: 'ไป', py: 'ไ- · "ai" stands LEFT', segs: [['ไ-', 1], ['bpai', 1]], hz: 'ไ- · ไป', en: 'Tall lightning wand BEFORE', tone: 1, trap: 'th-vowel-left',
        choices: [{ py: 'ไ- (ai, tall left)', hz: 'ไป', en: 'before consonant (bpai)', t: 1 }, { py: 'เ- (ee, left)', hz: 'เท', en: 'short stick left', t: 1 }, { py: '-า (aa, right)', hz: 'ปา', en: 'cane after', t: 1 }, { py: '-ู (uu, below)', hz: 'ปู', en: 'crab (uu below)', t: 1 }],
        tip: 'ไ- (mai malai) towers to the LEFT of the consonant and sounds like "eye": ไ + ป = ไป (bpai = go)!' },
      { id: 'th-s-sara-uu', speak: 'ดู', py: '-ู · written BELOW', segs: [['-ู', 1], ['duu', 1]], hz: '-ู · ดู', en: 'Long "uu" hook underneath', tone: 1, trap: 'th-vowel-below',
        choices: [{ py: '-ู (long uu, below)', hz: 'ดู', en: 'sits UNDER consonant', t: 1 }, { py: '-ี (long ii, above)', hz: 'ดี', en: 'sits ABOVE', t: 1 }, { py: '-า (long aa, right)', hz: 'ตา', en: 'sits AFTER', t: 1 }, { py: 'ไ- (ai, left)', hz: 'ไป', en: 'sits BEFORE', t: 1 }],
        tip: '-ู (sara uu) hangs underneath the consonant like a little boot: ด + ู = ดู (duu = look/watch).' }
    ],

    forge: [
      { id: 'th-fg-maa4', speak: 'ม้า', py: 'máa', segs: [['máa', 4]], hz: 'ม้า', en: 'horse', tone: 4, trap: 'th-forge-tone',
        initial: 'm', final: 'aa', initOpts: ['m', 'kh', 'bp', 'ng'], finalOpts: ['aa', 'a', 'ai', 'ii'], toneOpts: [1, 2, 3, 4, 5],
        tip: 'm + long aa + High tone (4) = máa (ม้า horse).' },
      { id: 'th-fg-maa5', speak: 'หมา', py: 'mǎa', segs: [['mǎa', 5]], hz: 'หมา', en: 'dog', tone: 5, trap: 'th-forge-tone',
        initial: 'm', final: 'aa', initOpts: ['m', 'kh', 's', 'ph'], finalOpts: ['aa', 'a', 'ai', 'uu'], toneOpts: [1, 2, 3, 4, 5],
        tip: 'm + long aa + Rising tone (5) = mǎa (หมา dog).' },
      { id: 'th-fg-bpai1', speak: 'ไป', py: 'bpai', segs: [['bpai', 1]], hz: 'ไป', en: 'go', tone: 1, trap: 'th-bp-vs-ph',
        initial: 'bp', final: 'ai', initOpts: ['bp', 'ph', 'dt', 'k'], finalOpts: ['ai', 'aa', 'ii', 'ao'], toneOpts: [1, 2, 3, 4, 5],
        tip: 'bp (zero puff!) + ai + Mid tone (1) = bpai (ไป go).' },
      { id: 'th-fg-khai2', speak: 'ไข่', py: 'khài', segs: [['khài', 2]], hz: 'ไข่', en: 'egg', tone: 2, trap: 'th-k-vs-kh',
        initial: 'kh', final: 'ai', initOpts: ['kh', 'k', 'ph', 'th'], finalOpts: ['ai', 'aa', 'ao', 'ii'], toneOpts: [1, 2, 3, 4, 5],
        tip: 'kh (puffy!) + ai + Low tone (2) = khài (ไข่ egg).' },
      { id: 'th-fg-khaa3', speak: 'ข้าว', py: 'khâao', segs: [['khâao', 3]], hz: 'ข้าว', en: 'rice', tone: 3, trap: 'th-tone-fall',
        initial: 'kh', final: 'aao', initOpts: ['kh', 'k', 'th', 's'], finalOpts: ['aao', 'aa', 'ai', 'uu'], toneOpts: [1, 2, 3, 4, 5],
        tip: 'kh (puffy) + long aao + Falling tone (3) = khâao (ข้าว rice).' },
      { id: 'th-fg-dii1', speak: 'ดี', py: 'dii', segs: [['dii', 1]], hz: 'ดี', en: 'good', tone: 1, trap: 'th-long-ii',
        initial: 'd', final: 'ii', initOpts: ['d', 'dt', 'th', 'm'], finalOpts: ['ii', 'i', 'uu', 'aa'], toneOpts: [1, 2, 3, 4, 5],
        tip: 'd + long ii + Mid tone (1) = dii (ดี good).' },
      { id: 'th-fg-sii2', speak: 'สี่', py: 'sìi', segs: [['sìi', 2]], hz: 'สี่', en: 'four', tone: 2, trap: 'th-long-ii',
        initial: 's', final: 'ii', initOpts: ['s', 'th', 'kh', 'ng'], finalOpts: ['ii', 'i', 'ai', 'uu'], toneOpts: [1, 2, 3, 4, 5],
        tip: 's + long ii + Low tone (2) = sìi (สี่ four).' },
      { id: 'th-fg-thai1', speak: 'ไทย', py: 'thai', segs: [['thai', 1]], hz: 'ไทย', en: 'Thai', tone: 1, trap: 'th-th-not-eng',
        initial: 'th', final: 'ai', initOpts: ['th', 'dt', 'ph', 'kh'], finalOpts: ['ai', 'aa', 'ao', 'ii'], toneOpts: [1, 2, 3, 4, 5],
        tip: 'th (puffy T, never English th!) + ai + Mid tone (1) = thai (ไทย Thai).' }
    ],

    street: [
      { id: 'th-st-sawadee', speak: 'สวัสดี', py: 'sà-wàt-dii', segs: [['sà', 2], ['wàt', 2], ['dii', 1]], hz: 'สวัสดี', en: 'hello / goodbye', tone: 1, trap: 'th-street',
        choices: [{ py: 'sà-wàt-dii', hz: 'สวัสดี', en: 'hello', t: 1 }, { py: 'sá-wát-dìi', hz: '—', en: '(High + Low)', t: 4 }, { py: 'sà-wàt-di', hz: '—', en: '(short i)', t: 2 }, { py: 'chà-wàt-dii', hz: '—', en: '(ch mixup)', t: 1 }],
        tip: 'sà-wàt-dii (สวัสดี): two crisp Low syllables then a long warm Mid "dii" (add khráp / khâ!).' },
      { id: 'th-st-khopkhun', speak: 'ขอบคุณ', py: 'khàwp-khun', segs: [['khàwp', 2], ['khun', 1]], hz: 'ขอบคุณ', en: 'thank you', tone: 2, trap: 'th-k-vs-kh',
        choices: [{ py: 'khàwp-khun', hz: 'ขอบคุณ', en: 'thank you', t: 2 }, { py: 'kàwp-kun', hz: '—', en: '(no-puff k)', t: 2 }, { py: 'khâwp-khǔn', hz: '—', en: '(wrong tones)', t: 3 }, { py: 'khàwp-khuun', hz: '—', en: '(long uu)', t: 2 }],
        tip: 'khàwp-khun (ขอบคุณ): puffy kh on both syllables! Low khàwp + Mid short khun.' },
      { id: 'th-st-thaorai', speak: 'เท่าไร', py: 'thâo-rài', segs: [['thâo', 3], ['rài', 2]], hz: 'เท่าไร', en: 'how much?', tone: 3, trap: 'th-th-not-eng',
        choices: [{ py: 'thâo-rài', hz: 'เท่าไร', en: 'how much?', t: 3 }, { py: 'dtâo-rài', hz: '—', en: '(no-puff dt)', t: 3 }, { py: 'thao-rái', hz: '—', en: '(wrong tones)', t: 4 }, { py: 'sâo-rài', hz: '—', en: '(s mixup)', t: 3 }],
        tip: 'thâo-rài (เท่าไร): puffy T (never English th!) with Falling tone + Low rài. Market superpower!' },
      { id: 'th-st-maipenrai', speak: 'ไม่เป็นไร', py: 'mâi pen rai', segs: [['mâi', 3], ['pen', 1], ['rai', 1]], hz: 'ไม่เป็นไร', en: 'no problem / it’s okay', tone: 3, trap: 'th-tone-fall',
        choices: [{ py: 'mâi pen rai', hz: 'ไม่เป็นไร', en: 'no problem', t: 3 }, { py: 'mài phen rai', hz: '—', en: '(Low + puffy ph)', t: 2 }, { py: 'mǎi pen rài', hz: '—', en: '(Rising + Low)', t: 5 }, { py: 'mái pen rai', hz: '—', en: '(High)', t: 4 }],
        tip: 'mâi (Falling) + pen (unaspirated bp/p Mid) + rai (Mid). Thailand’s favorite chill phrase!' },
      { id: 'th-st-aroi', speak: 'อร่อยมาก', py: 'a-ròi mâak', segs: [['a', 2], ['ròi', 2], ['mâak', 3]], hz: 'อร่อยมาก', en: 'super delicious!', tone: 3, trap: 'th-street',
        choices: [{ py: 'a-ròi mâak', hz: 'อร่อยมาก', en: 'super delicious!', t: 3 }, { py: 'a-rôi màak', hz: '—', en: '(swapped tones)', t: 2 }, { py: 'a-ròi màk', hz: '—', en: '(short a)', t: 2 }, { py: 'a-lòi máak', hz: '—', en: '(High tone)', t: 4 }],
        tip: 'a-ròi (Low) + mâak (long aa + Falling tone = very). Street-food vendor instant smile!' },
      { id: 'th-st-maiphet', speak: 'ไม่เผ็ด', py: 'mâi phèt', segs: [['mâi', 3], ['phèt', 2]], hz: 'ไม่เผ็ด', en: 'not spicy', tone: 2, trap: 'th-ph-not-f',
        choices: [{ py: 'mâi phèt', hz: 'ไม่เผ็ด', en: 'not spicy (puffy ph)', t: 2 }, { py: 'mâi fèt', hz: '—', en: '(English F trap!)', t: 2 }, { py: 'mâi bpèt', hz: 'ไม่เป็ด', en: 'no duck! (bp)', t: 2 }, { py: 'mài phêt', hz: '—', en: '(wrong tones)', t: 3 }],
        tip: 'mâi phèt (ไม่เผ็ด): remember ph = puffy P! Saying bpèt means "duck" instead of "spicy"!' },
      { id: 'th-st-bpainai', speak: 'ไปไหน', py: 'bpai nǎi', segs: [['bpai', 1], ['nǎi', 5]], hz: 'ไปไหน', en: 'where are you going?', tone: 5, trap: 'th-bp-vs-ph',
        choices: [{ py: 'bpai nǎi', hz: 'ไปไหน', en: 'where going?', t: 5 }, { py: 'phai nài', hz: '—', en: '(puffy ph + Low)', t: 2 }, { py: 'bpai nâi', hz: '—', en: '(Falling)', t: 3 }, { py: 'bai nái', hz: '—', en: '(b + High)', t: 4 }],
        tip: 'bpai (zero-puff bp, Mid) + nǎi (Rising with silent ห นำ in ไหน!). Friendly Bangkok greeting.' },
      { id: 'th-st-chuay', speak: 'ช่วยด้วย', py: 'chûay dûay', segs: [['chûay', 3], ['dûay', 3]], hz: 'ช่วยด้วย', en: 'help me!', tone: 3, trap: 'th-tone-fall',
        choices: [{ py: 'chûay dûay', hz: 'ช่วยด้วย', en: 'help me!', t: 3 }, { py: 'chǔay dǔay', hz: '—', en: '(Rising)', t: 5 }, { py: 'chuay duay', hz: '—', en: '(Mid)', t: 1 }, { py: 'jûay dtûay', hz: '—', en: '(j/dt mixup)', t: 3 }],
        tip: 'chûay dûay (ช่วยด้วย): double urgent Falling tones — rhythmic and unmistakable!' }
    ]
  };

  const SOUNDBOARD = {
    tones: TONES,
    traps: [
      { sym: 'ph', speak: 'เผ็ด', ex: 'phèt (เผ็ด spicy)', trick: 'NEVER "f"! Aspirated P with a crisp puff of air (like "pie").' },
      { sym: 'th', speak: 'ไทย', ex: 'thai (ไทย Thai)', trick: 'NEVER English "th"! Aspirated T with air puff (like "top").' },
      { sym: 'bp / p', speak: 'ไป', ex: 'bpai (ไป go)', trick: 'Unaspirated P (ป) — zero air puff, between b and p ("spin").' },
      { sym: 'dt / t', speak: 'ตา', ex: 'dtaa (ตา eye)', trick: 'Unaspirated T (ต) — zero air puff, between d and t ("stop").' },
      { sym: 'k vs kh', speak: 'ไก่', ex: 'kài (chicken) / khài (egg)', trick: 'ก (k) = zero puff; ข/ค (kh) = breathy puff of air.' },
      { sym: 'ng-', speak: 'เงิน', ex: 'ngoen (เงิน money)', trick: 'Say "sing", then start the syllable directly on "ng".' }
    ],
    rules: [
      { sym: 'a vs aa', speak: 'ฝัน', ex: 'fǎn (dream) / fǎan (slice)', trick: 'Double vowels hold 2x longer — length changes the word!' },
      { sym: 'i vs ii', speak: 'สิบ', ex: 'sìp (ten) / sìi (four)', trick: 'Short i snaps shut; long ii (-ี above) stretches clearly.' },
      { sym: 'ue / uee', speak: 'หนึ่ง', ex: 'nùeng (one) / dùem (drink)', trick: 'Smile wide while saying "oo" — unique Thai unrounded vowel.' },
      { sym: 'Mid: ก จ ด ต บ ป อ', speak: 'ไก่', ex: 'kài, bpai, dii', trick: 'Mid-class consonants can take all 5 tones predictably.' },
      { sym: 'ห นำ (silent ห)', speak: 'หมา', ex: 'หมา (mǎa dog)', trick: 'Silent ห lifts Low consonants (ม/น/ล/ง) to High-class tones.' },
      { sym: 'เ- / ไ- / -ี / -ู', speak: 'ไป', ex: 'ไป (left), ดี (top), ดู (bottom)', trick: 'Thai vowels sit left, right, above, or below the consonant.' }
    ]
  };

  const TH_TONE_VOWELS = {
    a: ['a', 'a', 'à', 'â', 'á', 'ǎ'],
    i: ['i', 'i', 'ì', 'î', 'í', 'ǐ'],
    u: ['u', 'u', 'ù', 'û', 'ú', 'ǔ'],
    o: ['o', 'o', 'ò', 'ô', 'ó', 'ǒ'],
    e: ['e', 'e', 'è', 'ê', 'é', 'ě']
  };
  function composeThai(initial, final, tone) {
    const raw = (initial || '') + (final || '');
    if (!tone || tone === 1) return raw;
    for (let i = 0; i < raw.length; i++) {
      const ch = raw[i];
      if (TH_TONE_VOWELS[ch]) {
        return raw.slice(0, i) + TH_TONE_VOWELS[ch][tone] + raw.slice(i + 1);
      }
    }
    return raw;
  }

  root.PINYIN_PACKS = root.PINYIN_PACKS || {};
  root.PINYIN_PACKS['th-TH'] = {
    lang: 'th-TH',
    speechLang: 'th-TH',
    brandTitle: 'Thai Signal',
    brandSub: 'Bangkok Night Booth · Thai Phonetics & Script',
    switchLabel: 'ไทย Thai',
    scriptToggleLabel: 'อักษรไทย',
    scriptName: 'Thai Script',
    storageSuffix: ':th-TH',
    tones: TONES,
    waves: WAVES,
    items: ITEMS,
    soundboard: SOUNDBOARD,
    composeSyllable: composeThai
  };
})(window);

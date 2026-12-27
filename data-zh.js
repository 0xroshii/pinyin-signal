// Pinyin Signal — Mandarin (zh-CN) 6-Wave Curriculum & Soundboard Data
// Tailored for learners who know ~150-200 spoken Mandarin words and are learning Pinyin + 4 tones from scratch.
(function (root) {
  const TONES = [
    { id: 1, name: '1st Tone · High Flat', short: 'T1 High', mark: 'ā', contour: '55', exPy: 'mā', exHz: '妈', exEn: 'mom', speak: '妈', cue: 'High, steady, flat pitch — like singing a held high note.' },
    { id: 2, name: '2nd Tone · Rising', short: 'T2 Rise', mark: 'á', contour: '35', exPy: 'má', exHz: '麻', exEn: 'hemp / numb', speak: '麻', cue: 'Climbs straight up — like asking "huh?" or "what?" in English.' },
    { id: 3, name: '3rd Tone · Low Dip', short: 'T3 Dip', mark: 'ǎ', contour: '214', exPy: 'mǎ', exHz: '马', exEn: 'horse', speak: '马', cue: 'Drops low and stays deep/creaky (only scoops up at the end when solo).' },
    { id: 4, name: '4th Tone · Sharp Fall', short: 'T4 Fall', mark: 'à', contour: '51', exPy: 'mà', exHz: '骂', exEn: 'scold', speak: '骂', cue: 'Starts high and chops straight down — like a firm "No!" or "Stop!".' },
    { id: 5, name: 'Neutral · Light Tap', short: 'T5 Light', mark: 'a', contour: '0', exPy: 'ma', exHz: '吗', exEn: '(question)', speak: '妈妈', cue: 'Short, unstressed, light syllable with no tone mark — rides off the tone before it.' }
  ];

  const WAVES = [
    { id: 'tones', num: 1, short: 'W1 Tones', title: '4 Tones + Neutral', mode: 'choice', desc: 'Hear familiar words and lock onto the pitch contour & tone mark.', badge: 'PITCH' },
    { id: 'liars', num: 2, short: 'W2 Liars', title: '6 English-Liar Letters', mode: 'choice', desc: 'Unmask q, x, c, z, zh, j — the Pinyin letters that fool English eyes.', badge: 'TRAPS' },
    { id: 'triplets', num: 3, short: 'W3 Triplets', title: 'Confusable Triplets', mode: 'choice', desc: 'Split j/q/x vs zh/ch/sh/r vs z/c/s by ear and tongue position.', badge: 'EAR' },
    { id: 'finals', num: 4, short: 'W4 Finals', title: 'Tricky Finals & Rules', mode: 'choice', desc: 'Master ü vs u, ju/qu/xu/yu dot-drop, -n vs -ng, iu/ui/un, e vs er.', badge: 'RULES' },
    { id: 'forge', num: 5, short: 'W5 Forge', title: 'Syllable Forge', mode: 'forge', desc: 'Hear a spoken Mandarin syllable and forge Initial + Final + Tone.', badge: 'BUILD' },
    { id: 'street', num: 6, short: 'W6 Street', title: 'Street & Show Words', mode: 'choice', desc: 'Decode real daily Mandarin & drama phrases at street speed.', badge: 'LIVE' }
  ];

  const ITEMS = {
    tones: [
      { id: 'zh-t-ma1', speak: '妈', py: 'mā', segs: [['mā', 1]], hz: '妈', en: 'mom', tone: 1, trap: 'tone-1',
        choices: [{ py: 'mā', hz: '妈', en: 'mom', t: 1 }, { py: 'má', hz: '麻', en: 'numb', t: 2 }, { py: 'mǎ', hz: '马', en: 'horse', t: 3 }, { py: 'mà', hz: '骂', en: 'scold', t: 4 }],
        tip: 'mā (1st tone): hold it high and completely flat like a steady beep.' },
      { id: 'zh-t-ma3', speak: '马', py: 'mǎ', segs: [['mǎ', 3]], hz: '马', en: 'horse', tone: 3, trap: 'tone-3',
        choices: [{ py: 'mā', hz: '妈', en: 'mom', t: 1 }, { py: 'má', hz: '麻', en: 'numb', t: 2 }, { py: 'mǎ', hz: '马', en: 'horse', t: 3 }, { py: 'mà', hz: '骂', en: 'scold', t: 4 }],
        tip: 'mǎ (3rd tone): sink low into your throat before scooping gently back up.' },
      { id: 'zh-t-ma4', speak: '骂', py: 'mà', segs: [['mà', 4]], hz: '骂', en: 'scold', tone: 4, trap: 'tone-4',
        choices: [{ py: 'mā', hz: '妈', en: 'mom', t: 1 }, { py: 'má', hz: '麻', en: 'numb', t: 2 }, { py: 'mǎ', hz: '马', en: 'horse', t: 3 }, { py: 'mà', hz: '骂', en: 'scold', t: 4 }],
        tip: 'mà (4th tone): sharp karate-chop drop from high to low.' },
      { id: 'zh-t-ma2', speak: '麻', py: 'má', segs: [['má', 2]], hz: '麻', en: 'numb / spicy-tingle', tone: 2, trap: 'tone-2',
        choices: [{ py: 'mā', hz: '妈', en: 'mom', t: 1 }, { py: 'má', hz: '麻', en: 'numb', t: 2 }, { py: 'mǎ', hz: '马', en: 'horse', t: 3 }, { py: 'mà', hz: '骂', en: 'scold', t: 4 }],
        tip: 'má (2nd tone): rises smoothly like asking "huh?" — think málà hotpot!' },
      { id: 'zh-t-ba1', speak: '八', py: 'bā', segs: [['bā', 1]], hz: '八', en: 'eight', tone: 1, trap: 'tone-1',
        choices: [{ py: 'bā', hz: '八', en: 'eight', t: 1 }, { py: 'bá', hz: '拔', en: 'pull out', t: 2 }, { py: 'bǎ', hz: '把', en: 'hold', t: 3 }, { py: 'bà', hz: '爸', en: 'dad', t: 4 }],
        tip: 'bā (1st tone): flat and bright high line — bā = eight.' },
      { id: 'zh-t-ba4', speak: '爸爸', py: 'bàba', segs: [['bà', 4], ['ba', 5]], hz: '爸爸', en: 'dad', tone: 4, trap: 'neutral-tone',
        choices: [{ py: 'bàba', hz: '爸爸', en: 'dad (4 + neutral)', t: 4 }, { py: 'bāba', hz: '八八', en: '(1 + neutral)', t: 1 }, { py: 'bǎba', hz: '把把', en: '(3 + neutral)', t: 3 }, { py: 'bàbà', hz: '爸爸', en: '(4 + 4)', t: 4 }],
        tip: 'bàba: sharp 4th tone drop on bà, then a super light neutral tap on ba (no mark).' },
      { id: 'zh-t-hao3', speak: '好', py: 'hǎo', segs: [['hǎo', 3]], hz: '好', en: 'good', tone: 3, trap: 'tone-3',
        choices: [{ py: 'hāo', hz: '蒿', en: 'mugwort', t: 1 }, { py: 'háo', hz: '豪', en: 'bold', t: 2 }, { py: 'hǎo', hz: '好', en: 'good', t: 3 }, { py: 'hào', hz: '号', en: 'number', t: 4 }],
        tip: 'hǎo (3rd tone): deep low dip — the iconic "good" in nǐ hǎo.' },
      { id: 'zh-t-mai3', speak: '买', py: 'mǎi', segs: [['mǎi', 3]], hz: '买', en: 'buy', tone: 3, trap: 'mai-pair',
        choices: [{ py: 'māi', hz: '—', en: '(1st)', t: 1 }, { py: 'mái', hz: '埋', en: 'bury', t: 2 }, { py: 'mǎi', hz: '买', en: 'buy', t: 3 }, { py: 'mài', hz: '卖', en: 'sell', t: 4 }],
        tip: 'mǎi (buy) dips low in 3rd tone; mài (sell) drops sharply in 4th tone!' },
      { id: 'zh-t-mai4', speak: '卖', py: 'mài', segs: [['mài', 4]], hz: '卖', en: 'sell', tone: 4, trap: 'mai-pair',
        choices: [{ py: 'māi', hz: '—', en: '(1st)', t: 1 }, { py: 'mái', hz: '埋', en: 'bury', t: 2 }, { py: 'mǎi', hz: '买', en: 'buy', t: 3 }, { py: 'mài', hz: '卖', en: 'sell', t: 4 }],
        tip: 'mài (sell) slams down fast in 4th tone — opposite of low dipping mǎi (buy).' },
      { id: 'zh-t-mama', speak: '妈妈', py: 'māma', segs: [['mā', 1], ['ma', 5]], hz: '妈妈', en: 'mom', tone: 5, trap: 'neutral-tone',
        choices: [{ py: 'māma', hz: '妈妈', en: 'mom (1 + neutral)', t: 1 }, { py: 'māmā', hz: '妈妈', en: '(1 + 1)', t: 1 }, { py: 'mǎma', hz: '马吗', en: '(3 + neutral)', t: 3 }, { py: 'màma', hz: '骂吗', en: '(4 + neutral)', t: 4 }],
        tip: 'māma: high flat mā followed by an unmarked light neutral ma.' }
    ],

    liars: [
      { id: 'zh-l-q', speak: '七', py: 'qī', segs: [['qī', 1]], hz: '七', en: 'seven', tone: 1, trap: 'liar-q',
        choices: [{ py: 'qī', hz: '七', en: 'seven (q = smile ch)', t: 1 }, { py: 'kī', hz: '—', en: '(English guess)', t: 1 }, { py: 'chī', hz: '吃', en: 'eat (curled ch)', t: 1 }, { py: 'xī', hz: '西', en: 'west (smile sh)', t: 1 }],
        tip: 'Q lies! Never "kw". Stretch lips into a wide smile and puff a bright "ch" as in "cheese" -> qī.' },
      { id: 'zh-l-x', speak: '西', py: 'xī', segs: [['xī', 1]], hz: '西', en: 'west', tone: 1, trap: 'liar-x',
        choices: [{ py: 'xī', hz: '西', en: 'west (x = smile sh)', t: 1 }, { py: 'zī', hz: '资', en: 'resource', t: 1 }, { py: 'shī', hz: '师', en: 'teacher (curled sh)', t: 1 }, { py: 'qī', hz: '七', en: 'seven (smile ch)', t: 1 }],
        tip: 'X lies! Never "ks" or "z". Tuck tongue tip behind lower teeth, smile, and hiss a soft "sh" as in "sheep".' },
      { id: 'zh-l-c', speak: '菜', py: 'cài', segs: [['cài', 4]], hz: '菜', en: 'dish / veggie', tone: 4, trap: 'liar-c',
        choices: [{ py: 'cài', hz: '菜', en: 'dish (c = puffy ts)', t: 4 }, { py: 'kài', hz: '—', en: '(English guess)', t: 4 }, { py: 'sài', hz: '赛', en: 'match', t: 4 }, { py: 'zài', hz: '在', en: 'at (soft dz)', t: 4 }],
        tip: 'C lies! Never "k" or "s". Say the "ts" in "cats" with a sharp burst of air -> cài.' },
      { id: 'zh-l-z', speak: '在', py: 'zài', segs: [['zài', 4]], hz: '在', en: 'at / in', tone: 4, trap: 'liar-z',
        choices: [{ py: 'zài', hz: '在', en: 'at (z = crisp dz)', t: 4 }, { py: 'cài', hz: '菜', en: 'dish (puffy ts)', t: 4 }, { py: 'zhài', hz: '债', en: 'debt (curled j)', t: 4 }, { py: 'sài', hz: '赛', en: 'race', t: 4 }],
        tip: 'Z lies! Not a buzzing bee "z". Say crisp "dz" like the end of "kids" with zero air puff -> zài.' },
      { id: 'zh-l-zh', speak: '这', py: 'zhè', segs: [['zhè', 4]], hz: '这', en: 'this', tone: 4, trap: 'liar-zh',
        choices: [{ py: 'zhè', hz: '这', en: 'this (zh = curled j)', t: 4 }, { py: 'jè', hz: '—', en: '(invalid)', t: 4 }, { py: 'zè', hz: '仄', en: 'oblique (dz)', t: 4 }, { py: 'chè', hz: '撤', en: 'withdraw (puffy ch)', t: 4 }],
        tip: 'ZH lies! Curl your tongue tip back toward the roof and say "j" as in "jam" + throat "uh" -> zhè.' },
      { id: 'zh-l-j', speak: '家', py: 'jiā', segs: [['jiā', 1]], hz: '家', en: 'home / family', tone: 1, trap: 'liar-j',
        choices: [{ py: 'jiā', hz: '家', en: 'home (j = smile j)', t: 1 }, { py: 'zhā', hz: '扎', en: 'prick (curled)', t: 1 }, { py: 'qiā', hz: '掐', en: 'pinch (puffy ch)', t: 1 }, { py: 'xiā', hz: '虾', en: 'shrimp (smile sh)', t: 1 }],
        tip: 'J is lighter than English "j": tongue tip down behind bottom teeth, wide smile -> "jee-ah" (jiā).' },
      { id: 'zh-l-qian', speak: '钱', py: 'qián', segs: [['qián', 2]], hz: '钱', en: 'money', tone: 2, trap: 'liar-q',
        choices: [{ py: 'qián', hz: '钱', en: 'money (q = smile ch)', t: 2 }, { py: 'chán', hz: '茶', en: '(curled ch)', t: 2 }, { py: 'xián', hz: '咸', en: 'salty (smile sh)', t: 2 }, { py: 'jián', hz: '—', en: '(no puff j)', t: 2 }],
        tip: 'qián (money): Q = smiling puffy "ch", rising 2nd tone -> sounds like "chyen?".' },
      { id: 'zh-l-zou', speak: '走', py: 'zǒu', segs: [['zǒu', 3]], hz: '走', en: 'walk / go', tone: 3, trap: 'liar-z',
        choices: [{ py: 'zǒu', hz: '走', en: 'walk (z = dz)', t: 3 }, { py: 'cǒu', hz: '—', en: '(puffy ts)', t: 3 }, { py: 'zhǒu', hz: '肘', en: 'elbow (curled)', t: 3 }, { py: 'sǒu', hz: '叟', en: 'old man', t: 3 }],
        tip: 'zǒu (walk): crisp unaspirated "dz" + "oh" with a low 3rd-tone dip.' },
      { id: 'zh-l-xiao', speak: '小', py: 'xiǎo', segs: [['xiǎo', 3]], hz: '小', en: 'small', tone: 3, trap: 'liar-x',
        choices: [{ py: 'xiǎo', hz: '小', en: 'small (x = smile sh)', t: 3 }, { py: 'shǎo', hz: '少', en: 'few (curled sh)', t: 3 }, { py: 'qiǎo', hz: '巧', en: 'clever (smile ch)', t: 3 }, { py: 'jiǎo', hz: '脚', en: 'foot (smile j)', t: 3 }],
        tip: 'xiǎo (small): X = smiling soft "sh" + "yow". Compare with curled shǎo (few)!' }
    ],

    triplets: [
      { id: 'zh-tr-chi', speak: '吃', py: 'chī', segs: [['chī', 1]], hz: '吃', en: 'eat', tone: 1, trap: 'retroflex',
        choices: [{ py: 'chī', hz: '吃', en: 'eat (curled ch)', t: 1 }, { py: 'qī', hz: '七', en: 'seven (smile ch)', t: 1 }, { py: 'zhī', hz: '知', en: 'know (curled j)', t: 1 }, { py: 'shī', hz: '师', en: 'teacher (curled sh)', t: 1 }],
        tip: 'chī vs qī: chī curls the tongue back (heavy, dark "chr"); qī smiles flat and bright ("chee").' },
      { id: 'zh-tr-zhao', speak: '找', py: 'zhǎo', segs: [['zhǎo', 3]], hz: '找', en: 'look for', tone: 3, trap: 'zh-vs-z',
        choices: [{ py: 'zhǎo', hz: '找', en: 'look for (curled)', t: 3 }, { py: 'zǎo', hz: '早', en: 'morning (flat dz)', t: 3 }, { py: 'chǎo', hz: '炒', en: 'stir-fry (puffy)', t: 3 }, { py: 'shǎo', hz: '少', en: 'few (curled sh)', t: 3 }],
        tip: 'zhǎo curls the tongue back ("jow"); zǎo keeps the tongue flat behind teeth ("dzow").' },
      { id: 'zh-tr-zao', speak: '早', py: 'zǎo', segs: [['zǎo', 3]], hz: '早', en: 'early / morning', tone: 3, trap: 'zh-vs-z',
        choices: [{ py: 'zǎo', hz: '早', en: 'morning (flat dz)', t: 3 }, { py: 'zhǎo', hz: '找', en: 'look for (curled)', t: 3 }, { py: 'cǎo', hz: '草', en: 'grass (puffy ts)', t: 3 }, { py: 'sǎo', hz: '扫', en: 'sweep (flat s)', t: 3 }],
        tip: 'zǎo (morning): flat tongue tip touching behind upper teeth -> crisp "dzow", no puff.' },
      { id: 'zh-tr-shi', speak: '十', py: 'shí', segs: [['shí', 2]], hz: '十', en: 'ten', tone: 2, trap: 'retroflex',
        choices: [{ py: 'shí', hz: '十', en: 'ten (curled sh)', t: 2 }, { py: 'xí', hz: '习', en: 'practice (smile sh)', t: 2 }, { py: 'sì', hz: '四', en: 'four (flat s)', t: 4 }, { py: 'chí', hz: '迟', en: 'late (curled ch)', t: 2 }],
        tip: 'shí (ten): curled tongue "sh" + rising 2nd tone. Classic tongue-twister contrast with sì (four)!' },
      { id: 'zh-tr-si', speak: '四', py: 'sì', segs: [['sì', 4]], hz: '四', en: 'four', tone: 4, trap: 'zcs',
        choices: [{ py: 'sì', hz: '四', en: 'four (flat s)', t: 4 }, { py: 'shì', hz: '是', en: 'is/yes (curled sh)', t: 4 }, { py: 'cì', hz: '次', en: 'time (puffy ts)', t: 4 }, { py: 'zì', hz: '字', en: 'character (dz)', t: 4 }],
        tip: 'sì (four): clean flat "s" with teeth close together — compare with curled shì (is/yes).' },
      { id: 'zh-tr-ren', speak: '人', py: 'rén', segs: [['rén', 2]], hz: '人', en: 'person', tone: 2, trap: 'retroflex-r',
        choices: [{ py: 'rén', hz: '人', en: 'person (curled r)', t: 2 }, { py: 'shén', hz: '神', en: 'spirit (curled sh)', t: 2 }, { py: 'zhēn', hz: '真', en: 'real (curled j)', t: 1 }, { py: 'lén', hz: '—', en: '(L sound)', t: 2 }],
        tip: 'Mandarin R (rén): curl tongue back just like zh/ch/sh, but buzz softly without touching the roof.' },
      { id: 'zh-tr-jiu', speak: '九', py: 'jiǔ', segs: [['jiǔ', 3]], hz: '九', en: 'nine', tone: 3, trap: 'jqx',
        choices: [{ py: 'jiǔ', hz: '九', en: 'nine (smile j)', t: 3 }, { py: 'qiú', hz: '球', en: 'ball (puffy smile ch)', t: 2 }, { py: 'xiū', hz: '休', en: 'rest (smile sh)', t: 1 }, { py: 'zhǒu', hz: '肘', en: 'elbow (curled)', t: 3 }],
        tip: 'j/q/x all share the exact same smiling tongue position — j has NO puff, q has BIG puff, x is smooth air.' },
      { id: 'zh-tr-chao', speak: '炒', py: 'chǎo', segs: [['chǎo', 3]], hz: '炒', en: 'stir-fry', tone: 3, trap: 'retroflex',
        choices: [{ py: 'chǎo', hz: '炒', en: 'stir-fry (curled ch)', t: 3 }, { py: 'cǎo', hz: '草', en: 'grass (flat ts)', t: 3 }, { py: 'zhǎo', hz: '找', en: 'look for (no puff)', t: 3 }, { py: 'qiǎo', hz: '巧', en: 'clever (smile ch)', t: 3 }],
        tip: 'chǎo (stir-fry): curled tongue + strong burst of air! Think chǎofàn (fried rice).' }
    ],

    finals: [
      { id: 'zh-f-lv', speak: '绿', py: 'lǜ', segs: [['lǜ', 4]], hz: '绿', en: 'green', tone: 4, trap: 'u-umlaut',
        choices: [{ py: 'lǜ', hz: '绿', en: 'green (ü)', t: 4 }, { py: 'lù', hz: '路', en: 'road (u)', t: 4 }, { py: 'lì', hz: '力', en: 'power (i)', t: 4 }, { py: 'liù', hz: '六', en: 'six (iu)', t: 4 }],
        tip: 'ü vs u: say "ee" while puckering your lips tight like kissing/whistling -> lǜ (green) vs lù (road)!' },
      { id: 'zh-f-qu', speak: '去', py: 'qù', segs: [['qù', 4]], hz: '去', en: 'go', tone: 4, trap: 'jqxy-dotdrop',
        choices: [{ py: 'qù', hz: '去', en: 'go (hidden ü!)', t: 4 }, { py: 'chù', hz: '处', en: 'place (real u)', t: 4 }, { py: 'qì', hz: '气', en: 'air (i)', t: 4 }, { py: 'xù', hz: '续', en: 'continue (hidden ü)', t: 4 }],
        tip: 'DOT-DROP RULE: After j, q, x, y, Pinyin drops the two dots on ü — qù is ALWAYS pronounced "chü", never "choo"!' },
      { id: 'zh-f-yu', speak: '鱼', py: 'yú', segs: [['yú', 2]], hz: '鱼', en: 'fish', tone: 2, trap: 'jqxy-dotdrop',
        choices: [{ py: 'yú', hz: '鱼', en: 'fish (hidden ü!)', t: 2 }, { py: 'wú', hz: '无', en: 'none (real u)', t: 2 }, { py: 'yí', hz: '移', en: 'move (i)', t: 2 }, { py: 'rú', hz: '如', en: 'if (real u)', t: 2 }],
        tip: 'yú (fish): yu drops the dots too! Keep lips tightly rounded on "ee" -> rising 2nd tone.' },
      { id: 'zh-f-feng', speak: '风', py: 'fēng', segs: [['fēng', 1]], hz: '风', en: 'wind', tone: 1, trap: 'n-vs-ng',
        choices: [{ py: 'fēng', hz: '风', en: 'wind (-ng back)', t: 1 }, { py: 'fēn', hz: '分', en: 'minute (-n front)', t: 1 }, { py: 'fāng', hz: '方', en: 'direction (-ang)', t: 1 }, { py: 'fǒu', hz: '否', en: 'no (-ou)', t: 3 }],
        tip: '-ng vs -n: fēng resonates deep in the back of the throat (like "song"); fēn taps tongue tip behind top teeth.' },
      { id: 'zh-f-fen', speak: '分', py: 'fēn', segs: [['fēn', 1]], hz: '分', en: 'minute / point', tone: 1, trap: 'n-vs-ng',
        choices: [{ py: 'fēn', hz: '分', en: 'minute (-n front)', t: 1 }, { py: 'fēng', hz: '风', en: 'wind (-ng back)', t: 1 }, { py: 'fān', hz: '翻', en: 'flip (-an)', t: 1 }, { py: 'fēi', hz: '飞', en: 'fly (-ei)', t: 1 }],
        tip: 'fēn ends with a crisp front-tongue N — no hollow back-throat "ng" echo.' },
      { id: 'zh-f-dui', speak: '对', py: 'duì', segs: [['duì', 4]], hz: '对', en: 'correct / right', tone: 4, trap: 'ui-shortcut',
        choices: [{ py: 'duì', hz: '对', en: 'correct (u-e-i)', t: 4 }, { py: 'dù', hz: '度', en: 'degree (u)', t: 4 }, { py: 'diū', hz: '丢', en: 'lose (i-o-u)', t: 1 }, { py: 'dùn', hz: '顿', en: 'meal (u-e-n)', t: 4 }],
        tip: 'UI SHORTCUT: "ui" hides an "e" inside -> pronounce u-e-i like "dway" (duì = correct!).' },
      { id: 'zh-f-liu', speak: '六', py: 'liù', segs: [['liù', 4]], hz: '六', en: 'six', tone: 4, trap: 'iu-shortcut',
        choices: [{ py: 'liù', hz: '六', en: 'six (i-o-u)', t: 4 }, { py: 'lù', hz: '路', en: 'road (u)', t: 4 }, { py: 'lǜ', hz: '绿', en: 'green (ü)', t: 4 }, { py: 'liú', hz: '留', en: 'stay (2nd)', t: 2 }],
        tip: 'IU SHORTCUT: "iu" hides an "o" inside -> pronounce i-o-u like "lyoh" (liù = six!).' },
      { id: 'zh-f-he', speak: '喝', py: 'hē', segs: [['hē', 1]], hz: '喝', en: 'drink', tone: 1, trap: 'e-vs-er',
        choices: [{ py: 'hē', hz: '喝', en: 'drink (throat uh)', t: 1 }, { py: 'èr', hz: '二', en: 'two (curled er)', t: 4 }, { py: 'hēi', hz: '黑', en: 'black (hey)', t: 1 }, { py: 'huō', hz: '豁', en: 'split (uo)', t: 1 }],
        tip: 'Standalone Pinyin E is NEVER "ee"! Relax your jaw and say a deep throat "uh" -> hē (drink).' },
      { id: 'zh-f-er', speak: '二', py: 'èr', segs: [['èr', 4]], hz: '二', en: 'two', tone: 4, trap: 'e-vs-er',
        choices: [{ py: 'èr', hz: '二', en: 'two (curled er)', t: 4 }, { py: 'è', hz: '饿', en: 'hungry (throat uh)', t: 4 }, { py: 'ér', hz: '儿', en: 'child (2nd)', t: 2 }, { py: 'ěr', hz: '耳', en: 'ear (3rd)', t: 3 }],
        tip: 'èr (two): sounds like English "are" with the tongue curled back + sharp 4th-tone fall.' }
    ],

    forge: [
      { id: 'zh-fg-qi1', speak: '七', py: 'qī', segs: [['qī', 1]], hz: '七', en: 'seven', tone: 1, trap: 'forge-q',
        initial: 'q', final: 'i', initOpts: ['q', 'x', 'ch', 'j'], finalOpts: ['i', 'u', 'ai', 'ao'], toneOpts: [1, 2, 3, 4],
        tip: 'q (smiling puffy ch) + i (ee) + 1st tone (high flat) = qī (seven).' },
      { id: 'zh-fg-cai4', speak: '菜', py: 'cài', segs: [['cài', 4]], hz: '菜', en: 'dish / veggie', tone: 4, trap: 'forge-c',
        initial: 'c', final: 'ai', initOpts: ['c', 'z', 's', 'ch'], finalOpts: ['ai', 'ao', 'an', 'a'], toneOpts: [1, 2, 3, 4],
        tip: 'c (puffy ts) + ai (eye) + 4th tone (sharp drop) = cài (dish).' },
      { id: 'zh-fg-zhao3', speak: '找', py: 'zhǎo', segs: [['zhǎo', 3]], hz: '找', en: 'look for', tone: 3, trap: 'forge-zh',
        initial: 'zh', final: 'ao', initOpts: ['zh', 'z', 'ch', 'j'], finalOpts: ['ao', 'ai', 'ou', 'an'], toneOpts: [1, 2, 3, 4],
        tip: 'zh (curled j) + ao (ow) + 3rd tone (low dip) = zhǎo (look for).' },
      { id: 'zh-fg-qu4', speak: '去', py: 'qù', segs: [['qù', 4]], hz: '去', en: 'go', tone: 4, trap: 'forge-qu',
        initial: 'q', final: 'u', initOpts: ['q', 'x', 'ch', 'j'], finalOpts: ['u', 'i', 'iu', 'ui'], toneOpts: [1, 2, 3, 4],
        tip: 'q + u (secretly ü after j/q/x!) + 4th tone (drop) = qù (go).' },
      { id: 'zh-fg-xie4', speak: '谢', py: 'xiè', segs: [['xiè', 4]], hz: '谢', en: 'thank', tone: 4, trap: 'forge-x',
        initial: 'x', final: 'ie', initOpts: ['x', 'sh', 'q', 's'], finalOpts: ['ie', 'i', 'ia', 'iu'], toneOpts: [1, 2, 3, 4],
        tip: 'x (smiling sh) + ie (yeh) + 4th tone (sharp drop) = xiè (thank).' },
      { id: 'zh-fg-dui4', speak: '对', py: 'duì', segs: [['duì', 4]], hz: '对', en: 'correct', tone: 4, trap: 'forge-ui',
        initial: 'd', final: 'ui', initOpts: ['d', 't', 'z', 'zh'], finalOpts: ['ui', 'iu', 'u', 'ei'], toneOpts: [1, 2, 3, 4],
        tip: 'd + ui (hidden e -> dway) + 4th tone = duì (correct).' },
      { id: 'zh-fg-feng1', speak: '风', py: 'fēng', segs: [['fēng', 1]], hz: '风', en: 'wind', tone: 1, trap: 'forge-ng',
        initial: 'f', final: 'eng', initOpts: ['f', 'h', 'sh', 'm'], finalOpts: ['eng', 'en', 'ang', 'ong'], toneOpts: [1, 2, 3, 4],
        tip: 'f + eng (deep back nasal) + 1st tone (high flat) = fēng (wind).' },
      { id: 'zh-fg-zou3', speak: '走', py: 'zǒu', segs: [['zǒu', 3]], hz: '走', en: 'walk / leave', tone: 3, trap: 'forge-z',
        initial: 'z', final: 'ou', initOpts: ['z', 'c', 'zh', 's'], finalOpts: ['ou', 'ao', 'uo', 'u'], toneOpts: [1, 2, 3, 4],
        tip: 'z (crisp dz) + ou (oh) + 3rd tone (low dip) = zǒu (walk).' }
    ],

    street: [
      { id: 'zh-st-nihao', speak: '你好', py: 'nǐ hǎo', segs: [['nǐ', 3], ['hǎo', 3]], hz: '你好', en: 'hello', tone: 3, trap: 'sandhi-33',
        choices: [{ py: 'nǐ hǎo', hz: '你好', en: 'hello', t: 3 }, { py: 'nì hào', hz: '匿号', en: '(4 + 4)', t: 4 }, { py: 'lǐ hǎo', hz: '李好', en: '(l not n)', t: 3 }, { py: 'nī hāo', hz: '—', en: '(1 + 1)', t: 1 }],
        tip: 'Written nǐ hǎo (3+3), spoken like ní hǎo (2+3) because two 3rd tones in a row turn the first into a rising 2nd!' },
      { id: 'zh-st-xiexie', speak: '谢谢', py: 'xièxie', segs: [['xiè', 4], ['xie', 5]], hz: '谢谢', en: 'thank you', tone: 4, trap: 'liar-x',
        choices: [{ py: 'xièxie', hz: '谢谢', en: 'thank you', t: 4 }, { py: 'shèshè', hz: '射射', en: '(curled sh)', t: 4 }, { py: 'qièqie', hz: '切切', en: '(puffy ch)', t: 4 }, { py: 'jièjie', hz: '借借', en: '(smile j)', t: 4 }],
        tip: 'xièxie: smiling X ("sh-yeh") with sharp 4th tone, then a super light neutral second xie.' },
      { id: 'zh-st-qingwen', speak: '请问', py: 'qǐngwèn', segs: [['qǐng', 3], ['wèn', 4]], hz: '请问', en: 'excuse me / may I ask', tone: 3, trap: 'liar-q',
        choices: [{ py: 'qǐngwèn', hz: '请问', en: 'excuse me', t: 3 }, { py: 'chǐngwèn', hz: '—', en: '(curled ch)', t: 3 }, { py: 'xǐngwèn', hz: '醒问', en: '(smile sh)', t: 3 }, { py: 'qīngwěn', hz: '轻吻', en: 'light kiss!', t: 1 }],
        tip: 'qǐngwèn: Q = smiling puffy "ch" + back -ng (3rd) + wèn (4th). Watch out: qīngwěn means "light kiss"!' },
      { id: 'zh-st-duoshao', speak: '多少钱', py: 'duōshao qián', segs: [['duō', 1], ['shao', 5], ['qián', 2]], hz: '多少钱', en: 'how much money?', tone: 2, trap: 'liar-q',
        choices: [{ py: 'duōshao qián', hz: '多少钱', en: 'how much?', t: 2 }, { py: 'duōxǎo chán', hz: '—', en: '(x/ch mixup)', t: 2 }, { py: 'dōushao jián', hz: '—', en: '(j not q)', t: 2 }, { py: 'duòshào qiàn', hz: '—', en: '(all 4th)', t: 4 }],
        tip: 'duōshao qián: curled sh in shao, smiling puffy Q in qián (rising 2nd = money).' },
      { id: 'zh-st-zhende', speak: '真的吗', py: 'zhēn de ma', segs: [['zhēn', 1], ['de', 5], ['ma', 5]], hz: '真的吗', en: 'really?', tone: 1, trap: 'liar-zh',
        choices: [{ py: 'zhēn de ma', hz: '真的吗', en: 'really?', t: 1 }, { py: 'zēn de ma', hz: '—', en: '(flat z)', t: 1 }, { py: 'jēn de ma', hz: '—', en: '(invalid j)', t: 1 }, { py: 'zhēng de ma', hz: '争的吗', en: '(-ng back)', t: 1 }],
        tip: 'zhēn de ma: curled zh + front -n (1st tone high flat) + two breezy neutral syllables de ma!' },
      { id: 'zh-st-meiwenti', speak: '没问题', py: 'méi wèntí', segs: [['méi', 2], ['wèn', 4], ['tí', 2]], hz: '没问题', en: 'no problem', tone: 2, trap: 'n-vs-ng',
        choices: [{ py: 'méi wèntí', hz: '没问题', en: 'no problem', t: 2 }, { py: 'mèi wěntī', hz: '—', en: '(wrong tones)', t: 4 }, { py: 'méi wèngdí', hz: '—', en: '(-ng / d)', t: 2 }, { py: 'mǎi wèntí', hz: '买问题', en: 'buy problems!', t: 3 }],
        tip: 'méi (2nd rise) + wèn (4th drop, front -n) + tí (2nd rise) — classic show & street phrase.' },
      { id: 'zh-st-biedong', speak: '别动', py: 'bié dòng', segs: [['bié', 2], ['dòng', 4]], hz: '别动', en: 'don’t move!', tone: 4, trap: 'n-vs-ng',
        choices: [{ py: 'bié dòng', hz: '别动', en: 'don’t move!', t: 4 }, { py: 'biě dōng', hz: '瘪东', en: '(wrong tones)', t: 1 }, { py: 'pié tòng', hz: '—', en: '(p/t puff)', t: 4 }, { py: 'bié dòn', hz: '—', en: '(missing -g)', t: 4 }],
        tip: 'Straight out of every Mandarin thriller! bié (2nd rise) + dòng (4th sharp chop with deep -ng).' },
      { id: 'zh-st-kuaizou', speak: '快走', py: 'kuài zǒu', segs: [['kuài', 4], ['zǒu', 3]], hz: '快走', en: 'hurry / let’s go!', tone: 3, trap: 'liar-z',
        choices: [{ py: 'kuài zǒu', hz: '快走', en: 'hurry / go!', t: 3 }, { py: 'guài cǒu', hz: '—', en: '(g/c mixup)', t: 3 }, { py: 'kuài zhǒu', hz: '快肘', en: '(curled zh)', t: 3 }, { py: 'kuāi zòu', hz: '—', en: '(wrong tones)', t: 4 }],
        tip: 'kuài (sharp 4th drop) + zǒu (crisp flat "dz" + low 3rd dip). Classic escape-scene shout!' }
    ]
  };

  const SOUNDBOARD = {
    tones: TONES,
    traps: [
      { sym: 'q', speak: '七', ex: 'qī (七 seven)', trick: 'NOT kw! Wide smile + puffy "ch" (cheese).' },
      { sym: 'x', speak: '西', ex: 'xī (西 west)', trick: 'NOT ks/z! Wide smile + soft "sh" (sheep).' },
      { sym: 'c', speak: '菜', ex: 'cài (菜 dish)', trick: 'NOT k/s! Explosive "ts" like in caTS.' },
      { sym: 'z', speak: '在', ex: 'zài (在 at)', trick: 'NOT buzz z! Crisp "dz" like in kiDS, no puff.' },
      { sym: 'zh', speak: '这', ex: 'zhè (这 this)', trick: 'Curled tongue "j" like in Jam (no puff).' },
      { sym: 'j', speak: '家', ex: 'jiā (家 home)', trick: 'Flat smiling "j" like in Jeep (no puff).' },
      { sym: 'ch', speak: '吃', ex: 'chī (吃 eat)', trick: 'Curled tongue + heavy puffy "ch".' },
      { sym: 'sh', speak: '十', ex: 'shí (十 ten)', trick: 'Curled tongue "sh" (deeper than x).' },
      { sym: 'r', speak: '人', ex: 'rén (人 person)', trick: 'Curled tongue buzz (between r and soft zh).' }
    ],
    rules: [
      { sym: 'ü vs u', speak: '绿', ex: 'lǜ (green) / lù (road)', trick: 'Say "ee" while puckering lips tightly into a whistle.' },
      { sym: 'ju/qu/xu/yu', speak: '去', ex: 'qù (go), yú (fish)', trick: 'Dots drop! After j/q/x/y, u is ALWAYS pronounced ü.' },
      { sym: '-n vs -ng', speak: '风', ex: 'fēn (min) / fēng (wind)', trick: '-n taps tongue behind upper teeth; -ng echoes deep in back.' },
      { sym: 'iu / ui / un', speak: '对', ex: 'liù (lyoh), duì (dway)', trick: 'Shortcuts! iu = i-o-u, ui = u-e-i, un = u-e-n.' },
      { sym: 'e vs er', speak: '喝', ex: 'hē (drink) / èr (two)', trick: 'Solo e = throat "uh" (never ee). er = curled pirate "ar".' },
      { sym: '3rd + 3rd', speak: '你好', ex: 'nǐ hǎo -> ní hǎo', trick: 'Two 3rd tones in a row turn the first one into a rising 2nd.' }
    ]
  };

  // Tone mark composer for Syllable Forge
  const TONE_VOWELS = {
    a: ['a', 'ā', 'á', 'ǎ', 'à', 'a'],
    e: ['e', 'ē', 'é', 'ě', 'è', 'e'],
    o: ['o', 'ō', 'ó', 'ǒ', 'ò', 'o'],
    i: ['i', 'ī', 'í', 'ǐ', 'ì', 'i'],
    u: ['u', 'ū', 'ú', 'ǔ', 'ù', 'u'],
    'ü': ['ü', 'ǖ', 'ǘ', 'ǚ', 'ǜ', 'ü']
  };
  function composePinyin(initial, final, tone) {
    const raw = (initial || '') + (final || '');
    if (!tone || tone === 5) return raw;
    const priority = ['a', 'e', 'o'];
    for (const v of priority) {
      const idx = raw.indexOf(v);
      if (idx !== -1) return raw.slice(0, idx) + TONE_VOWELS[v][tone] + raw.slice(idx + 1);
    }
    // iu / ui rule: mark goes on the second vowel
    for (let i = raw.length - 1; i >= 0; i--) {
      const ch = raw[i];
      if (TONE_VOWELS[ch]) return raw.slice(0, i) + TONE_VOWELS[ch][tone] + raw.slice(i + 1);
    }
    return raw;
  }

  root.PINYIN_PACKS = root.PINYIN_PACKS || {};
  root.PINYIN_PACKS['zh-CN'] = {
    lang: 'zh-CN',
    speechLang: 'zh-CN',
    brandTitle: 'Pinyin Signal',
    brandSub: 'Taipei Night Booth · Mandarin Pinyin',
    switchLabel: '中文 Pinyin',
    scriptToggleLabel: '汉字',
    scriptName: 'Hanzi',
    storageSuffix: '',
    tones: TONES,
    waves: WAVES,
    items: ITEMS,
    soundboard: SOUNDBOARD,
    composeSyllable: composePinyin
  };
})(window);

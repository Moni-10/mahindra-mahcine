/* ---------- Festival decorations ----------
   From 3 days before a festival until 3 days after it, the site dresses up for it by itself, using
   the visitor's own date:
     - a garland along the top of the header (fairy lights, flag bunting or a marigold toran);
     - a festive band under the header: the greeting in large script, a tagline, festival icons
       and ornaments hanging from the top edge;
     - falling / rising particles (snow, petals, colours, sparks, stars ...) over the band and hero.
   Before the day, the tagline counts down ("In 3 days • Advance wishes", "Tomorrow • ...").
   Festivals close together: on a festival's own day that festival always shows; on the days
   between, the coming one shows; a past one shows only when none is coming within 3 days.
   A visitor can close it (×); it then stays closed until they come back on a later visit.

   EVERY YEAR: festivals with fixed dates (EVERY_YEAR) and Mother's / Father's Day (RULES) need
   no change. Moving festivals (Holi, Diwali ...) are in DATED: add next year's dates there
   (drikpanchang.com, New Delhi). Same day, several festivals: the highest priority wins;
   equal "Happy ..." titles are joined ("Happy Gudi Padwa & Ugadi").

   PREVIEW: any page with ?festival=diwali (the day) ?festival=diwali&days=3 (countdown)
   or ?festival=diwali&days=-2 (2 days after). */
(function () {
    // runs when the browser is idle, so it never delays the page itself
    function run() {
    'use strict';

    var SOON_DAYS = 3;   // start this many days before the festival
    var AFTER_DAYS = 3;  // keep it this many days after the festival
    var MOTION_MS = 6000;  // animations run this long, then everything stands still (keeps phones fast and saves battery)
    if (/^\/thank-you/.test(location.pathname)) return;   // no decorations on the thank-you page

    /* ---- Looks ----
       bg: band background, t: title colour, g: tagline colour, dark: band is dark,
       garland: [type, colours] (lights | bunting | toran), hang: [kind, items] (ball | lantern | emoji),
       fx: particle type, fxc: particle colours (optional) */
    var THEMES = {
        christmas: { bg: 'linear-gradient(90deg,#fff5f6,#fde2e7 50%,#fff5f6)', t: '#c8102e', g: '#9f1239',
            garland: ['lights', ['#e11d48', '#fbbf24', '#e11d48', '#16a34a']], hang: ['emoji', ['🎄', '🔔', '🎄']], fx: 'snow', extra: 'redstars' },
        newyear: { bg: 'linear-gradient(90deg,#0f172a,#312e81 50%,#0f172a)', t: '#fcd34d', g: '#e0e7ff', dark: true,
            garland: null, hang: null, fx: 'goldstars' },
        diwali: { bg: 'linear-gradient(90deg,#3b0a0a,#7c1d0f 50%,#3b0a0a)', t: '#fbbf24', g: '#fde68a', dark: true,
            garland: ['toran'], hang: ['lantern', ['#f97316', '#dc2626', '#f59e0b']], fx: 'diya' },
        holi: { bg: 'linear-gradient(90deg,#fdf2f8,#fef9c3 35%,#dcfce7 65%,#e0f2fe)', t: '#db2777', g: '#7c3aed',
            garland: ['bunting', ['#ff006e', '#ffbe0b', '#3a86ff', '#06d6a0', '#8338ec', '#fb5607']],
            hang: ['ball', ['#ff006e', '#ffbe0b', '#3a86ff', '#06d6a0', '#8338ec']], fx: 'colours' },
        national: { bg: 'linear-gradient(180deg,#ff9933 0,#ff9933 5px,#fffdf8 5px,#fffdf8 calc(100% - 5px),#138808 calc(100% - 5px))',
            t: '#000080', g: '#334155', garland: ['bunting', ['#ff9933', '#ffffff', '#138808']], hang: null, fx: 'tricolour' },
        puja: { bg: 'linear-gradient(90deg,#fff7ed,#fed7aa 50%,#fff7ed)', t: '#9a3412', g: '#b45309',
            garland: ['toran'], hang: ['emoji', ['🔔', '🔔', '🔔']], fx: 'petals' },
        harvest: { bg: 'linear-gradient(90deg,#fefce8,#fde68a 50%,#fefce8)', t: '#a16207', g: '#854d0e',
            garland: ['bunting', ['#f59e0b', '#16a34a', '#dc2626']], hang: ['emoji', ['🌾', '🌻', '🌾']], fx: 'petals' },
        kites: { bg: 'linear-gradient(90deg,#e0f2fe,#bae6fd 50%,#e0f2fe)', t: '#0369a1', g: '#0c4a6e',
            garland: ['bunting', ['#f43f5e', '#f59e0b', '#22c55e', '#3b82f6']], hang: ['emoji', ['🪁', '🪁', '🪁']], fx: 'confetti' },
        bonfire: { bg: 'linear-gradient(90deg,#1c0a00,#7c2d12 50%,#1c0a00)', t: '#fdba74', g: '#fed7aa', dark: true,
            garland: ['lights', ['#fb923c', '#fbbf24']], hang: ['lantern', ['#ea580c', '#f59e0b']], fx: 'sparks' },
        sikh: { bg: 'linear-gradient(90deg,#172554,#1e3a8a 50%,#172554)', t: '#fbbf24', g: '#fde68a', dark: true,
            garland: ['lights', ['#fbbf24', '#fb923c']], hang: ['lantern', ['#f59e0b', '#fb923c', '#fbbf24']], fx: 'petals', fxc: ['#f59e0b', '#fb923c', '#fbbf24'] },
        peace: { bg: 'linear-gradient(90deg,#fdf4ff,#f5d0fe 50%,#fdf4ff)', t: '#7e22ce', g: '#86198f',
            garland: ['lights', ['#f0abfc', '#fde68a']], hang: ['emoji', ['🌸', '🪷', '🌸']], fx: 'petals', fxc: ['#f9a8d4', '#f0abfc', '#fbcfe8', '#ffffff'] },
        industry: { bg: 'linear-gradient(90deg,#402515,#6b3f1f 50%,#402515)', t: '#F5C842', g: '#f3e6d6', dark: true,
            garland: ['lights', ['#D4A017', '#F5C842']], hang: ['emoji', ['⚙️', '🔧', '⚙️']], fx: 'sparks' },
        love: { bg: 'linear-gradient(90deg,#fff1f2,#fecdd3 50%,#fff1f2)', t: '#be185d', g: '#9d174d',
            garland: ['lights', ['#f472b6', '#fda4af']], hang: ['emoji', ['💖', '🌷', '💖']], fx: 'petals', fxc: ['#f472b6', '#fb7185', '#fda4af', '#ffffff'] },
        father: { bg: 'linear-gradient(90deg,#eff6ff,#bfdbfe 50%,#eff6ff)', t: '#1e3a8a', g: '#1e40af',
            garland: ['bunting', ['#1e3a8a', '#3b82f6', '#93c5fd']], hang: ['emoji', ['⭐', '👔', '⭐']], fx: 'confetti', fxc: ['#1e3a8a', '#3b82f6', '#93c5fd', '#D4A017'] },
        green: { bg: 'linear-gradient(90deg,#f0fdf4,#bbf7d0 50%,#f0fdf4)', t: '#15803d', g: '#166534',
            garland: ['bunting', ['#16a34a', '#4ade80', '#15803d']], hang: ['emoji', ['🌿', '🍃', '🌿']], fx: 'leaves' },
        yoga: { bg: 'linear-gradient(90deg,#fff7ed,#fdba74 50%,#fff7ed)', t: '#9a3412', g: '#c2410c',
            garland: null, hang: ['emoji', ['🌼', '☀️', '🌼']], fx: 'petals' },
        kids: { bg: 'linear-gradient(90deg,#eff6ff,#fef9c3 50%,#fce7f3)', t: '#7c3aed', g: '#be185d',
            garland: ['bunting', ['#ef4444', '#f59e0b', '#22c55e', '#3b82f6', '#a855f7']], hang: ['ball', ['#ef4444', '#f59e0b', '#22c55e', '#3b82f6', '#a855f7']], fx: 'confetti' }
    };
    /* ---- Different style per festival group ----
       title: panel | card | rangoli | sunburst | splash | flag | frame | glow
       scene: extra pieces (crackers = rockets that burst + sparklers on the greeting, santa hat on the machine photo, fireworks, row of diyas, fire glow,
              Ashoka chakra, spinning gear, rising hearts / balloons) */
    var LOOK = {
        christmas: { title: 'card', ac: '#b91c1c', ac2: '#15803d', orn: '"\\2744"', scene: ['santa'] },
        newyear:   { title: 'panel', scene: ['crackers'] },
        diwali:    { title: 'glow', scene: ['fireworks', 'diyas'] },
        holi:      { title: 'splash' },
        national:  { title: 'flag', scene: ['chakra'] },
        puja:      { title: 'glow', scene: ['diyas'] },
        harvest:   { title: 'sunburst' },
        kites:     { title: 'sunburst', ray: 'rgba(14,165,233,.28)' },
        bonfire:   { title: 'glow', scene: ['ember'] },
        sikh:      { title: 'frame', scene: ['diyas'] },
        peace:     { title: 'frame' },
        industry:  { title: 'card', ac: '#402515', ac2: '#b45309', orn: '"\\2699"', scene: ['gears'] },
        love:      { title: 'frame', scene: ['hearts'] },
        father:    { title: 'card', ac: '#1e3a8a', ac2: '#b45309', orn: '"\\2605"' },
        green:     { title: 'sunburst', ray: 'rgba(34,197,94,.28)' },
        yoga:      { title: 'sunburst' },
        kids:      { title: 'splash', scene: ['balloons'] }
    };

    // Colour variants for single festivals
    var RED = { bg: 'linear-gradient(90deg,#450a0a,#991b1b 50%,#450a0a)', t: '#fde68a', g: '#fecaca', dark: true };
    var NIGHT = { bg: 'linear-gradient(90deg,#0c1445,#1e3a8a 50%,#0c1445)', t: '#e0e7ff', g: '#c7d2fe', dark: true };
    var YELLOW = { bg: 'linear-gradient(90deg,#fefce8,#fde047 50%,#fefce8)', t: '#854d0e', g: '#a16207' };
    var PEACOCK = { bg: 'linear-gradient(90deg,#082f49,#0e7490 50%,#082f49)', t: '#fde68a', g: '#a5f3fc', dark: true };
    var GOLD = { bg: 'linear-gradient(90deg,#fffbeb,#fde68a 50%,#fffbeb)', t: '#92400e', g: '#b45309' };
    var SUNRISE = { bg: 'linear-gradient(90deg,#7c2d12,#ea580c 50%,#7c2d12)', t: '#fef3c7', g: '#fed7aa', dark: true };
    var PINK = { bg: 'linear-gradient(90deg,#fdf2f8,#fbcfe8 50%,#fdf2f8)', t: '#9d174d', g: '#be185d' };

    // id: [name, title, tagline, theme, [left icon, right icon], priority (3 major, 1 minor), colour variant]
    // {Y} = the festival's year, {N} = the next year.
    var FEST = {
        newyear:         ['New Year', 'Happy New Year {Y}', 'New goals • New growth • New heights', 'newyear', ['🎉', '🥂'], 3],
        lohri:           ['Lohri', 'Happy Lohri', 'Warmth • Joy • Togetherness', 'bonfire', ['🔥', '🌾'], 2],
        sankranti:       ['Makar Sankranti', 'Happy Makar Sankranti', 'Rise high • Shine bright', 'kites', ['🪁', '☀️'], 2],
        pongal:          ['Pongal', 'Happy Pongal', 'Harvest • Gratitude • Prosperity', 'harvest', ['🌾', '🐄'], 2],
        gurugobind:      ['Guru Gobind Singh Jayanti', 'Happy Guru Gobind Singh Jayanti', 'Courage • Faith • Service', 'sikh', ['🙏', '🌼'], 2],
        republic:        ['Republic Day', 'Happy Republic Day', 'Proudly building machines in India, for the world', 'national', ['🎖️', '🕊️'], 3],
        vasant:          ['Vasant Panchami', 'Happy Vasant Panchami', 'Wisdom • Knowledge • New beginnings', 'puja', ['🌼', '📚'], 2, YELLOW],
        ravidas:         ['Guru Ravidas Jayanti', 'Guru Ravidas Jayanti', 'Equality • Devotion • Humanity', 'sikh', ['🙏', '🌼'], 2],
        shivratri:       ['Maha Shivratri', 'Happy Maha Shivratri', 'Har Har Mahadev', 'puja', ['🔱', '🕉️'], 2, NIGHT],
        holikadahan:     ['Holika Dahan', 'Holika Dahan', 'May good always win over evil', 'bonfire', ['🔥', '🪔'], 2],
        holi:            ['Holi', 'Happy Holi', 'Colours • Joy • Togetherness', 'holi', ['🎨', '💦'], 3],
        womensday:       ["Women's Day", "Happy Women's Day", 'Strength • Grace • Leadership', 'love', ['💐', '💜'], 1],
        chaitranavratri: ['Chaitra Navratri', 'Happy Chaitra Navratri', 'Nine nights of devotion', 'puja', ['🔱', '🌺'], 1, RED],
        gudipadwa:       ['Gudi Padwa', 'Happy Gudi Padwa', 'A new year of success', 'puja', ['🎋', '🌼'], 2],
        ugadi:           ['Ugadi', 'Happy Ugadi', 'New year • New hopes', 'puja', ['🌿', '🥭'], 2],
        ramnavami:       ['Ram Navami', 'Happy Ram Navami', 'Jai Shri Ram', 'puja', ['🏹', '🚩'], 2],
        mahavir:         ['Mahavir Jayanti', 'Happy Mahavir Jayanti', 'Peace • Truth • Non-violence', 'peace', ['🙏', '🌸'], 2],
        hanuman:         ['Hanuman Jayanti', 'Happy Hanuman Jayanti', 'Strength • Devotion • Courage', 'puja', ['🚩', '🙏'], 2],
        baisakhi:        ['Baisakhi', 'Happy Baisakhi', 'Harvest • Hard work • Prosperity', 'harvest', ['🌾', '🥁'], 2],
        ambedkar:        ['Ambedkar Jayanti', 'Ambedkar Jayanti', 'Equality • Justice • Education', 'national', ['📘', '⚖️'], 2],
        akshaya:         ['Akshaya Tritiya', 'Happy Akshaya Tritiya', 'Endless prosperity & success', 'puja', ['🪙', '🌼'], 2, GOLD],
        labourday:       ['Labour Day', 'Happy Labour Day', 'Saluting the hands that build', 'industry', ['🛠️', '⚙️'], 1],
        mothersday:      ["Mother's Day", "Happy Mother's Day", 'Love • Care • Strength', 'love', ['💐', '❤️'], 1],
        buddha:          ['Buddha Purnima', 'Happy Buddha Purnima', 'Peace • Compassion • Wisdom', 'peace', ['☸️', '🌸'], 2],
        environment:     ['World Environment Day', 'World Environment Day', 'Greener machines • Greener planet', 'green', ['🌳', '🌍'], 1],
        fathersday:      ["Father's Day", "Happy Father's Day", 'Strength • Guidance • Love', 'father', ['👔', '❤️'], 1],
        yoga:            ['International Yoga Day', 'International Yoga Day', 'Balance • Health • Harmony', 'yoga', ['🧘', '☀️'], 1],
        rathyatra:       ['Rath Yatra', 'Happy Rath Yatra', 'Jai Jagannath', 'puja', ['🛕', '🚩'], 2],
        gurupurnima:     ['Guru Purnima', 'Happy Guru Purnima', 'Gratitude to every teacher', 'puja', ['🙏', '🌕'], 2],
        sawanshivratri:  ['Sawan Shivratri', 'Happy Sawan Shivratri', 'Har Har Mahadev', 'puja', ['🔱', '🕉️'], 2, NIGHT],
        teej:            ['Hariyali Teej', 'Happy Hariyali Teej', 'Greenery • Joy • Togetherness', 'green', ['🌿', '💚'], 2],
        independence:    ['Independence Day', 'Happy Independence Day', 'Proudly building machines in India, for the world', 'national', ['🎖️', '🕊️'], 3],
        rakhi:           ['Raksha Bandhan', 'Happy Raksha Bandhan', 'A bond of love & protection', 'puja', ['🎀', '💛'], 3, PINK],
        janmashtami:     ['Janmashtami', 'Happy Janmashtami', 'Jai Shri Krishna', 'puja', ['🪈', '🦚'], 3, PEACOCK],
        ganesh:          ['Ganesh Chaturthi', 'Happy Ganesh Chaturthi', 'Ganpati Bappa Morya', 'puja', ['🌺', '🙏'], 3],
        onam:            ['Onam', 'Happy Onam', 'Prosperity • Harvest • Joy', 'harvest', ['🌸', '🛶'], 2],
        engineers:       ["Engineers' Day", "Happy Engineers' Day", 'Precision • Innovation • Excellence', 'industry', ['⚙️', '🛠️'], 1],
        vishwakarma:     ['Vishwakarma Puja', 'Happy Vishwakarma Puja', 'Blessings for every machine & maker', 'industry', ['⚙️', '🪔'], 2],
        gandhi:          ['Gandhi Jayanti', 'Gandhi Jayanti', 'Truth • Non-violence • Simplicity', 'national', ['🕊️', '👓'], 2],
        sharadnavratri:  ['Navratri', 'Happy Navratri', 'Nine nights of devotion & dance', 'puja', ['🔱', '🌺'], 1, RED],
        durgapuja:       ['Durga Puja', 'Happy Durga Puja', 'Jai Maa Durga', 'puja', ['🔱', '🌺'], 2, RED],
        dussehra:        ['Dussehra', 'Happy Dussehra', 'May good always win', 'bonfire', ['🏹', '🔥'], 3],
        karwachauth:     ['Karwa Chauth', 'Happy Karwa Chauth', 'Love • Faith • Togetherness', 'love', ['🌕', '🪔'], 2, RED],
        dhanteras:       ['Dhanteras', 'Happy Dhanteras', 'Wealth • Health • Prosperity', 'diwali', ['🪙', '🪔'], 2],
        chotidiwali:     ['Choti Diwali', 'Happy Choti Diwali', 'Light • Joy • Prosperity', 'diwali', ['🪔', '✨'], 2],
        diwali:          ['Diwali', 'Happy Diwali', 'Light • Prosperity • Success', 'diwali', ['🪔', '🎆'], 3],
        govardhan:       ['Govardhan Puja', 'Happy Govardhan Puja', 'Gratitude • Devotion • Abundance', 'puja', ['⛰️', '🙏'], 2],
        bhaidooj:        ['Bhai Dooj', 'Happy Bhai Dooj', 'A bond of love & care', 'diwali', ['🪔', '💛'], 2],
        chhath:          ['Chhath Puja', 'Happy Chhath Puja', 'Prayers to the rising sun', 'puja', ['🌅', '🪔'], 2, SUNRISE],
        gurpurab:        ['Guru Nanak Jayanti', 'Happy Gurpurab', 'Ik Onkar • Peace • Service', 'sikh', ['🙏', '🪔'], 3],
        devdeepawali:    ['Dev Deepawali', 'Happy Dev Deepawali', 'A million lamps of light', 'diwali', ['🪔', '🛕'], 2],
        childrens:       ["Children's Day", "Happy Children's Day", "Tomorrow's engineers start today", 'kids', ['🎈', '🧸'], 1],
        xmaseve:         ['Christmas Eve', 'Happy Christmas Eve', 'Joy • Peace • Prosperity', 'christmas', ['🎁', '🎄'], 2],
        christmas:       ['Christmas', 'Merry Christmas', 'Joy • Peace • Prosperity', 'christmas', ['🎁🎁', '🎄'], 3],
        nye:             ["New Year's Eve", "New Year's Eve", 'Cheers to a great {N}!', 'newyear', ['🥂', '🎉'], 2]
    };

    // Same date every year: [from MM-DD, to MM-DD, id]
    var EVERY_YEAR = [
        ['01-01', '01-01', 'newyear'],
        ['01-26', '01-26', 'republic'],
        ['03-08', '03-08', 'womensday'],
        ['04-14', '04-14', 'ambedkar'],
        ['05-01', '05-01', 'labourday'],
        ['06-05', '06-05', 'environment'],
        ['06-21', '06-21', 'yoga'],
        ['08-15', '08-15', 'independence'],
        ['09-15', '09-15', 'engineers'],
        ['09-17', '09-17', 'vishwakarma'],
        ['10-02', '10-02', 'gandhi'],
        ['11-14', '11-14', 'childrens'],
        ['12-24', '12-24', 'xmaseve'],
        ['12-25', '12-26', 'christmas'],
        ['12-31', '12-31', 'nye']
    ];
    // Nth Sunday of a month, every year: [id, month, n]
    var RULES = [['mothersday', 5, 2], ['fathersday', 6, 3]];

    // Moving festivals: [from YYYY-MM-DD, to YYYY-MM-DD, id]. Add every new year here.
    // 2027: Drik Panchang (New Delhi) and AstroSage.
    var DATED = [
        ['2027-01-14', '2027-01-14', 'lohri'],
        ['2027-01-15', '2027-01-15', 'sankranti'],
        ['2027-01-15', '2027-01-15', 'pongal'],
        ['2027-01-15', '2027-01-15', 'gurugobind'],
        ['2027-02-11', '2027-02-11', 'vasant'],
        ['2027-02-20', '2027-02-20', 'ravidas'],
        ['2027-03-06', '2027-03-06', 'shivratri'],
        ['2027-03-21', '2027-03-21', 'holikadahan'],
        ['2027-03-22', '2027-03-23', 'holi'],
        ['2027-04-07', '2027-04-15', 'chaitranavratri'],
        ['2027-04-07', '2027-04-07', 'gudipadwa'],
        ['2027-04-07', '2027-04-07', 'ugadi'],
        ['2027-04-14', '2027-04-14', 'baisakhi'],
        ['2027-04-15', '2027-04-15', 'ramnavami'],
        ['2027-04-19', '2027-04-19', 'mahavir'],
        ['2027-04-20', '2027-04-20', 'hanuman'],
        ['2027-05-09', '2027-05-09', 'akshaya'],
        ['2027-05-20', '2027-05-20', 'buddha'],
        ['2027-07-05', '2027-07-05', 'rathyatra'],
        ['2027-07-18', '2027-07-18', 'gurupurnima'],
        ['2027-07-31', '2027-07-31', 'sawanshivratri'],   // AstroSage only
        ['2027-08-04', '2027-08-04', 'teej'],
        ['2027-08-17', '2027-08-17', 'rakhi'],
        ['2027-08-25', '2027-08-25', 'janmashtami'],
        ['2027-09-04', '2027-09-04', 'ganesh'],
        ['2027-09-12', '2027-09-12', 'onam'],
        ['2027-09-30', '2027-10-08', 'sharadnavratri'],
        ['2027-10-06', '2027-10-09', 'durgapuja'],
        ['2027-10-09', '2027-10-09', 'dussehra'],
        ['2027-10-18', '2027-10-18', 'karwachauth'],
        ['2027-10-27', '2027-10-27', 'dhanteras'],
        ['2027-10-28', '2027-10-28', 'chotidiwali'],
        ['2027-10-29', '2027-10-29', 'diwali'],
        ['2027-10-30', '2027-10-30', 'govardhan'],
        ['2027-10-31', '2027-10-31', 'bhaidooj'],
        ['2027-11-04', '2027-11-05', 'chhath'],
        ['2027-11-14', '2027-11-14', 'gurpurab'],
        ['2027-11-14', '2027-11-14', 'devdeepawali']
    ];

    /* ---------- Which festival today ---------- */
    var DAY = 864e5;
    function toDate(s) { var p = s.split('-'); return new Date(+p[0], p[1] - 1, +p[2]); }
    function nthSunday(y, m, n) { var first = new Date(y, m - 1, 1); return new Date(y, m - 1, 1 + (7 - first.getDay()) % 7 + 7 * (n - 1)); }
    function daysTo(d) { return Math.round((d - today) / DAY); }
    var now = new Date();
    var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    var Y = today.getFullYear();

    var all = [];
    function add(from, to, id) { if (FEST[id]) all.push({ from: from, to: to, id: id, p: FEST[id][5] }); }
    DATED.forEach(function (d) { add(toDate(d[0]), toDate(d[1]), d[2]); });
    for (var y = Y; y <= Y + 1; y++) {
        EVERY_YEAR.forEach(function (d) { add(toDate(y + '-' + d[0]), toDate(y + '-' + d[1]), d[2]); });
        RULES.forEach(function (r) { var d = nthSunday(y, r[1], r[2]); add(d, d, r[0]); });
    }

    // A festival today wins; then one starting within SOON_DAYS; then one that ended within AFTER_DAYS.
    // daysLeft: 0 on the day, above 0 before it, below 0 after it.
    var picks = [], daysLeft = 0;
    var forced = (location.search.match(/[?&]festival=([a-z]+)/) || [])[1];
    if (forced && FEST[forced]) {
        daysLeft = Math.max(-AFTER_DAYS, Math.min(SOON_DAYS, +((location.search.match(/[?&]days=(-?\d+)/) || [])[1] || 0)));
        picks = [{ id: forced, from: new Date(today.getTime() + daysLeft * DAY), p: FEST[forced][5] }];
    } else {
        picks = all.filter(function (e) { return e.from <= today && today <= e.to; });
        if (!picks.length) {
            // Countdown to the most important festival in the coming days (the nearest if equal),
            // so 3 days before Christmas it counts to Christmas, not Christmas Eve.
            var best = null;
            all.forEach(function (e) {
                var left = daysTo(e.from);
                if (left > 0 && left <= SOON_DAYS && (!best || e.p > best.p || (e.p === best.p && left < daysTo(best.from)))) best = e;
            });
            if (best) {
                daysLeft = daysTo(best.from);
                picks = all.filter(function (e) { return daysTo(e.from) === daysLeft; });
            } else {
                // Nothing coming: keep the festival that ended last.
                var ago = AFTER_DAYS + 1;
                all.forEach(function (e) { var past = -daysTo(e.to); if (past > 0 && past < ago) ago = past; });
                if (ago <= AFTER_DAYS) {
                    daysLeft = -ago;
                    picks = all.filter(function (e) { return daysTo(e.to) === daysLeft; });
                }
            }
        }
        // Several on one day: all are shown in turn, the most important first (its look is used).
        var seen = {};
        picks = picks.filter(function (e) { if (seen[e.id]) return false; seen[e.id] = 1; return true; });
        picks.forEach(function (e, n) { e.n = n; });
        picks.sort(function (a, b) { return b.p - a.p || a.n - b.n; });
    }
    if (!picks.length) return;

    var main = picks[0], f = FEST[main.id];
    var year = main.from.getFullYear();
    function fill(s) { return s.replace('{Y}', year).replace('{N}', year + 1); }
    var soon = daysLeft > 0 ? (daysLeft === 1 ? 'Tomorrow' : 'In ' + daysLeft + ' days') + ' • Advance wishes' : '';
    var slides = picks.map(function (e) {
        var x = FEST[e.id];
        return { title: fill(x[1]), tagline: soon || fill(x[2]), icons: x[4] };
    });
    var title = slides[0].title, tagline = slides[0].tagline;
    var th = {}, base = THEMES[f[3]], k;
    for (k in base) th[k] = base[k];
    if (f[6]) for (k in f[6]) th[k] = f[6][k];

    var key = 'mmwFest-' + picks.map(function (e) { return e.id; }).join('+') + '-' + year + (daysLeft > 0 ? '-soon' : daysLeft < 0 ? '-after' : '');
    // The close button hides the greeting only for this visit (tab); it comes back on the next visit
    function store(k2, v) { try { return v === undefined ? sessionStorage.getItem(k2) : sessionStorage.setItem(k2, v); } catch (e) { return null; } }
    if (!forced && store(key)) return;

    // For testing: window.mmwFestival tells which festival was picked.
    window.mmwFestival = { ids: picks.map(function (e) { return e.id; }), titles: slides.map(function (x) { return x.title; }), tagline: tagline, daysLeft: daysLeft };

    /* ---------- Styles ---------- */
    // Phones, slow networks, weak computers and visitors who asked for less motion get the decorations without animation.
    var net = navigator.connection || {};
    var reduced = window.innerWidth < 768 || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) || net.saveData ||
        /2g|3g/.test(net.effectiveType || '') || navigator.deviceMemory <= 2 || navigator.hardwareConcurrency <= 2;
    var still = false;
    var css =
        // top of the page: garland + hanging ornaments (scroll away with the page)
        '.mf-top{position:absolute;left:0;right:0;top:0;height:0;z-index:1040;pointer-events:none}' +
        '.mf-garland{position:absolute;left:0;right:0;top:0;height:24px;overflow:hidden}' +
        '.mf-wire{position:absolute;left:0;right:0;top:3px;height:1px;background:rgba(64,37,21,.35)}' +
        '.mf-bulb{position:absolute;top:2px;width:7px;height:9px;border-radius:50% 50% 45% 45%;animation:mfBlink 1.6s ease-in-out infinite}' +
        '@keyframes mfBlink{0%,100%{opacity:1}50%{opacity:.35}}' +
        '.mf-flag{position:absolute;top:3px;width:14px;height:11px;clip-path:polygon(0 0,100% 0,50% 100%);transform-origin:top center;animation:mfFlag 2.6s ease-in-out infinite alternate}' +
        '@keyframes mfFlag{from{transform:rotate(-6deg)}to{transform:rotate(6deg)}}' +
        '.mf-bead{position:absolute;top:0;width:9px;height:9px;border-radius:50%;box-shadow:inset -2px -2px 0 rgba(0,0,0,.12)}' +
        '.mf-leaf{position:absolute;top:6px;width:7px;height:9px;background:#15803d;border-radius:0 80% 0 80%;transform:rotate(45deg)}' +
        '.mf-hang{position:absolute;top:0;display:flex;flex-direction:column;align-items:center;transform-origin:50% 0;animation:mfSwing 3.2s ease-in-out infinite alternate}' +
        '@keyframes mfSwing{from{transform:rotate(-7deg)}to{transform:rotate(7deg)}}' +
        '.mf-str{width:1px;background:#8a6a3a;opacity:.6}' +
        '.mf-ball{position:relative;width:22px;height:22px;border-radius:50%;background:radial-gradient(circle at 35% 30%,rgba(255,255,255,.75) 0,rgba(255,255,255,0) 32%),var(--c);box-shadow:0 3px 8px rgba(0,0,0,.25)}' +
        '.mf-ball:before{content:"";position:absolute;top:-4px;left:50%;width:8px;height:5px;margin-left:-4px;border-radius:2px;background:#d4a017}' +
        '.mf-lantern{position:relative;width:18px;height:26px;border-radius:45%;background:radial-gradient(circle at 50% 45%,#fff3b0 0,rgba(255,243,176,0) 45%),var(--c);box-shadow:0 0 14px var(--c)}' +
        '.mf-lantern:before,.mf-lantern:after{content:"";position:absolute;left:50%;background:#d4a017}' +
        '.mf-lantern:before{top:-3px;width:12px;height:4px;margin-left:-6px;border-radius:2px}' +
        '.mf-lantern:after{bottom:-9px;width:2px;height:9px;margin-left:-1px}' +
        '.mf-emo{font-size:24px;line-height:1;filter:drop-shadow(0 3px 4px rgba(0,0,0,.25))}' +
        // overlay on the page's first section (hero)
        '.mf-ov{position:absolute;inset:0;z-index:40;pointer-events:none;overflow:hidden}' +
        '.mf-ttl{position:absolute;left:50%;bottom:14px;transform:translateX(-50%);max-width:92%;text-align:center;padding:16px 70px 14px;z-index:3;transition:opacity .45s}' +
        '.mf-ttl:before{content:"";position:absolute;inset:0;z-index:-1;background:var(--bg);opacity:.92;border-radius:50%;' +
        '-webkit-mask-image:radial-gradient(ellipse at center,#000 45%,transparent 72%);mask-image:radial-gradient(ellipse at center,#000 45%,transparent 72%)}' +
        '.mf-ttl.mf-fade{opacity:0}' +
        '.mf-title{font-family:Georgia,"Times New Roman",serif;font-style:italic;font-weight:700;font-size:clamp(28px,4.2vw,58px);line-height:1.08;letter-spacing:.3px;white-space:nowrap}' +
        '.mf-mid .mf-title{font-size:clamp(24px,3.3vw,44px)}' +
        '.mf-long .mf-title{font-size:clamp(20px,2.8vw,38px);white-space:normal}' +
        '.mf-tag{margin-top:8px;font-family:Jost,Arial,sans-serif;font-size:clamp(10px,1.05vw,13.5px);font-weight:700;letter-spacing:4px;text-transform:uppercase}' +
        '.mf-lite .mf-title{text-shadow:0 0 14px rgba(255,255,255,.9),0 2px 3px rgba(255,255,255,.8)}' +
        '.mf-dark .mf-title{text-shadow:0 0 18px rgba(255,200,80,.45),0 2px 4px rgba(0,0,0,.5)}' +
        '.mf-cn{position:absolute;bottom:16px;font-size:clamp(34px,4.6vw,64px);line-height:1;z-index:2;white-space:nowrap;' +
        'filter:drop-shadow(0 0 14px rgba(255,210,90,.75));animation:mfBob 2.8s ease-in-out infinite}' +
        '.mf-cn.l{left:2.5%}.mf-cn.r{right:calc(2.5% + 74px);animation-delay:-1.4s}' +
        '@keyframes mfBob{0%,100%{transform:translateY(0) rotate(-3deg)}50%{transform:translateY(-7px) rotate(3deg)}}' +
        '.mf-fly{position:absolute;top:7%;left:0;font-size:clamp(26px,3.2vw,44px);white-space:nowrap;z-index:2;letter-spacing:4px;' +
        'filter:drop-shadow(0 0 10px rgba(255,215,120,.8));animation:mfFly 24s linear infinite}' +
        '@keyframes mfFly{0%{transform:translate3d(105vw,0,0)}25%{transform:translate3d(75vw,-10px,0)}50%{transform:translate3d(40vw,6px,0)}75%{transform:translate3d(10vw,-8px,0)}100%{transform:translate3d(-45vw,0,0)}}' +
        '.mf-fly.ltr{animation-name:mfFlyR}' +
        '@keyframes mfFlyR{0%{transform:translate3d(-45vw,0,0)}50%{transform:translate3d(40vw,-12px,0)}100%{transform:translate3d(105vw,0,0)}}' +
        '.mf-x{position:absolute;top:10px;right:12px;z-index:5;pointer-events:auto;width:28px;height:28px;border:0;border-radius:50%;padding:0;cursor:pointer;' +
        'font-size:18px;line-height:28px;background:rgba(0,0,0,.35);color:#fff;opacity:.75}' +
        '.mf-x:hover{opacity:1}' +
        // particles
        '.mf-fx i{position:absolute;top:0;display:block;will-change:transform,opacity;animation-iteration-count:infinite}' +
        '.mf-ov.mf-off i,.mf-ov.mf-off .mf-fly{animation-play-state:paused}' +
        '.mf-hdr{position:absolute;left:0;right:0;top:100%;height:24px;pointer-events:none;opacity:0;transition:opacity .5s}.mf-hdr.on{opacity:1}' +
        '.mf-dock{position:fixed;left:0;right:0;bottom:0;height:120px;z-index:90;pointer-events:none;opacity:0;transform:translateY(30px);transition:opacity .45s,transform .45s}' +
        '.mf-dock.on{opacity:1;transform:none}' +
        '.mf-dock{background:linear-gradient(to top,rgba(255,255,255,.95) 0,rgba(255,255,255,.75) 55%,rgba(255,255,255,0))}' +
        '.mf-dock .mf-ttl{bottom:6px!important;left:50%!important}.mf-dock .mf-cn{bottom:10px!important}' +
        '.mf-dock .mf-title{font-size:clamp(22px,2.8vw,40px)!important}' +
        '.mf-dock .mf-s-rangoli .mf-deco,.mf-dock .mf-s-sunburst .mf-deco,.mf-dock .mf-s-splash .mf-deco,.mf-dock .mf-chakra{display:none}' +
        '@media (max-width:991.98px){.mf-hang{display:none}}' +
        '@media (max-width:767.98px){.mf-dock{height:62px!important}.mf-dock .mf-tag{display:none!important}.mf-dock .mf-title{font-size:21px!important}.mf-dock .mf-ttl{bottom:4px!important}}' +
        '.mf-fx .fall{animation-name:mfFall;animation-timing-function:linear}' +
        '.mf-fx .rise{border-radius:50%;animation-name:mfRise;animation-timing-function:ease-out}' +
        '.mf-fx .burst{border-radius:50%;filter:blur(7px);opacity:0;animation-name:mfBurst;animation-timing-function:ease-out}' +
        '.mf-fx .twinkle{opacity:0;animation-name:mfTwinkle;animation-timing-function:ease-in-out}' +
        '@keyframes mfFall{from{transform:translate3d(0,-30px,0) rotate(0)}to{transform:translate3d(var(--dx),var(--h),0) rotate(var(--r))}}' +
        '@keyframes mfRise{0%{transform:translate3d(0,var(--h),0);opacity:0}15%{opacity:1}100%{transform:translate3d(var(--dx),calc(var(--h) * .15),0);opacity:0}}' +
        '@keyframes mfBurst{0%{transform:scale(.2);opacity:0}25%{opacity:.6}100%{transform:scale(1.6);opacity:0}}' +
        '@keyframes mfTwinkle{0%,100%{opacity:0;transform:scale(.4)}50%{opacity:1;transform:scale(1)}}' +
        '@media (max-width:767.98px){.mf-ttl{padding:10px 30px;bottom:10px}.mf-tag{letter-spacing:2px}.mf-cn{bottom:10px}.mf-cn.r{right:calc(2% + 56px)}' +
        '.mf-h1,.mf-h2{display:none}.mf-emo{font-size:24px}}' +
        // simple look: no big corner stickers, smaller greeting
        '.mf-cn{display:none!important}' +
        '.mf-ondark .mf-s-card .mf-tag{color:#fff!important;text-shadow:0 1px 3px rgba(0,0,0,.8)!important}' +
        '.mf-title{font-size:clamp(26px,2.9vw,42px)!important}.mf-long .mf-title{font-size:clamp(20px,2.3vw,32px)!important}' +
        '.mf-tag{margin-top:6px;font-size:12px!important;letter-spacing:3px}' +
        '.mf-s-card{padding:8px 46px}.mf-s-card .mf-deco:before,.mf-s-card .mf-deco:after{font-size:18px}.mf-s-card .mf-deco:before{left:14px}.mf-s-card .mf-deco:after{right:14px}' +
        '.mf-s-card .mf-title{text-shadow:0 0 12px rgba(255,255,255,.95),0 0 3px #fff!important}.mf-s-card .mf-tag{text-shadow:0 0 6px #fff,0 0 2px #fff!important}' +
        '.mf-ttl.mf-left{transform:none;text-align:left;padding-left:0}.mf-left .mf-tag{justify-content:flex-start!important}.mf-left .mf-tag:before,.mf-left .mf-deco:before{content:none!important;display:none!important}' +
        '.mf-dock .mf-ttl.mf-left{transform:translateX(-50%);text-align:center;padding-left:46px}.mf-dock .mf-left .mf-tag{justify-content:center!important}.mf-dock .mf-left .mf-tag:before,.mf-dock .mf-left .mf-deco:before{display:block}' +
        '.mf-dock .mf-title{font-size:clamp(20px,2.2vw,32px)!important}.mf-dock{height:96px}' +
        // panel: gold ribbon with folded brown ends, an icon on each side, close button inside
        '.mf-ttl.mf-s-panel{display:flex;align-items:center;gap:16px;width:max-content;max-width:calc(100% - 60px);padding:9px 16px 10px 22px;box-sizing:border-box;' +
        'background:linear-gradient(180deg,#fbe08a 0,#eebf3c 48%,#d9a21b 100%);border-radius:3px;box-shadow:inset 0 0 0 3px #eebf3c,inset 0 0 0 4px rgba(90,45,18,.45),0 8px 20px rgba(64,37,21,.3)}' +
        '.mf-ttl.mf-s-panel:before,.mf-ttl.mf-s-panel:after{content:"";display:block;position:absolute;inset:auto;top:8px;bottom:-8px;width:28px;background:#6b3a1a;opacity:1;border-radius:0;z-index:0;-webkit-mask-image:none;mask-image:none}' +
        '.mf-ttl.mf-s-panel:before{left:-28px;clip-path:polygon(0 0,100% 0,100% 100%,0 100%,40% 50%)}' +
        '.mf-ttl.mf-s-panel:after{right:-28px;clip-path:polygon(0 0,100% 0,60% 50%,100% 100%,0 100%)}' +
        '.mf-s-panel .mf-deco{left:0;top:0;width:100%;height:100%;transform:none}' +
        '.mf-s-panel .mf-deco:before,.mf-s-panel .mf-deco:after{content:"";position:absolute;top:100%;width:14px;height:8px;background:#3a1d0c}' +
        '.mf-s-panel .mf-deco:before{left:0;clip-path:polygon(0 0,100% 0,0 100%)}.mf-s-panel .mf-deco:after{right:0;clip-path:polygon(0 0,100% 0,100% 100%)}' +
        '.mf-ttl.mf-s-panel .mf-title{font-family:Montserrat,Jost,Arial,sans-serif;font-style:normal;font-weight:800;font-size:clamp(18px,1.8vw,25px)!important;letter-spacing:1.5px;text-transform:uppercase;color:#402515!important;text-shadow:0 1px 0 rgba(255,255,255,.45)!important}' +
        '.mf-ttl.mf-s-panel .mf-tag{margin-top:3px;font-size:13px!important;letter-spacing:1px;text-transform:none;color:#5a1f10!important;text-shadow:none!important}' +
        '.mf-pi{flex:none;font-size:26px;line-height:1}' +
        '.mf-s-panel .mf-x{position:static;flex:none;width:26px;height:26px;line-height:26px;background:#402515;color:#fbe08a;opacity:1}.mf-s-panel .mf-x:hover{background:#8b1a1a;color:#fff}' +
        // phones: lift the back-to-top button so it does not cover the close button
        '@media (max-width:767.98px){body:has(.mf-dock.mf-clear.on) .back-to-top{bottom:64px!important}}' +
        '.mf-dock.mf-clear{background:none}.mf-dock .mf-ttl.mf-s-panel{bottom:14px!important}' +
        '@media (max-width:767.98px){.mf-ttl.mf-s-panel{gap:8px;padding:6px 9px 6px 11px;max-width:calc(100% - 36px)}.mf-dock .mf-ttl.mf-s-panel{bottom:8px!important}' +
        '.mf-dock .mf-s-panel .mf-title{font-size:15px!important;letter-spacing:.5px;white-space:nowrap}.mf-pi{font-size:19px}' +
        '.mf-ttl.mf-s-panel:before,.mf-ttl.mf-s-panel:after{width:16px;top:5px;bottom:-5px}.mf-ttl.mf-s-panel:before{left:-16px}.mf-ttl.mf-s-panel:after{right:-16px}.mf-s-panel .mf-deco:before,.mf-s-panel .mf-deco:after{width:9px;height:5px}}' +
        '@media (prefers-reduced-motion:reduce){.mf-hang,.mf-cn,.mf-bulb,.mf-flag,.mf-fly{animation:none}.mf-fly{display:none}}';
    css +=
        '.mf-deco{position:absolute;left:50%;top:50%;z-index:-2;pointer-events:none;transform:translate(-50%,-50%)}' +
        '@keyframes mfSpin{from{transform:translate(-50%,-50%) rotate(0)}to{transform:translate(-50%,-50%) rotate(360deg)}}' +
        '@keyframes mfTurn{to{transform:rotate(360deg)}}' +
        // frosted glass card with turning ornaments
        '.mf-s-card{padding:14px 62px 13px}.mf-s-card:before{display:none}' +
        '.mf-s-card .mf-deco{left:0;top:0;width:100%;height:100%;transform:none;background:none;' +
        'box-sizing:border-box}' +
        '.mf-s-card .mf-deco:before,.mf-s-card .mf-deco:after{content:var(--orn);position:absolute;top:50%;transform:translateY(-50%);font-size:26px;line-height:1;color:var(--ac2);opacity:.85;animation:mfTwirl 6s linear infinite}' +
        '.mf-s-card .mf-deco:before{left:20px}.mf-s-card .mf-deco:after{right:20px;animation-direction:reverse}' +
        '@keyframes mfTwirl{from{transform:translateY(-50%) rotate(0)}to{transform:translateY(-50%) rotate(360deg)}}' +
        '.mf-s-card .mf-title{color:var(--ac)!important;text-shadow:0 1px 0 #fff,0 0 14px rgba(255,255,255,.95),0 0 4px rgba(255,255,255,.9)!important}' +
        '.mf-s-card .mf-tag{color:var(--ac2)!important;text-shadow:0 0 8px #fff,0 0 3px #fff!important;display:flex;align-items:center;justify-content:center;white-space:nowrap}' +
        '.mf-s-card .mf-tag:before,.mf-s-card .mf-tag:after{content:"";flex:0 0 26px;height:1px;background:currentColor;margin:0 10px;opacity:.55}' +
        // rangoli medallion turning behind the greeting
        '.mf-s-rangoli .mf-deco{width:270px;height:270px;border-radius:50%;opacity:.5;animation:mfSpin 45s linear infinite;' +
        'background:repeating-conic-gradient(var(--r1) 0 7.5deg,var(--r2) 7.5deg 15deg,var(--r3) 15deg 22.5deg,var(--r4) 22.5deg 30deg);' +
        '-webkit-mask:radial-gradient(circle,transparent 0 30%,#000 32% 44%,transparent 45% 48%,#000 49% 60%,transparent 70%);mask:radial-gradient(circle,transparent 0 30%,#000 32% 44%,transparent 45% 48%,#000 49% 60%,transparent 70%)}' +
        // sun rays
        '.mf-s-sunburst .mf-deco{width:640px;height:640px;border-radius:50%;background:repeating-conic-gradient(var(--ray) 0 6deg,transparent 6deg 15deg);' +
        '-webkit-mask:radial-gradient(circle,#000 0 18%,transparent 66%);mask:radial-gradient(circle,#000 0 18%,transparent 66%);animation:mfSpin 70s linear infinite}' +
        // colour splashes
        '.mf-s-splash .mf-deco{width:118%;height:175%}' +
        '.mf-s-splash .mf-deco b{position:absolute;border-radius:50%;filter:blur(14px);opacity:.42;animation:mfPulse 2.6s ease-in-out infinite alternate}' +
        '@keyframes mfPulse{from{transform:scale(.8)}to{transform:scale(1.12)}}' +
        // waving tricolour + Ashoka chakra
        '.mf-s-flag:before{display:none}.mf-s-flag{padding:20px 80px 14px}' +
        '.mf-s-flag .mf-deco{width:100%;height:100%;border-radius:6px;background:linear-gradient(180deg,#ff9933 0 33.3%,#fff 33.3% 66.6%,#138808 66.6%);' +
        '-webkit-mask:linear-gradient(90deg,transparent,#000 14%,#000 86%,transparent);mask:linear-gradient(90deg,transparent,#000 14%,#000 86%,transparent);animation:mfWave 2.8s ease-in-out infinite alternate}' +
        '@keyframes mfWave{from{transform:translate(-50%,-50%) skewY(-1.6deg)}to{transform:translate(-50%,-50%) skewY(1.6deg)}}' +
        '.mf-s-flag .mf-title{text-shadow:0 1px 0 #fff,0 0 10px rgba(255,255,255,.9)!important}.mf-s-flag .mf-tag{color:#fff!important;text-shadow:0 1px 2px rgba(0,0,0,.5)}' +
        '.mf-chakra{position:absolute;left:50%;top:-30px;width:42px;height:42px;margin-left:-21px;border-radius:50%;border:3px solid #000080;background:#fff;' +
        'background-image:radial-gradient(circle,#000080 0 14%,transparent 15%),repeating-conic-gradient(#000080 0 2deg,transparent 2deg 15deg);animation:mfTurn 6s linear infinite;box-shadow:0 2px 8px rgba(0,0,0,.25)}' +
        // ornate frame
        '.mf-s-frame .mf-deco{left:14px;right:14px;top:6px;bottom:6px;width:auto;height:auto;transform:none;border:2px solid var(--fr);outline:1px solid var(--fr);outline-offset:5px;border-radius:16px}' +
        '.mf-s-frame .mf-deco:before,.mf-s-frame .mf-deco:after{content:"";position:absolute;top:50%;width:13px;height:13px;margin-top:-6.5px;background:var(--fr);transform:rotate(45deg)}' +
        '.mf-s-frame .mf-deco:before{left:-14px}.mf-s-frame .mf-deco:after{right:-14px}' +
        // scene pieces
        '.mf-ember{position:absolute;left:0;right:0;bottom:0;height:50%;z-index:0;background:radial-gradient(ellipse at 50% 100%,rgba(255,110,0,.5),rgba(255,170,0,.12) 45%,transparent 72%);animation:mfFlick 1.4s ease-in-out infinite alternate}' +
        '@keyframes mfFlick{from{opacity:.6}to{opacity:1}}' +
        '.mf-diyas{position:absolute;left:0;right:0;top:6px;display:flex;justify-content:space-around;z-index:1}' +
        '.mf-diyas span{font-size:20px;line-height:1;animation:mfDiya 1.8s ease-in-out infinite alternate}' +
        '@keyframes mfDiya{from{opacity:.65}to{opacity:1}}' +
        '.mf-fw{position:absolute;width:0;height:0;z-index:1}' +
        '.mf-fw b{position:absolute;left:0;top:0;width:3px;height:24px;margin-left:-1.5px;border-radius:2px;background:linear-gradient(to bottom,transparent,var(--c));' +
        'transform-origin:50% 0;opacity:0;animation:mfBoom 2.8s ease-out infinite}' +
        '@keyframes mfBoom{0%{opacity:0;transform:rotate(var(--a)) translateY(0) scaleY(.2)}12%{opacity:1}70%{opacity:.9}100%{opacity:0;transform:rotate(var(--a)) translateY(38px) scaleY(1)}}' +
        '.mf-spin{animation:mfTurn 7s linear infinite!important}' +
        '.mf-hat{position:absolute;top:-34px;left:-22px;width:74px;height:64px;z-index:6;pointer-events:none;transform:rotate(-24deg);filter:drop-shadow(0 4px 4px rgba(0,0,0,.3))}' +
        '.mf-hat i{position:absolute;display:block}' +
        '.mf-hat .c{left:8px;bottom:12px;width:56px;height:50px;background:linear-gradient(135deg,#ef4444,#b91c1c);clip-path:polygon(0 100%,100% 100%,72% 0)}' +
        '.mf-hat .b{left:0;bottom:0;width:72px;height:17px;border-radius:9px;background:#fff;box-shadow:inset 0 -3px 0 #e5e7eb}' +
        '.mf-hat .p{left:41px;top:-7px;width:17px;height:17px;border-radius:50%;background:#fff;box-shadow:inset -2px -2px 0 #e5e7eb}' +
        '.mf-ov.mf-off *{animation-play-state:paused!important}' +
        '.mf-still [class^="mf-"],.mf-still [class^="mf-"] *,.mf-still [class^="mf-"]:before,.mf-still [class^="mf-"]:after,.mf-still [class^="mf-"] *:before,.mf-still [class^="mf-"] *:after{animation:none!important}' +
        '.mf-still .mf-fx>i,.mf-still .mf-fw,.mf-still .mf-fly{display:none!important}' +
        '@media (max-width:767.98px){.mf-s-rangoli .mf-deco{width:250px;height:250px}.mf-s-sunburst .mf-deco{width:380px;height:380px}' +
        '.mf-s-card{padding:10px 44px}.mf-s-card .mf-deco:before,.mf-s-card .mf-deco:after{font-size:18px}.mf-s-card .mf-deco:before{left:12px}.mf-s-card .mf-deco:after{right:12px}.mf-s-flag{padding:16px 36px 10px}.mf-diyas span{font-size:15px}.mf-hat{transform:rotate(-24deg) scale(.7)}}' +
        '@media (prefers-reduced-motion:reduce){.mf-deco,.mf-deco:before,.mf-deco:after,.mf-chakra,.mf-title,.mf-ember,.mf-diyas span,.mf-spin{animation:none!important}.mf-fw{display:none}}';
    var st = document.createElement('style');
    st.textContent = css;
    document.head.appendChild(st);

    function rnd(a, b) { return a + Math.random() * (b - a); }
    function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; }

    /* ---------- Top of the page: garland + hanging ornaments ---------- */
    var hdrDeco = null;
    var topDeco = el('div', 'mf-top');
    topDeco.setAttribute('aria-hidden', 'true');
    if (th.garland) {
        var garland = el('div', 'mf-garland');
        var W = Math.max(window.innerWidth, 1920), type = th.garland[0], cols = th.garland[1] || [], i;
        if (type === 'lights') {
            garland.appendChild(el('div', 'mf-wire'));
            for (i = 0; i * 30 < W; i++) {
                var b = el('i', 'mf-bulb');
                b.style.left = (10 + i * 30) + 'px';
                b.style.background = cols[i % cols.length];
                b.style.boxShadow = '0 0 9px ' + cols[i % cols.length];
                b.style.animationDelay = (i % 2 ? -0.8 : 0) + 's';
                garland.appendChild(b);
            }
        } else if (type === 'bunting') {
            garland.appendChild(el('div', 'mf-wire'));
            for (i = 0; i * 24 < W; i++) {
                var fl = el('i', 'mf-flag');
                fl.style.left = (4 + i * 24) + 'px';
                fl.style.background = cols[i % cols.length] === '#ffffff' ? '#f8fafc' : cols[i % cols.length];
                fl.style.animationDelay = -rnd(0, 2.6) + 's';
                garland.appendChild(fl);
            }
        } else if (type === 'toran') {
            for (i = 0; i * 8 < W; i++) {
                var bd = el('i', 'mf-bead');
                bd.style.left = (i * 8) + 'px';
                bd.style.background = i % 2 ? '#facc15' : '#f97316';
                garland.appendChild(bd);
                if (i % 12 === 6) { var lf = el('i', 'mf-leaf'); lf.style.left = (i * 8) + 'px'; garland.appendChild(lf); }
            }
        }
        topDeco.appendChild(garland);
        // the same string of lights under the sticky header, seen while scrolling
        var hdr = document.querySelector('.mmw-header');
        if (hdr) { hdrDeco = el('div', 'mf-hdr'); hdrDeco.setAttribute('aria-hidden', 'true'); hdrDeco.appendChild(garland.cloneNode(true)); hdr.appendChild(hdrDeco); }
    }
    if (th.hang) {
        ['left', 'right'].forEach(function (side) {
            [0, 1].forEach(function (n) {
                var h = el('div', 'mf-hang mf-h' + n);
                h.style[side] = [2, 24][n] + 'px';
                h.style.animationDelay = -rnd(0, 3.2) + 's';
                h.style.animationDuration = rnd(2.6, 3.8) + 's';
                var s = el('span', 'mf-str');
                s.style.height = [62, 30][n] + 'px';
                h.appendChild(s);
                var kind = th.hang[0], items = th.hang[1], item;
                if (kind === 'emoji') { item = el('span', 'mf-emo'); item.textContent = items[n % items.length]; }
                else { item = el('span', kind === 'lantern' ? 'mf-lantern' : 'mf-ball'); item.style.setProperty('--c', items[(n + (side === 'right' ? 1 : 0)) % items.length]); }
                h.appendChild(item);
                topDeco.appendChild(h);
            });
        });
    }
    document.body.appendChild(topDeco);

    /* ---------- Overlay on the first section of the page ---------- */
    var host = document.getElementById('mmwSearch');
    host = host ? host.nextElementSibling : null;
    while (host && /^(SCRIPT|STYLE|LINK)$/.test(host.tagName)) host = host.nextElementSibling;
    if (!host) { return; }
    if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
    // the greeting goes in the strip at the bottom of the screen, so the page itself never moves

    var ov = el('div', 'mf-ov mf-fx' + (th.dark ? ' mf-dark' : ' mf-lite'));
    var ttl = el('div', 'mf-ttl');
    ttl.style.setProperty('--bg', th.bg);
    ttl.style.color = th.t;
    var tEl = el('div', 'mf-title'), gEl = el('div', 'mf-tag');
    gEl.style.color = th.g;
    ttl.appendChild(tEl); ttl.appendChild(gEl);
    var cnL = el('span', 'mf-cn l'), cnR = el('span', 'mf-cn r');
    cnL.setAttribute('aria-hidden', 'true'); cnR.setAttribute('aria-hidden', 'true');
    ov.appendChild(cnL); ov.appendChild(cnR); ov.appendChild(ttl);

    /* ---------- This festival's own style ---------- */
    var look = LOOK[f[3]] || { title: 'glow' };
    var deco = el('span', 'mf-deco');
    deco.setAttribute('aria-hidden', 'true');
    ttl.insertBefore(deco, ttl.firstChild);
    ttl.classList.add('mf-s-' + look.title);
    var gc = (th.garland && th.garland[1]) || ['#f97316', '#facc15', '#db2777', '#16a34a'];
    // dark banner (its text is light): use light colours for the tagline
    var hd = host.querySelector('p');
    if (hd) { var rgb = (getComputedStyle(hd).color.match(/\d+/g) || [0, 0, 0]).map(Number); if (rgb[0] * .3 + rgb[1] * .59 + rgb[2] * .11 > 160) ov.classList.add('mf-ondark'); }
    if (look.title === 'card') { ttl.style.setProperty('--ac', look.ac); ttl.style.setProperty('--ac2', look.ac2); ttl.style.setProperty('--orn', look.orn); }
    if (look.title === 'rangoli') {
        var rc = f[3] === 'diwali' ? ['#f97316', '#facc15', '#dc2626', '#16a34a'] : ['#f97316', '#facc15', '#db2777', '#0ea5e9'];
        rc.forEach(function (c, n) { ttl.style.setProperty('--r' + (n + 1), c); });
    }
    if (look.title === 'sunburst') ttl.style.setProperty('--ray', look.ray || 'rgba(245,170,0,.32)');
    if (look.title === 'frame') ttl.style.setProperty('--fr', th.t);
    if (look.title === 'splash') {
        var sc = th.hang && th.hang[0] === 'ball' ? th.hang[1] : gc;
        [[2, 10, 34], [70, 4, 30], [24, 58, 26], [84, 56, 32], [44, -8, 22], [8, 62, 20]].forEach(function (b, n) {
            var blob = el('b');
            blob.style.left = b[0] + '%'; blob.style.top = b[1] + '%';
            blob.style.width = blob.style.height = b[2] + '%';
            blob.style.background = sc[n % sc.length];
            blob.style.animationDelay = -n * 0.4 + 's';
            deco.appendChild(blob);
        });
    }
    var scene = look.scene || [];
    var hats = [];
    scene.forEach(function (part) {
        if (part === 'chakra') { var ch = el('span', 'mf-chakra'); ch.setAttribute('aria-hidden', 'true'); ttl.appendChild(ch); }
        if (part === 'ember') ov.insertBefore(el('div', 'mf-ember'), ov.firstChild);
        if (part === 'gears') cnL.classList.add('mf-spin');
        if (part === 'diyas') {
            var row = el('div', 'mf-diyas');
            row.setAttribute('aria-hidden', 'true');
            for (var d = 0; d < Math.max(5, Math.round(window.innerWidth / 120)); d++) {
                var dy = el('span'); dy.textContent = '🪔'; dy.style.animationDelay = -rnd(0, 1.8) + 's'; row.appendChild(dy);
            }
            ov.appendChild(row);
        }
        if (part === 'crackers' && !reduced) crackers();
        if (part === 'fireworks' && !reduced) {
            var fwc = ['#facc15', '#f472b6', '#60a5fa', '#34d399', '#fb923c', '#ffffff'];
            for (var w = 0; w < (window.innerWidth < 768 ? 3 : 6); w++) {
                var fw = el('div', 'mf-fw');
                fw.style.left = rnd(6, 94) + '%'; fw.style.top = rnd(4, 26) + '%';
                var delay = -rnd(0, 2.8) + 's', col = fwc[w % fwc.length];
                for (var r = 0; r < 12; r++) {
                    var ray = el('b');
                    ray.style.setProperty('--a', r * 30 + 'deg');
                    ray.style.setProperty('--c', col);
                    ray.style.animationDelay = delay;
                    ray.style.animationDuration = (2.4 + w * 0.15) + 's';
                    fw.appendChild(ray);
                }
                ov.appendChild(fw);
            }
        }
        if (part === 'santa') {
            // a Santa hat on the corner of the machine photo(s)
            var targets = host.querySelectorAll('.hx-frame');
            if (!targets.length) {
                var best = null;
                host.querySelectorAll('img').forEach(function (im) { if (!best || im.offsetWidth > best.offsetWidth) best = im; });
                if (best && best.offsetWidth > 200) targets = [best.parentElement];
            }
            Array.prototype.forEach.call(targets, function (t) {
                if (getComputedStyle(t).position === 'static') t.style.position = 'relative';
                var hat = el('span', 'mf-hat', '<i class="c"></i><i class="b"></i><i class="p"></i>');
                hat.setAttribute('aria-hidden', 'true');
                t.appendChild(hat);
                hats.push(hat);
            });
        }
    });
    // New Year crackers on a canvas: rockets climb and burst, a sparkler burns at each end of the greeting.
    // Stops by itself when the banner is off screen, the tab is hidden or the greeting is closed.
    function crackers() {
        var cv = el('canvas'), g = cv.getContext && cv.getContext('2d');
        if (!g) return;
        cv.setAttribute('aria-hidden', 'true');
        cv.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;z-index:1';
        ov.insertBefore(cv, ov.firstChild);
        var COL = [['#e11d48', '#fb7185'], ['#d97706', '#fcd34d'], ['#2563eb', '#60a5fa'], ['#059669', '#34d399'], ['#9333ea', '#d8a4fe'], ['#ea580c', '#fdba74']];
        var W = 0, H = 0, rockets = [], bits = [], next = 0, last = 0, colour = 0;
        function bit(x, y, vx, vy, life, c, w, drag, grav) { bits.push({ x: x, y: y, vx: vx, vy: vy, t: 0, life: life, c: c, w: w, drag: drag, grav: grav }); }
        function burst(k) {
            var small = W < 768, kind = Math.floor(rnd(0, 3)), n = small ? 34 : 60, power = small ? 150 : 250, c = k.c;
            for (var q = 0; q < n; q++) {
                var a = q / n * Math.PI * 2 + rnd(-.04, .04);
                var v = kind === 1 ? power * (q % 2 ? .95 : .5) : power * rnd(.25, 1);              // 1: double ring
                if (kind === 2) bit(k.x, k.y, Math.cos(a) * v * .8, Math.sin(a) * v * .8, rnd(1.5, 2.2), q % 4 ? '#d9a21b' : '#fde68a', 1.8, 1.5, 95);   // 2: golden willow
                else bit(k.x, k.y, Math.cos(a) * v, Math.sin(a) * v, rnd(.9, 1.5), c[q % 3 ? 0 : 1], 2.4, 1.9, 60);
            }
        }
        function frame(now) {
            if (still) cv.remove();
            if (!cv.isConnected) return;
            requestAnimationFrame(frame);
            if (document.hidden || ov.classList.contains('mf-off')) { last = 0; return; }
            var dt = last ? Math.min((now - last) / 1000, .05) : .016, d = Math.min(window.devicePixelRatio || 1, 1.5), q, o;
            last = now;
            if (cv.width !== Math.round(ov.clientWidth * d) || cv.height !== Math.round(ov.clientHeight * d)) {
                W = ov.clientWidth; H = ov.clientHeight;
                cv.width = Math.round(W * d); cv.height = Math.round(H * d);
            }
            g.setTransform(d, 0, 0, d, 0, 0);
            g.clearRect(0, 0, W, H);
            g.lineCap = 'round';
            next -= dt;
            if (next <= 0) {
                next = W < 768 ? rnd(1.3, 2.1) : rnd(.6, 1.2);
                var top = H * rnd(.12, .42), sec = rnd(.8, 1.1);
                rockets.push({ x: W * rnd(.06, .94), y: H, y0: H, y1: top, t: 0, sec: sec, dx: rnd(-40, 40), c: COL[colour++ % COL.length] });
            }
            for (q = rockets.length - 1; q >= 0; q--) {
                o = rockets[q]; o.t += dt / o.sec; o.x += o.dx * dt;
                o.y = o.y0 + (o.y1 - o.y0) * (1 - Math.pow(1 - Math.min(o.t, 1), 2));
                bit(o.x, o.y, rnd(-14, 14), rnd(30, 90), rnd(.25, .5), Math.random() < .5 ? '#f59e0b' : '#fcd34d', 2, 1, 40);
                if (o.t >= 1) { burst(o); rockets.splice(q, 1); }
            }
            // sparklers, only while the greeting is on the banner
            if (look.title === 'panel' && ttl.parentNode === ov) {
                var b0 = ov.getBoundingClientRect(), b1 = ttl.getBoundingClientRect();
                [b1.left - b0.left - 14, b1.right - b0.left + 14].forEach(function (x) {
                    for (var m = 0; m < 2; m++) {
                        var a = rnd(0, Math.PI * 2), v = rnd(50, 170);
                        bit(x, b1.top - b0.top - 2, Math.cos(a) * v, Math.sin(a) * v, rnd(.15, .4), ['#f59e0b', '#fcd34d', '#ea580c'][m + (Math.random() < .3 ? 1 : 0)], 1.6, 2, 120);
                    }
                });
            }
            for (q = bits.length - 1; q >= 0; q--) {
                o = bits[q]; o.t += dt;
                if (o.t >= o.life) { bits[q] = bits[bits.length - 1]; bits.pop(); continue; }
                var f1 = Math.exp(-o.drag * dt);
                o.vx *= f1; o.vy = o.vy * f1 + o.grav * dt;
                o.x += o.vx * dt; o.y += o.vy * dt;
                g.globalAlpha = Math.min(1, (1 - o.t / o.life) * 1.6);
                g.strokeStyle = o.c; g.lineWidth = o.w;
                g.beginPath(); g.moveTo(o.x, o.y); g.lineTo(o.x - o.vx * .07, o.y - o.vy * .07); g.stroke();
            }
            g.globalAlpha = 1;
        }
        requestAnimationFrame(frame);
    }
    var FLY = { kites: ['🪁', 1], kids: ['🎈 🎈 🎈', 1] };
    if (FLY[f[3]] && !reduced) {
        var fly = el('div', 'mf-fly' + (FLY[f[3]][1] ? ' ltr' : ''));
        fly.textContent = FLY[f[3]][0];
        fly.style.animationDelay = '-9s';
        fly.setAttribute('aria-hidden', 'true');
        ov.appendChild(fly);
    }
    var close = el('button', 'mf-x', '&times;');
    close.type = 'button';
    close.setAttribute('aria-label', 'Close festival greeting');
    var piL = null, piR = null;
    if (look.title === 'panel') {
        var txt = el('div');
        txt.appendChild(tEl); txt.appendChild(gEl);
        piL = el('span', 'mf-pi'); piR = el('span', 'mf-pi');
        [piL, piR].forEach(function (n) { n.setAttribute('aria-hidden', 'true'); });
        [piL, txt, piR, close].forEach(function (n) { ttl.appendChild(n); });
    } else ov.appendChild(close);

    function show(x) {
        tEl.textContent = x.title; gEl.textContent = x.tagline;
        cnL.textContent = x.icons[0]; cnR.textContent = x.icons[1];
        if (piL) { piL.textContent = x.icons[0]; piR.textContent = x.icons[1]; }
        ttl.classList.toggle('mf-long', x.title.length > 24);
        ttl.classList.toggle('mf-mid', x.title.length > 15 && x.title.length <= 24);
        setTimeout(place, 0);
        ov.setAttribute('aria-label', x.title);
    }
    show(slides[0]);
    if (slides.length > 1) {                                   // several festivals today: take turns
        var cur = 0;
        setInterval(function () {
            ttl.classList.add('mf-fade');
            setTimeout(function () { cur = (cur + 1) % slides.length; show(slides[cur]); ttl.classList.remove('mf-fade'); }, 450);
        }, 5000);
    }

    /* ---------- Particles ---------- */
    var P = {
        snow:      { cls: 'fall', c: ['#ffffff', '#f1f5f9', '#e2e8f0'], size: [5, 11], round: 1, shadow: '0 0 4px rgba(64,37,21,.35)', dur: [7, 12] },
        petals:    { cls: 'fall', c: ['#FF9933', '#F5B400', '#FF7A00', '#E8590C', '#FFC93C'], size: [9, 15], petal: 1, dur: [6, 10] },
        leaves:    { cls: 'fall', c: ['#16a34a', '#22c55e', '#4ade80', '#15803d'], size: [10, 16], petal: 1, dur: [6, 10] },
        confetti:  { cls: 'fall', c: ['#D4A017', '#F5C842', '#E63946', '#2A9D8F', '#457B9D', '#ffffff'], size: [7, 12], rect: 1, dur: [5, 9] },
        tricolour: { cls: 'fall', c: ['#FF9933', '#FF9933', '#ffffff', '#138808', '#138808', '#000080'], size: [7, 12], rect: 1, shadow: '0 0 2px rgba(0,0,0,.25)', dur: [5, 9] },
        sparks:    { cls: 'rise', c: ['#FFB703', '#FB8500', '#FFD166', '#F5C842'], size: [3, 7], glow: 1, dur: [3, 6] },
        diya:      { cls: 'rise', c: ['#FFD166', '#F5C842', '#FFB703', '#fff3b0'], size: [3, 8], glow: 1, dur: [3.5, 6.5] },
        colours:   { cls: 'burst', c: ['#FF006E', '#8338EC', '#3A86FF', '#FFBE0B', '#06D6A0', '#FB5607'], size: [60, 140], dur: [2.5, 4] },
        stars:     { cls: 'twinkle', c: ['#F5C842', '#ffffff', '#FFE08A'], size: [7, 13], star: 1, dur: [2, 3.5] },
        goldstars: { cls: 'twinkle', c: ['#d9a21b', '#f5c842', '#a8322a'], size: [9, 18], star: 1, dur: [2, 4] },
        redstars:  { cls: 'twinkle', c: ['#F5C842', '#e11d48', '#ffffff'], size: [7, 12], star: 1, dur: [2, 3.5] },
        hearts:    { cls: 'rise', emoji: ['💖', '❤️', '💕', '💗'], size: [16, 28], dur: [6, 10] },
        balloons:  { cls: 'rise', emoji: ['🎈', '🎈', '🎈', '🎉'], size: [22, 36], dur: [8, 13] }
    };
    function addParticles(p, n, box) {
        box = box || ov;
        for (var j = 0; j < n; j++) {
            var e = document.createElement('i');
            var sz = rnd(p.size[0], p.size[1]), d = rnd(p.dur[0], p.dur[1]);
            var c = p.c[Math.floor(Math.random() * p.c.length)];
            e.className = p.cls;
            if (p.emoji) {                                   // emoji particles (hearts, balloons)
                e.textContent = p.emoji[Math.floor(Math.random() * p.emoji.length)];
                e.style.fontSize = sz + 'px'; e.style.left = rnd(0, 96) + '%'; e.style.fontStyle = 'normal';
                e.style.setProperty('--dx', rnd(-60, 60) + 'px');
                e.style.animationDuration = d + 's'; e.style.animationDelay = -rnd(0, d) + 's';
                box.appendChild(e);
                continue;
            }
            e.style.width = sz + 'px';
            e.style.height = (p.rect ? sz * 0.45 : sz) + 'px';
            e.style.background = c;
            e.style.left = rnd(0, 100) + '%';
            if (p.cls === 'burst' || p.cls === 'twinkle') e.style.top = rnd(4, 88) + '%';
            if (p.round) e.style.borderRadius = '50%';
            if (p.petal) e.style.borderRadius = '60% 0 60% 0';
            if (p.shadow) e.style.boxShadow = p.shadow;
            if (p.glow) e.style.boxShadow = '0 0 ' + (sz * 1.8) + 'px ' + c;
            if (p.star) e.style.clipPath = 'polygon(50% 0,61% 39%,100% 50%,61% 61%,50% 100%,39% 61%,0 50%,39% 39%)';
            e.style.setProperty('--dx', rnd(-90, 90) + 'px');
            e.style.setProperty('--r', rnd(-540, 540) + 'deg');
            e.style.animationDuration = d + 's';
            e.style.animationDelay = -rnd(0, d) + 's';   // already in flight when the page opens
            box.appendChild(e);
        }
    }
    if (!reduced && th.fx) {
        var small = window.innerWidth < 768;
        var spec = {}, base2 = P[th.fx] || P.petals;
        for (k in base2) spec[k] = base2[k];
        if (th.fxc) spec.c = th.fxc;
        addParticles(spec, spec.cls === 'burst' || spec.cls === 'twinkle' ? (small ? 5 : 10) : (small ? 8 : 18));
        if (th.fx === 'diya') addParticles(P.petals, small ? 4 : 7);            // Diwali: sparks + marigold petals
        if (th.extra) addParticles(P[th.extra], small ? 4 : 8);
        if (scene.indexOf('hearts') >= 0) addParticles(P.hearts, small ? 3 : 6);
        if (scene.indexOf('balloons') >= 0) addParticles(P.balloons, small ? 3 : 5);
    }
    host.appendChild(ov);
    function stopMotion() { still = true; document.documentElement.classList.add('mf-still'); }
    if (reduced) stopMotion(); else setTimeout(stopMotion, MOTION_MS);

    // the greeting (with its corner icons) sits in a strip at the bottom of the screen; lights show under the header on scroll
    var dock = el('div', 'mf-dock ' + (th.dark ? 'mf-dark' : 'mf-lite') + (look.title === 'panel' ? ' mf-clear' : ''));
    dock.style.cssText = ov.style.cssText;
    document.body.appendChild(dock);
    [cnL, cnR, ttl].forEach(function (n) { dock.appendChild(n); });
    dock.classList.add('on');
    function onScroll() {
        if (hdrDeco) hdrDeco.classList.toggle('on', window.scrollY > 60);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    function place() {
        ov.style.setProperty('--h', (host.offsetHeight + 30) + 'px');
    }
    place();
    window.addEventListener('resize', place);
    window.addEventListener('load', place);
    setTimeout(place, 1500);
    if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (en) { ov.classList.toggle('mf-off', !en[0].isIntersecting); }).observe(ov);
    }

    close.addEventListener('click', function () {
        store(key, '1');
        ov.style.transition = 'opacity .4s';
        ov.style.opacity = '0';
        topDeco.remove();
        hats.forEach(function (h) { h.remove(); });
        if (hdrDeco) hdrDeco.remove();
        dock.remove();
        setTimeout(function () { ov.remove(); }, 450);
    });
    }
    // Wait until the page itself is ready to use, then until the browser is idle.
    setTimeout(function () {
        if ('requestIdleCallback' in window) window.requestIdleCallback(run, { timeout: 3000 });
        else run();
    }, 1500);
})();

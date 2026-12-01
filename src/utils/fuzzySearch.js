// Smart fuzzy + phonetic search for Chapter One Cafe menu items

const PHONETIC_ALIASES = {
  piza: 'pizza',
  pizaa: 'pizza',
  pizz: 'pizza',
  pizzas: 'pizza',
  burgr: 'burger',
  brger: 'burger',
  barger: 'burger',
  buger: 'burger',
  burgers: 'burger',
  paner: 'paneer',
  panir: 'paneer',
  panner: 'paneer',
  paneer: 'paneer',
  aalu: 'aloo',
  alu: 'aloo',
  allo: 'aloo',
  tikki: 'tikki',
  tiki: 'tikki',
  tika: 'tikka',
  cofe: 'coffee',
  coffe: 'coffee',
  cofee: 'coffee',
  koffee: 'coffee',
  kofee: 'coffee',
  chiz: 'cheese',
  cheez: 'cheese',
  chees: 'cheese',
  chese: 'cheese',
  cheesy: 'cheesy',
  chezy: 'cheesy',
  momoz: 'momos',
  momo: 'momos',
  momoos: 'momos',
  sandwitch: 'sandwich',
  sanwich: 'sandwich',
  sandvich: 'sandwich',
  sandwhich: 'sandwich',
  frise: 'fries',
  frys: 'fries',
  fry: 'fries',
  mojto: 'mojito',
  mohito: 'mojito',
  mojito: 'mojito',
  margrita: 'margherita',
  margerita: 'margherita',
  margharita: 'margherita',
  margreta: 'margherita',
  alfred: 'alfredo',
  alfreado: 'alfredo',
  arabiata: 'arabita',
  arrabbiata: 'arabita',
  tandori: 'tandoori',
  tanduri: 'tandoori',
  kurkura: 'kurkure',
  kurkuri: 'kurkure',
  shek: 'shake',
  shak: 'shake',
  shakes: 'shake',
  spcial: 'special',
  speical: 'special',
  specal: 'special',
  garlik: 'garlic',
  garlc: 'garlic',
  bred: 'bread',
  pastha: 'pasta',
  psta: 'pasta',
  rap: 'wrap',
  wraps: 'wrap',
  orio: 'oreo',
  oreao: 'oreo',
  'kit kat': 'kitkat',
  kitket: 'kitkat',
  buterscotch: 'butterscotch',
  butterscoch: 'butterscotch',
  strobry: 'strawberry',
  strawbery: 'strawberry',
  vanila: 'vanilla',
  venilla: 'vanilla',
  hazlenut: 'hazelnut',
  hezelnet: 'hazelnut',
  choklate: 'choco',
  chocolate: 'choco',
  brwnie: 'brownie',
  sunde: 'sundae',
  calzon: 'calzone',
  tornado: 'tornado',
  tornedo: 'tornado',
  peri: 'peri',
  periperi: 'peri peri',
  farmhous: 'farmhouse',
  farmhose: 'farmhouse',
  veggie: 'veg',
  vegi: 'veg',
  combo: 'combo',
  combos: 'combo',
  feast: 'feast',
};

function editDistance(a, b) {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;

  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
      // Damerau transposition (e.g. "piza" / "spcial")
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        dp[i][j] = Math.min(dp[i][j], dp[i - 2][j - 2] + cost);
      }
    }
  }
  return dp[m][n];
}

// Build vocabulary of valid menu words once
export function buildMenuVocabulary(items) {
  const words = new Set();
  items.forEach((item) => {
    const combined = `${item.name} ${item.category} ${item.description}`.toLowerCase();
    combined
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter((w) => w.length >= 3)
      .forEach((w) => words.add(w));
  });
  return Array.from(words);
}

export function correctSearchQuery(rawQuery, vocabulary) {
  const cleaned = rawQuery.toLowerCase().trim();
  if (!cleaned) return { corrected: '', wasCorrected: false };

  // Check whole-phrase alias first (e.g. "kit kat")
  if (PHONETIC_ALIASES[cleaned]) {
    const target = PHONETIC_ALIASES[cleaned];
    return { corrected: target, wasCorrected: target !== cleaned };
  }

  const tokens = cleaned.split(/\s+/);
  let wasCorrected = false;

  const fixedTokens = tokens.map((token) => {
    if (token.length < 3) return token;
    if (vocabulary.includes(token)) return token;
    if (PHONETIC_ALIASES[token]) {
      wasCorrected = true;
      return PHONETIC_ALIASES[token];
    }

    // Find closest vocabulary word by edit distance
    let bestWord = token;
    let bestDist = Infinity;
    const maxAllowed = token.length <= 4 ? 1 : 2;

    for (const word of vocabulary) {
      if (Math.abs(word.length - token.length) > maxAllowed) continue;
      const dist = editDistance(token, word);
      if (dist < bestDist) {
        bestDist = dist;
        bestWord = word;
        if (dist === 1) break;
      }
    }

    if (bestDist <= maxAllowed && bestWord !== token) {
      wasCorrected = true;
      return bestWord;
    }

    return token;
  });

  return {
    corrected: fixedTokens.join(' '),
    wasCorrected,
  };
}

export function scoreMenuItem(item, query) {
  const q = query.toLowerCase().trim();
  if (!q) return 1;

  const name = item.name.toLowerCase();
  const category = item.category.toLowerCase();
  const desc = item.description.toLowerCase();

  // Direct substring match gets highest priority
  if (name === q) return 100;
  if (name.includes(q)) return 80;
  if (category.includes(q)) return 65;
  if (desc.includes(q)) return 45;

  // Token-by-token fuzzy match
  const tokens = q.split(/\s+/).filter(Boolean);
  const itemWords = `${name} ${category} ${desc}`
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);

  let matchedTokens = 0;
  let totalScore = 0;

  for (const token of tokens) {
    if (name.includes(token)) {
      matchedTokens++;
      totalScore += 30;
      continue;
    }
    if (category.includes(token) || desc.includes(token)) {
      matchedTokens++;
      totalScore += 18;
      continue;
    }

    // Fuzzy token check against item words
    const maxDist = token.length <= 4 ? 1 : 2;
    let best = Infinity;
    for (const w of itemWords) {
      if (Math.abs(w.length - token.length) > maxDist) continue;
      const d = editDistance(token, w);
      if (d < best) best = d;
    }
    if (best <= maxDist) {
      matchedTokens++;
      totalScore += best === 1 ? 14 : 8;
    }
  }

  if (matchedTokens === tokens.length) return totalScore;
  if (matchedTokens > 0 && tokens.length > 1) return totalScore * 0.5;
  return 0;
}

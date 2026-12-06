import type { WordLookupResult } from '../types/study';

export function normalizeLookupWord(raw: string): string {
  return raw
    .trim()
    .replace(/^[^a-zA-Z0-9\u0980-\u09FF]+|[^a-zA-Z0-9\u0980-\u09FF]+$/g, '')
    .replace(/\s+/g, ' ');
}

export function validateWordLookupInput(raw: string): {
  valid: boolean;
  cleaned: string;
  error?: string;
} {
  const cleaned = normalizeLookupWord(raw);
  if (!cleaned) {
    return {
      valid: false,
      cleaned: '',
      error: 'Type an English or technical word to look up its Bangla meaning and simpler words.',
    };
  }
  if (cleaned.length > 80) {
    return {
      valid: false,
      cleaned,
      error: 'Please enter a shorter word or phrase (under 80 characters).',
    };
  }
  return { valid: true, cleaned };
}

const SEED_WORD_DICTIONARY: Record<string, WordLookupResult> = {
  tolerance: {
    word: 'Tolerance',
    partOfSpeech: 'noun',
    banglaMeaning: 'সহনশীলতা / অনুমোদিত বিচ্যুতি সীমা',
    banglaPronunciation: 'Sohonshilota / Onumodito bicchuti shima',
    banglaExplanation: 'কোনো যন্ত্রাংশের মাপ আসল মাপ থেকে যতটুকু কমবেশি হলে তা গ্রহণযোগ্য থাকে।',
    simpleEnglishDefinition:
      'The small amount of error or variation allowed from an exact target size so a part still works properly.',
    similarEnglishWords: ['allowance', 'margin', 'wiggle room', 'clearance', 'leeway'],
    exampleSentence: 'A tighter tolerance makes the shaft more expensive to machine.',
  },
  datum: {
    word: 'Datum',
    partOfSpeech: 'noun',
    banglaMeaning: 'ভিত্তি তল / নির্দেশক বিন্দু বা অক্ষ',
    banglaPronunciation: 'Bhitti tol / Nirdeshok bindu',
    banglaExplanation: 'অন্য সব মাপ নেওয়ার জন্য যে সমতল বা অক্ষকে মূল ভিত্তি হিসেবে ধরা হয়।',
    simpleEnglishDefinition:
      'A trusted flat surface, line, or point used as the starting reference when measuring other features.',
    similarEnglishWords: ['reference', 'baseline', 'anchor', 'origin', 'benchmark'],
    exampleSentence: 'Place the part flat on Datum A before measuring the hole height.',
  },
  ambiguity: {
    word: 'Ambiguity',
    partOfSpeech: 'noun',
    banglaMeaning: 'দ্ব্যর্থতা / অস্পষ্টতা',
    banglaPronunciation: 'Ddorthota / Osposhtota',
    banglaExplanation: 'যখন কোনো নির্দেশের একাধিক অর্থ বের করা যায় এবং বিভ্রান্তি তৈরি হয়।',
    simpleEnglishDefinition:
      'When instructions are unclear and can be interpreted in two or more different ways.',
    similarEnglishWords: ['uncertainty', 'vagueness', 'confusion', 'doubt'],
    exampleSentence: 'Clear datum order removes inspection ambiguity between two labs.',
  },
  circumscribed: {
    word: 'Circumscribed',
    partOfSpeech: 'adjective',
    banglaMeaning: 'পরিবেষ্টিত / চারপাশে ঘেরা',
    banglaPronunciation: 'Poribeshtito / Charpashe ghera',
    banglaExplanation: 'একটি জ্যামিতিক আকারের বাইরের কোণাগুলো ছুঁয়ে চারপাশে আঁকা বৃত্ত বা সীমানা।',
    simpleEnglishDefinition:
      'Drawn tightly around the outside of a shape so it touches all of its outer corners.',
    similarEnglishWords: ['enclosed', 'surrounding', 'outer-bounded', 'encircling'],
    exampleSentence: 'A circumscribed circle around a 0.07 mm square has a 0.10 mm diameter.',
  },
  cumulative: {
    word: 'Cumulative',
    partOfSpeech: 'adjective',
    banglaMeaning: 'ক্রমবর্ধমান / একের পর এক জমা হওয়া',
    banglaPronunciation: 'Kromobordhoman',
    banglaExplanation: 'আগের ছোট ছোট ভুল বা মানগুলো একসাথে যোগ হয়ে বড় হয়ে যাওয়া।',
    simpleEnglishDefinition:
      'Growing larger step by step as small amounts keep adding together.',
    similarEnglishWords: ['combined', 'stacked', 'accumulated', 'compounded', 'total'],
    exampleSentence: 'Chained dimensions cause cumulative error across multiple holes.',
  },
  perpendicularity: {
    word: 'Perpendicularity',
    partOfSpeech: 'noun',
    banglaMeaning: 'লম্বতা / ঠিক ৯০ ডিগ্রি খাড়া অবস্থা',
    banglaPronunciation: 'Lombota',
    banglaExplanation: 'একটি তল বা অক্ষ অন্য একটি তলের সাথে ঠিক ৯০° কোণে খাড়া থাকার মাপ।',
    simpleEnglishDefinition:
      'How close a surface or pin is to standing straight up at an exact 90-degree right angle.',
    similarEnglishWords: ['squareness', 'right-angle', 'uprightness', 'orthogonality'],
    exampleSentence: 'Perpendicularity keeps the dowel pin straight up from the base plate.',
  },
  concentricity: {
    word: 'Concentricity',
    partOfSpeech: 'noun',
    banglaMeaning: 'সমকেন্দ্রিকতা (একই কেন্দ্র থাকা)',
    banglaPronunciation: 'Shomokendrikota',
    banglaExplanation: 'দুটি বৃত্ত বা সিলিন্ডারের কেন্দ্রবিন্দু একই জায়গায় থাকা।',
    simpleEnglishDefinition:
      'When two circles, rings, or cylinders share the exact same center point.',
    similarEnglishWords: ['coaxiality', 'centeredness', 'alignment', 'common-center'],
    exampleSentence: 'Good concentricity prevents vibration in spinning pulleys.',
  },
  orthogonal: {
    word: 'Orthogonal',
    partOfSpeech: 'adjective',
    banglaMeaning: 'সমকোণী / লম্বভাবে অবস্থিত',
    banglaPronunciation: 'Shomokoni',
    banglaExplanation: 'দুটি রেখা বা তল একে অপরের সাথে ঠিক ৯০ ডিগ্রি কোণে থাকা।',
    simpleEnglishDefinition:
      'Meeting or sitting at an exact 90-degree right angle to another line or surface.',
    similarEnglishWords: ['perpendicular', 'right-angled', 'square', '90-degree'],
    exampleSentence: 'Secondary Datum B sits orthogonal to Primary Datum A.',
  },
  clearance: {
    word: 'Clearance',
    partOfSpeech: 'noun',
    banglaMeaning: 'ফাঁকা জায়গা / সহজে ঢোকার অবকাশ',
    banglaPronunciation: 'Faka jayga / Obokash',
    banglaExplanation: 'একটি বোল্ট বা শ্যাফট ছিদ্রের ভেতর দিয়ে আটকে না গিয়ে যাওয়ার জন্য প্রয়োজনীয় বাড়তি জায়গা।',
    simpleEnglishDefinition:
      'The open gap left between two mating parts so they slide or fit together without jamming.',
    similarEnglishWords: ['gap', 'space', 'room', 'play', 'allowance'],
    exampleSentence: 'A 12.4 mm hole provides 0.4 mm of clearance for a 12.0 mm bolt.',
  },
  interference: {
    word: 'Interference',
    partOfSpeech: 'noun',
    banglaMeaning: 'সংঘর্ষ / আটকে যাওয়া (জায়গা না থাকা)',
    banglaPronunciation: 'Shongghorsho / Atke jawa',
    banglaExplanation: 'দুটি যন্ত্রাংশ জোড়া লাগানোর সময় একটি আরেকটির সাথে ধাক্কা খেয়ে বা আটকে যাওয়া।',
    simpleEnglishDefinition:
      'When two parts overlap or collide physically so they cannot assemble without force.',
    similarEnglishWords: ['collision', 'binding', 'jamming', 'overlap', 'obstruction'],
    exampleSentence: 'A tilted bolt causes wall interference inside the upper plate.',
  },
  immobilization: {
    word: 'Immobilization',
    partOfSpeech: 'noun',
    banglaMeaning: 'স্থির করা / নড়াচড়া বন্ধ করা',
    banglaPronunciation: 'Sthir kora',
    banglaExplanation: 'মাপ নেওয়ার সময় যন্ত্রাংশকে সব দিক থেকে এমনভাবে আটকে রাখা যাতে এক চুলও না নড়ে।',
    simpleEnglishDefinition:
      'Locking a part completely in place so it cannot slide or rotate in any direction.',
    similarEnglishWords: ['locking', 'clamping', 'fixturing', 'anchoring', 'securing'],
    exampleSentence: 'Three datums achieve full 6-DOF immobilization of the workpiece.',
  },
  taper: {
    word: 'Taper',
    partOfSpeech: 'noun',
    banglaMeaning: 'ক্রমে সরু হওয়া / শঙ্কু আকৃতি',
    banglaPronunciation: 'Krome shoru howa',
    banglaExplanation: 'একটি রড বা ছিদ্র এক প্রান্ত থেকে অন্য প্রান্তে ধীরে ধীরে চিকন বা মোটা হয়ে যাওয়া।',
    simpleEnglishDefinition:
      'A gradual narrowing or widening in thickness from one end of a cylinder to the other.',
    similarEnglishWords: ['cone-shape', 'narrowing', 'slope', 'flare'],
    exampleSentence: 'Cylindricity catches taper errors along the full length of a shaft.',
  },
  ovality: {
    word: 'Ovality',
    partOfSpeech: 'noun',
    banglaMeaning: 'ডিম্বাকৃতি / বৃত্ত পুরোপুরি গোল না হওয়া',
    banglaPronunciation: 'Dimbakriti',
    banglaExplanation: 'একটি গোলাকার অংশ নিখুঁত বৃত্ত না হয়ে ডিমের মতো চ্যাপ্টা হয়ে যাওয়া।',
    simpleEnglishDefinition:
      'How much a round cross-section is squashed into an egg or oval shape instead of a true circle.',
    similarEnglishWords: ['out-of-roundness', 'elliptical-error', 'egg-shape', 'flattening'],
    exampleSentence: 'Two-point measurements can detect simple ovality across a bore.',
  },
  compliant: {
    word: 'Compliant',
    partOfSpeech: 'adjective',
    banglaMeaning: 'নমনীয় / চাপ দিলে বেঁকে যায় এমন',
    banglaPronunciation: 'Nomoniyo',
    banglaExplanation: 'যে পদার্থ বা যন্ত্রাংশ খুব নরম বা পাতলা হওয়ায় সামান্য চাপে আকার বদলায়।',
    simpleEnglishDefinition:
      'Flexible enough to bend, flex, or change shape easily under light force.',
    similarEnglishWords: ['flexible', 'bendable', 'non-rigid', 'elastic', 'pliable'],
    exampleSentence: 'Thin compliant plastic housings use the Free State modifier (F).',
  },
  oblique: {
    word: 'Oblique',
    partOfSpeech: 'adjective',
    banglaMeaning: 'তির্যক / বাঁকা বা হেলানো',
    banglaPronunciation: 'Tirjok / Helano',
    banglaExplanation: 'ঠিক সোজা বা ৯০ ডিগ্রি না হয়ে একদিকে হেলে বা বেঁকে থাকা অবস্থা।',
    simpleEnglishDefinition:
      'Slanted or tilted at an angle rather than standing straight up or completely flat.',
    similarEnglishWords: ['tilted', 'slanted', 'angled', 'diagonal', 'sloped'],
    exampleSentence: 'A tilted tapped hole makes the screw stick out at an oblique angle.',
  },
  compendium: {
    word: 'Compendium',
    partOfSpeech: 'noun',
    banglaMeaning: 'সংক্ষিপ্ত সারসংগ্রহ / মূল তথ্যের সংকলন',
    banglaPronunciation: 'Shongkhipto sharshonggroho',
    banglaExplanation: 'বিশাল কোনো বই বা বিষয়ের সব গুরুত্বপূর্ণ নিয়ম এক জায়গায় সাজিয়ে লেখা সংকলন।',
    simpleEnglishDefinition:
      'A concise, well-organized collection summarizing the essential facts of a large subject.',
    similarEnglishWords: ['handbook', 'digest', 'summary', 'manual', 'guide'],
    exampleSentence: 'This 10-page compendium summarizes a 176-page tolerancing course.',
  },
  ted: {
    word: 'TED / TEDs',
    fullForm: 'Theoretically Exact Dimension(s)',
    partOfSpeech: 'abbreviation',
    banglaMeaning: 'তাত্ত্বিকভাবে নিখুঁত মাপ (বক্সে লেখা মূল মাপ)',
    banglaPronunciation: 'Tattikbhabe nikhut map',
    banglaExplanation: 'ড্রইংয়ের চারকোণা বক্সের ভেতর লেখা নিখুঁত লক্ষ্য-মাপ যার নিজের কোনো +/- ছাড় থাকে না।',
    simpleEnglishDefinition:
      'A boxed target dimension with zero +/- tolerance of its own; allowed error comes strictly from the Feature Control Frame.',
    similarEnglishWords: ['basic dimension', 'exact target', 'nominal coordinate', 'boxed dimension'],
    exampleSentence: 'TEDs [12] and [16] give the exact center of the mounting hole.',
  },
  gdt: {
    word: 'GD&T',
    fullForm: 'Geometric Dimensioning and Tolerancing',
    partOfSpeech: 'abbreviation',
    banglaMeaning: 'জ্যামিতিক মাপ ও সহনশীলতা পদ্ধতি',
    banglaPronunciation: 'Jyamitik map o sohonshilota poddhoti',
    banglaExplanation: 'যন্ত্রাংশের আকার, সোজা ভাব, কোণ ও অবস্থান নিখুঁতভাবে বোঝানোর আন্তর্জাতিক সাংকেতিক ভাষা।',
    simpleEnglishDefinition:
      'A standardized engineering symbol language that defines exact shape, orientation, and location limits on drawings.',
    similarEnglishWords: ['ISO GPS', 'geometric tolerancing', 'blueprint symbols', 'ASME Y14.5'],
    exampleSentence: 'GD&T eliminates guesswork between design engineers and machinists.',
  },
  isogps: {
    word: 'ISO GPS',
    fullForm: 'International Organization for Standardization — Geometrical Product Specifications',
    partOfSpeech: 'abbreviation',
    banglaMeaning: 'আন্তর্জাতিক জ্যামিতিক পণ্য নির্দেশিকা মানদণ্ড',
    banglaPronunciation: 'Antorjatik jyamitik ponno nirdeshika',
    banglaExplanation: 'ইউরোপ ও বিশ্বের বেশিরভাগ দেশে ব্যবহৃত আধুনিক আইএসও জ্যামিতিক ড্রইং মানদণ্ড।',
    simpleEnglishDefinition:
      'The global ISO standard family (led by ISO 8015 and ISO 1101) governing geometric tolerances on engineering drawings.',
    similarEnglishWords: ['GD&T', 'ISO 8015', 'ISO 1101', 'geometric standard'],
    exampleSentence: 'ISO GPS applies the Independency Principle by default.',
  },
  fos: {
    word: 'FOS',
    fullForm: 'Feature of Size',
    partOfSpeech: 'abbreviation',
    banglaMeaning: 'পরিমাপযোগ্য আকার-বৈশিষ্ট্য (যেমন ছিদ্র বা পিন)',
    banglaPronunciation: 'Porimapjoggo akar-boishishto',
    banglaExplanation: 'যে নলাকার বা সমান্তরাল দুটি তলের মাঝখানে সরাসরি ব্যাস বা প্রস্থের মাপ দেওয়া যায়।',
    simpleEnglishDefinition:
      'A cylinder, hole, slot, or two parallel opposite faces that has a measurable thickness or diameter.',
    similarEnglishWords: ['sized feature', 'bore or shaft', 'opposed faces', 'width feature'],
    exampleSentence: 'Only a Feature of Size (FOS) can carry the (M) or (L) material modifier.',
  },
  fcf: {
    word: 'FCF',
    fullForm: 'Feature Control Frame',
    partOfSpeech: 'abbreviation',
    banglaMeaning: 'বৈশিষ্ট্য নিয়ন্ত্রণ ফ্রেম (ছকে লেখা সহনশীলতার নিয়ম)',
    banglaPronunciation: 'Boishishto niyontron frame',
    banglaExplanation: 'ড্রইংয়ের ভেতর কয়েকটি বক্সে ভাগ করা ফ্রেম যেখানে প্রতীক, সীমা এবং ভিত্তি-তল লেখা থাকে।',
    simpleEnglishDefinition:
      'The rectangular boxed callout on a drawing showing the tolerance symbol, zone size, modifiers, and datum order.',
    similarEnglishWords: ['tolerance box', 'callout frame', 'control block', 'specification frame'],
    exampleSentence: 'Read an FCF from left to right: symbol, tolerance zone, then datums A, B, C.',
  },
  mmr: {
    word: 'MMR',
    fullForm: 'Maximum Material Requirement',
    partOfSpeech: 'abbreviation',
    banglaMeaning: 'সর্বোচ্চ পদার্থ শর্ত (বেশি ধাতু থাকলে কম ছাড়, কম হলে বোনাস ছাড়)',
    banglaPronunciation: 'Shorboccho podartho shorto',
    banglaExplanation: 'যন্ত্রাংশের ওজন বা ধাতু কমলে বাড়তি অবস্থানগত ছাড় দেওয়ার নিয়ম (প্রতীক Ⓜ)।',
    simpleEnglishDefinition:
      'A rule marked with (M) that awards bonus position or form tolerance as a part moves away from its heaviest material limit.',
    similarEnglishWords: ['MMC', 'bonus tolerance', 'GO-gauge rule', 'material modifier'],
    exampleSentence: 'Using MMR lets machinists pass parts with slightly larger holes.',
  },
  mmc: {
    word: 'MMC',
    fullForm: 'Maximum Material Condition',
    partOfSpeech: 'abbreviation',
    banglaMeaning: 'সর্বোচ্চ পদার্থ অবস্থা (সবচেয়ে ভারী পিন বা সবচেয়ে ছোট ছিদ্র)',
    banglaPronunciation: 'Shorboccho podartho obostha',
    banglaExplanation: 'যখন একটি অংশে অনুমোদিত সীমার মধ্যে সবচেয়ে বেশি ধাতু থাকে।',
    simpleEnglishDefinition:
      'The size limit where a feature holds the maximum solid material—largest pin or smallest hole.',
    similarEnglishWords: ['MMS', 'heaviest size', 'tightest fit condition'],
    exampleSentence: 'For a Ø10 (0/-0.1) shaft, MMC is Ø10.0 mm.',
  },
  lmr: {
    word: 'LMR',
    fullForm: 'Least Material Requirement',
    partOfSpeech: 'abbreviation',
    banglaMeaning: 'সর্বনিম্ন পদার্থ শর্ত (দেয়ালের ন্যূনতম পুরুত্ব রক্ষা)',
    banglaPronunciation: 'Shorbonimno podartho shorto',
    banglaExplanation: 'ছিদ্র খুব বড় হলে পাতলা দেয়াল যেন ভেঙে না যায় সেজন্য ব্যবহৃত নিয়ম (প্রতীক Ⓛ)।',
    simpleEnglishDefinition:
      'A rule marked with (L) protecting minimum wall thickness or edge distance when material is near its lightest limit.',
    similarEnglishWords: ['LMC', 'minimum wall protection', 'edge safeguard'],
    exampleSentence: 'Apply LMR to thin hollow bosses so bores never break through the outer wall.',
  },
  rpr: {
    word: 'RPR',
    fullForm: 'Reciprocity Requirement',
    partOfSpeech: 'abbreviation',
    banglaMeaning: 'পারস্পরিক বিনিময় শর্ত (আকার ও জ্যামিতি উভয় দিকেই বোনাস)',
    banglaPronunciation: 'Paroshporik binimoy shorto',
    banglaExplanation: 'জ্যামিতিক ত্রুটি কম হলে মাপের সহনশীলতায় বাড়তি ছাড় নেওয়ার সুযোগ (প্রতীক Ⓡ)।',
    simpleEnglishDefinition:
      'An optional modifier (R) allowing extra size tolerance if the part’s geometric form or location is extra accurate.',
    similarEnglishWords: ['two-way bonus', 'trade-off rule', 'size-geometry exchange'],
    exampleSentence: 'Add Ⓡ alongside Ⓜ when tight straightness can compensate for size.',
  },
  mms: {
    word: 'MMS',
    fullForm: 'Maximum Material Size',
    partOfSpeech: 'abbreviation',
    banglaMeaning: 'সর্বোচ্চ পদার্থ মাপ',
    banglaPronunciation: 'Shorboccho podartho map',
    banglaExplanation: 'যে মাপে যন্ত্রাংশে সর্বাধিক ধাতু থাকে (বড় শ্যাফট বা ছোট ছিদ্র)।',
    simpleEnglishDefinition:
      'The exact numerical diameter or width corresponding to Maximum Material Condition.',
    similarEnglishWords: ['MMC size', 'largest shaft', 'smallest hole'],
    exampleSentence: 'For a Ø12 (+0.1/0) hole, MMS equals 12.0 mm.',
  },
  lms: {
    word: 'LMS',
    fullForm: 'Least Material Size',
    partOfSpeech: 'abbreviation',
    banglaMeaning: 'সর্বনিম্ন পদার্থ মাপ',
    banglaPronunciation: 'Shorbonimno podartho map',
    banglaExplanation: 'যে মাপে যন্ত্রাংশে সবচেয়ে কম ধাতু থাকে (ছোট শ্যাফট বা বড় ছিদ্র)।',
    simpleEnglishDefinition:
      'The exact numerical diameter or width where the part has the least solid material.',
    similarEnglishWords: ['LMC size', 'smallest shaft', 'largest hole'],
    exampleSentence: 'For a Ø12 (+0.1/0) hole, LMS equals 12.1 mm.',
  },
  mmvs: {
    word: 'MMVS',
    fullForm: 'Maximum Material Virtual Size',
    partOfSpeech: 'abbreviation',
    banglaMeaning: 'সর্বোচ্চ পদার্থ ভার্চুয়াল মাপ (GO-গেজ সীমানা)',
    banglaPronunciation: 'Virtual gauge shima',
    banglaExplanation: 'সর্বোচ্চ ধাতব মাপ ও জ্যামিতিক সহনশীলতা যোগ বা বিয়োগ করে পাওয়া তাত্ত্বিক গেজ মাপ।',
    simpleEnglishDefinition:
      'The fixed worst-case virtual GO-gauge diameter formed by combining MMS and the geometric tolerance.',
    similarEnglishWords: ['virtual condition', 'GO-gauge boundary', 'worst-case envelope'],
    exampleSentence: 'A shaft with Ø10 MMS and Ø0.1 (M) straightness has an MMVS of Ø10.1 mm.',
  },
  rfs: {
    word: 'RFS',
    fullForm: 'Regardless of Feature Size',
    partOfSpeech: 'abbreviation',
    banglaMeaning: 'মাপ নির্বিশেষে (কোনো বোনাস ছাড় ছাড়া)',
    banglaPronunciation: 'Map nirbisheshay',
    banglaExplanation: 'যন্ত্রাংশের আকার যাই হোক না কেন, জ্যামিতিক সহনশীলতা সবসময় একই থাকবে।',
    simpleEnglishDefinition:
      'Default rule where the stated geometric tolerance never expands with bonus tolerance as feature size changes.',
    similarEnglishWords: ['fixed tolerance', 'no bonus', 'size-independent'],
    exampleSentence: 'Circular and total run-out are always evaluated RFS.',
  },
  cz: {
    word: 'CZ',
    fullForm: 'Combined Zone',
    partOfSpeech: 'abbreviation',
    banglaMeaning: 'সম্মিলিত সহনশীলতা অঞ্চল',
    banglaPronunciation: 'Shommilitto onchol',
    banglaExplanation: 'একাধিক ছিদ্র বা তলকে আলাদা না মেপে একসাথে একটি একক গ্রুপ হিসেবে মাপার নির্দেশ।',
    simpleEnglishDefinition:
      'Modifier requiring multiple tolerance zones to stay locked together and be checked simultaneously as one rigid pattern.',
    similarEnglishWords: ['pattern lock', 'simultaneous group', 'linked zone'],
    exampleSentence: 'Add CZ so all four bolt holes align together with the mating bracket.',
  },
  sz: {
    word: 'SZ',
    fullForm: 'Separate Zone',
    partOfSpeech: 'abbreviation',
    banglaMeaning: 'পৃথক সহনশীলতা অঞ্চল',
    banglaPronunciation: 'Prithok onchol',
    banglaExplanation: 'গ্রুপের প্রতিটি বৈশিষ্ট্যকে একে অপরের থেকে স্বাধীনভাবে আলাদা করে মাপার নিয়ম।',
    simpleEnglishDefinition:
      'Modifier or default ISO 1101 state where each feature tolerance zone is evaluated independently on its own.',
    similarEnglishWords: ['independent zone', 'individual check', 'unlinked tolerance'],
    exampleSentence: 'Without CZ, ISO 1101 treats hole patterns as SZ by default.',
  },
  sim: {
    word: 'SIM',
    fullForm: 'Simultaneous Requirement',
    partOfSpeech: 'abbreviation',
    banglaMeaning: 'যুগপৎ বা একসাথে পরিমাপ শর্ত',
    banglaPronunciation: 'Jugopot shorto',
    banglaExplanation: 'একই ভিত্তি-তলের সাপেক্ষে একাধিক ফিচারকে একসাথে একই সেটআপে পরীক্ষা করার নিয়ম।',
    simpleEnglishDefinition:
      'Requirement forcing separate callouts sharing the exact same datum frame to be inspected together in one setup.',
    similarEnglishWords: ['combined inspection', 'single-setup check', 'locked callouts'],
    exampleSentence: 'SIM links two different hole patterns so they match one mating assembly.',
  },
  acs: {
    word: 'ACS',
    fullForm: 'Any Cross Section',
    partOfSpeech: 'abbreviation',
    banglaMeaning: 'যেকোনো প্রস্থচ্ছেদ',
    banglaPronunciation: 'Jekono prosthocched',
    banglaExplanation: 'কোনো নলাকার বা লম্বা অংশের যেকোনো কাটা অংশের সমতলে আলাদাভাবে মাপ নেওয়া।',
    simpleEnglishDefinition:
      'Modifier meaning the tolerance applies individually at every 2D slice along a feature’s length.',
    similarEnglishWords: ['any slice', 'cross-sectional check', 'per-slice zone'],
    exampleSentence: 'Run-out or straightness with ACS checks every slice individually.',
  },
  dfs: {
    word: 'DFS',
    fullForm: 'Datum Feature Simulator',
    partOfSpeech: 'abbreviation',
    banglaMeaning: 'নিখুঁত ভিত্তি যন্ত্র / গেজ তল',
    banglaPronunciation: 'Nikhut bhitti jontro',
    banglaExplanation: 'যন্ত্রাংশের খসখসে ভিত্তি-তলকে যে নিখুঁত সমতল টেবিল বা পিনের সাথে চেপে ধরা হয়।',
    simpleEnglishDefinition:
      'The ultra-flat inspection tool (like a granite plate or precision pin) that contacts the part to establish a datum.',
    similarEnglishWords: ['inspection fixture', 'granite table', 'precision gauge'],
    exampleSentence: 'A collet chuck acts as the DFS for a cylindrical datum axis.',
  },
  '6dof': {
    word: '6-DOF',
    fullForm: 'Six Degrees of Freedom',
    partOfSpeech: 'abbreviation',
    banglaMeaning: 'ত্রিমাত্রিক নড়াচড়ার ৬টি স্বাধীন দিক',
    banglaPronunciation: 'Chhoyti shadhin dik',
    banglaExplanation: '৩ডি স্থানে একটি বস্তুর ৩ দিকে সরা (X, Y, Z) এবং ৩ দিকে ঘোরার (Rx, Ry, Rz) স্বাধীনতা।',
    simpleEnglishDefinition:
      'The six possible motions of a solid body in space: three linear shifts (X, Y, Z) and three rotations (Rx, Ry, Rz).',
    similarEnglishWords: ['3D motion axes', 'translations and rotations', 'spatial freedom'],
    exampleSentence: 'A 3-2-1 datum system locks all 6-DOF during inspection.',
  },
  tir: {
    word: 'TIR',
    fullForm: 'Total Indicator Reading',
    partOfSpeech: 'abbreviation',
    banglaMeaning: 'ডায়াল গেজের কাঁটার মোট দোলন (সর্বোচ্চ − সর্বনিম্ন)',
    banglaPronunciation: 'Katar mot dolon',
    banglaExplanation: 'অংশটি ৩৬০° ঘোরানোর সময় ডায়াল গেজের কাঁটা সর্বনিম্ন থেকে সর্বোচ্চ যতটা নড়ে তার পার্থক্য।',
    simpleEnglishDefinition:
      'The full swing from lowest to highest reading on a dial indicator while spinning a part one complete revolution.',
    similarEnglishWords: ['FIM (Full Indicator Movement)', 'needle swing', 'dial variation'],
    exampleSentence: 'If the gauge reads −0.02 mm to +0.03 mm, TIR is 0.05 mm.',
  },
  cmm: {
    word: 'CMM',
    fullForm: 'Coordinate Measuring Machine',
    partOfSpeech: 'abbreviation',
    banglaMeaning: 'সমন্বয় পরিমাপক যন্ত্র (স্বয়ংক্রিয় ৩ডি মাপার মেশিন)',
    banglaPronunciation: 'Shomonnoy porimapok jontro',
    banglaExplanation: 'সুই বা লেজার দিয়ে যন্ত্রাংশের শত শত বিন্দু ছুঁয়ে ৩ডি মাপ নিখুঁতভাবে যাচাই করার মেশিন।',
    simpleEnglishDefinition:
      'A precision computer-controlled inspection machine using a touch probe or optical scanner to measure 3D part geometry.',
    similarEnglishWords: ['3D inspection machine', 'coordinate probe', 'metrology scanner'],
    exampleSentence: 'Semantic PMI lets a CMM generate probe paths automatically.',
  },
  mbd: {
    word: 'MBD',
    fullForm: 'Model-Based Definition',
    partOfSpeech: 'abbreviation',
    banglaMeaning: '৩ডি মডেল-ভিত্তিক পূর্ণাঙ্গ নির্দেশিকা',
    banglaPronunciation: 'Model-bhittik nirdeshika',
    banglaExplanation: 'কাগজের ২ডি ড্রইং ছাড়া সরাসরি ৩ডি ক্যাড মডেলের ভেতরেই সব মাপ ও সহনশীলতা সংরক্ষণ পদ্ধতি।',
    simpleEnglishDefinition:
      'Using an annotated 3D CAD model—instead of 2D paper blueprints—as the master manufacturing authority.',
    similarEnglishWords: ['paperless CAD drawing', '3D master model', 'digital product definition'],
    exampleSentence: 'MBD eliminates translation mistakes between 3D design and 2D prints.',
  },
  pmi: {
    word: 'PMI',
    fullForm: 'Product Manufacturing Information',
    partOfSpeech: 'abbreviation',
    banglaMeaning: 'পণ্য উৎপাদন তথ্য (মডেলের ভেতরে থাকা মাপ ও নোট)',
    banglaPronunciation: 'Ponno utpadon tottho',
    banglaExplanation: '৩ডি ক্যাড মডেলের সাথে যুক্ত মাপ, জিডিএন্ডটি প্রতীক, সারফেস ফিনিশ ও উপাদানের তথ্য।',
    simpleEnglishDefinition:
      'Dimensions, tolerances, GD&T callouts, and surface specs embedded directly inside a 3D CAD file.',
    similarEnglishWords: ['3D annotations', 'CAD tolerances', 'manufacturing metadata'],
    exampleSentence: 'ISO 16792 splits PMI into Graphical (human) and Semantic (machine) layers.',
  },
  uz: {
    word: 'UZ',
    fullForm: 'Unequal-Disposed Tolerance Zone',
    partOfSpeech: 'abbreviation',
    banglaMeaning: 'অসমভাবে সরানো সহনশীলতা অঞ্চল',
    banglaPronunciation: 'Oshomobhabe shorano shima',
    banglaExplanation: 'মোট প্রশস্ততা ঠিক রেখে সহনশীলতা ব্যান্ডকে ভেতরের দিকে (−) বা বাইরের দিকে (+) সরানো।',
    simpleEnglishDefinition:
      'Profile modifier shifting a fixed-width tolerance band asymmetrically inward (−) or outward (+) from the CAD face.',
    similarEnglishWords: ['unequal profile', 'shifted zone', 'biased tolerance band'],
    exampleSentence: 'Profile 2.5 UZ [−0.25] keeps a 2.5 mm band shifted 0.25 mm inside the surface.',
  },
  uf: {
    word: 'UF',
    fullForm: 'United Feature',
    partOfSpeech: 'abbreviation',
    banglaMeaning: 'সংযুক্ত একক তল',
    banglaPronunciation: 'Shongjukto ekok tol',
    banglaExplanation: 'একাধিক আলাদা পৃষ্ঠ বা রেখাকে একসাথে যুক্ত করে একটি অবিচ্ছিন্ন তল হিসেবে ধরা।',
    simpleEnglishDefinition:
      'Modifier merging multiple adjacent faces or segments into one single continuous feature.',
    similarEnglishWords: ['merged feature', 'continuous surface', 'combined face'],
    exampleSentence: 'Use UF when several stepped walls should share one unified profile envelope.',
  },
};

export function findSeedWordDefinition(word: string): WordLookupResult | null {
  const cleaned = normalizeLookupWord(word).toLowerCase();
  if (!cleaned) return null;

  const compact = cleaned.replace(/[^a-z0-9\u0980-\u09FF]+/g, '');
  const candidates = [cleaned, compact];

  if (cleaned.length > 3 && cleaned.endsWith('es')) {
    candidates.push(cleaned.slice(0, -2), compact.slice(0, -2));
  }
  if (cleaned.length > 2 && cleaned.endsWith('s') && !cleaned.endsWith('ss')) {
    candidates.push(cleaned.slice(0, -1), compact.slice(0, -1));
  }

  for (const key of candidates) {
    if (key && SEED_WORD_DICTIONARY[key]) {
      return SEED_WORD_DICTIONARY[key];
    }
  }
  return null;
}

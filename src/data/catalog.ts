// Content for «التربية الإسلامية - الأول الابتدائي»: practice for the school's final test card
// («محتوى الاختبار النهائي للصف الأول»، مدرسة ابتدائية للبنات):
//
//   التربية الإسلامية — Monday 7 December 2026, the Ministry book, section two:
//     khaliq  — «اللهُ تعالى الخالقُ المصوِّر» (العقيدة, pp. 110–119)
//     iman    — «أركان الإيمان» (الحديث الشريف, pp. 120–127)
//     tawhid  — «كلمة التوحيد»، حديث «ما من عبد قال: لا إله إلا الله» (pp. 128–135)
//     tahara  — «الطهارة» (الفقه, pp. 136–142)
//     istinja — «آداب الاستنجاء» (الفقه, pp. 150–157)
//     nasab   — «نسب الرسول محمد ﷺ» (السيرة, pp. 158–165)
//     ihtiram — «الاحترام»، حديث «ليس منا من لم يرحم صغيرنا» (التهذيب, pp. 166–171)
//   القرآن الكريم — Tuesday 8 December 2026, the whole surahs:
//     masad   — «سورة المسد» (lesson 7, pp. 57–62)
//     nasr    — «سورة النصر» (lesson 8, pp. 63–67)
//     kafirun — «سورة الكافرون» (lesson 9, pp. 73–78)
//     kawthar — «سورة الكوثر» (lesson 10, pp. 79–84)
//
// The questions copy the school's paper styles and the books' own activities and evaluations
// («أكمل…»، «ضع علامة…»، «صل…»، «حوّط…»، «لوّن…»، «أكمل أرقام الآيات»), so a child who cannot read
// well yet recognises the exam. Hadith wording is the book's; the Quran text comes from Tanzil
// (src/data/quran.ts) and is heard only in Sheikh Mishary Alafasy's recitation, never a speech
// engine. Pictures are the books' own illustrations (public/pics/) or emoji.
// Voices: Maryam (Kuwaiti, no diacritics) says what to do and cheers; Layla (Modern Standard
// Arabic, with diacritics) reads the hadiths, the sentences and the written choices.
// Question keys are permanent Hub ids. This file is self-contained so Node scripts can import it.

import { FAJR_FIRST_WORD, KAFIRUN, KAWTHAR, MASAD, NASR, type Surah } from './quran.ts'
import { SAUD_BANK, type SimpleSpec, type Tile } from './saudBank.ts'

export const QUIZ_ID = 'islamic-grade1'
/** `main` is the first edition; `saud` is سعود's own page (saud/), with his school's lessons and lines said to a boy. */
export type EditionId = 'main' | 'saud'

export type Subject = 'islamic' | 'quran'
export type TopicId = 'khaliq' | 'iman' | 'tawhid' | 'tahara' | 'istinja' | 'nasab' | 'ihtiram' | 'masad' | 'nasr' | 'kafirun' | 'kawthar'
export type QuranTopic = 'masad' | 'nasr' | 'kafirun' | 'kawthar'

/** How the child answers: one choice, a «صل» board, circling, marks under pictures, an order, or the surah's star. */
export type QuestionKind = 'pick' | 'match' | 'circle' | 'mark' | 'order' | 'hub'

/** The paper's question styles: each has its instruction, its spoken lines and its place in a mock test. */
export type Format =
  | 'cloze' // أكمل الحديث / الدعاء
  | 'tf' // ضع علامة (✓) أو (✗)
  | 'choose' // حوّط الإجابة الصحيحة
  | 'fill' // لوّن / ظلّل الإجابة
  | 'picture' // حوّط الصورة
  | 'tick' // ضع علامة (✓) تحت الصورة
  | 'match' // صل
  | 'circle' // ضع دائرة حول الصور
  | 'mark' // ✓ أسفل… و✗ أسفل…
  | 'colour' // لوّن البرية بالأخضر والبحرية بالأزرق
  | 'order' // أعد ترتيب الكلمات
  | 'ayat' // أكمل أرقام الآيات
  | 'hub' // صل السورة بمكملاتها
  | 'verse' // أكمل كتابة الآية
  | 'next' // الآية التي بعدها
  | 'listen' // استمع، ثم حوّط اسم السورة
  | 'letter' // حرف التجويد
  | 'meaning' // معاني المفردات
  | 'hadith' // سعود: the hadith is heard whole, then a question about it
  | 'ayah' // سعود: a verse is heard, then a question about it

/**
 * What a tile shows:
 *   pic:<id>       one of the books' pictures      txt:<text>   a word or a short sentence
 *   qw:<text>      a word of the Quran (Uthmani)    aya:<s>:<n>  a whole verse with its number
 *   big:<letter>   a large letter                   tf:<yes|no>  the ✓ or ✗ mark
 * Anything else is an emoji.
 */
export type ArtRef = string
export type Random = () => number

const DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩']
/** A number in the book's digits. */
export const A = (value: number) => String(value).replace(/\d/g, (d) => DIGITS[Number(d)]!)

export const SURAHS: Record<QuranTopic, Surah> = { masad: MASAD, nasr: NASR, kafirun: KAFIRUN, kawthar: KAWTHAR }

/** Each surah's name as the papers write it, and voweled as Layla reads it, and where it came down. */
export const SURAH_NAMES: Record<QuranTopic, { plain: string; voweled: string; makki: boolean }> = {
  masad: { plain: 'المسد', voweled: 'المَسَدِ', makki: true },
  nasr: { plain: 'النصر', voweled: 'النَّصْرِ', makki: false },
  kafirun: { plain: 'الكافرون', voweled: 'الكافِرونَ', makki: true },
  kawthar: { plain: 'الكوثر', voweled: 'الكَوْثَرِ', makki: true },
}

/** The surah of a verse number (for the verse pictures and the recitation). */
export function surahByNumber(number: number): Surah {
  return Object.values(SURAHS).find((surah) => surah.number === number)!
}

/** Surahs whose recitation is played from verses.quran.com, as the Hub's own Quran pages play it. */
export const STREAMED_SURAHS: readonly number[] = [KAFIRUN.number, KAWTHAR.number]

/** Where a clip is heard from: the site's own files, or Alafasy's verse on verses.quran.com. */
export function audioSource(clipId: string): { remote: string } | null {
  const match = /^quran\/(\d{3})(\d{3})$/.exec(clipId)
  if (!match || !STREAMED_SURAHS.includes(Number(match[1]))) return null
  return { remote: `https://verses.quran.com/Alafasy/mp3/${match[1]}${match[2]}.mp3` }
}

/** The verse's text from Tanzil. */
export function verse(surah: Surah, n: number): string {
  return surah.verses[n - 1]!
}

/** A verse split at its last word, for «أكمل كتابة الآية». */
export function lastWord(text: string): { before: string; word: string } {
  const at = text.lastIndexOf(' ')
  return { before: text.slice(0, at), word: text.slice(at + 1) }
}

// ── The books' pictures ───────────────────────────────────────────────────
/** Cropped from the books; the name is what the picture shows, as the book says it. */
export const PICS = {
  // Islamic education book, section two
  'creator-earth': 'الأَرْضُ وَالسَّماءُ',
  'creator-river': 'الأَمْطارُ وَالأَنْهارُ',
  'creator-animals': 'الحَيَواناتُ وَالنَّباتاتُ',
  'sea-life': 'الأَسْماكُ',
  flowers: 'الزُّهورُ',
  birds: 'الطُّيورُ',
  // From book one (the first test's pictures)
  'pray-rug': 'الصَّلاةُ',
  sujood: 'السُّجودُ',
  'quran-read': 'قِراءَةُ القُرْآنِ',
  'quran-girl': 'قِراءَةُ القُرْآنِ',
  'dua-girl': 'الدُّعاءُ',
  'give-poor': 'مُساعَدَةُ الفَقيرِ',
  'animal-kind': 'الرِّفْقُ بِالحَيَوانِ',
  hajj: 'الحَجُّ',
  'help-elder': 'مُساعَدَةُ المُحْتاجِ',
  'father-mosque': 'الذَّهابُ لِلْمَسْجِدِ',
  iftar: 'الصِّيامُ',
  'kids-mock': 'السُّخْرِيَةُ مِنَ الآخَرينَ',
  'litter-walk': 'رَمْيُ القُمامَةِ في الطَّريقِ',
  'car-litter': 'رَمْيُ القُمامَةِ مِنَ السَّيّارَةِ',
  'hit-cat': 'إيذاءُ الحَيَوانِ',
  'kids-fight': 'الشِّجارُ',
  // Islamic education book, unit four and «الطهارة» (the final test's new lessons)
  'brush-teeth': 'تَنْظيفُ الأَسْنانِ',
  toilet: 'دَوْرَةُ المِياهِ',
  dog: 'لُعابُ الكَلْبِ',
  nosebleed: 'الدَّمُ الكَثيرُ',
  mud: 'الطّينُ',
  detergent: 'مَسْحوقُ الغَسيلِ',
  shampoo: 'الصّابونُ وَالشّامْبو',
  vacuum: 'المِكْنَسَةُ',
  tissue: 'المَناديلُ الوَرَقِيَّةُ',
  shoe: 'الحِذاءُ',
  tap: 'الماءُ',
  'respect-self': 'احْتِرامُ النَّفْسِ',
  'respect-elders': 'احْتِرامُ الوالِدَيْنِ وَكِبارِ السِّنِّ',
  'respect-rules': 'احْتِرامُ القَواعِدِ',
  'respect-others': 'احْتِرامُ الآخَرينَ',
  greet: 'أَبْدَأُ بِالسَّلامِ',
  'make-space': 'أُفْسِحُ لَهُمْ في المَجْلِسِ',
  'listen-elder': 'أُنْصِتُ لَهُمْ',
  // Quran book, unit four
  'river-cartoon': 'نَهْرٌ',
  tree: 'شَجَرَةٌ',
  house: 'بَيْتٌ',
  camels: 'جِمالٌ',
  river: 'نَهْرٌ',
  sun: 'الشَّمْسُ',
  // Quran book, unit three
  fire: 'نارٌ ذاتُ لَهَبٍ',
  rope: 'حَبْلٌ مِنْ مَسَدٍ',
  kaaba: 'الكَعْبَةُ المُشَرَّفَةُ',
  madinah: 'المَسْجِدُ النَّبَوِيُّ',
  crowds: 'جَماعاتٌ كَثيرَةٌ',
  'one-pilgrim': 'رَجُلٌ واحِدٌ',
  'few-pilgrims': 'ثَلاثَةُ رِجالٍ',
} as const
export type PicId = keyof typeof PICS

// ── Clip ids ──────────────────────────────────────────────────────────────
/** A short stable name for a recorded sentence, from its text. */
export function textId(text: string): string {
  let hash = 0x811c9dc5
  for (const char of text) {
    hash ^= char.codePointAt(0)!
    hash = Math.imul(hash, 0x01000193) >>> 0
  }
  return hash.toString(16).padStart(8, '0')
}

/** Every sentence Layla reads, filled in as the questions are built (id → text). */
const LAYLA = new Map<string, string>()

export const clip = {
  /** Maryam's spoken instruction for a question style: `ar/q/<format>-<n>`. */
  line: (format: Format, n = 0) => `ar/q/${format}-${n + 1}`,
  /** Maryam's line for a moment of the round. */
  ui: (group: ArGroup, n = 0) => `ar/ui/${group}-${n + 1}`,
  /** Layla reading a sentence, a choice or a hadith. */
  say: (text: string) => {
    const words = spoken(text)
    const id = textId(words)
    LAYLA.set(id, words)
    return `fs/s/${id}`
  },
  /** The Alafasy recitation of a verse. */
  aya: (surah: number, n: number) => `quran/${String(surah).padStart(3, '0')}${String(n).padStart(3, '0')}`,
  /** A letter's name, recorded for the Arabic quiz. */
  letter: (id: 'jim' | 'kha' | 'ha' | 'dal' | 'ra') => `fs/name/${id}`,
}

export const BASMALA_CLIP = 'quran/001001'

/** Recitation of the whole surah: the basmala, then every verse. */
export function surahClips(surah: Surah): string[] {
  return [BASMALA_CLIP, ...surah.verses.map((_, n) => clip.aya(surah.number, n + 1))]
}

/**
 * What Layla is given to read: ﷺ and the other ligatures as words, no blanks or brackets.
 * Diacritics stay, so every word keeps its exact sound.
 */
export function spoken(text: string): string {
  return text
    .replace(/ﷺ/g, 'صَلّى اللهُ عَلَيْهِ وَسَلَّمَ')
    .replace(/\.{3,}|…+/g, ' ')
    .replace(/[()«»"]/g, '')
    .replace(/\s+([،.:؟!])/g, '$1')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\.$/, '')
}

/** A recording that is used only if the same words are recorded for another question (no extra cost). */
const IF_RECORDED = '?'
function ifRecorded(text: string): string {
  return `${IF_RECORDED}fs/s/${textId(spoken(text))}`
}

// ── Topics ────────────────────────────────────────────────────────────────
export interface Topic {
  id: TopicId
  subject: Subject
  title: string
  /** The book's field or lesson number, shown on the card like the book's page corner. */
  field: string
  pages: string
  art: ArtRef[]
}

export const TOPICS: Topic[] = [
  { id: 'khaliq', subject: 'islamic', title: 'اللهُ تَعالى الخالِقُ المُصَوِّرُ', field: 'العقيدة', pages: 'ص ١١٠–١١٩', art: ['pic:creator-earth'] },
  { id: 'iman', subject: 'islamic', title: 'أَرْكانُ الإيمانِ', field: 'الحديث الشريف', pages: 'ص ١٢٠–١٢٧', art: ['big:٦'] },
  { id: 'tawhid', subject: 'islamic', title: 'كَلِمَةُ التَّوْحيدِ', field: 'الحديث الشريف', pages: 'ص ١٢٨–١٣٥', art: ['☝️'] },
  { id: 'tahara', subject: 'islamic', title: 'الطَّهارَةُ', field: 'الفقه', pages: 'ص ١٣٦–١٤٢', art: ['pic:brush-teeth'] },
  { id: 'istinja', subject: 'islamic', title: 'آدابُ الاسْتِنْجاءِ', field: 'الفقه', pages: 'ص ١٥٠–١٥٧', art: ['pic:tap'] },
  { id: 'nasab', subject: 'islamic', title: 'نَسَبُ الرَّسولِ مُحَمَّدٍ ﷺ', field: 'السيرة', pages: 'ص ١٥٨–١٦٥', art: ['pic:kaaba'] },
  { id: 'ihtiram', subject: 'islamic', title: 'الاحْتِرامُ', field: 'التهذيب', pages: 'ص ١٦٦–١٧١', art: ['pic:greet'] },
  { id: 'masad', subject: 'quran', title: 'سورَةُ المَسَدِ', field: 'الدرس السابع', pages: 'ص ٥٧–٦٢', art: ['pic:rope'] },
  { id: 'nasr', subject: 'quran', title: 'سورَةُ النَّصْرِ', field: 'الدرس الثامن', pages: 'ص ٦٣–٦٧', art: ['pic:madinah'] },
  { id: 'kafirun', subject: 'quran', title: 'سورَةُ الكافِرونَ', field: 'الدرس التاسع', pages: 'ص ٧٣–٧٨', art: ['big:٦'] },
  { id: 'kawthar', subject: 'quran', title: 'سورَةُ الكَوْثَرِ', field: 'الدرس العاشر', pages: 'ص ٧٩–٨٤', art: ['pic:river'] },
]

export const SUBJECTS: Record<Subject, { title: string; date: string; topics: TopicId[] }> = {
  islamic: { title: 'التربية الإسلامية', date: 'الاثنين ٧ ديسمبر', topics: ['khaliq', 'iman', 'tawhid', 'tahara', 'istinja', 'nasab', 'ihtiram'] },
  quran: { title: 'القرآن الكريم', date: 'الثلاثاء ٨ ديسمبر', topics: ['masad', 'nasr', 'kafirun', 'kawthar'] },
}

export function subjectOf(topic: TopicId): Subject {
  return TOPICS.find((entry) => entry.id === topic)!.subject
}

// ── The paper's instruction lines ─────────────────────────────────────────
// As printed on the school's model papers and in the books' evaluations.
export const SAY = {
  hadith: 'أكمل الحديث الشريف بالكلمة المناسبة بين القوسين.',
  dua: 'أكمل الدعاء بالكلمة المناسبة بين القوسين.',
  tf: 'ضع علامة (✓) أمام العبارة الصحيحة، وعلامة (✗) أمام العبارة الخاطئة.',
  choose: 'حوّط الإجابة الصحيحة بين القوسين.',
  complete: 'أكمل الجملة بالكلمة المناسبة.',
  match: 'صل بين العبارة وما يناسبها.',
  meaning: 'صل الكلمة بمعناها.',
  verse: 'أكمل كتابة الآية من الخيارات الآتية.',
  next: 'أكمل السورة: حوّط الآية التي بعدها.',
  listen: 'استمع إلى الآية، ثم حوّط اسم السورة.',
} as const

/**
 * How Maryam says what to do, a few ways for every style, so the child hears it afresh.
 * No «…» (the voice reads it as a sigh), no diacritics, Kuwaiti words, and none speaks to a girl or a boy.
 */
export const ASK_LINES = {
  cloze: ['الحديث ناقصه كلمة، نختار الكلمة اللي تكمله.', 'نسمع الكلمتين، وأي وحدة تكمل الحديث صح؟', 'نكمل الحديث الشريف بالكلمة المناسبة.'],
  tf: ['نسمع الجملة زين، صح ولا خطأ؟', 'إذا الجملة صحيحة نحط صح، وإذا غلط نحط خطأ.', 'جملة وحدة، ونحكم عليها بعلامة.'],
  choose: ['نسمع السؤال، ونحط دائرة على الجواب الصح.', 'شنو الجواب المناسب؟ نختاره من الخيارات.', 'ناخذ وقتنا، ونختار الجواب الصحيح.'],
  fill: ['نلون الجواب الصحيح بلون حلو.', 'أي وحدة هي الصح؟ نلونها.'],
  picture: ['نطالع الصور زين، ونحط دائرة على الصورة الصح.', 'صورة وحدة بس تناسب السؤال، وينها؟'],
  tick: ['نحط علامة صح تحت الصورة المناسبة.', 'أي صورة تناسب؟ تحتها نحط صح.'],
  match: ['نبدا من اليمين، ونوصل كل وحدة باللي يناسبها.', 'كل كلمة لها شريك، نوصلهم مع بعض.', 'نختار من المجموعة ألف، وبعدين شريكها من المجموعة باء.'],
  circle: ['يمكن أكثر من صورة صح، نحط دائرة على كل وحدة.', 'ندور كل الصور الصح، وبعدين نضغط تحقق.'],
  mark: ['كل صورة تاخذ علامة، صح أو خطأ.', 'نطالع كل صورة بروحها، ونحط تحتها العلامة المناسبة.'],
  colour: ['اللي يعيش في البر نلونه أخضر، واللي يعيش في البحر نلونه أزرق.', 'البر أخضر والبحر أزرق، يلا نلون!'],
  order: ['نرتب الكلمات، ونسوي منها جملة.', 'أي كلمة تجي أول؟ نرتبهم وحدة وحدة.'],
  ayat: ['نرتب آيات السورة، من الآية الأولى للأخيرة.', 'أي آية تجي أول؟ نعطي كل آية رقمها.'],
  hub: ['نوصل اسم السورة بالكلمات اللي تناسبها.', 'شنو يناسب هالسورة؟ نوصله بخط.'],
  verse: ['الآية ناقصها كلمة، نختار الكلمة اللي تكملها.', 'نتذكر الآية زين، شنو الكلمة الناقصة؟', 'نكمل كتابة الآية من الخيارات.'],
  next: ['نسمع الآية، وأي آية تجي بعدها؟', 'نكمل السورة، شنو الآية اللي بعد هذي؟'],
  listen: ['نسمع التلاوة زين، هذي من أي سورة؟', 'نسمع الآية، ونختار اسم سورتها.'],
  letter: ['ندور الحرف اللي تعلمناه في السورة.', 'نطالع زين، ونحط دائرة على الجواب.'],
  meaning: ['شنو معنى هالكلمة؟ نختار المعنى الصح.', 'كل كلمة لها معنى، نختار معناها.'],
  hadith: ['نسمع الحديث الشريف أول، وبعدين السؤال.', 'هذا حديث شريف، نسمعه زين.', 'يلا نسمع الحديث، وبعدها نجاوب.'],
  ayah: ['نسمع الآية الكريمة أول، وبعدين السؤال.', 'آية كريمة، نسمعها زين.', 'يلا نسمع الآية، وبعدها نجاوب.'],
} as const satisfies Record<Format, readonly string[]>

// ── Questions ─────────────────────────────────────────────────────────────
export interface Option {
  id: string
  art: ArtRef
  label: string
  /** Printed under a picture, as the papers name some of their pictures. */
  caption?: string
  /** Read while the tile lights up: Layla for written choices, Alafasy for a verse. */
  clip?: string
}

export interface Pair {
  id: string
  /** Group (أ), on the right where Arabic reading starts; chosen first. */
  first: ArtRef
  /** Group (ب): the partner that answers it. */
  second: ArtRef
  label: string
}

/** A hadith or a supplication with one word left out, written the way the book prints it. */
export interface Cloze {
  lead: string
  before: string
  after: string
  /** The whole text, read by Layla once the answer is in. */
  whole: string
}

/** A verse with its last word left out («أكمل كتابة الآية»). */
export interface VerseGap {
  surah: number
  n: number
  before: string
}

/** New answers for every round: one right answer from `right`, and `count` wrong ones from `wrong`. */
export interface Draw {
  right: Option[]
  wrong: Option[]
  count: number
  explain?: (right: Option) => string
}

/** New pictures for every round: `goodCount` from `good` and `badCount` from `bad`. */
export interface PictureDraw {
  good: Option[]
  bad: Option[]
  goodCount: number
  badCount: number
}

export interface Question {
  key: string
  topic: TopicId
  kind: QuestionKind
  format: Format
  /** The exam's instruction line. */
  instruction: string
  /** The question itself, when there is more than the instruction (a sentence, a question). */
  prompt: string
  /** The prompt in the Quran's script (a word of the surah), shown large. */
  quranWord?: string
  cloze?: Cloze
  /** A hadith shown whole and heard before the question (سعود's «نسمع الحديث»). */
  hadith?: { lead: string; text: string }
  verseGap?: VerseGap
  /** A verse shown (and recited) as the question: «الآية التي بعدها», «استمع». */
  aya?: { surah: number; n: number; hidden?: boolean }
  /** Spoken question: Maryam's line (filled in each round), then what Layla or Alafasy read. */
  ask: string[]
  /** pick: the choices · circle and mark: the pictures · order: the items in their right order. */
  options: Option[]
  /** «صح» stays before «خطأ», numbers stay in order, and an order question keeps its items' given order as the answer. */
  fixedOrder?: boolean
  pairs: Pair[]
  /** pick: the right option. */
  answer: string
  /** circle, hub: the options to choose · mark: the pictures that take ✓ (or green). */
  good: string[]
  /** How the mark question marks a picture: ✓/✗ like the exam, or the book's two colours. */
  marks?: 'tick' | 'colour'
  /** The middle of the «صل السورة بمكملاتها» star. */
  hubCenter?: string
  /** What a pick paints: a pen ring (default), a colour fill («لوّن», «ظلّل»), or a ✓ box under a picture. */
  pickStyle?: 'ring' | 'fill' | 'tick'
  /** The line shown after the answer. */
  explain: string
  /** Heard after the answer: the whole hadith, the verse, or the sentence that explains it. */
  after: string[]
  draw?: Draw
  pictureDraw?: PictureDraw
  /** match: how many of the pairs one round shows. */
  pairCount?: number
  difficulty: number
  skills: string[]
  /** Text the help line under the instruction shows: Maryam's line of this round. */
  help?: string
  /** Maryam's line is skipped: this round has already said how this style is answered. */
  quiet?: boolean
}

const d = (difficulty: number) => difficulty

function base(key: string, topic: TopicId, kind: QuestionKind, format: Format, instruction: string, prompt: string, skills: string[], difficulty: number) {
  return {
    key: `${topic}:${key}`,
    topic,
    kind,
    format,
    instruction,
    prompt,
    // The first cue is Maryam's line for the style; voiceQuestion() picks it for each round.
    ask: [clip.line(format)] as string[],
    options: [] as Option[],
    pairs: [] as Pair[],
    answer: '',
    good: [] as string[],
    after: [] as string[],
    skills: [topic, `format_${format}`, ...skills],
    difficulty,
  }
}

const YES: Option = { id: 'yes', art: 'tf:yes', label: 'صح' }
const NO: Option = { id: 'no', art: 'tf:no', label: 'خطأ' }

/** A written choice, read by Layla. */
const txt = (id: string, text: string, say: string = text): Option => ({ id, art: `txt:${text}`, label: text, clip: clip.say(say) })
/** A word of the Quran: shown in its script, never voiced by the speech engine. */
const qw = (id: string, text: string): Option => ({ id, art: `qw:${text}`, label: text })
const pic = (id: PicId, caption = false): Option => ({ id, art: `pic:${id}`, label: PICS[id], ...(caption ? { caption: PICS[id] } : {}) })
const pics = (ids: PicId[], caption = false) => ids.map((id) => pic(id, caption))
const emoji = (id: string, art: string, label: string): Option => ({ id, art, label })
/** A small picture with its name printed under it, where the picture alone could be read two ways. */
const named = (id: string, art: string, label: string): Option => ({ id, art, label, caption: label })
const slug = (n: number) => `o${n + 1}`

/** What Layla reads for a prompt: up to its blank, so the choices finish the sentence. */
function promptCue(prompt: string): string[] {
  const head = prompt.split(/\.{3,}|…/)[0]!.trim()
  return head ? [clip.say(head)] : []
}

/** «ضع علامة (✓) أو (✗)»: one sentence, judged true or false. `fact` is the true sentence. */
function tf(topic: TopicId, key: string, sentence: string, truth: boolean, fact: string, difficulty: number, skill = 'statement'): Question {
  const q = base(`tf-${key}`, topic, 'pick', 'tf', SAY.tf, sentence, [skill], difficulty)
  return {
    ...q,
    ask: [...q.ask, clip.say(sentence)],
    options: [YES, NO],
    fixedOrder: true,
    answer: truth ? 'yes' : 'no',
    explain: fact,
    after: truth ? [] : [ifRecorded(fact)],
  }
}

/** «حوّط الإجابة الصحيحة»: a question with written choices; the first choice is right. */
function choose(
  topic: TopicId,
  key: string,
  prompt: string,
  right: string,
  wrong: string[],
  fact: string,
  difficulty: number,
  skill: string,
  extra: { instruction?: string; format?: Format; pickStyle?: Question['pickStyle']; fixedOrder?: boolean; shown?: string[] } = {},
): Question {
  const options = (extra.shown ?? [right, ...wrong]).map((text, n) => txt(slug(n), text))
  const q = base(`${extra.format ?? 'choose'}-${key}`, topic, 'pick', extra.format ?? 'choose', extra.instruction ?? SAY.choose, prompt, [skill], difficulty)
  return {
    ...q,
    ask: [...q.ask, ...promptCue(prompt)],
    options,
    answer: options.find((option) => option.label === right)!.id,
    explain: fact,
    after: [],
    ...(extra.pickStyle ? { pickStyle: extra.pickStyle } : {}),
    ...(extra.fixedOrder ? { fixedOrder: true } : {}),
  }
}

/** «لوّن عدد…»: numbers in the book's digits, kept in order; the chosen one is painted. */
function count(topic: TopicId, key: string, instruction: string, right: number, choices: number[], fact: string, difficulty: number, skill: string): Question {
  const options = choices.map((value) => ({ id: `n${value}`, art: `big:${A(value)}`, label: A(value) }))
  const q = base(`fill-${key}`, topic, 'pick', 'fill', instruction, '', [skill], difficulty)
  return { ...q, ask: [...q.ask, clip.say(instruction)], options, answer: `n${right}`, fixedOrder: true, pickStyle: 'fill', explain: fact }
}

/** «أكمل الحديث / الدعاء»: the first place `missing` appears is left blank; the right word is the first choice. */
function cloze(topic: TopicId, key: string, source: keyof typeof HADITH, missing: string, wrong: string, fact: string, difficulty: number, skill: string): Question {
  const { lead, text } = HADITH[source]
  const at = text.indexOf(missing)
  if (at < 0) throw new Error(`«${missing}» is not in ${source}`)
  const options = [txt('o1', missing), txt('o2', wrong)]
  const whole = `${lead} ${text}`
  return {
    ...base(`cloze-${key}`, topic, 'pick', 'cloze', source === 'dua' ? SAY.dua : SAY.hadith, '', [skill], difficulty),
    cloze: { lead, before: text.slice(0, at), after: text.slice(at + missing.length), whole },
    options,
    answer: 'o1',
    explain: fact,
    after: [clip.say(whole)],
  }
}

/** «حوّط الصورة»: one right picture among pictures that are not. */
function picture(topic: TopicId, key: string, instruction: string, right: PicId[], wrong: PicId[], wrongCount: number, fact: (right: Option) => string, difficulty: number, skill: string, say: string = instruction): Question {
  const draw: Draw = { right: pics(right), wrong: pics(wrong), count: wrongCount, explain: fact }
  const q = base(`picture-${key}`, topic, 'pick', 'picture', instruction, '', [skill], difficulty)
  return withDraw({ ...q, ask: [...q.ask, clip.say(say)] }, draw)
}

/** «ضع علامة (✓) تحت الصورة التي تدل على نوع السورة»: Makkah or Madinah. */
function surahType(topic: QuranTopic, makki: boolean, difficulty: number): Question {
  const name = SURAH_NAMES[topic].voweled
  const instruction = `ضع علامة (✓) تحت الصورة التي تدل على نوع سورة ${SURAH_NAMES[topic].plain}.`
  const options: Option[] = [
    { id: 'makki', art: 'pic:kaaba', label: 'مَكِّيَّةٌ', caption: 'مَكِّيَّةٌ' },
    { id: 'madani', art: 'pic:madinah', label: 'مَدَنِيَّةٌ', caption: 'مَدَنِيَّةٌ' },
  ]
  const q = base('tick-type', topic, 'pick', 'tick', instruction, '', ['surah_type'], difficulty)
  return {
    ...q,
    ask: [...q.ask, clip.say(`سورَةُ ${name}، مَكِّيَّةٌ أَمْ مَدَنِيَّةٌ؟`)],
    options,
    fixedOrder: true,
    pickStyle: 'tick',
    answer: makki ? 'makki' : 'madani',
    explain: `سورَةُ ${name} ${makki ? 'مَكِّيَّةٌ' : 'مَدَنِيَّةٌ'}`,
  }
}

/** «ضع دائرة حول الصور»: every right picture is circled, and nothing else. */
function circle(topic: TopicId, key: string, instruction: string, good: Option[], bad: Option[], goodCount: number, badCount: number, fact: string, difficulty: number, skill: string, say: string = instruction): Question {
  const pictureDraw: PictureDraw = { good, bad, goodCount, badCount }
  const q = base(`circle-${key}`, topic, 'circle', 'circle', instruction, '', [skill], difficulty)
  return withPictures({ ...q, ask: [...q.ask, clip.say(say)], explain: fact, after: [] }, pictureDraw)
}

/** «ضع علامة (✓) أسفل… و(✗) أسفل…», or the two colours of «لوّن»: every picture gets its mark. */
function mark(topic: TopicId, key: string, instruction: string, good: Option[], bad: Option[], goodCount: number, badCount: number, fact: string, difficulty: number, skill: string, marks: 'tick' | 'colour' = 'tick', say?: string): Question {
  const pictureDraw: PictureDraw = { good, bad, goodCount, badCount }
  const format: Format = marks === 'colour' ? 'colour' : 'mark'
  const q = base(`${format}-${key}`, topic, 'mark', format, instruction, '', [skill], difficulty)
  return withPictures({ ...q, ask: say ? [...q.ask, clip.say(say)] : q.ask, marks, explain: fact, after: [] }, pictureDraw)
}

/** «صل»: group (أ) on the right, group (ب) on the left. */
function match(topic: TopicId, key: string, instruction: string, pairs: [ArtRef, ArtRef, string][], fact: string, difficulty: number, skill: string, pairCount?: number): Question {
  return {
    ...base(`match-${key}`, topic, 'match', 'match', instruction, '', [skill], difficulty),
    pairs: pairs.map(([first, second, label], n) => ({ id: `p${n + 1}`, first, second, label })),
    ...(pairCount ? { pairCount } : {}),
    explain: fact,
  }
}

/** «أعد الترتيب»: the items are given in their right order. */
function order(topic: TopicId, key: string, instruction: string, items: Option[], fact: string, difficulty: number, skill: string): Question {
  return { ...base(`order-${key}`, topic, 'order', 'order', instruction, '', [skill], difficulty), options: items, fixedOrder: true, explain: fact, after: [ifRecorded(fact)] }
}

/** «أكمل أرقام الآيات»: the surah's verses, numbered in their order; the recitation follows. */
function ayat(topic: QuranTopic, difficulty: number): Question {
  const surah = SURAHS[topic]
  const name = SURAH_NAMES[topic].plain
  const items = surah.verses.map((text, n) => ({ id: `v${n + 1}`, art: `aya:${surah.number}:${n + 1}`, label: text, clip: clip.aya(surah.number, n + 1) }))
  return {
    ...base('ayat-order', topic, 'order', 'ayat', `أكمل أرقام الآيات من سورة ${name}.`, '', ['verse_order', 'memorise'], difficulty),
    options: items,
    fixedOrder: true,
    explain: `سورَةُ ${SURAH_NAMES[topic].voweled} ${A(surah.verses.length)} آياتٍ، نَحْفَظُها بِتَرْتيبِها`,
    after: surahClips(surah).slice(1),
  }
}

/** «أكمل كتابة الآية»: the verse's last word, among the other verses' last words. */
function verseGap(topic: QuranTopic, n: number, difficulty: number, wrongWords?: string[]): Question {
  const surah = SURAHS[topic]
  const { before, word } = lastWord(verse(surah, n))
  // The other verses' last words, each once (Al-Kafirun repeats a verse).
  const others = wrongWords ?? [...new Set(surah.verses.map((text) => lastWord(text).word))].filter((other) => other !== word)
  const draw: Draw = { right: [qw('o1', word)], wrong: others.map((other, k) => qw(`o${k + 2}`, other)), count: Math.min(2, others.length) }
  const q = base(`verse-${n}`, topic, 'pick', 'verse', SAY.verse, '', ['verse_complete', 'memorise'], difficulty)
  return withDraw(
    { ...q, verseGap: { surah: surah.number, n, before }, explain: `الآيَةُ ${A(n)} مِنْ سورَةِ ${SURAH_NAMES[topic].voweled}`, after: [clip.aya(surah.number, n)] },
    draw,
  )
}

/** «حوّط الآية التي بعدها»: verse n is heard and shown; the next verse is among the others. */
function nextVerse(topic: QuranTopic, n: number, difficulty: number): Question {
  const surah = SURAHS[topic]
  const right = n + 1
  // Never two choices that read the same (Al-Kafirun's verses 3 and 5), nor one that reads like the answer.
  const seen = new Set([verse(surah, right), verse(surah, n)])
  const others = surah.verses
    .map((_, k) => k + 1)
    .filter((k) => {
      if (seen.has(verse(surah, k))) return false
      seen.add(verse(surah, k))
      return true
    })
  const option = (k: number): Option => ({ id: `v${k}`, art: `aya:${surah.number}:${k}`, label: verse(surah, k), clip: clip.aya(surah.number, k) })
  const draw: Draw = { right: [option(right)], wrong: others.map(option), count: Math.min(2, others.length), explain: () => `بَعْدَ الآيَةِ ${A(n)} تَأْتي الآيَةُ ${A(right)}` }
  const q = base(`next-${n}`, topic, 'pick', 'next', SAY.next, '', ['verse_next', 'memorise'], difficulty)
  return withDraw({ ...q, aya: { surah: surah.number, n }, ask: [...q.ask, clip.aya(surah.number, n)] }, draw)
}

/** «استمع إلى الآية، ثم حوّط اسم السورة»: the verse is only heard, not shown. */
function listen(topic: QuranTopic, n: number, difficulty: number): Question {
  const surah = SURAHS[topic]
  const options = (Object.keys(SURAHS) as QuranTopic[]).map((id) => txt(id, `سورَةُ ${SURAH_NAMES[id].voweled}`))
  const q = base(`listen-${n}`, topic, 'pick', 'listen', SAY.listen, '', ['surah_by_ear'], difficulty)
  return {
    ...q,
    aya: { surah: surah.number, n, hidden: true },
    ask: [...q.ask, clip.aya(surah.number, n)],
    options,
    fixedOrder: true,
    answer: topic,
    explain: `هذِهِ الآيَةُ ${A(n)} مِنْ سورَةِ ${SURAH_NAMES[topic].voweled}`,
    after: [],
  }
}

/** «أفهم معاني المفردات»: the word as the surah writes it; its meaning among the others. */
function meaning(topic: QuranTopic, key: string, word: string, right: string, wrong: string[], difficulty: number): Question {
  const options = [right, ...wrong].map((text, n) => txt(slug(n), text))
  const q = base(`meaning-${key}`, topic, 'pick', 'meaning', 'حوّط معنى الكلمة.', '', ['word_meaning'], difficulty)
  return { ...q, quranWord: word, options, answer: 'o1', explain: `مَعْنى (${word}): ${right}`, after: [] }
}

/** «صل سورة … بمكملاتها الصحيحة»: the surah in the middle, its facts around it. */
function hub(topic: QuranTopic, difficulty: number): Question {
  const { makki, voweled: name, plain } = SURAH_NAMES[topic]
  const verses = SURAHS[topic].verses.length
  // The verse counts of the four surahs: three, five and six.
  const counts: [number, string][] = [
    [3, 'آياتُها ثَلاثٌ'],
    [5, 'آياتُها خَمْسٌ'],
    [6, 'آياتُها سِتٌّ'],
  ]
  const options = [txt('makki', 'مَكِّيَّةٌ'), txt('madani', 'مَدَنِيَّةٌ'), ...counts.map(([count, say]) => txt(`a${count}`, `آياتُها (${A(count)})`, say))]
  const q = base('hub-facts', topic, 'hub', 'hub', `صل سورة ${plain} بمكملاتها الصحيحة.`, '', ['surah_type', 'verse_count'], difficulty)
  return {
    ...q,
    ask: [...q.ask, clip.say(`سورَةُ ${name}`)],
    hubCenter: `سورَةُ ${name}`,
    options,
    fixedOrder: true,
    good: [makki ? 'makki' : 'madani', `a${verses}`],
    explain: `سورَةُ ${name} ${makki ? 'مَكِّيَّةٌ' : 'مَدَنِيَّةٌ'}، وَآياتُها ${A(verses)}`,
  }
}

/** «أتقن أحكام التجويد»: the lesson's letter. */
function letter(topic: QuranTopic, key: string, instruction: string, options: Option[], answer: string, fact: string, sound: string[], difficulty: number): Question {
  const q = base(`letter-${key}`, topic, 'pick', 'letter', instruction, '', ['tajweed_letter'], difficulty)
  return { ...q, ask: [...q.ask, ...sound], options, answer, explain: fact }
}

function withDraw(question: ReturnType<typeof base> & { explain?: string; aya?: Question['aya']; verseGap?: VerseGap }, draw: Draw): Question {
  const right = draw.right[0]!
  return {
    ...question,
    options: [right, ...draw.wrong.filter((option) => option.id !== right.id).slice(0, draw.count)],
    answer: right.id,
    explain: question.explain ?? draw.explain?.(right) ?? '',
    draw,
  }
}

function withPictures(question: ReturnType<typeof base> & { explain: string; marks?: 'tick' | 'colour' }, pictureDraw: PictureDraw): Question {
  const good = pictureDraw.good.slice(0, pictureDraw.goodCount)
  const bad = pictureDraw.bad.slice(0, pictureDraw.badCount)
  return { ...question, options: [...good, ...bad], good: good.map((option) => option.id), pictureDraw }
}

// ── The hadiths and the supplication, as the book prints them ─────────────
export const HADITH = {
  /** صحيح مسلم — lesson «أركان الإيمان» (p. 121). */
  iman: {
    lead: 'عَنْ عُمَرَ بْنِ الخَطّابِ رَضِيَ اللهُ عَنْهُ قالَ: جاءَ جِبْريلُ عَلَيْهِ السَّلامُ إِلى النَّبِيِّ ﷺ وَسَأَلَهُ: فَأَخْبِرْني عَنِ الإيمانِ، قالَ:',
    text: 'أَنْ تُؤْمِنَ بِاللهِ وَمَلائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ وَاليَوْمِ الآخِرِ، وَتُؤْمِنَ بِالقَدَرِ خَيْرِهِ وَشَرِّهِ',
  },
  /** صحيح البخاري — lesson «كلمة التوحيد» (p. 129). */
  tawhid: {
    lead: 'قالَ رَسولُ اللهِ ﷺ:',
    text: 'ما مِنْ عَبْدٍ قالَ: لا إِلَهَ إِلّا اللهُ، ثُمَّ ماتَ عَلى ذَلِكَ إِلّا دَخَلَ الجَنَّةَ',
  },
  /** صحيح مسلم — lesson «الطهارة» (p. 140). */
  tahara: {
    lead: 'قالَ النَّبِيُّ ﷺ:',
    text: 'الطُّهورُ شَطْرُ الإيمانِ',
  },
  /** سنن الترمذي — lesson «الاحترام» (p. 167). */
  ihtiram: {
    lead: 'عَنْ أَنَسِ بْنِ مالِكٍ رَضِيَ اللهُ عَنْهُ عَنِ النَّبِيِّ ﷺ قالَ:',
    text: 'لَيْسَ مِنّا مَنْ لَمْ يَرْحَمْ صَغيرَنا، وَيُوَقِّرْ كَبيرَنا',
  },
  /** مسند الإمام أحمد — the supplication of «الله تعالى الخالق المصور» (p. 115). */
  dua: {
    lead: 'نَدْعو اللهَ تَعالى الخالِقَ المُصَوِّرَ:',
    text: 'اللَّهُمَّ أَحْسَنْتَ خَلْقي فَأَحْسِنْ خُلُقي',
  },
} as const

const MEANING_KHALIQ = 'الَّذي أَوْجَدَ الأَشْياءَ مِنَ العَدَمِ'
const MEANING_MUSAWWIR = 'الَّذي أَعْطى كُلَّ مَخْلوقٍ شَكْلَهُ وَصورَتَهُ وَهَيْئَتَهُ الخاصَّةَ'
const MEANING_TAWHID = 'لا مَعْبودَ يَسْتَحِقُّ العِبادَةَ إِلّا اللهُ تَعالى وَحْدَهُ'
const MEANING_IMAN = 'ما اسْتَقَرَّ في القَلْبِ وَصَدَّقَهُ العَمَلُ'
const MEANING_TAHARA = 'النَّظافَةُ وَالتَّخَلُّصُ مِنَ النَّجاسَةِ'
const MEANING_NAJASA = 'القَذارَةُ المانِعَةُ مِنْ صِحَّةِ الصَّلاةِ'
const MEANING_ISTINJA = 'تَنْظيفُ مَوْضِعِ خُروجِ البَوْلِ وَالغائِطِ بِالماءِ أَوْ بِما يَقومُ مَقامَهُ حَتّى تَزولَ النَّجاسَةُ'
const MEANING_IHTIRAM = 'أَنْ نَتَعامَلَ بِأَدَبٍ وَخُلُقٍ حَسَنٍ مَعَ الآخَرينَ'
const NAJASAT_FACT = 'أَنْواعُ النَّجاساتِ: البَوْلُ، وَالغائِطُ، وَالدَّمُ الكَثيرُ، وَلُعابُ الكَلْبِ'
const NASAB_FACT = 'نَسَبُ الرَّسولِ ﷺ: مُحَمَّدُ بْنُ عَبْدِ اللهِ بْنِ عَبْدِ المُطَّلِبِ بْنِ هاشِمِ بْنِ عَبْدِ مَنافِ بْنِ قُصَيٍّ القُرَشِيُّ'
const QURAYSH_FACT = 'قُرَيْشٌ مِنْ أَشْهَرِ القَبائِلِ العَرَبِيَّةِ، عاشَتْ في مَكَّةَ بِجِوارِ الكَعْبَةِ، وَاشْتَغَلَتْ بِالتِّجارَةِ'

const LAND = [
  emoji('camel', '🐪', 'الجَمَلُ'),
  emoji('cow', '🐄', 'البَقَرَةُ'),
  emoji('cat', '🐈', 'القِطَّةُ'),
  emoji('lion', '🦁', 'الأَسَدُ'),
  emoji('elephant', '🐘', 'الفيلُ'),
  emoji('rabbit', '🐇', 'الأَرْنَبُ'),
  emoji('horse', '🐎', 'الحِصانُ'),
  emoji('giraffe', '🦒', 'الزَّرافَةُ'),
]
const SEA = [
  emoji('fish', '🐟', 'السَّمَكَةُ'),
  emoji('dolphin', '🐬', 'الدُّلْفينُ'),
  emoji('octopus', '🐙', 'الأُخْطُبوطُ'),
  emoji('shark', '🦈', 'القِرْشُ'),
  emoji('whale', '🐳', 'الحوتُ'),
  emoji('tropical', '🐠', 'السَّمَكَةُ المُلَوَّنَةُ'),
]
const LIVING = [
  emoji('dolphin', '🐬', 'الدُّلْفينُ'),
  emoji('bird', '🐦', 'العُصْفورُ'),
  emoji('palm', '🌴', 'النَّخْلَةُ'),
  emoji('flower', '🌻', 'الزَّهْرَةُ'),
  emoji('cat', '🐈', 'القِطَّةُ'),
  emoji('child', '👦', 'الطِّفْلُ'),
  emoji('fish', '🐟', 'السَّمَكَةُ'),
]
const NON_LIVING = [
  emoji('rock', '🪨', 'الصَّخْرَةُ'),
  emoji('ball', '⚽', 'الكُرَةُ'),
  emoji('car', '🚗', 'السَّيّارَةُ'),
  emoji('house', '🏠', 'البَيْتُ'),
  emoji('chair', '🪑', 'الكُرْسِيُّ'),
  emoji('teddy', '🧸', 'الدُّبُّ اللُّعْبَةُ'),
]

/** The book's pictures of worship that bring us to Paradise (p. 131), and behaviour that is not worship. */
const WORSHIP: PicId[] = ['pray-rug', 'quran-read', 'give-poor', 'animal-kind', 'hajj', 'sujood', 'dua-girl', 'help-elder', 'father-mosque', 'iftar']
const NOT_WORSHIP: PicId[] = ['kids-mock', 'litter-walk', 'car-litter', 'hit-cat', 'kids-fight']

/** The six pillars of faith as the hadith lists them (p. 123). */
const PILLARS = ['الإيمانُ بِاللهِ', 'وَمَلائِكَتِهِ', 'وَكُتُبِهِ', 'وَرُسُلِهِ', 'وَاليَوْمِ الآخِرِ', 'وَالقَدَرِ خَيْرِهِ وَشَرِّهِ']

const CREATOR: { id: PicId; says: string }[] = [
  { id: 'creator-earth', says: 'اللهُ تَعالى خالِقُ الأَرْضِ وَالسَّماءِ وَما فيهِما' },
  { id: 'creator-river', says: 'اللهُ تَعالى أَنْزَلَ الأَمْطارَ وَفَجَّرَ الأَنْهارَ' },
  { id: 'creator-animals', says: 'اللهُ تَعالى خالِقُ الحَيَواناتِ وَالنَّباتاتِ فَأَبْدَعَ فيها' },
]

const [M1, M2, M3, , M5] = MASAD.verses.map((text) => text.split(' '))
const [K1, , , , , K6] = KAFIRUN.verses.map((text) => text.split(' '))
const [W1, W2, W3] = KAWTHAR.verses.map((text) => text.split(' '))

const BUILT: Question[] = [
  // 1. اللهُ تعالى الخالقُ المصوِّر ─────────────────────────────────────────
  choose('khaliq', 'who', 'الخالِقُ المُصَوِّرُ هُوَ ...... عَزَّ وَجَلَّ.', 'اللهُ', ['الإِنْسانُ'], 'الخالِقُ المُصَوِّرُ هُوَ اللهُ عَزَّ وَجَلَّ', d(10), 'creator', { instruction: SAY.complete }),
  choose('khaliq', 'best-form', 'خَلَقَ اللهُ تَعالى الإِنْسانَ في أَحْسَنِ ......', 'صورَةٍ', ['لُعْبَةٍ'], 'خَلَقَ اللهُ تَعالى الإِنْسانَ في أَحْسَنِ صورَةٍ', d(15), 'musawwir', { instruction: SAY.complete }),
  choose('khaliq', 'earth', 'مَنْ خَلَقَ الأَرْضَ وَالسَّماءَ؟', 'اللهُ تَعالى', ['الإِنْسانُ'], 'اللهُ تَعالى خالِقُ الأَرْضِ وَالسَّماءِ وَما فيهِما', d(10), 'creator'),
  choose('khaliq', 'khaliq-meaning', 'مَعْنى الخالِقِ:', MEANING_KHALIQ, [MEANING_MUSAWWIR], `الخالِقُ: ${MEANING_KHALIQ}`, d(30), 'names_meaning'),
  choose('khaliq', 'musawwir-meaning', 'مَعْنى المُصَوِّرِ:', MEANING_MUSAWWIR, [MEANING_KHALIQ], `المُصَوِّرُ: ${MEANING_MUSAWWIR}`, d(30), 'names_meaning'),
  tf('khaliq', 'all-things', 'اللهُ تَعالى خالِقُ كُلِّ شَيْءٍ.', true, 'اللهُ تَعالى خالِقُ كُلِّ شَيْءٍ', d(10)),
  tf('khaliq', 'best-form', 'خَلَقَ اللهُ تَعالى الإِنْسانَ في أَحْسَنِ صورَةٍ.', true, 'خَلَقَ اللهُ تَعالى الإِنْسانَ في أَحْسَنِ صورَةٍ', d(10)),
  tf('khaliq', 'people-made', 'الإِنْسانُ هُوَ الَّذي خَلَقَ الأَرْضَ وَالسَّماءَ.', false, 'اللهُ تَعالى خالِقُ الأَرْضِ وَالسَّماءِ وَما فيهِما', d(15)),
  tf('khaliq', 'khaliq', 'الخالِقُ: الَّذي أَوْجَدَ الأَشْياءَ مِنَ العَدَمِ.', true, `الخالِقُ: ${MEANING_KHALIQ}`, d(20), 'names_meaning'),
  tf('khaliq', 'same-colours', 'الأَسْماكُ وَالطُّيورُ وَالزُّهورُ لَها لَوْنٌ واحِدٌ.', false, 'اللهُ تَعالى أَبْدَعَ في تَصْويرِ الكائِناتِ: صُوَرُها مُتَنَوِّعَةٌ وَأَلْوانُها كَثيرَةٌ', d(20), 'musawwir'),
  tf('khaliq', 'thank', 'نَشْكُرُ اللهَ تَعالى عَلى خَلْقِنا في أَحْسَنِ صورَةٍ.', true, 'نَشْكُرُ اللهَ تَعالى عَلى خَلْقِنا في أَحْسَنِ صورَةٍ', d(10), 'value'),
  tf('khaliq', 'rain', 'اللهُ تَعالى أَنْزَلَ الأَمْطارَ وَفَجَّرَ الأَنْهارَ.', true, 'اللهُ تَعالى أَنْزَلَ الأَمْطارَ وَفَجَّرَ الأَنْهارَ', d(10)),
  cloze('khaliq', 'dua-khalq', 'dua', 'خَلْقي', 'بَيْتي', 'اللَّهُمَّ أَحْسَنْتَ خَلْقي فَأَحْسِنْ خُلُقي', d(20), 'dua'),
  cloze('khaliq', 'dua-khuluq', 'dua', 'خُلُقي', 'ثَوْبي', 'اللَّهُمَّ أَحْسَنْتَ خَلْقي فَأَحْسِنْ خُلُقي', d(25), 'dua'),
  match(
    'khaliq',
    'names',
    'صل بين الصفة ومعناها.',
    [
      ['txt:الخالِقُ', `txt:${MEANING_KHALIQ}`, 'الخالِقُ'],
      ['txt:المُصَوِّرُ', `txt:${MEANING_MUSAWWIR}`, 'المُصَوِّرُ'],
    ],
    `الخالِقُ: ${MEANING_KHALIQ}، وَالمُصَوِّرُ: ${MEANING_MUSAWWIR}`,
    d(30),
    'names_meaning',
  ),
  match('khaliq', 'creation', 'صل الصورة بما يناسبها.', CREATOR.map(({ id, says }) => [`pic:${id}`, `txt:${says.replace('اللهُ تَعالى ', '')}`, PICS[id]]), 'اللهُ تَعالى خالِقُ كُلِّ شَيْءٍ', d(25), 'creator'),
  ...CREATOR.map(({ id, says }) =>
    picture('khaliq', id.replace('creator-', ''), `حوّط الصورة الدالة على أن ${says.replace('اللهُ تَعالى', 'الله تعالى')}.`.replace(/[ً-ِْ]/g, ''), [id], CREATOR.filter((other) => other.id !== id).map((other) => other.id), 2, () => says, d(15), 'creator', says),
  ),
  mark('khaliq', 'land-sea', 'لوّن المخلوقات البرية باللون الأخضر، والمخلوقات البحرية باللون الأزرق.', LAND, SEA, 2, 2, 'مِنْ مَخْلوقاتِ اللهِ تَعالى ما يَعيشُ في البَرِّ، وَما يَعيشُ في البَحْرِ', d(15), 'classify', 'colour'),
  circle('khaliq', 'living', 'حوّط الكائنات الحية في الصورة.', LIVING, NON_LIVING, 3, 2, 'الإِنْسانُ وَالحَيَوانُ وَالنَّباتُ كائِناتٌ حَيَّةٌ خَلَقَها اللهُ تَعالى', d(20), 'living'),
  order('khaliq', 'all-things', 'أعد ترتيب الكلمات لتكوّن جملة.', [txt('w1', 'اللهُ تَعالى'), txt('w2', 'خالِقُ'), txt('w3', 'كُلِّ شَيْءٍ')], 'اللهُ تَعالى خالِقُ كُلِّ شَيْءٍ', d(20), 'creator'),
  order('khaliq', 'dua', 'أعد ترتيب الكلمات لتكوّن جملة.', [txt('w1', 'أَدْعو'), txt('w2', 'اللهَ تَعالى'), txt('w3', 'خالِقي')], 'أَدْعو اللهَ تَعالى خالِقي', d(15), 'value'),

  // 2. أركان الإيمان ─────────────────────────────────────────────────────────
  cloze('iman', 'allah', 'iman', 'بِاللهِ', 'بِالنّاسِ', 'أَنْ تُؤْمِنَ بِاللهِ: أَوَّلُ أَرْكانِ الإيمانِ', d(15), 'hadith_iman'),
  cloze('iman', 'angels', 'iman', 'وَمَلائِكَتِهِ', 'وَبُيوتِهِ', 'الإيمانُ بِالمَلائِكَةِ رُكْنٌ مِنْ أَرْكانِ الإيمانِ', d(20), 'hadith_iman'),
  cloze('iman', 'books', 'iman', 'وَكُتُبِهِ', 'وَدَفاتِرِهِ', 'الإيمانُ بِالكُتُبِ رُكْنٌ مِنْ أَرْكانِ الإيمانِ', d(20), 'hadith_iman'),
  cloze('iman', 'messengers', 'iman', 'وَرُسُلِهِ', 'وَأَصْدِقائِهِ', 'الإيمانُ بِالرُّسُلِ رُكْنٌ مِنْ أَرْكانِ الإيمانِ', d(20), 'hadith_iman'),
  cloze('iman', 'last-day', 'iman', 'وَاليَوْمِ الآخِرِ', 'وَيَوْمِ العيدِ', 'الإيمانُ بِاليَوْمِ الآخِرِ رُكْنٌ مِنْ أَرْكانِ الإيمانِ', d(25), 'hadith_iman'),
  cloze('iman', 'qadar', 'iman', 'بِالقَدَرِ', 'بِاللَّعِبِ', 'وَتُؤْمِنَ بِالقَدَرِ خَيْرِهِ وَشَرِّهِ: آخِرُ أَرْكانِ الإيمانِ', d(25), 'hadith_iman'),
  choose('iman', 'count', 'عَدَدُ أَرْكانِ الإيمانِ:', 'سِتَّةٌ', ['خَمْسَةٌ', 'سَبْعَةٌ'], 'أَرْكانُ الإيمانِ سِتَّةٌ', d(10), 'pillars_count'),
  count('iman', 'count', 'لوّن عدد أركان الإيمان.', 6, [3, 6], 'أَرْكانُ الإيمانِ سِتَّةٌ', d(10), 'pillars_count'),
  choose('iman', 'asker', 'السّائِلُ في قِصَّةِ حَديثِ الإيمانِ هُوَ:', 'جِبْريلُ عَلَيْهِ السَّلامُ', ['عُمَرُ بْنُ الخَطّابِ رَضِيَ اللهُ عَنْهُ'], 'السّائِلُ هُوَ جِبْريلُ عَلَيْهِ السَّلامُ، وَراوي الحَديثِ عُمَرُ بْنُ الخَطّابِ رَضِيَ اللهُ عَنْهُ', d(25), 'iman_story'),
  choose('iman', 'first-question', 'السُّؤالُ الأَوَّلُ كانَ عَنِ:', 'الإِسْلامِ', ['الإيمانِ'], 'سَأَلَ جِبْريلُ عَلَيْهِ السَّلامُ أَوَّلًا عَنِ الإِسْلامِ، ثُمَّ عَنِ الإيمانِ', d(30), 'iman_story'),
  choose('iman', 'second-question', 'السُّؤالُ الثّاني كانَ عَنِ:', 'الإيمانِ', ['الإِسْلامِ'], 'سَأَلَ جِبْريلُ عَلَيْهِ السَّلامُ أَوَّلًا عَنِ الإِسْلامِ، ثُمَّ عَنِ الإيمانِ', d(30), 'iman_story'),
  choose('iman', 'heart', 'الإيمانُ: ما اسْتَقَرَّ في ......', 'القَلْبِ', ['اليَدِ'], `الإيمانُ: ${MEANING_IMAN}`, d(20), 'iman_meaning', { instruction: SAY.complete }),
  choose('iman', 'values', 'الإيمانُ يَغْرِسُ فينا ......', 'القِيَمَ', ['الكَسَلَ'], 'الإيمانُ يَغْرِسُ فينا القِيَمَ كَالصِّدْقِ وَالمَحَبَّةِ وَالتَّعاوُنِ، فَنَعيشُ في أَمْنٍ وَسَلامٍ', d(20), 'iman_kuwait', { instruction: SAY.complete }),
  tf('iman', 'six', 'أَرْكانُ الإيمانِ سِتَّةٌ.', true, 'أَرْكانُ الإيمانِ سِتَّةٌ', d(10), 'pillars_count'),
  tf('iman', 'five', 'أَرْكانُ الإيمانِ خَمْسَةٌ.', false, 'أَرْكانُ الإيمانِ سِتَّةٌ، وَأَرْكانُ الإِسْلامِ خَمْسَةٌ', d(15), 'pillars_count'),
  tf('iman', 'angels', 'الإيمانُ بِالمَلائِكَةِ مِنْ أَرْكانِ الإيمانِ.', true, 'الإيمانُ بِالمَلائِكَةِ مِنْ أَرْكانِ الإيمانِ', d(15), 'pillars_names'),
  tf('iman', 'last-day', 'الإيمانُ بِاليَوْمِ الآخِرِ مِنْ أَرْكانِ الإيمانِ.', true, 'الإيمانُ بِاليَوْمِ الآخِرِ مِنْ أَرْكانِ الإيمانِ', d(15), 'pillars_names'),
  tf('iman', 'meaning', 'الإيمانُ: ما اسْتَقَرَّ في القَلْبِ وَصَدَّقَهُ العَمَلُ.', true, `الإيمانُ: ${MEANING_IMAN}`, d(20), 'iman_meaning'),
  tf('iman', 'kuwait', 'الإيمانُ يَغْرِسُ فينا القِيَمَ، فَنَعيشُ في أَمْنٍ وَسَلامٍ في بَلَدِنا الكُوَيْتِ.', true, 'الإيمانُ يَغْرِسُ فينا القِيَمَ، فَنَعيشُ في أَمْنٍ وَسَلامٍ في بَلَدِنا الكُوَيْتِ', d(20), 'iman_kuwait'),
  tf('iman', 'asker-omar', 'السّائِلُ في قِصَّةِ حَديثِ الإيمانِ هُوَ عُمَرُ بْنُ الخَطّابِ رَضِيَ اللهُ عَنْهُ.', false, 'السّائِلُ هُوَ جِبْريلُ عَلَيْهِ السَّلامُ', d(30), 'iman_story'),
  {
    ...order('iman', 'pillars', 'رتّب أركان الإيمان كما في الحديث الشريف.', PILLARS.map((text, n) => txt(`r${n + 1}`, text)), 'أَنْ تُؤْمِنَ بِاللهِ وَمَلائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ وَاليَوْمِ الآخِرِ، وَتُؤْمِنَ بِالقَدَرِ خَيْرِهِ وَشَرِّهِ', d(35), 'pillars_order'),
    after: [clip.say(`${HADITH.iman.lead} ${HADITH.iman.text}`)],
  },
  match(
    'iman',
    'story',
    'صل بين العبارة وما يناسبها.',
    [
      ['txt:السّائِلُ في القِصَّةِ', 'txt:جِبْريلُ عَلَيْهِ السَّلامُ', 'السّائِلُ في القِصَّةِ'],
      ['txt:السُّؤالُ الأَوَّلُ', 'txt:عَنِ الإِسْلامِ', 'السُّؤالُ الأَوَّلُ'],
      ['txt:السُّؤالُ الثّاني', 'txt:عَنِ الإيمانِ', 'السُّؤالُ الثّاني'],
    ],
    'سَأَلَ جِبْريلُ عَلَيْهِ السَّلامُ النَّبِيَّ ﷺ عَنِ الإِسْلامِ، ثُمَّ عَنِ الإيمانِ',
    d(30),
    'iman_story',
  ),
  circle(
    'iman',
    'pillars',
    'ضع دائرة حول أركان الإيمان.',
    ['الإيمانُ بِالمَلائِكَةِ', 'الإيمانُ بِالكُتُبِ', 'الإيمانُ بِالرُّسُلِ', 'الإيمانُ بِاليَوْمِ الآخِرِ', 'الإيمانُ بِالقَدَرِ'].map((text, n) => txt(`g${n + 1}`, text)),
    ['صَوْمُ رَمَضانَ', 'إيتاءُ الزَّكاةِ', 'حَجُّ البَيْتِ'].map((text, n) => txt(`b${n + 1}`, text)),
    2,
    2,
    'أَرْكانُ الإيمانِ سِتَّةٌ: الإيمانُ بِاللهِ وَمَلائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ وَاليَوْمِ الآخِرِ وَالقَدَرِ. أَمّا الصَّوْمُ وَالزَّكاةُ وَالحَجُّ فَمِنْ أَرْكانِ الإِسْلامِ',
    d(35),
    'pillars_names',
  ),

  // 3. كلمة التوحيد ──────────────────────────────────────────────────────────
  cloze('tawhid', 'janna', 'tawhid', 'الجَنَّةَ', 'النّارَ', 'مَنْ قالَ لا إِلَهَ إِلّا اللهُ، ثُمَّ ماتَ عَلى ذَلِكَ دَخَلَ الجَنَّةَ', d(15), 'hadith_tawhid'),
  cloze('tawhid', 'kalima', 'tawhid', 'لا إِلَهَ إِلّا اللهُ', 'سُبْحانَ اللهِ', 'كَلِمَةُ التَّوْحيدِ: لا إِلَهَ إِلّا اللهُ', d(20), 'hadith_tawhid'),
  cloze('tawhid', 'died', 'tawhid', 'ماتَ', 'نامَ', 'ثُمَّ ماتَ عَلى ذَلِكَ إِلّا دَخَلَ الجَنَّةَ', d(25), 'hadith_tawhid'),
  cloze('tawhid', 'servant', 'tawhid', 'عَبْدٍ', 'بَيْتٍ', 'ما مِنْ عَبْدٍ قالَ: لا إِلَهَ إِلّا اللهُ', d(25), 'hadith_tawhid'),
  choose('tawhid', 'kalima', 'كَلِمَةُ التَّوْحيدِ:', 'لا إِلَهَ إِلّا اللهُ', ['سُبْحانَ اللهِ وَبِحَمْدِهِ', 'صَلّى اللهُ عَلَيْهِ وَسَلَّمَ'], 'كَلِمَةُ التَّوْحيدِ: لا إِلَهَ إِلّا اللهُ', d(10), 'kalima'),
  choose('tawhid', 'meaning', 'مَعْنى كَلِمَةِ التَّوْحيدِ:', MEANING_TAWHID, [MEANING_KHALIQ], `مَعْنى لا إِلَهَ إِلّا اللهُ: ${MEANING_TAWHID}`, d(25), 'kalima_meaning'),
  choose('tawhid', 'reward', 'العَمَلُ بِكَلِمَةِ التَّوْحيدِ جَزاؤُهُ ......', 'الجَنَّةُ', ['النّارُ'], 'العَمَلُ بِكَلِمَةِ التَّوْحيدِ جَزاؤُهُ الجَنَّةُ', d(15), 'kalima_virtue', { instruction: SAY.complete }),
  choose('tawhid', 'key', 'كَلِمَةُ التَّوْحيدِ مِفْتاحُ ......', 'الإِسْلامِ', ['البَيْتِ'], 'كَلِمَةُ التَّوْحيدِ: أَصْلُ العِبادَةِ، وَمِفْتاحُ الإِسْلامِ، وَسَبَبٌ لِدُخولِ الجَنَّةِ', d(20), 'kalima_virtue', { instruction: SAY.complete }),
  tf('tawhid', 'is-kalima', 'لا إِلَهَ إِلّا اللهُ هِيَ كَلِمَةُ التَّوْحيدِ.', true, 'لا إِلَهَ إِلّا اللهُ هِيَ كَلِمَةُ التَّوْحيدِ', d(10), 'kalima'),
  tf('tawhid', 'not-tasbih', 'كَلِمَةُ التَّوْحيدِ: سُبْحانَ اللهِ وَبِحَمْدِهِ.', false, 'كَلِمَةُ التَّوْحيدِ: لا إِلَهَ إِلّا اللهُ', d(15), 'kalima'),
  tf('tawhid', 'root', 'كَلِمَةُ التَّوْحيدِ أَصْلُ العِبادَةِ.', true, 'كَلِمَةُ التَّوْحيدِ أَصْلُ العِبادَةِ', d(15), 'kalima_virtue'),
  tf('tawhid', 'paradise', 'العِباداتُ وَالطّاعاتُ تُدْخِلُ المُسْلِمَ الجَنَّةَ.', true, 'العِباداتُ وَالطّاعاتُ تُدْخِلُ المُسْلِمَ الجَنَّةَ', d(15), 'worship'),
  tf('tawhid', 'meaning', 'مَعْنى لا إِلَهَ إِلّا اللهُ: لا مَعْبودَ يَسْتَحِقُّ العِبادَةَ إِلّا اللهُ تَعالى وَحْدَهُ.', true, `مَعْنى لا إِلَهَ إِلّا اللهُ: ${MEANING_TAWHID}`, d(25), 'kalima_meaning'),
  match(
    'tawhid',
    'virtues',
    'صل لتتعرف على فضائل كلمة التوحيد.',
    [
      ['txt:أَصْلُ', 'txt:العِبادَةِ', 'أَصْلُ'],
      ['txt:مِفْتاحُ', 'txt:الإِسْلامِ', 'مِفْتاحُ'],
      ['txt:سَبَبٌ لِدُخولِ', 'txt:الجَنَّةِ', 'سَبَبٌ لِدُخولِ'],
    ],
    'كَلِمَةُ التَّوْحيدِ: أَصْلُ العِبادَةِ، وَمِفْتاحُ الإِسْلامِ، وَسَبَبٌ لِدُخولِ الجَنَّةِ',
    d(25),
    'kalima_virtue',
  ),
  match(
    'tawhid',
    'concepts',
    'صل بين الكلمة ومفهومها.',
    [
      ['txt:الخالِقُ', `txt:${MEANING_KHALIQ}`, 'الخالِقُ'],
      ['txt:المُصَوِّرُ', `txt:${MEANING_MUSAWWIR}`, 'المُصَوِّرُ'],
      ['txt:التَّوْحيدُ', `txt:${MEANING_TAWHID}`, 'التَّوْحيدُ'],
    ],
    `التَّوْحيدُ: ${MEANING_TAWHID}`,
    d(35),
    'kalima_meaning',
  ),
  order('tawhid', 'meaning', 'أعد ترتيب الكلمات لتكوّن جملة.', [txt('w1', 'لا مَعْبودَ'), txt('w2', 'يَسْتَحِقُّ العِبادَةَ'), txt('w3', 'إِلّا اللهُ')], 'لا مَعْبودَ يَسْتَحِقُّ العِبادَةَ إِلّا اللهُ', d(25), 'kalima_meaning'),
  circle('tawhid', 'worship', 'حوّط العبادات التي تدخلنا الجنة.', pics(WORSHIP), pics(NOT_WORSHIP), 2, 2, 'العِباداتُ وَالطّاعاتُ تُدْخِلُ المُسْلِمَ الجَنَّةَ: الصَّلاةُ، وَقِراءَةُ القُرْآنِ، وَالصَّدَقَةُ، وَالرِّفْقُ بِالحَيَوانِ', d(15), 'worship', 'العِباداتُ وَالطّاعاتُ تُدْخِلُ المُسْلِمَ الجَنَّةَ.'),
  mark('tawhid', 'worship', 'ضع علامة (✓) أسفل العبادة التي تدخلنا الجنة، وعلامة (✗) أسفل غيرها.', pics(WORSHIP), pics(NOT_WORSHIP), 2, 1, 'العِباداتُ وَالطّاعاتُ تُدْخِلُ المُسْلِمَ الجَنَّةَ', d(15), 'worship', 'tick', 'العِباداتُ وَالطّاعاتُ تُدْخِلُ المُسْلِمَ الجَنَّةَ.'),

  // 4. سورة المسد ───────────────────────────────────────────────────────────
  ayat('masad', d(35)),
  ...[1, 2, 3, 4, 5].map((n) => verseGap('masad', n, d(n === 5 ? 15 : 25))),
  ...[1, 2, 3, 4].map((n) => nextVerse('masad', n, d(30))),
  listen('masad', 1, d(15)),
  listen('masad', 5, d(20)),
  meaning('masad', 'tabbat', M1![0]!, 'هَلَكَتْ', ['جَماعاتٌ', 'اللّيفُ'], d(20)),
  meaning('masad', 'aghna', `${M2![0]} ${M2![1]}`, 'ما نَفَعَ', ['هَلَكَتْ', 'في عُنُقِها'], d(25)),
  meaning('masad', 'lahab', `${M3![2]} ${M3![3]}`, 'ذاتَ اشْتِعالٍ', ['ما نَفَعَ', 'الفَوْزُ'], d(25)),
  meaning('masad', 'jid', M5![1]!, 'في عُنُقِها', ['ذاتَ اشْتِعالٍ', 'هَلَكَتْ'], d(25)),
  meaning('masad', 'masad', 'مَسَدٍ', 'اللّيفُ', ['جَماعاتٌ', 'ما نَفَعَ'], d(25)),
  match(
    'masad',
    'meaning-words',
    SAY.meaning,
    [
      [`qw:${M1![0]}`, 'txt:هَلَكَتْ', M1![0]!],
      [`qw:${M2![0]} ${M2![1]}`, 'txt:ما نَفَعَ', `${M2![0]} ${M2![1]}`],
      [`qw:${M3![2]} ${M3![3]}`, 'txt:ذاتَ اشْتِعالٍ', `${M3![2]} ${M3![3]}`],
      [`qw:${M5![1]}`, 'txt:في عُنُقِها', M5![1]!],
      ['qw:مَسَدٍ', 'txt:اللّيفُ', 'مَسَدٍ'],
    ],
    'تَبَّتْ: هَلَكَتْ، ما أَغْنى: ما نَفَعَ، ذاتَ لَهَبٍ: ذاتَ اشْتِعالٍ، جيدِها: في عُنُقِها، مَسَدٍ: اللّيفُ',
    d(30),
    'word_meaning',
    3,
  ),
  match(
    'masad',
    'pictures',
    'صل الصورة بالآية الدالة عليها.',
    [
      ['pic:fire', 'aya:111:3', PICS.fire],
      ['pic:rope', 'aya:111:5', PICS.rope],
    ],
    'سَيَصْلى نارًا ذاتَ لَهَبٍ: النّارُ، وَفي جيدِها حَبْلٌ مِنْ مَسَدٍ: الحَبْلُ',
    d(20),
    'verse_picture',
  ),
  surahType('masad', true, d(15)),
  count('masad', 'verses', 'لوّن عدد آيات سورة المسد.', 5, [3, 4, 5], 'سورَةُ المَسَدِ خَمْسُ آياتٍ', d(15), 'verse_count'),
  hub('masad', d(25)),
  choose('masad', 'place-masad', 'ظلّل الخيار الذي يبيّن مكان ذكر كلمة (مَسَدٍ) في السورة الكريمة.', 'آخِرُ السّورَةِ', ['أَوَّلُ السّورَةِ', 'وَسَطُ السّورَةِ'], 'كَلِمَةُ مَسَدٍ في آخِرِ آيَةٍ مِنَ السّورَةِ', d(25), 'word_place', { instruction: 'ظلّل الخيار الصحيح.', format: 'fill', pickStyle: 'fill', fixedOrder: true, shown: ['أَوَّلُ السّورَةِ', 'وَسَطُ السّورَةِ', 'آخِرُ السّورَةِ'] }),
  choose('masad', 'place-tabbat', 'ظلّل الخيار الذي يبيّن مكان ذكر كلمة (تَبَّتْ) في السورة الكريمة.', 'أَوَّلُ السّورَةِ', ['وَسَطُ السّورَةِ', 'آخِرُ السّورَةِ'], 'تَبْدَأُ السّورَةُ بِكَلِمَةِ تَبَّتْ', d(20), 'word_place', { instruction: 'ظلّل الخيار الصحيح.', format: 'fill', pickStyle: 'fill', fixedOrder: true, shown: ['أَوَّلُ السّورَةِ', 'وَسَطُ السّورَةِ', 'آخِرُ السّورَةِ'] }),
  choose('masad', 'about', 'نَزَلَتْ سورَةُ المَسَدِ في:', 'عَمِّ النَّبِيِّ ﷺ أَبي لَهَبٍ وَزَوْجَتِهِ', ['أَصْحابِ النَّبِيِّ ﷺ'], 'نَزَلَتْ في عَمِّ النَّبِيِّ ﷺ أَبي لَهَبٍ وَزَوْجَتِهِ، دِفاعًا عَنِ النَّبِيِّ ﷺ', d(20), 'occasion'),
  choose('masad', 'salawat', 'نَقولُ عِنْدَ ذِكْرِ اسْمِ النَّبِيِّ:', 'صَلّى اللهُ عَلَيْهِ وَسَلَّمَ', ['رَضِيَ اللهُ عَنْهُ'], 'نَقولُ عِنْدَ ذِكْرِ اسْمِ النَّبِيِّ: صَلّى اللهُ عَلَيْهِ وَسَلَّمَ، حُبًّا لَهُ', d(10), 'value'),
  tf('masad', 'makki', 'سورَةُ المَسَدِ مَكِّيَّةٌ.', true, 'سورَةُ المَسَدِ مَكِّيَّةٌ', d(15), 'surah_type'),
  tf('masad', 'three', 'عَدَدُ آياتِ سورَةِ المَسَدِ ثَلاثُ آياتٍ.', false, 'عَدَدُ آياتِ سورَةِ المَسَدِ خَمْسُ آياتٍ', d(15), 'verse_count'),
  tf('masad', 'harm', 'كانَ أَبو لَهَبٍ وَامْرَأَتُهُ مِنْ أَشَدِّ النّاسِ إيذاءً لِلرَّسولِ ﷺ.', true, 'كانَ أَبو لَهَبٍ وَامْرَأَتُهُ مِنْ أَشَدِّ النّاسِ إيذاءً لِلرَّسولِ ﷺ', d(25), 'overall_meaning'),
  letter(
    'masad',
    'jim',
    'حوّط حرف الجيم (ج).',
    [
      { id: 'jim', art: 'big:ج', label: 'ج' },
      { id: 'kha', art: 'big:خ', label: 'خ' },
      { id: 'ha', art: 'big:ح', label: 'ح' },
    ],
    'jim',
    'حَرْفُ الجيمِ: جَ جُ جِ، كَما في كَلِمَةِ جيدِها',
    [clip.letter('jim')],
    d(15),
  ),
  letter('masad', 'jim-word', 'حوّط الكلمة التي فيها حرف الجيم (ج).', [qw('o1', M5![1]!), qw('o2', M5![2]!), qw('o3', M3![3]!)], 'o1', 'حَرْفُ الجيمِ في كَلِمَةِ جيدِها', [clip.letter('jim')], d(20)),

  // 5. سورة النصر ───────────────────────────────────────────────────────────
  ayat('nasr', d(30)),
  verseGap('nasr', 1, d(15), [FAJR_FIRST_WORD]),
  verseGap('nasr', 2, d(25)),
  verseGap('nasr', 3, d(25)),
  ...[1, 2].map((n) => nextVerse('nasr', n, d(25))),
  listen('nasr', 1, d(15)),
  listen('nasr', 3, d(20)),
  meaning('nasr', 'nasr', 'نَصْرُ', 'الفَوْزُ', ['جَماعاتٌ', 'هَلَكَتْ'], d(15)),
  meaning('nasr', 'afwaj', 'أَفْوَاجًا', 'جَماعاتٌ', ['الفَوْزُ', 'اللّيفُ'], d(15)),
  match(
    'nasr',
    'meaning-words',
    SAY.meaning,
    [
      ['qw:نَصْرُ', 'txt:الفَوْزُ', 'نَصْرُ'],
      ['qw:أَفْوَاجًا', 'txt:جَماعاتٌ', 'أَفْوَاجًا'],
    ],
    'نَصْرُ: الفَوْزُ، وَأَفْواجًا: جَماعاتٌ',
    d(15),
    'word_meaning',
  ),
  picture('nasr', 'afwaj', 'حوّط الصورة المناسبة لكلمة (أفواجا).', ['crowds'], ['one-pilgrim', 'few-pilgrims'], 2, () => 'أَفْواجًا: جَماعاتٌ كَثيرَةٌ', d(15), 'word_meaning'),
  surahType('nasr', false, d(15)),
  count('nasr', 'verses', 'لوّن عدد آيات سورة النصر.', 3, [3, 4, 5], 'سورَةُ النَّصْرِ ثَلاثُ آياتٍ', d(10), 'verse_count'),
  hub('nasr', d(25)),
  choose('nasr', 'command', 'بِماذا أَمَرَ اللهُ تَعالى رَسولَهُ ﷺ عِنْدَ فَتْحِ مَكَّةَ؟', 'بِالحَمْدِ وَالتَّسْبيحِ وَالاسْتِغْفارِ', ['بِالنَّوْمِ وَالرّاحَةِ'], 'أَمَرَ اللهُ تَعالى رَسولَهُ ﷺ بِالحَمْدِ وَالتَّسْبيحِ وَالاسْتِغْفارِ عِنْدَ فَتْحِ مَكَّةَ، وَدُخولِ النّاسِ في دينِ اللهِ تَعالى بِأَعْدادٍ كَبيرَةٍ', d(25), 'overall_meaning'),
  choose('nasr', 'glad-tidings', 'بِماذا بَشَّرَ اللهُ تَعالى نَبِيَّنا مُحَمَّدًا ﷺ؟', 'بِفَتْحِ مَكَّةَ', ['بِنُزولِ المَطَرِ'], 'كانَتِ البِشارَةُ في سورَةِ النَّصْرِ: بَشَّرَ اللهُ تَعالى نَبِيَّنا ﷺ بِفَتْحِ مَكَّةَ قَبْلَ وُقوعِهِ', d(25), 'occasion'),
  choose('nasr', 'dhikr', 'أُكْثِرُ مِنْ قَوْلِ:', 'سُبْحانَ اللهِ، الحَمْدُ لِلّهِ، أَسْتَغْفِرُ اللهَ', ['الكَلامِ السَّيِّئِ'], 'أُكْثِرُ مِنْ قَوْلِ: سُبْحانَ اللهِ، الحَمْدُ لِلّهِ، أَسْتَغْفِرُ اللهَ', d(10), 'value'),
  tf('nasr', 'madani', 'سورَةُ النَّصْرِ مَدَنِيَّةٌ.', true, 'سورَةُ النَّصْرِ مَدَنِيَّةٌ', d(15), 'surah_type'),
  tf('nasr', 'makki', 'سورَةُ النَّصْرِ مَكِّيَّةٌ.', false, 'سورَةُ النَّصْرِ مَدَنِيَّةٌ', d(20), 'surah_type'),
  tf('nasr', 'three', 'عَدَدُ آياتِ سورَةِ النَّصْرِ ثَلاثُ آياتٍ.', true, 'عَدَدُ آياتِ سورَةِ النَّصْرِ ثَلاثُ آياتٍ', d(10), 'verse_count'),
  tf('nasr', 'afwaj', 'مَعْنى أَفْواجًا: جَماعاتٌ.', true, 'مَعْنى أَفْواجًا: جَماعاتٌ', d(20), 'word_meaning'),
  letter(
    'nasr',
    'kha',
    'حوّط حرف الخاء (خ).',
    [
      { id: 'jim', art: 'big:ج', label: 'ج' },
      { id: 'kha', art: 'big:خ', label: 'خ' },
      { id: 'ha', art: 'big:ح', label: 'ح' },
    ],
    'kha',
    'حَرْفُ الخاءِ: خَ خُ خِ، كَما في كَلِمَةِ يَدْخُلونَ',
    [clip.letter('kha')],
    d(15),
  ),
  letter('nasr', 'kha-word', 'حوّط الكلمة التي فيها حرف الخاء (خ).', (() => {
    const words = NASR.verses[1]!.split(' ')
    return [qw('o1', words[2]!), qw('o2', words[1]!), qw('o3', words[4]!)]
  })(), 'o1', 'حَرْفُ الخاءِ في كَلِمَةِ يَدْخُلونَ', [clip.letter('kha')], d(20)),
  // 6. الطهارة (الفقه، pp. 136–142) ───────────────────────────────────────────
  choose('tahara', 'meaning', 'الطَّهارَةُ هِيَ:', MEANING_TAHARA, [MEANING_NAJASA], `الطَّهارَةُ: ${MEANING_TAHARA}`, d(20), 'tahara_meaning'),
  choose('tahara', 'najasa', 'النَّجاسَةُ هِيَ:', MEANING_NAJASA, [MEANING_TAHARA], `النَّجاسَةُ: ${MEANING_NAJASA}`, d(25), 'tahara_meaning'),
  choose('tahara', 'kind-dog', 'مِنْ أَنْواعِ النَّجاساتِ:', 'لُعابُ الكَلْبِ', ['الطّينُ'], NAJASAT_FACT, d(15), 'najasat'),
  choose('tahara', 'kind-blood', 'مِنْ أَنْواعِ النَّجاساتِ:', 'الدَّمُ الكَثيرُ', ['العَصيرُ المَسْكوبُ'], NAJASAT_FACT, d(20), 'najasat'),
  choose('tahara', 'place', 'المُسْلِمُ حَريصٌ عَلى نَظافَةِ بَدَنِهِ وَمَلْبَسِهِ وَ......', 'مَكانِهِ', ['لُعْبَتِهِ'], 'المُسْلِمُ حَريصٌ عَلى طَهارَةِ بَدَنِهِ وَمَلْبَسِهِ وَمَكانِهِ', d(20), 'tahara_body', { instruction: SAY.complete }),
  choose('tahara', 'loves', 'ذَكَرَ اللهُ عَزَّ وَجَلَّ في كِتابِهِ أَنَّهُ يُحِبُّ ......', 'المُتَطَهِّرينَ', ['النّائِمينَ'], 'ذَكَرَ اللهُ عَزَّ وَجَلَّ في كِتابِهِ أَنَّهُ يُحِبُّ المُتَطَهِّرينَ', d(15), 'tahara_value', { instruction: SAY.complete }),
  cloze('tahara', 'iman', 'tahara', 'الإيمانِ', 'الطَّعامِ', 'الطُّهورُ شَطْرُ الإيمانِ: نِصْفُ الإيمانِ', d(20), 'hadith_tahara'),
  cloze('tahara', 'tuhur', 'tahara', 'الطُّهورُ', 'اللَّعِبُ', 'الطُّهورُ شَطْرُ الإيمانِ', d(25), 'hadith_tahara'),
  tf('tahara', 'meaning', 'الطَّهارَةُ هِيَ النَّظافَةُ وَالتَّخَلُّصُ مِنَ النَّجاسَةِ.', true, `الطَّهارَةُ: ${MEANING_TAHARA}`, d(10), 'tahara_meaning'),
  tf('tahara', 'dog', 'لُعابُ الكَلْبِ مِنَ النَّجاساتِ.', true, NAJASAT_FACT, d(15), 'najasat'),
  tf('tahara', 'mud', 'الطّينُ مِنَ النَّجاساتِ.', false, NAJASAT_FACT, d(20), 'najasat'),
  tf('tahara', 'loves', 'اللهُ تَعالى يُحِبُّ المُتَطَهِّرينَ.', true, 'ذَكَرَ اللهُ عَزَّ وَجَلَّ في كِتابِهِ أَنَّهُ يُحِبُّ المُتَطَهِّرينَ', d(10), 'tahara_value'),
  tf('tahara', 'prayer', 'النَّجاسَةُ تَمْنَعُ صِحَّةَ الصَّلاةِ.', true, `النَّجاسَةُ: ${MEANING_NAJASA}`, d(25), 'tahara_meaning'),
  match(
    'tahara',
    'meanings',
    'صل الكلمات الآتية بمعناها.',
    [
      ['txt:الطَّهارَةُ', `txt:${MEANING_TAHARA}`, 'الطَّهارَةُ'],
      ['txt:النَّجاسَةُ', `txt:${MEANING_NAJASA}`, 'النَّجاسَةُ'],
    ],
    `الطَّهارَةُ: ${MEANING_TAHARA}، وَالنَّجاسَةُ: ${MEANING_NAJASA}`,
    d(25),
    'tahara_meaning',
  ),
  match(
    'tahara',
    'tools',
    'صل وسائل النظافة باستخداماتها.',
    [
      ['pic:shampoo', 'txt:البَدَنُ', PICS.shampoo],
      ['pic:detergent', 'txt:المَلْبَسُ', PICS.detergent],
      ['pic:vacuum', 'txt:المَكانُ', PICS.vacuum],
    ],
    'المُسْلِمُ حَريصٌ عَلى طَهارَةِ بَدَنِهِ وَمَلْبَسِهِ وَمَكانِهِ',
    d(25),
    'tahara_body',
  ),
  circle('tahara', 'najasat', 'حوّط جميع النجاسات فيما يأتي.', pics(['nosebleed', 'dog']), [pic('mud'), named('juice', '🧃', 'العَصيرُ المَسْكوبُ'), named('bread', '🍞', 'بَقايا الطَّعامِ')], 2, 2, NAJASAT_FACT, d(20), 'najasat', 'حَوِّطْ جَميعَ النَّجاساتِ.'),
  circle(
    'tahara',
    'daily',
    'حوّط وسائل النظافة التي تلتزم بها يوميا.',
    [named('toothbrush', '🪥', 'فُرْشاةُ الأَسْنانِ'), named('soap', '🧼', 'الصّابونُ'), pic('shampoo')],
    [named('candy', '🍬', 'الحَلْوى'), named('game', '🎮', 'اللُّعْبَةُ'), named('tv', '📺', 'التِّلْفازُ')],
    2,
    2,
    'المُسْلِمُ نَظيفٌ في بَدَنِهِ وَمَلْبَسِهِ وَمَكانِهِ دائِمًا',
    d(15),
    'tahara_body',
    'حَوِّطْ وَسائِلَ النَّظافَةِ.',
  ),
  picture('tahara', 'clean', 'حوّط الصورة المعبّرة عن الطهارة.', ['brush-teeth'], ['toilet'], 1, () => `الطَّهارَةُ: ${MEANING_TAHARA}`, d(15), 'tahara_meaning', 'حَوِّطِ الصّورَةَ المُعَبِّرَةَ عَنِ الطَّهارَةِ.'),
  order('tahara', 'loves', 'أعد ترتيب الكلمات لتكوّن جملة.', [txt('w1', 'اللهُ تَعالى'), txt('w2', 'يُحِبُّ'), txt('w3', 'المُتَطَهِّرينَ')], 'اللهُ تَعالى يُحِبُّ المُتَطَهِّرينَ', d(15), 'tahara_value'),

  // 7. آداب الاستنجاء (الفقه، pp. 150–157) ─────────────────────────────────────
  choose('istinja', 'meaning', 'الاسْتِنْجاءُ هُوَ:', MEANING_ISTINJA, [MEANING_IHTIRAM], `الاسْتِنْجاءُ: ${MEANING_ISTINJA}`, d(25), 'istinja_meaning'),
  choose('istinja', 'hand', 'الاسْتِنْجاءُ يَكونُ بِاليَدِ:', 'اليُسْرى', ['اليُمْنى'], 'نَغْسِلُ مَوْضِعَ النَّجاسَةِ بِاليَدِ اليُسْرى حَتّى نَتَيَقَّنَ مِنْ نَظافَتِهِ', d(15), 'istinja_adab', { fixedOrder: true, shown: ['اليُسْرى', 'اليُمْنى'] }),
  choose('istinja', 'religion', 'دينُنا الإِسْلامِيُّ يَدْعونا إِلى:', 'الطَّهارَةِ', ['النَّجاسَةِ'], 'دينُنا الإِسْلامِيُّ يَدْعونا إِلى الطَّهارَةِ', d(10), 'tahara_value', { fixedOrder: true, shown: ['النَّجاسَةِ', 'الطَّهارَةِ'] }),
  choose('istinja', 'start', 'يَبْدَأُ المُسْلِمُ الاسْتِنْجاءَ بِـ......', 'الماءِ', ['المَناديلِ الوَرَقِيَّةِ'], 'البَدْءُ بِالماءِ، فَإِنْ لَمْ يَجِدْ فَبِما يَنوبُ عَنْهُ كَالمَناديلِ الوَرَقِيَّةِ', d(20), 'istinja_adab', { instruction: SAY.complete }),
  choose('istinja', 'after', 'بَعْدَ الاسْتِنْجاءِ نَغْسِلُ ...... جَيِّدًا.', 'اليَدَ', ['الحِذاءَ'], 'مِنْ آدابِ الاسْتِنْجاءِ: غَسْلُ اليَدِ جَيِّدًا بَعْدَ الاسْتِنْجاءِ', d(15), 'istinja_adab', { instruction: SAY.complete }),
  tf('istinja', 'meaning', 'الاسْتِنْجاءُ يَعْني تَنْظيفَ مَوْضِعِ خُروجِ البَوْلِ وَالغائِطِ بِالماءِ أَوْ بِما يَقومُ مَقامَهُ.', true, `الاسْتِنْجاءُ: ${MEANING_ISTINJA}`, d(20), 'istinja_meaning'),
  tf('istinja', 'tissues-first', 'المُسْلِمُ يَبْدَأُ في الاسْتِنْجاءِ بِالمَناديلِ الوَرَقِيَّةِ ثُمَّ بِالماءِ.', false, 'المُسْلِمُ يَبْدَأُ في الاسْتِنْجاءِ بِالماءِ، فَإِنْ لَمْ يَجِدْهُ فَبِالمَناديلِ الوَرَقِيَّةِ', d(25), 'istinja_adab'),
  tf('istinja', 'wash-hand', 'المُسْلِمُ يَغْسِلُ يَدَهُ جَيِّدًا بَعْدَ الاسْتِنْجاءِ.', true, 'مِنْ آدابِ الاسْتِنْجاءِ: غَسْلُ اليَدِ جَيِّدًا بَعْدَ الاسْتِنْجاءِ', d(10), 'istinja_adab'),
  tf('istinja', 'right-hand', 'الاسْتِنْجاءُ يَكونُ بِاليَدِ اليُمْنى.', false, 'الاسْتِنْجاءُ يَكونُ بِاليَدِ اليُسْرى', d(20), 'istinja_adab'),
  tf('istinja', 'paper', 'نَسْتَخْدِمُ المَناديلَ الوَرَقِيَّةَ إِذا لَمْ نَجِدِ الماءَ.', true, 'البَدْءُ بِالماءِ، فَإِنْ لَمْ يَجِدْ فَبِما يَنوبُ عَنْهُ كَالمَناديلِ الوَرَقِيَّةِ', d(20), 'istinja_tools'),
  tf('istinja', 'tools', 'مِنْ وَسائِلِ الاسْتِنْجاءِ: الماءُ وَالمَناديلُ الوَرَقِيَّةُ.', true, 'وَسائِلُ الاسْتِنْجاءِ: الماءُ، وَالمَناديلُ الوَرَقِيَّةُ', d(15), 'istinja_tools'),
  mark('istinja', 'tools', 'ضع علامة (✓) أسفل وسائل الاستنجاء، وعلامة (✗) أسفل غيرها.', pics(['tap', 'tissue']), [pic('shoe'), named('ball', '⚽', 'الكُرَةُ'), named('teddy', '🧸', 'الدُّبُّ اللُّعْبَةُ')], 2, 1, 'وَسائِلُ الاسْتِنْجاءِ: الماءُ، وَالمَناديلُ الوَرَقِيَّةُ', d(10), 'istinja_tools', 'tick', 'ضَعْ عَلامَةَ صَحٍّ أَسْفَلَ وَسائِلِ الاسْتِنْجاءِ.'),
  picture('istinja', 'water', 'حوّط الصورة الدالة على أول ما نبدأ به في الاستنجاء.', ['tap'], ['tissue', 'shoe'], 2, () => 'نَبْدَأُ الاسْتِنْجاءَ بِالماءِ', d(20), 'istinja_adab', 'حَوِّطِ الصّورَةَ الدّالَّةَ عَلى أَوَّلِ ما نَبْدَأُ بِهِ في الاسْتِنْجاءِ.'),
  match(
    'istinja',
    'meanings',
    'صل الكلمة بمفهومها.',
    [
      ['txt:الاسْتِنْجاءُ', `txt:${MEANING_ISTINJA}`, 'الاسْتِنْجاءُ'],
      ['txt:الاحْتِرامُ', `txt:${MEANING_IHTIRAM}`, 'الاحْتِرامُ'],
    ],
    `الاسْتِنْجاءُ: ${MEANING_ISTINJA}`,
    d(25),
    'istinja_meaning',
  ),
  order(
    'istinja',
    'adab',
    'رتّب آداب الاستنجاء.',
    [txt('a1', 'البَدْءُ بِالماءِ'), txt('a2', 'غَسْلُ مَوْضِعِ النَّجاسَةِ بِاليَدِ اليُسْرى'), txt('a3', 'غَسْلُ اليَدِ جَيِّدًا بَعْدَ الاسْتِنْجاءِ')],
    'آدابُ الاسْتِنْجاءِ: البَدْءُ بِالماءِ، ثُمَّ غَسْلُ مَوْضِعِ النَّجاسَةِ بِاليَدِ اليُسْرى، ثُمَّ غَسْلُ اليَدِ جَيِّدًا',
    d(30),
    'istinja_adab',
  ),
  order('istinja', 'love', 'أعد ترتيب الكلمات لتكوّن جملة.', [txt('w1', 'أَنا مُسْلِمٌ'), txt('w2', 'أُحِبُّ'), txt('w3', 'الطَّهارَةَ')], 'أَنا مُسْلِمٌ أُحِبُّ الطَّهارَةَ', d(10), 'tahara_value'),

  // 8. نسب الرسول محمد ﷺ (السيرة، pp. 158–165) ────────────────────────────────
  choose('nasab', 'name', 'اسْمُ رَسولِنا ﷺ:', 'مُحَمَّدٌ', ['هاشِمٌ'], NASAB_FACT, d(10), 'nasab'),
  choose('nasab', 'father', 'اسْمُ والِدِ الرَّسولِ ﷺ:', 'عَبْدُ اللهِ', ['عَبْدُ المُطَّلِبِ'], 'والِدُ الرَّسولِ ﷺ: عَبْدُ اللهِ، وَجَدُّهُ: عَبْدُ المُطَّلِبِ', d(15), 'nasab'),
  choose('nasab', 'grandfather', 'جَدُّ الرَّسولِ ﷺ:', 'عَبْدُ المُطَّلِبِ', ['عَبْدُ اللهِ'], 'جَدُّ الرَّسولِ ﷺ: عَبْدُ المُطَّلِبِ، وَوالِدُهُ: عَبْدُ اللهِ', d(20), 'nasab'),
  choose('nasab', 'mother', 'اسْمُ والِدَةِ الرَّسولِ ﷺ:', 'آمِنَةُ بِنْتُ وَهْبٍ', ['عَبْدُ مَنافٍ'], 'والِدَةُ الرَّسولِ ﷺ: آمِنَةُ بِنْتُ وَهْبٍ', d(15), 'nasab_mother'),
  choose('nasab', 'tribe', 'يَنْتَمي الرَّسولُ ﷺ إِلى قَبيلَةِ:', 'قُرَيْشٍ', ['الطّائِفِ'], 'يَنْتَمي الرَّسولُ ﷺ إِلى قَبيلَةِ قُرَيْشٍ', d(15), 'quraysh'),
  choose('nasab', 'city', 'عاشَتْ قَبيلَةُ قُرَيْشٍ في:', 'مَكَّةَ المُكَرَّمَةِ', ['المَدينَةِ المُنَوَّرَةِ', 'الطّائِفِ'], QURAYSH_FACT, d(20), 'quraysh'),
  choose('nasab', 'work', 'اشْتَغَلَتْ قُرَيْشٌ بِـ......', 'التِّجارَةِ', ['الزِّراعَةِ'], QURAYSH_FACT, d(25), 'quraysh', { instruction: SAY.complete }),
  choose('nasab', 'surah', 'سورَةٌ في القُرْآنِ الكَريمِ بِاسْمِ قَبيلَةِ الرَّسولِ ﷺ:', 'سورَةُ قُرَيْشٍ', ['سورَةُ النَّصْرِ'], 'نَزَلَتْ سورَةٌ في القُرْآنِ الكَريمِ بِاسْمِ قُرَيْشٍ، وَمِنْها كانَ الرَّسولُ ﷺ', d(20), 'quraysh'),
  tf('nasab', 'famous', 'قُرَيْشٌ مِنْ أَشْهَرِ القَبائِلِ العَرَبِيَّةِ.', true, QURAYSH_FACT, d(15), 'quraysh'),
  tf('nasab', 'makkah', 'عاشَتْ قُرَيْشٌ في مَكَّةَ بِجِوارِ الكَعْبَةِ.', true, QURAYSH_FACT, d(15), 'quraysh'),
  tf('nasab', 'father', 'والِدُ الرَّسولِ ﷺ اسْمُهُ عَبْدُ المُطَّلِبِ.', false, 'والِدُ الرَّسولِ ﷺ: عَبْدُ اللهِ، وَجَدُّهُ: عَبْدُ المُطَّلِبِ', d(25), 'nasab'),
  tf('nasab', 'surah', 'نَزَلَتْ سورَةٌ في القُرْآنِ الكَريمِ بِاسْمِ قُرَيْشٍ.', true, 'نَزَلَتْ سورَةٌ في القُرْآنِ الكَريمِ بِاسْمِ قُرَيْشٍ، وَمِنْها كانَ الرَّسولُ ﷺ', d(20), 'quraysh'),
  tf('nasab', 'mother', 'والِدَةُ الرَّسولِ ﷺ: آمِنَةُ بِنْتُ وَهْبٍ.', true, 'والِدَةُ الرَّسولِ ﷺ: آمِنَةُ بِنْتُ وَهْبٍ', d(15), 'nasab_mother'),
  match(
    'nasab',
    'family',
    'صل الاسم وصلة قرابته بالرسول محمد ﷺ.',
    [
      ['txt:عَبْدُ المُطَّلِبِ', 'txt:جَدُّ الرَّسولِ ﷺ', 'عَبْدُ المُطَّلِبِ'],
      ['txt:عَبْدُ اللهِ', 'txt:أَبو الرَّسولِ ﷺ', 'عَبْدُ اللهِ'],
      ['txt:آمِنَةُ', 'txt:أُمُّ الرَّسولِ ﷺ', 'آمِنَةُ'],
    ],
    'عَبْدُ المُطَّلِبِ جَدُّ الرَّسولِ ﷺ، وَعَبْدُ اللهِ أَبوهُ، وَآمِنَةُ أُمُّهُ',
    d(25),
    'nasab',
  ),
  order(
    'nasab',
    'line',
    'رتّب نسب الرسول محمد ﷺ.',
    [txt('n1', 'مُحَمَّدُ'), txt('n2', 'بْنُ عَبْدِ اللهِ'), txt('n3', 'بْنِ عَبْدِ المُطَّلِبِ'), txt('n4', 'بْنِ هاشِمٍ')],
    NASAB_FACT,
    d(30),
    'nasab',
  ),
  picture('nasab', 'kaaba', 'حوّط الصورة الدالة على المكان الذي عاشت فيه قبيلة قريش.', ['kaaba'], ['madinah'], 1, () => QURAYSH_FACT, d(20), 'quraysh', 'حَوِّطِ الصّورَةَ الدّالَّةَ عَلى المَكانِ الَّذي عاشَتْ فيهِ قَبيلَةُ قُرَيْشٍ.'),

  // 9. الاحترام (التهذيب، pp. 166–171) ────────────────────────────────────────
  cloze('ihtiram', 'saghir', 'ihtiram', 'صَغيرَنا', 'بَيْتَنا', 'لَيْسَ مِنّا مَنْ لَمْ يَرْحَمْ صَغيرَنا، وَيُوَقِّرْ كَبيرَنا', d(15), 'hadith_ihtiram'),
  cloze('ihtiram', 'kabir', 'ihtiram', 'كَبيرَنا', 'طَعامَنا', 'لَيْسَ مِنّا مَنْ لَمْ يَرْحَمْ صَغيرَنا، وَيُوَقِّرْ كَبيرَنا', d(15), 'hadith_ihtiram'),
  cloze('ihtiram', 'yarham', 'ihtiram', 'يَرْحَمْ', 'يَلْعَبْ', 'لَيْسَ مِنّا مَنْ لَمْ يَرْحَمْ صَغيرَنا: نَرْحَمُ الصِّغارَ', d(25), 'hadith_ihtiram'),
  cloze('ihtiram', 'yuwaqqir', 'ihtiram', 'يُوَقِّرْ', 'يَتْرُكْ', 'وَيُوَقِّرْ كَبيرَنا: يَحْتَرِمُ الكِبارَ', d(25), 'hadith_ihtiram'),
  choose('ihtiram', 'meaning', 'الاحْتِرامُ: أَنْ نَتَعامَلَ بِـ...... وَخُلُقٍ حَسَنٍ مَعَ الآخَرينَ.', 'أَدَبٍ', ['غَضَبٍ'], `الاحْتِرامُ: ${MEANING_IHTIRAM}`, d(15), 'ihtiram_meaning', { instruction: SAY.complete }),
  choose('ihtiram', 'yuwaqqir', 'مَعْنى كَلِمَةِ (يُوَقِّرُ):', 'يَحْتَرِمُ', ['يَضْحَكُ'], 'يُوَقِّرُ: يَحْتَرِمُ', d(20), 'hadith_ihtiram'),
  choose('ihtiram', 'self', 'مِنِ احْتِرامِ النَّفْسِ:', 'الاهْتِمامُ بِالنَّظافَةِ وَالمَظْهَرِ وَالسُّلوكِ', ['التَّفاهُمُ وَتَقَبُّلُ الآخَرينَ'], 'احْتِرامُ النَّفْسِ: الاهْتِمامُ بِالنَّظافَةِ وَالمَظْهَرِ وَالسُّلوكِ', d(30), 'ihtiram_forms'),
  tf('ihtiram', 'meaning', 'الاحْتِرامُ: أَنْ نَتَعامَلَ بِأَدَبٍ وَخُلُقٍ حَسَنٍ مَعَ الآخَرينَ.', true, `الاحْتِرامُ: ${MEANING_IHTIRAM}`, d(10), 'ihtiram_meaning'),
  tf('ihtiram', 'interrupt', 'نُقاطِعُ الكِبارَ عِنْدَما يَتَكَلَّمونَ.', false, 'نُنْصِتُ لِلْكِبارِ وَلا نُقاطِعُهُمْ', d(10), 'ihtiram_forms'),
  tf('ihtiram', 'rules', 'مِنِ احْتِرامِ القَواعِدِ: الالْتِزامُ بِقَوانينِ البَيْتِ وَالمَدْرَسَةِ وَالدَّوْلَةِ.', true, 'احْتِرامُ القَواعِدِ وَالآدابِ العامَّةِ: الالْتِزامُ بِقَوانينِ البَيْتِ وَالمَدْرَسَةِ وَالدَّوْلَةِ', d(20), 'ihtiram_forms'),
  tf('ihtiram', 'mock', 'نَسْخَرُ مِنَ الآخَرينَ وَنُحْرِجُهُمْ.', false, 'احْتِرامُ الآخَرينَ: التَّفاهُمُ وَتَقَبُّلُ الآخَرينَ دونَ إِحْراجِهِمْ', d(10), 'ihtiram_forms'),
  tf('ihtiram', 'greet', 'نَبْدَأُ الكِبارَ بِالسَّلامِ عَلَيْهِمْ.', true, 'مِنْ مَظاهِرِ الاحْتِرامِ: أَبْدَأُ بِالسَّلامِ عَلَيْهِمْ، وَأُفْسِحُ لَهُمْ في المَجْلِسِ', d(10), 'ihtiram_forms'),
  match(
    'ihtiram',
    'forms',
    'صل صور الاحترام بالمظهر المعبّر عنه.',
    [
      ['txt:احْتِرامُ النَّفْسِ', 'txt:الاهْتِمامُ بِالنَّظافَةِ وَالمَظْهَرِ وَالسُّلوكِ', 'احْتِرامُ النَّفْسِ'],
      ['txt:احْتِرامُ الوالِدَيْنِ وَكِبارِ السِّنِّ', 'txt:التَّأَدُّبُ مَعَهُما بِالقَوْلِ وَالسُّلوكِ', 'احْتِرامُ الوالِدَيْنِ وَكِبارِ السِّنِّ'],
      ['txt:احْتِرامُ القَواعِدِ وَالآدابِ العامَّةِ', 'txt:الالْتِزامُ بِقَوانينِ البَيْتِ وَالمَدْرَسَةِ وَالدَّوْلَةِ', 'احْتِرامُ القَواعِدِ وَالآدابِ العامَّةِ'],
      ['txt:احْتِرامُ الآخَرينَ', 'txt:التَّفاهُمُ وَتَقَبُّلُ الآخَرينَ دونَ إِحْراجِهِمْ', 'احْتِرامُ الآخَرينَ'],
    ],
    'لِلاحْتِرامِ صُوَرٌ: احْتِرامُ النَّفْسِ، وَالوالِدَيْنِ وَكِبارِ السِّنِّ، وَالقَواعِدِ، وَالآخَرينَ',
    d(30),
    'ihtiram_forms',
    3,
  ),
  match(
    'ihtiram',
    'pictures',
    'صل الجمل بالصورة الدالة على مظاهر الاحترام.',
    [
      ['txt:أَبْدَأُ بِالسَّلامِ عَلَيْهِمْ', 'pic:greet', 'أَبْدَأُ بِالسَّلامِ عَلَيْهِمْ'],
      ['txt:أُفْسِحُ لَهُمْ في المَجْلِسِ', 'pic:make-space', 'أُفْسِحُ لَهُمْ في المَجْلِسِ'],
      ['txt:أُنْصِتُ لَهُمْ وَلا أُقاطِعُهُمْ', 'pic:listen-elder', 'أُنْصِتُ لَهُمْ وَلا أُقاطِعُهُمْ'],
    ],
    'مِنْ مَظاهِرِ الاحْتِرامِ: أَبْدَأُ بِالسَّلامِ، وَأُفْسِحُ لَهُمْ في المَجْلِسِ، وَأُنْصِتُ لَهُمْ',
    d(25),
    'ihtiram_forms',
  ),
  circle('ihtiram', 'manners', 'حوّط الصور الدالة على مظاهر الاحترام.', pics(['greet', 'make-space', 'listen-elder', 'respect-elders']), pics(['kids-mock', 'kids-fight', 'litter-walk']), 2, 2, 'مِنْ مَظاهِرِ الاحْتِرامِ: أَبْدَأُ بِالسَّلامِ، وَأُفْسِحُ لَهُمْ في المَجْلِسِ، وَأُنْصِتُ لَهُمْ', d(15), 'ihtiram_forms', 'حَوِّطِ الصُّوَرَ الدّالَّةَ عَلى مَظاهِرِ الاحْتِرامِ.'),
  mark(
    'ihtiram',
    'self',
    'ضع علامة (✓) أسفل مظاهر احترامك لنفسك، وعلامة (✗) أسفل غيرها.',
    [named('clean', '🧼', 'اهْتِمامي بِنَظافَتي'), named('polite', '🗣️', 'أَتَأَدَّبُ في حَديثي'), pic('respect-self')],
    [named('ignore', '🙉', 'أَتَجاهَلُ مَنْ يُكَلِّمُني'), pic('kids-mock')],
    2,
    1,
    'احْتِرامُ النَّفْسِ: الاهْتِمامُ بِالنَّظافَةِ وَالمَظْهَرِ وَالسُّلوكِ',
    d(20),
    'ihtiram_forms',
    'tick',
    'ضَعْ عَلامَةَ صَحٍّ أَسْفَلَ مَظاهِرِ احْتِرامِ النَّفْسِ.',
  ),
  order('ihtiram', 'self', 'أعد ترتيب الكلمات لتكوّن جملة.', [txt('w1', 'أَحْتَرِمُ'), txt('w2', 'نَفْسي'), txt('w3', 'وَالآخَرينَ')], 'أَحْتَرِمُ نَفْسي وَالآخَرينَ', d(15), 'ihtiram_value'),

  // 10. سورة الكافرون (الدرس التاسع، pp. 73–78) ────────────────────────────────
  ayat('kafirun', d(35)),
  ...[1, 2, 3, 4, 6].map((n) => verseGap('kafirun', n, d(n === 1 || n === 6 ? 20 : 30))),
  ...[1, 3, 5].map((n) => nextVerse('kafirun', n, d(30))),
  listen('kafirun', 1, d(15)),
  listen('kafirun', 6, d(20)),
  meaning('kafirun', 'kafirun', K1![2]!, 'الَّذينَ يَعْبُدونَ غَيْرَ اللهِ تَعالى', ['نَهْرٌ في الجَنَّةِ', 'جَماعاتٌ'], d(20)),
  surahType('kafirun', true, d(15)),
  count('kafirun', 'verses', 'لوّن عدد آيات سورة الكافرون.', 6, [4, 5, 6], 'سورَةُ الكافِرونَ سِتُّ آياتٍ', d(15), 'verse_count'),
  hub('kafirun', d(25)),
  choose('kafirun', 'virtue', 'سورَةُ الكافِرونَ تَعْدِلُ:', 'رُبُعَ القُرْآنِ الكَريمِ', ['نِصْفَ القُرْآنِ الكَريمِ'], 'فَضْلُ سورَةِ الكافِرونَ: تَعْدِلُ رُبُعَ القُرْآنِ الكَريمِ', d(20), 'surah_virtue'),
  choose('kafirun', 'meaning', 'أَمَرَ اللهُ عَزَّ وَجَلَّ نَبِيَّهُ ﷺ أَنْ يَتَبَرَّأَ مِنْ:', 'عِبادَةِ الأَصْنامِ', ['الصَّلاةِ'], 'أَمَرَ اللهُ عَزَّ وَجَلَّ نَبِيَّهُ ﷺ أَنْ يَتَبَرَّأَ مِنْ عِبادَةِ الأَصْنامِ وَالأَوْثانِ الَّتي يَعْبُدُها الكافِرونَ', d(25), 'overall_meaning'),
  choose('kafirun', 'night', 'أَقْرَأُ سورَةَ الكافِرونَ قَبْلَ ......', 'النَّوْمِ', ['اللَّعِبِ'], 'أَقْرَأُ سورَةَ الكافِرونَ قَبْلَ النَّوْمِ لَيْلًا، فَفيها بَراءَةٌ مِنَ الشِّرْكِ', d(20), 'value', { instruction: SAY.complete }),
  tf('kafirun', 'makki', 'سورَةُ الكافِرونَ مَكِّيَّةٌ.', true, 'سورَةُ الكافِرونَ مَكِّيَّةٌ', d(15), 'surah_type'),
  tf('kafirun', 'six', 'عَدَدُ آياتِ سورَةِ الكافِرونَ سِتُّ آياتٍ.', true, 'عَدَدُ آياتِ سورَةِ الكافِرونَ سِتُّ آياتٍ', d(10), 'verse_count'),
  tf('kafirun', 'quarter', 'سورَةُ الكافِرونَ تَعْدِلُ رُبُعَ القُرْآنِ الكَريمِ.', true, 'فَضْلُ سورَةِ الكافِرونَ: تَعْدِلُ رُبُعَ القُرْآنِ الكَريمِ', d(20), 'surah_virtue'),
  tf('kafirun', 'kafirun', 'الكافِرونَ: الَّذينَ يَعْبُدونَ اللهَ وَحْدَهُ.', false, 'الكافِرونَ: الَّذينَ يَعْبُدونَ غَيْرَ اللهِ تَعالى', d(25), 'word_meaning'),
  letter(
    'kafirun',
    'dal',
    'حوّط حرف الدال (د).',
    [
      { id: 'dal', art: 'big:د', label: 'د' },
      { id: 'dhal', art: 'big:ذ', label: 'ذ' },
      { id: 'ra', art: 'big:ر', label: 'ر' },
    ],
    'dal',
    'حَرْفُ الدّالِ: دَ دُ دِ، كَما في كَلِمَتَيْ أَعْبُدُ وَدينِكُمْ',
    [clip.letter('dal')],
    d(15),
  ),
  letter('kafirun', 'dal-word', 'حوّط الكلمة التي فيها حرف الدال (د).', [qw('o1', K6![1]!), qw('o2', K6![0]!), qw('o3', K1![0]!)], 'o1', 'حَرْفُ الدّالِ في كَلِمَةِ دينُكُمْ', [clip.letter('dal')], d(20)),

  // 11. سورة الكوثر (الدرس العاشر، pp. 79–84) ──────────────────────────────────
  ayat('kawthar', d(25)),
  ...[1, 2, 3].map((n) => verseGap('kawthar', n, d(n === 1 ? 15 : 25))),
  ...[1, 2].map((n) => nextVerse('kawthar', n, d(25))),
  listen('kawthar', 1, d(15)),
  listen('kawthar', 3, d(20)),
  meaning('kawthar', 'kawthar', W1![2]!, 'نَهْرٌ في الجَنَّةِ', ['اذْبَحْ', 'كارِهُكَ'], d(15)),
  meaning('kawthar', 'inhar', W2![2]!, 'اذْبَحْ', ['نَهْرٌ في الجَنَّةِ', 'مَنْ لا وَلَدَ لَهُ'], d(20)),
  meaning('kawthar', 'shaniak', W3![1]!, 'كارِهُكَ', ['اذْبَحْ', 'نَهْرٌ في الجَنَّةِ'], d(25)),
  meaning('kawthar', 'abtar', W3![3]!, 'مَنْ لا وَلَدَ لَهُ', ['كارِهُكَ', 'اذْبَحْ'], d(25)),
  match(
    'kawthar',
    'meaning-words',
    SAY.meaning,
    [
      [`qw:${W1![2]}`, 'txt:نَهْرٌ في الجَنَّةِ', W1![2]!],
      [`qw:${W2![2]}`, 'txt:اذْبَحْ', W2![2]!],
      [`qw:${W3![1]}`, 'txt:كارِهُكَ', W3![1]!],
      [`qw:${W3![3]}`, 'txt:مَنْ لا وَلَدَ لَهُ', W3![3]!],
    ],
    'الكَوْثَرُ: نَهْرٌ في الجَنَّةِ، وَانْحَرْ: اذْبَحْ، وَشانِئَكَ: كارِهُكَ، وَالأَبْتَرُ: مَنْ لا وَلَدَ لَهُ',
    d(30),
    'word_meaning',
    3,
  ),
  picture('kawthar', 'river', 'حوّط الصورة الدالة على معنى كلمة (الكوثر).', ['river', 'river-cartoon'], ['sun', 'camels', 'house', 'tree'], 2, () => 'الكَوْثَرُ: نَهْرٌ في الجَنَّةِ', d(15), 'word_meaning', 'حَوِّطِ الصّورَةَ الدّالَّةَ عَلى مَعْنى كَلِمَةِ الكَوْثَرِ.'),
  picture('kawthar', 'prayer', 'حوّط العبادة التي أمر الله تعالى بها في سورة الكوثر.', ['sujood', 'pray-rug'], ['give-poor', 'quran-read'], 1, () => 'فَصَلِّ لِرَبِّكَ وَانْحَرْ: أَمَرَ اللهُ تَعالى بِالصَّلاةِ وَالذَّبْحِ لَهُ وَحْدَهُ', d(20), 'overall_meaning', 'حَوِّطِ العِبادَةَ الَّتي أَمَرَ اللهُ تَعالى بِها في سورَةِ الكَوْثَرِ.'),
  surahType('kawthar', true, d(15)),
  count('kawthar', 'verses', 'لوّن عدد آيات سورة الكوثر.', 3, [3, 4, 5], 'سورَةُ الكَوْثَرِ ثَلاثُ آياتٍ', d(10), 'verse_count'),
  hub('kawthar', d(25)),
  choose('kawthar', 'glad', 'بِماذا تُبَشِّرُ سورَةُ الكَوْثَرِ النَّبِيَّ ﷺ؟', 'بِنَهْرِ الكَوْثَرِ', ['بِفَتْحِ مَكَّةَ'], 'السّورَةُ تُبَشِّرُ النَّبِيَّ ﷺ بِنَهْرِ الكَوْثَرِ، الخَيْرِ الكَثيرِ الَّذي اخْتَصَّهُ اللهُ تَعالى بِهِ يَوْمَ القِيامَةِ', d(20), 'overall_meaning'),
  choose('kawthar', 'owner', 'صاحِبُ نَهْرِ الكَوْثَرِ:', 'الرَّسولُ مُحَمَّدٌ ﷺ', ['أَبو لَهَبٍ'], 'الرَّسولُ مُحَمَّدٌ ﷺ صاحِبُ نَهْرِ الكَوْثَرِ', d(15), 'overall_meaning'),
  choose('kawthar', 'value', 'مِنْ طاعَةِ اللهِ تَعالى: أَذْهَبُ مَعَ والِدي لِشِراءِ ......', 'الأُضْحِيَةِ', ['اللُّعْبَةِ'], 'القيمَةُ: الطّاعَةُ، أَذْهَبُ مَعَ والِدي لِشِراءِ الأُضْحِيَةِ', d(20), 'value', { instruction: SAY.complete }),
  tf('kawthar', 'makki', 'سورَةُ الكَوْثَرِ مَكِّيَّةٌ.', true, 'سورَةُ الكَوْثَرِ مَكِّيَّةٌ', d(15), 'surah_type'),
  tf('kawthar', 'three', 'عَدَدُ آياتِ سورَةِ الكَوْثَرِ ثَلاثُ آياتٍ.', true, 'عَدَدُ آياتِ سورَةِ الكَوْثَرِ ثَلاثُ آياتٍ', d(10), 'verse_count'),
  tf('kawthar', 'river', 'الكَوْثَرُ: نَهْرٌ في الجَنَّةِ.', true, 'الكَوْثَرُ: نَهْرٌ في الجَنَّةِ', d(15), 'word_meaning'),
  tf('kawthar', 'shaniak', 'مَعْنى شانِئَكَ: صَديقُكَ.', false, 'مَعْنى شانِئَكَ: كارِهُكَ', d(25), 'word_meaning'),
  letter(
    'kawthar',
    'ra',
    'حوّط حرف الراء (ر).',
    [
      { id: 'dal', art: 'big:د', label: 'د' },
      { id: 'ra', art: 'big:ر', label: 'ر' },
      { id: 'zay', art: 'big:ز', label: 'ز' },
    ],
    'ra',
    'حَرْفُ الرّاءِ: رَ رُ رِ، كَما في كَلِمَتَيِ الكَوْثَرَ وَالأَبْتَرُ',
    [clip.letter('ra')],
    d(15),
  ),
  letter('kawthar', 'ra-word', 'حوّط الكلمة التي فيها حرف الراء (ر).', [qw('o1', W1![2]!), qw('o2', W1![0]!), qw('o3', W3![2]!)], 'o1', 'حَرْفُ الرّاءِ في كَلِمَةِ الكَوْثَرَ', [clip.letter('ra')], d(20)),
]

/** The questions, with each «if recorded» explanation kept only when those words are recorded anyway. */
export const QUESTIONS: Question[] = BUILT.map((question) => ({
  ...question,
  after: question.after.flatMap((cue) => (cue.startsWith(IF_RECORDED) ? (LAYLA.has(cue.slice(IF_RECORDED.length + 'fs/s/'.length)) ? [cue.slice(IF_RECORDED.length)] : []) : [cue])),
}))

// ── سعود's questions ──────────────────────────────────────────────────────
// Written for a child who cannot read yet (src/data/saudBank.ts): he hears every question and every
// answer, and answers with one tap. No board to join, sort or mark.

/** The hadiths as سعود hears them: the book's wording, and a short lead for the long story of «الإيمان». */
export const SAUD_HADITH = {
  iman: { lead: 'سَأَلَ جِبْريلُ النَّبِيَّ ﷺ عَنِ الإيمانِ، فَقالَ:', text: HADITH.iman.text },
  ihtiram: HADITH.ihtiram,
} as const

/** The line a grown-up reads on the page; the child hears Maryam instead. */
const SAUD_SAY: Record<SimpleSpec['style'], string> = {
  choose: 'اختر الإجابة الصحيحة.',
  picture: 'اختر الصورة الصحيحة.',
  tf: 'صح أم خطأ؟',
  hadith: 'استمع إلى الحديث الشريف، ثم أجب.',
  cloze: 'أكمل الحديث الشريف.',
  next: 'ما الآية التي بعدها؟',
  listen: 'استمع إلى الآية، ثم اختر اسم السورة.',
  ayah: 'استمع إلى الآية، ثم أجب.',
}

/**
 * The words as a teacher says them before a stop: the last word without its final short vowel or
 * tanween («هاشِمْ», not «هاشِمٍ» heard as «هاشمين»). The screen keeps the full vowels.
 */
export function pausal(text: string): string {
  return text.replace(/([\u064B-\u0652]+)([\s.،:؟!»]*)$/u, (_, marks: string, tail: string) => marks.replace(/[\u064B-\u0650]/gu, '') + tail)
}

/** Layla reading for سعود: with the stop at the end. */
const hear = (text: string) => clip.say(pausal(spoken(text)))

/** «صح» and «خطأ» said aloud, as every answer of his is. */
const SAID_YES: Option = { ...YES, clip: clip.say('صَحّ') }
const SAID_NO: Option = { ...NO, clip: clip.say('خَطَأ') }

function tile(entry: Tile, id: string): Option {
  if ('word' in entry) return txt(id, entry.word, pausal(entry.say ?? entry.word))
  const said = { label: entry.name, caption: entry.name, clip: hear(entry.name) }
  if ('pic' in entry) return { id, art: `pic:${entry.pic}`, ...said }
  if ('emoji' in entry) return { id, art: entry.emoji, ...said }
  return { id: `n${entry.digit}`, art: `big:${A(entry.digit)}`, ...said }
}

function fromSpec(spec: SimpleSpec): Question {
  const head = (format: Format, prompt = '') => base(`saud-${spec.id}`, spec.topic, 'pick', format, SAUD_SAY[spec.style], prompt, [spec.skill], spec.level)
  const said = spec.fact ? [hear(spec.fact)] : []
  /** The right answer and the others; numbers stand in counting order. */
  const choices = (right: Tile, wrong: Tile[], keepOrder = false): Pick<Question, 'options' | 'answer' | 'fixedOrder'> => {
    const answer = tile(right, 'o1')
    const options = [answer, ...wrong.map((entry, n) => tile(entry, slug(n + 1)))]
    if (!keepOrder) return { options, answer: answer.id }
    const value = (entry: Tile) => ('digit' in entry ? entry.digit : 0)
    const ordered = [right, ...wrong].map((entry, n) => ({ entry, option: options[n]! })).sort((a, b) => value(a.entry) - value(b.entry))
    return { options: ordered.map((item) => item.option), answer: answer.id, fixedOrder: true }
  }

  switch (spec.style) {
    case 'choose':
    case 'picture': {
      const q = head(spec.style, spec.ask)
      return { ...q, ask: [...q.ask, hear(spec.ask)], ...choices(spec.right, spec.wrong, spec.keepOrder), explain: spec.fact, after: said }
    }
    case 'tf': {
      const q = head('tf', spec.ask)
      return { ...q, ask: [...q.ask, hear(spec.ask)], options: [SAID_YES, SAID_NO], fixedOrder: true, answer: spec.truth ? 'yes' : 'no', explain: spec.fact, after: said }
    }
    case 'hadith': {
      const source = SAUD_HADITH[spec.hadith]
      const q = head('hadith', spec.ask)
      return { ...q, hadith: source, ask: [...q.ask, hear(`${source.lead} ${source.text}`), hear(spec.ask)], ...choices(spec.right, spec.wrong), explain: spec.fact, after: said }
    }
    case 'cloze': {
      // Heard up to the missing word; after the answer the whole hadith is shown filled in and read.
      const { lead, text } = SAUD_HADITH[spec.hadith]
      const at = text.indexOf(spec.missing)
      if (at < 0) throw new Error(`«${spec.missing}» is not in the hadith ${spec.hadith}`)
      const whole = `${lead} ${text}`
      const q = head('cloze')
      return {
        ...q,
        cloze: { lead, before: text.slice(0, at), after: text.slice(at + spec.missing.length), whole },
        ask: [...q.ask, hear(text.slice(0, at).replace(/[،\s]+$/, ''))],
        options: [txt('o1', spec.missing, pausal(spec.missing)), txt('o2', spec.wrong, pausal(spec.wrong))],
        answer: 'o1',
        explain: '',
        after: [hear(whole)],
      }
    }
    case 'next': {
      // Both verses are heard in Alafasy's recitation; after the answer the two are heard in their order.
      const surah = SURAHS[spec.topic as QuranTopic]
      const option = (id: string, n: number): Option => ({ id, art: `aya:${surah.number}:${n}`, label: verse(surah, n), clip: clip.aya(surah.number, n) })
      const q = head('next')
      return {
        ...q,
        aya: { surah: surah.number, n: spec.n },
        ask: [...q.ask, clip.aya(surah.number, spec.n)],
        options: [option('o1', spec.n + 1), option('o2', spec.wrong)],
        answer: 'o1',
        explain: '',
        after: [clip.aya(surah.number, spec.n), clip.aya(surah.number, spec.n + 1)],
      }
    }
    case 'listen': {
      const topic = spec.topic as QuranTopic
      const surah = SURAHS[topic]
      const fact = `هذِهِ الآيَةُ مِنْ سورَةِ ${SURAH_NAMES[topic].voweled}.`
      const q = head('listen')
      return {
        ...q,
        aya: { surah: surah.number, n: spec.n, hidden: true },
        ask: [...q.ask, clip.aya(surah.number, spec.n)],
        options: (['kafirun', 'kawthar'] as const).map((id) => txt(id, `سورَةُ ${SURAH_NAMES[id].voweled}`, pausal(`سورَةُ ${SURAH_NAMES[id].voweled}`))),
        fixedOrder: true,
        answer: topic,
        explain: fact,
        after: [hear(fact)],
      }
    }
    case 'ayah': {
      const surah = SURAHS[spec.topic as QuranTopic]
      const q = head('ayah', spec.ask)
      return { ...q, aya: { surah: surah.number, n: spec.n }, ask: [...q.ask, clip.aya(surah.number, spec.n), hear(spec.ask)], ...choices(spec.right, spec.wrong), explain: spec.fact, after: said }
    }
  }
}

export const SAUD_QUESTIONS: Question[] = SAUD_BANK.map(fromSpec)

// ── Maryam's lines for the moments of a round ─────────────────────────────
/** Several ways for each moment, dealt so none comes twice running. No «…», Kuwaiti words, nobody addressed as a girl or a boy. */
export const AR_LINES = {
  welcome: ['هلا والله! نختار درس ونبدا.', 'حياكم! وين نبدا اليوم؟', 'يلا، أي درس نختار؟'],
  'intro-islamic': ['نموذج اختبار التربية الإسلامية، أسئلته مثل ورقة المدرسة، يلا نبدا!', 'هذا مثل اختبار يوم الاثنين، نحله مع بعض.'],
  'intro-quran': ['نموذج اختبار القرآن الكريم، أسئلة من السور الأربع.', 'نتدرب على اختبار يوم الثلاثا، يلا نبدا!'],
  review: ['خلنا نشوف الجواب مع بعض.', 'نتعلمها الحين، والمرة الياية تصير أسهل.'],
  again: ['نجرب وحدة غيرها!', 'نحاول مرة ثانية!'],
  'done-great': ['نتيجة حلوة وايد، ما شاء الله!', 'خلصنا الجولة بنتيجة تفرح!'],
  'done-good': ['مع التدريب نصير أشطر!', 'حلو، نعيدها مرة ثانية ونتحسن.'],
} as const
export type ArGroup = keyof typeof AR_LINES

/** Cheers for a right answer: Kuwaiti only, never English. */
export const CHEER_LINES = [
  'يا سلام عالشطارة!',
  'بالضبط!',
  'زين جذي!',
  'الله الله!',
  'أحسنتوا!',
  'مية مية!',
  'عاشت الأيادي!',
  'حلوة هذي!',
  'جواب يبرد القلب!',
  'ذيب!',
  'ما شاء الله تبارك الله!',
  'هذا الجواب!',
] as const

/** On the third and the fifth right answer running. */
export const STREAK_LINES = {
  3: ['ثلاثة صح، ماشين صح!', 'ثلاثة على التوالي، حلو!'],
  5: ['خمسة صح ورا بعض، شي يرفع الراس!', 'خمسة على التوالي، ما شاء الله!'],
} as const

/** A kind word after a wrong choice; the right answer is shown under it. */
export const RETRY_LINES = ['عادي، هذا الجواب الصح.', 'بسيطة، نشوف الجواب الصحيح.', 'محاولة طيبة، والجواب الصح هذا.', 'نتعلم منها، وهذا هو الجواب.'] as const

export interface Line {
  text: string
  clip: string
}

/**
 * سعود's own lines: said to a boy, with his name now and then, and not the lines of his other quizzes.
 * `instead` takes a moment's place; `also` joins the shared cheers and kind words.
 */
export const SAUD_LINES = {
  instead: {
    welcome: ['هلا والله بسعود، أي درس نبدا فيه اليوم؟', 'حياك الله يا بطل، اختار الدرس اللي تبيه.'],
    'intro-islamic': ['اختبار التربية الإسلامية يا سعود، اسمع كل سؤال واختار الجواب.', 'نتدرب على اختبار يوم الخميس يا بطل، يلا نبدا!'],
    'intro-quran': ['نموذج اختبار القرآن الكريم، أسئلة من سورة الكافرون وسورة الكوثر.', 'يلا نراجع السورتين قبل الاختبار يا سعود.'],
    'done-great': ['ما شاء الله يا سعود، حافظ دروسك كلها!', 'نتيجة تشرح الصدر يا بطل!'],
    'done-good': ['عفية يا سعود، مراجعة ثانية وتضبط.', 'شغل طيب يا بطل، مع التدريب تتمكن.'],
  },
  also: {
    cheer: ['بارك الله فيك يا سعود!', 'أحسنت يا بطل!', 'الله يحفظك يا سعود!', 'حافظ درسك يا بطل!', 'جواب ولد فاهم!', 'تسلم يا سعود!'],
    retry: ['بسيطة يا سعود، هذا هو الجواب.', 'ما عليه يا بطل، نتعلمها سوا.'],
    'streak-3': ['ثلاثة صح يا بطل، ماشي زين!'],
    'streak-5': ['خمسة صح ورا بعض يا سعود، الله يبارك فيك!'],
  },
} as const satisfies { instead: Partial<Record<ArGroup, readonly string[]>>; also: Record<'cheer' | 'retry' | 'streak-3' | 'streak-5', readonly string[]> }

function saudAlso(group: keyof typeof SAUD_LINES.also): Line[] {
  return SAUD_LINES.also[group].map((text, n) => ({ text, clip: `ar/ui/saud/${group}-${n + 1}` }))
}

/** Maryam's lines for a moment, as one edition says them. */
export function arLines(group: ArGroup, edition: EditionId = 'main'): Line[] {
  const own: readonly string[] | undefined = edition === 'saud' ? (SAUD_LINES.instead as Partial<Record<ArGroup, readonly string[]>>)[group] : undefined
  if (own) return own.map((text, n) => ({ text, clip: `ar/ui/saud/${group}-${n + 1}` }))
  return AR_LINES[group].map((text, n) => ({ text, clip: clip.ui(group, n) }))
}

export const CHEERS: Line[] = CHEER_LINES.map((text, n) => ({ text, clip: `ar/ui/cheer-${n + 1}` }))
export const RETRIES: Line[] = RETRY_LINES.map((text, n) => ({ text, clip: `ar/ui/retry-${n + 1}` }))
export const STREAKS: Record<number, Line[]> = Object.fromEntries(
  Object.entries(STREAK_LINES).map(([streak, lines]) => [streak, lines.map((text, n) => ({ text, clip: `ar/ui/streak-${streak}-${n + 1}` }))]),
)

/** The cheers, kind words and streak lines one edition draws from. */
export function cheers(edition: EditionId = 'main'): Line[] {
  return edition === 'saud' ? [...CHEERS, ...saudAlso('cheer')] : CHEERS
}
export function retries(edition: EditionId = 'main'): Line[] {
  return edition === 'saud' ? [...RETRIES, ...saudAlso('retry')] : RETRIES
}
export function streaks(edition: EditionId = 'main'): Record<number, Line[]> {
  if (edition !== 'saud') return STREAKS
  return { 3: [...STREAKS[3]!, ...saudAlso('streak-3')], 5: [...STREAKS[5]!, ...saudAlso('streak-5')] }
}

/** A line Maryam is given with a word's vowels, so «ولد» is heard «وَلَدْ»; the screen keeps the plain line. */
export const SAUD_SAID: Record<string, string> = {
  'جواب ولد فاهم!': 'جواب وَلَدْ فاهم!',
}

/** The lines recorded only for سعود's edition. */
export function saudCues(): AudioCue[] {
  const instead = (Object.keys(SAUD_LINES.instead) as ArGroup[]).flatMap((group) => arLines(group, 'saud'))
  const also = (Object.keys(SAUD_LINES.also) as (keyof typeof SAUD_LINES.also)[]).flatMap(saudAlso)
  return [...instead, ...also].map((line): AudioCue => ({ id: line.clip, text: SAUD_SAID[line.text] ?? line.text, voice: 'ar' }))
}

/** The text shown for a spoken line. */
export function shown(text: string): string {
  return text.trim()
}

// ── Recording list ────────────────────────────────────────────────────────
export interface AudioCue {
  id: string
  text: string
  /** `ar`: Maryam, Kuwaiti, without diacritics · `fs`: Layla, Modern Standard Arabic, with diacritics. */
  voice: 'ar' | 'fs'
}

export function bare(text: string): string {
  return text.replace(/[ً-ْٰ]/g, '')
}

/** Everything Layla reads: the sentences, the written choices, the hadiths and the explanations heard after an answer. */
export function laylaTexts(): { id: string; text: string }[] {
  return [...LAYLA.entries()].map(([id, text]) => ({ id: `fs/s/${id}`, text }))
}

export function audioCues(): AudioCue[] {
  const maryam: AudioCue[] = [
    ...(Object.keys(ASK_LINES) as Format[]).flatMap((format) => ASK_LINES[format].map((text, n): AudioCue => ({ id: clip.line(format, n), text, voice: 'ar' }))),
    ...(Object.keys(AR_LINES) as ArGroup[]).flatMap((group) => arLines(group).map((line): AudioCue => ({ id: line.clip, text: line.text, voice: 'ar' }))),
    ...CHEERS.map((line): AudioCue => ({ id: line.clip, text: line.text, voice: 'ar' })),
    ...Object.values(STREAKS).flatMap((lines) => lines.map((line): AudioCue => ({ id: line.clip, text: line.text, voice: 'ar' }))),
    ...RETRIES.map((line): AudioCue => ({ id: line.clip, text: line.text, voice: 'ar' })),
    ...saudCues(),
  ]
  const layla = laylaTexts().map(({ id, text }): AudioCue => ({ id, text, voice: 'fs' }))
  return [...maryam, ...layla]
}

/** Every clip a question needs. */
export function questionClips(question: Question): string[] {
  const options = [...question.options, ...(question.draw?.right ?? []), ...(question.draw?.wrong ?? [])]
  return [...question.ask.slice(1), ...options.flatMap((option) => (option.clip ? [option.clip] : [])), ...question.after]
}

/** Every clip a round needs, so it can be loaded before the first question. */
export function roundClips(questions: Question[], edition: EditionId = 'main'): string[] {
  const formats = new Set(questions.map((question) => question.format))
  return [
    ...questions.flatMap(questionClips),
    ...[...formats].flatMap((format) => ASK_LINES[format].map((_, n) => clip.line(format, n))),
    ...arLines('review', edition).map((line) => line.clip),
    ...arLines('again', edition).map((line) => line.clip),
    ...cheers(edition).map((line) => line.clip),
    ...retries(edition).map((line) => line.clip),
    ...Object.values(streaks(edition)).flatMap((lines) => lines.map((line) => line.clip)),
    ...arLines('done-great', edition).map((line) => line.clip),
    ...arLines('done-good', edition).map((line) => line.clip),
  ]
}

// ── Editions ──────────────────────────────────────────────────────────────
/** One page of the site: its own Hub quiz, lessons, test dates and question pool. */
export interface Edition {
  id: EditionId
  quizId: string
  title: string
  /** The page's folder under the site's root. */
  path: string
  /** The line under the name on the opening screen. */
  tagline: string
  subjects: Record<Subject, { title: string; date: string; topics: TopicId[] }>
  topics: Topic[]
  questions: Question[]
  /** For a child who cannot read yet: every question and answer is heard, and the page carries no reading. */
  simple: boolean
}

/** سعود's card: the Islamic education test on Thursday 10 December 2026, and the Quran test by his class timetable. */
const SAUD_SUBJECTS: Edition['subjects'] = {
  islamic: { title: 'التربية الإسلامية', date: 'الخميس ١٠ ديسمبر', topics: ['iman', 'istinja', 'nasab', 'ihtiram'] },
  quran: { title: 'القرآن الكريم', date: 'حسب جدول الحصص', topics: ['kafirun', 'kawthar'] },
}
const inSaudCard = (topic: TopicId) => SAUD_SUBJECTS[subjectOf(topic)].topics.includes(topic)

export const EDITIONS: Record<EditionId, Edition> = {
  main: {
    id: 'main',
    quizId: QUIZ_ID,
    title: 'التربية الإسلامية - الأول الابتدائي',
    path: '',
    tagline: 'نتدرب على اختبار التربية الإسلامية يوم الثلاثاء، واختبار القرآن الكريم يوم الأربعاء',
    subjects: SUBJECTS,
    topics: TOPICS,
    questions: QUESTIONS,
    simple: false,
  },
  saud: {
    id: 'saud',
    quizId: 'islamic-grade1-saud',
    title: 'التربية الإسلامية - سعود',
    path: 'saud/',
    tagline: 'نتدرب على اختبار التربية الإسلامية يوم الخميس، وعلى سورتي الكافرون والكوثر',
    subjects: SAUD_SUBJECTS,
    topics: TOPICS.filter((topic) => inSaudCard(topic.id)),
    questions: SAUD_QUESTIONS,
    simple: true,
  },
}

function pickSome<T>(items: readonly T[], howMany: number, random: Random): T[] {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j]!, copy[i]!]
  }
  return copy.slice(0, howMany)
}

/** A copy of the question for one round: drawn questions get this round's answers and pictures. */
export function dressQuestion(question: Question, random: Random = Math.random): Question {
  const { draw, pictureDraw, pairCount } = question
  if (draw) {
    const right = draw.right[Math.floor(random() * draw.right.length)]!
    const wrong = pickSome(
      draw.wrong.filter((option) => option.id !== right.id),
      draw.count,
      random,
    )
    return { ...question, options: [right, ...wrong], answer: right.id, explain: draw.explain ? draw.explain(right) : question.explain }
  }
  if (pictureDraw) {
    const good = pickSome(pictureDraw.good, pictureDraw.goodCount, random)
    const bad = pickSome(pictureDraw.bad, pictureDraw.badCount, random)
    return { ...question, options: pickSome([...good, ...bad], good.length + bad.length, random), good: good.map((option) => option.id) }
  }
  if (pairCount && pairCount < question.pairs.length) {
    const chosen = new Set(pickSome(question.pairs, pairCount, random).map((pair) => pair.id))
    return { ...question, pairs: question.pairs.filter((pair) => chosen.has(pair.id)) }
  }
  return question
}

// سعود's question bank: written for a first grader who cannot read yet.
// Every question is one short sentence he hears, with two short answers (three for the numbers and the
// book's three pictures), each read aloud while it lights up. Nothing to join, sort or mark on a board.
// The facts are the book's own (Islamic education pp. 120–127, 150–171; Quran pp. 73–84), in its words
// where they are short enough. This file is plain data; catalog.ts turns it into questions.
import type { PicId, TopicId } from './catalog'

/** One answer: something to look at and a few words to hear. */
export type Tile =
  | { word: string; say?: string }
  | { pic: PicId; name: string }
  | { emoji: string; name: string }
  | { digit: number; name: string }

interface Entry {
  id: string
  topic: TopicId
  /** The true sentence, shown and read after the answer. */
  fact: string
  level: number
  skill: string
}

export type SimpleSpec =
  /** A spoken question and its answers; the first answer is the right one. */
  | (Entry & { style: 'choose' | 'picture'; ask: string; right: Tile; wrong: Tile[]; keepOrder?: boolean })
  /** A sentence judged «صح» or «خطأ». */
  | (Entry & { style: 'tf'; ask: string; truth: boolean })
  /** The hadith is heard whole, then a question about it. */
  | (Entry & { style: 'hadith'; hadith: HadithId; ask: string; right: Tile; wrong: Tile[] })
  /** The hadith is heard up to a missing word; `missing` is in the hadith, `wrong` is not. */
  | (Entry & { style: 'cloze'; hadith: HadithId; missing: string; wrong: string })
  /** A verse is heard; which verse comes next (`wrong` is another verse of the surah). */
  | (Entry & { style: 'next'; n: number; wrong: number })
  /** A verse is heard; which surah is it from. */
  | (Entry & { style: 'listen'; n: number })
  /** A verse is heard, then a question about it. */
  | (Entry & { style: 'ayah'; n: number; ask: string; right: Tile; wrong: Tile[] })

export type HadithId = 'iman' | 'ihtiram'

const word = (text: string, say?: string): Tile => (say ? { word: text, say } : { word: text })
const pic = (id: PicId, name: string): Tile => ({ pic: id, name })
const emoji = (art: string, name: string): Tile => ({ emoji: art, name })
const digit = (value: number, name: string): Tile => ({ digit: value, name })

type Meta = [fact: string, level: number, skill: string]

const ask = (topic: TopicId, id: string, text: string, right: Tile, wrong: Tile[], [fact, level, skill]: Meta, keepOrder = false): SimpleSpec => {
  const picture = [right, ...wrong].every((tile) => 'pic' in tile || 'emoji' in tile)
  return { style: picture ? 'picture' : 'choose', id, topic, ask: text, right, wrong, fact, level, skill, ...(keepOrder ? { keepOrder } : {}) }
}
const tf = (topic: TopicId, id: string, text: string, truth: boolean, [fact, level, skill]: Meta): SimpleSpec => ({ style: 'tf', id, topic, ask: text, truth, fact, level, skill })
const hadith = (topic: TopicId, id: string, source: HadithId, text: string, right: Tile, wrong: Tile[], [fact, level, skill]: Meta): SimpleSpec => ({
  style: 'hadith',
  id,
  topic,
  hadith: source,
  ask: text,
  right,
  wrong,
  fact,
  level,
  skill,
})
/** After the answer the whole hadith is shown and heard, so a cloze has no sentence of its own. */
const cloze = (topic: TopicId, id: string, source: HadithId, missing: string, wrong: string, level: number): SimpleSpec => ({ style: 'cloze', id, topic, hadith: source, missing, wrong, fact: '', level, skill: `hadith_${source}` })
const next = (topic: TopicId, n: number, wrong: number, level: number): SimpleSpec => ({ style: 'next', id: `next-${n}`, topic, n, wrong, fact: '', level, skill: 'verse_next' })
const listen = (topic: TopicId, n: number, level: number): SimpleSpec => ({ style: 'listen', id: `listen-${n}`, topic, n, fact: '', level, skill: 'surah_by_ear' })
const ayah = (topic: TopicId, id: string, n: number, text: string, right: Tile, wrong: Tile[], [fact, level, skill]: Meta): SimpleSpec => ({ style: 'ayah', id, topic, n, ask: text, right, wrong, fact, level, skill })

const SIX = 'أَرْكانُ الإيمانِ سِتَّةٌ.'
const HEART = 'الإيمانُ: ما اسْتَقَرَّ في القَلْبِ وَصَدَّقَهُ العَمَلُ.'
const WATER = 'نَبْدَأُ الاسْتِنْجاءَ بِالماءِ.'
const LEFT = 'الاسْتِنْجاءُ يَكونُ بِاليَدِ اليُسْرى.'
const WASH = 'نَغْسِلُ اليَدَ جَيِّدًا بَعْدَ الاسْتِنْجاءِ.'
const TOOLS = 'وَسائِلُ الاسْتِنْجاءِ: الماءُ وَالمَناديلُ.'
const PURE = 'دينُنا يَدْعونا إِلى الطَّهارَةِ.'
const FATHER = 'والِدُ الرَّسولِ ﷺ: عَبْدُ اللهِ.'
const GRANDFATHER = 'جَدُّ الرَّسولِ ﷺ: عَبْدُ المُطَّلِبِ.'
const MOTHER = 'والِدَةُ الرَّسولِ ﷺ: آمِنَةُ بِنْتُ وَهْبٍ.'
const TRIBE = 'رَسولُنا ﷺ مِنْ قَبيلَةِ قُرَيْشٍ.'
const MAKKAH = 'عاشَتْ قُرَيْشٌ في مَكَّةَ، بِجِوارِ الكَعْبَةِ.'
const KIND = 'نَرْحَمُ الصَّغيرَ.'
const HONOUR = 'نُوَقِّرُ الكَبيرَ، أَيْ نَحْتَرِمُهُ.'
const LISTEN = 'نُنْصِتُ لِلْكِبارِ وَلا نُقاطِعُهُمْ.'
const GREET = 'نَبْدَأُ الكِبارَ بِالسَّلامِ.'
const NO_MOCKING = 'نَحْتَرِمُ الآخَرينَ وَلا نَسْخَرُ مِنْهُمْ.'
const SELF = 'مِنِ احْتِرامِ النَّفْسِ: الاهْتِمامُ بِالنَّظافَةِ.'
const KAFIRUN_SIX = 'سورَةُ الكافِرونَ سِتُّ آياتٍ.'
const KAWTHAR_THREE = 'سورَةُ الكَوْثَرِ ثَلاثُ آياتٍ.'
const RIVER = 'الكَوْثَرُ نَهْرٌ في الجَنَّةِ.'
const ONLY_ALLAH = 'نَعْبُدُ اللهَ وَحْدَهُ.'

export const SAUD_BANK: SimpleSpec[] = [
  // ── أركان الإيمان (pp. 120–127) ──────────────────────────────────────────────
  ask('iman', 'count', 'كَمْ عَدَدُ أَرْكانِ الإيمانِ؟', digit(6, 'سِتَّةٌ'), [digit(3, 'ثَلاثَةٌ')], [SIX, 10, 'pillars_count'], true),
  tf('iman', 'six', 'أَرْكانُ الإيمانِ سِتَّةٌ.', true, [SIX, 10, 'pillars_count']),
  tf('iman', 'three', 'أَرْكانُ الإيمانِ ثَلاثَةٌ.', false, [SIX, 15, 'pillars_count']),
  hadith('iman', 'first', 'iman', 'ما أَوَّلُ أَرْكانِ الإيمانِ؟', word('الإيمانُ بِاللهِ'), [word('الإيمانُ بِالكُتُبِ')], ['أَوَّلُ أَرْكانِ الإيمانِ: الإيمانُ بِاللهِ.', 20, 'pillars_names']),
  hadith('iman', 'last', 'iman', 'ما آخِرُ أَرْكانِ الإيمانِ؟', word('الإيمانُ بِالقَدَرِ'), [word('الإيمانُ بِالرُّسُلِ')], ['آخِرُ أَرْكانِ الإيمانِ: الإيمانُ بِالقَدَرِ.', 25, 'pillars_names']),
  cloze('iman', 'angels', 'iman', 'وَمَلائِكَتِهِ', 'وَمَدْرَسَتِهِ', 15),
  cloze('iman', 'books', 'iman', 'وَكُتُبِهِ', 'وَأَلْعابِهِ', 20),
  cloze('iman', 'messengers', 'iman', 'وَرُسُلِهِ', 'وَبُيوتِهِ', 20),
  cloze('iman', 'last-day', 'iman', 'وَاليَوْمِ الآخِرِ', 'وَيَوْمِ السَّبْتِ', 25),
  ask('iman', 'asker', 'مَنْ سَأَلَ النَّبِيَّ ﷺ عَنِ الإيمانِ؟', word('جِبْريلُ'), [word('عُمَرُ')], ['السّائِلُ هُوَ جِبْريلُ عَلَيْهِ السَّلامُ.', 25, 'iman_story']),
  ask('iman', 'heart', 'أَيْنَ يَسْتَقِرُّ الإيمانُ؟', emoji('❤️', 'في القَلْبِ'), [emoji('✋', 'في اليَدِ')], [HEART, 15, 'iman_meaning']),
  tf('iman', 'heart-true', 'الإيمانُ يَسْتَقِرُّ في القَلْبِ.', true, [HEART, 15, 'iman_meaning']),
  tf('iman', 'heart-hand', 'الإيمانُ يَسْتَقِرُّ في اليَدِ.', false, [HEART, 15, 'iman_meaning']),
  ask('iman', 'values', 'الإيمانُ يُعَلِّمُنا:', word('الصِّدْقَ'), [word('الكَذِبَ')], ['الإيمانُ يَغْرِسُ فينا القِيَمَ، كَالصِّدْقِ وَالمَحَبَّةِ.', 15, 'iman_kuwait']),
  ask('iman', 'peace', 'بِالإيمانِ نَعيشُ في بَلَدِنا الكُوَيْتِ في:', word('أَمْنٍ وَسَلامٍ'), [word('خَوْفٍ')], ['بِالإيمانِ نَعيشُ في أَمْنٍ وَسَلامٍ.', 20, 'iman_kuwait']),
  tf('iman', 'angels-true', 'الإيمانُ بِالمَلائِكَةِ مِنْ أَرْكانِ الإيمانِ.', true, ['نُؤْمِنُ بِالمَلائِكَةِ.', 15, 'pillars_names']),

  // ── آداب الاستنجاء (pp. 150–157) ─────────────────────────────────────────────
  ask('istinja', 'start', 'بِماذا نَبْدَأُ الاسْتِنْجاءَ؟', pic('tap', 'الماءُ'), [pic('tissue', 'المَناديلُ')], [WATER, 15, 'istinja_adab']),
  tf('istinja', 'water-first', 'المُسْلِمُ يَبْدَأُ الاسْتِنْجاءَ بِالماءِ.', true, [WATER, 10, 'istinja_adab']),
  ask('istinja', 'hand', 'بِأَيِّ يَدٍ يَكونُ الاسْتِنْجاءُ؟', word('اليَدُ اليُسْرى'), [word('اليَدُ اليُمْنى')], [LEFT, 15, 'istinja_adab']),
  tf('istinja', 'right-hand', 'الاسْتِنْجاءُ يَكونُ بِاليَدِ اليُمْنى.', false, [LEFT, 20, 'istinja_adab']),
  ask('istinja', 'after', 'ماذا نَغْسِلُ بَعْدَ الاسْتِنْجاءِ؟', emoji('🖐️', 'اليَدُ'), [pic('shoe', 'الحِذاءُ')], [WASH, 10, 'istinja_adab']),
  tf('istinja', 'wash-hand', 'المُسْلِمُ يَغْسِلُ يَدَهُ جَيِّدًا بَعْدَ الاسْتِنْجاءِ.', true, [WASH, 10, 'istinja_adab']),
  ask('istinja', 'tools-water', 'أَيُّهُما مِنْ وَسائِلِ الاسْتِنْجاءِ؟', pic('tap', 'الماءُ'), [pic('shoe', 'الحِذاءُ')], [TOOLS, 10, 'istinja_tools']),
  ask('istinja', 'tools-tissue', 'إِذا لَمْ نَجِدِ الماءَ، بِماذا نَسْتَنْجي؟', pic('tissue', 'المَناديلُ'), [emoji('⚽', 'الكُرَةُ')], ['إِذا لَمْ نَجِدِ الماءَ، نَسْتَعْمِلُ المَناديلَ.', 20, 'istinja_tools']),
  ask('istinja', 'religion', 'دينُنا الإِسْلامِيُّ يَدْعونا إِلى:', word('الطَّهارَةِ'), [word('النَّجاسَةِ')], [PURE, 10, 'tahara_value']),
  ask('istinja', 'meaning', 'الاسْتِنْجاءُ هُوَ:', word('تَنْظيفٌ'), [word('لَعِبٌ')], ['الاسْتِنْجاءُ: تَنْظيفٌ بِالماءِ حَتّى تَزولَ النَّجاسَةُ.', 20, 'istinja_meaning']),
  tf('istinja', 'love', 'المُسْلِمُ يُحِبُّ الطَّهارَةَ.', true, ['أَنا مُسْلِمٌ أُحِبُّ الطَّهارَةَ.', 10, 'tahara_value']),
  tf('istinja', 'no-wash', 'لا نَغْسِلُ اليَدَ بَعْدَ الاسْتِنْجاءِ.', false, [WASH, 15, 'istinja_adab']),

  // ── نسب الرسول محمد ﷺ (pp. 158–165) ──────────────────────────────────────────
  ask('nasab', 'name', 'ما اسْمُ رَسولِنا ﷺ؟', word('مُحَمَّدٌ'), [word('هاشِمٌ')], ['اسْمُ رَسولِنا: مُحَمَّدٌ ﷺ.', 10, 'nasab']),
  ask('nasab', 'father', 'ما اسْمُ والِدِ الرَّسولِ ﷺ؟', word('عَبْدُ اللهِ'), [word('عَبْدُ المُطَّلِبِ')], [FATHER, 15, 'nasab']),
  ask('nasab', 'grandfather', 'ما اسْمُ جَدِّ الرَّسولِ ﷺ؟', word('عَبْدُ المُطَّلِبِ'), [word('عَبْدُ اللهِ')], [GRANDFATHER, 20, 'nasab']),
  ask('nasab', 'mother', 'ما اسْمُ والِدَةِ الرَّسولِ ﷺ؟', word('آمِنَةُ'), [word('مَرْيَمُ')], [MOTHER, 15, 'nasab_mother']),
  ask('nasab', 'line-father', 'نُكْمِلُ اسْمَ الرَّسولِ ﷺ: مُحَمَّدُ بْنُ', word('عَبْدِ اللهِ'), [word('هاشِمٍ')], ['مُحَمَّدُ بْنُ عَبْدِ اللهِ بْنِ عَبْدِ المُطَّلِبِ.', 20, 'nasab']),
  ask('nasab', 'line-grandfather', 'نُكْمِلُ اسْمَ الرَّسولِ ﷺ: مُحَمَّدُ بْنُ عَبْدِ اللهِ بْنِ', word('عَبْدِ المُطَّلِبِ'), [word('قُصَيٍّ')], ['مُحَمَّدُ بْنُ عَبْدِ اللهِ بْنِ عَبْدِ المُطَّلِبِ.', 30, 'nasab']),
  ask('nasab', 'tribe', 'مِنْ أَيِّ قَبيلَةٍ رَسولُنا ﷺ؟', word('قُرَيْشٌ'), [word('تَميمٌ')], [TRIBE, 15, 'quraysh']),
  ask('nasab', 'city', 'أَيْنَ عاشَتْ قَبيلَةُ قُرَيْشٍ؟', pic('kaaba', 'مَكَّةُ المُكَرَّمَةُ'), [pic('madinah', 'المَدينَةُ المُنَوَّرَةُ')], [MAKKAH, 20, 'quraysh']),
  ask('nasab', 'work', 'بِماذا اشْتَغَلَتْ قُرَيْشٌ؟', emoji('🐪', 'التِّجارَةُ'), [emoji('🌾', 'الزِّراعَةُ')], ['اشْتَغَلَتْ قُرَيْشٌ بِالتِّجارَةِ.', 25, 'quraysh']),
  ask('nasab', 'surah', 'في القُرْآنِ الكَريمِ سورَةٌ اسْمُها:', word('سورَةُ قُرَيْشٍ'), [word('سورَةُ مَكَّةَ')], ['في القُرْآنِ الكَريمِ سورَةٌ اسْمُها سورَةُ قُرَيْشٍ.', 20, 'quraysh']),
  tf('nasab', 'father-true', 'والِدُ الرَّسولِ ﷺ اسْمُهُ عَبْدُ اللهِ.', true, [FATHER, 15, 'nasab']),
  tf('nasab', 'mother-true', 'والِدَةُ الرَّسولِ ﷺ اسْمُها آمِنَةُ.', true, [MOTHER, 15, 'nasab_mother']),
  tf('nasab', 'madinah', 'عاشَتْ قُرَيْشٌ في المَدينَةِ المُنَوَّرَةِ.', false, [MAKKAH, 20, 'quraysh']),
  tf('nasab', 'tribe-true', 'رَسولُنا ﷺ مِنْ قَبيلَةِ قُرَيْشٍ.', true, [TRIBE, 10, 'quraysh']),

  // ── الاحترام وحديث «ليس منا» (pp. 166–171) ───────────────────────────────────
  hadith('ihtiram', 'mercy', 'ihtiram', 'مَنْ نَرْحَمُ؟', emoji('👶', 'الصَّغيرُ'), [emoji('👴', 'الكَبيرُ')], [KIND, 15, 'hadith_ihtiram']),
  hadith('ihtiram', 'honour', 'ihtiram', 'مَنْ نُوَقِّرُ؟', emoji('👴', 'الكَبيرُ'), [emoji('👶', 'الصَّغيرُ')], [HONOUR, 15, 'hadith_ihtiram']),
  cloze('ihtiram', 'saghir', 'ihtiram', 'صَغيرَنا', 'كَبيرَنا', 20),
  cloze('ihtiram', 'kabir', 'ihtiram', 'كَبيرَنا', 'صَغيرَنا', 20),
  ask('ihtiram', 'yuwaqqir', 'ما مَعْنى يُوَقِّرُ؟', word('يَحْتَرِمُ'), [word('يَضْحَكُ')], ['يُوَقِّرُ: يَحْتَرِمُ.', 20, 'hadith_ihtiram']),
  ask('ihtiram', 'meaning', 'كَيْفَ نَتَعامَلُ مَعَ الآخَرينَ؟', word('بِأَدَبٍ'), [word('بِغَضَبٍ')], ['الاحْتِرامُ: أَنْ نَتَعامَلَ بِأَدَبٍ وَخُلُقٍ حَسَنٍ.', 15, 'ihtiram_meaning']),
  ask('ihtiram', 'picture-greet', 'أَيُّ صورَةٍ فيها احْتِرامٌ؟', pic('greet', 'السَّلامُ عَلى الكَبيرِ'), [pic('kids-mock', 'السُّخْرِيَةُ')], [GREET, 10, 'ihtiram_forms']),
  ask('ihtiram', 'picture-listen', 'أَيُّ صورَةٍ فيها احْتِرامٌ؟', pic('listen-elder', 'الإِنْصاتُ لِلْكَبيرِ'), [pic('kids-fight', 'الشِّجارُ')], [LISTEN, 10, 'ihtiram_forms']),
  ask('ihtiram', 'picture-space', 'أَيُّ صورَةٍ فيها احْتِرامٌ؟', pic('make-space', 'أُفْسِحُ لِلْكَبيرِ'), [pic('kids-mock', 'السُّخْرِيَةُ')], ['أُفْسِحُ لِلْكِبارِ في المَجْلِسِ.', 15, 'ihtiram_forms']),
  ask('ihtiram', 'talk', 'كَيْفَ أَتَكَلَّمُ مَعَ والِدَيَّ؟', word('بِصَوْتٍ هادِئٍ'), [word('بِصُراخٍ')], ['نَتَأَدَّبُ مَعَ الوالِدَيْنِ بِالقَوْلِ وَالسُّلوكِ.', 15, 'ihtiram_forms']),
  ask('ihtiram', 'self', 'مِنِ احْتِرامي لِنَفْسي:', word('أَهْتَمُّ بِنَظافَتي'), [word('أَتَجاهَلُ مَنْ يُكَلِّمُني')], [SELF, 20, 'ihtiram_forms']),
  tf('ihtiram', 'interrupt', 'نُقاطِعُ الكِبارَ عِنْدَما يَتَكَلَّمونَ.', false, [LISTEN, 10, 'ihtiram_forms']),
  tf('ihtiram', 'greet', 'نَبْدَأُ الكِبارَ بِالسَّلامِ عَلَيْهِمْ.', true, [GREET, 10, 'ihtiram_forms']),
  tf('ihtiram', 'mock', 'نَسْخَرُ مِنَ الآخَرينَ وَنُحْرِجُهُمْ.', false, [NO_MOCKING, 10, 'ihtiram_forms']),
  tf('ihtiram', 'rules', 'نَحْتَرِمُ قَوانينَ البَيْتِ وَالمَدْرَسَةِ.', true, ['نَلْتَزِمُ بِقَوانينِ البَيْتِ وَالمَدْرَسَةِ وَالدَّوْلَةِ.', 15, 'ihtiram_forms']),
  tf('ihtiram', 'clean', 'مِنِ احْتِرامِ النَّفْسِ: الاهْتِمامُ بِالنَّظافَةِ.', true, [SELF, 15, 'ihtiram_forms']),

  // ── سورة الكافرون (pp. 73–78) ────────────────────────────────────────────────
  next('kafirun', 1, 6, 20),
  next('kafirun', 2, 6, 25),
  next('kafirun', 5, 2, 25),
  listen('kafirun', 1, 15),
  listen('kafirun', 6, 20),
  ask('kafirun', 'verses', 'كَمْ آيَةً في سورَةِ الكافِرونَ؟', digit(6, 'سِتُّ آياتٍ'), [digit(3, 'ثَلاثُ آياتٍ')], [KAFIRUN_SIX, 15, 'verse_count'], true),
  ask('kafirun', 'type', 'سورَةُ الكافِرونَ:', pic('kaaba', 'مَكِّيَّةٌ'), [pic('madinah', 'مَدَنِيَّةٌ')], ['سورَةُ الكافِرونَ مَكِّيَّةٌ.', 15, 'surah_type']),
  ask('kafirun', 'virtue', 'سورَةُ الكافِرونَ تَعْدِلُ:', word('رُبُعَ القُرْآنِ'), [word('نِصْفَ القُرْآنِ')], ['سورَةُ الكافِرونَ تَعْدِلُ رُبُعَ القُرْآنِ الكَريمِ.', 25, 'surah_virtue']),
  ask('kafirun', 'worship', 'مَنْ نَعْبُدُ؟', word('اللهَ وَحْدَهُ'), [word('الأَصْنامَ')], [ONLY_ALLAH, 10, 'overall_meaning']),
  ask('kafirun', 'night', 'مَتى أَقْرَأُ سورَةَ الكافِرونَ؟', emoji('🌙', 'قَبْلَ النَّوْمِ'), [emoji('⚽', 'قَبْلَ اللَّعِبِ')], ['أَقْرَأُ سورَةَ الكافِرونَ قَبْلَ النَّوْمِ.', 15, 'value']),
  tf('kafirun', 'meaning', 'الكافِرونَ يَعْبُدونَ غَيْرَ اللهِ.', true, ['الكافِرونَ: الَّذينَ يَعْبُدونَ غَيْرَ اللهِ تَعالى.', 20, 'word_meaning']),
  tf('kafirun', 'three', 'سورَةُ الكافِرونَ ثَلاثُ آياتٍ.', false, [KAFIRUN_SIX, 15, 'verse_count']),
  tf('kafirun', 'only', 'المُسْلِمُ يَعْبُدُ اللهَ وَحْدَهُ.', true, [ONLY_ALLAH, 10, 'overall_meaning']),

  // ── سورة الكوثر (pp. 79–84) ──────────────────────────────────────────────────
  next('kawthar', 1, 3, 15),
  next('kawthar', 2, 1, 20),
  listen('kawthar', 1, 15),
  listen('kawthar', 3, 20),
  ask('kawthar', 'verses', 'كَمْ آيَةً في سورَةِ الكَوْثَرِ؟', digit(3, 'ثَلاثُ آياتٍ'), [digit(6, 'سِتُّ آياتٍ')], [KAWTHAR_THREE, 10, 'verse_count'], true),
  ask('kawthar', 'type', 'سورَةُ الكَوْثَرِ:', pic('kaaba', 'مَكِّيَّةٌ'), [pic('madinah', 'مَدَنِيَّةٌ')], ['سورَةُ الكَوْثَرِ مَكِّيَّةٌ.', 15, 'surah_type']),
  ask('kawthar', 'river', 'ما هُوَ الكَوْثَرُ؟', pic('river-cartoon', 'نَهْرٌ'), [pic('tree', 'شَجَرَةٌ'), pic('house', 'بَيْتٌ')], [RIVER, 10, 'word_meaning']),
  ayah('kawthar', 'prayer', 2, 'بِماذا أَمَرَنا اللهُ في هذِهِ الآيَةِ؟', pic('sujood', 'الصَّلاةُ'), [pic('give-poor', 'الصَّدَقَةُ')], ['أَمَرَنا اللهُ بِالصَّلاةِ لَهُ وَحْدَهُ.', 20, 'overall_meaning']),
  ayah('kawthar', 'shaniak', 3, 'ما مَعْنى شانِئَكَ؟', word('كارِهُكَ'), [word('صَديقُكَ')], ['شانِئَكَ: كارِهُكَ.', 25, 'word_meaning']),
  ayah('kawthar', 'inhar', 2, 'ما مَعْنى انْحَرْ؟', word('اذْبَحْ'), [word('ارْسُمْ')], ['انْحَرْ: اذْبَحْ.', 25, 'word_meaning']),
  ask('kawthar', 'udhiya', 'مِنْ طاعَةِ اللهِ: أَذْهَبُ مَعَ والِدي لِشِراءِ', emoji('🐑', 'الأُضْحِيَةِ'), [emoji('🧸', 'اللُّعْبَةِ')], ['أَذْهَبُ مَعَ والِدي لِشِراءِ الأُضْحِيَةِ.', 15, 'value']),
  tf('kawthar', 'river-true', 'الكَوْثَرُ نَهْرٌ في الجَنَّةِ.', true, [RIVER, 10, 'word_meaning']),
  tf('kawthar', 'owner', 'نَهْرُ الكَوْثَرِ لِنَبِيِّنا مُحَمَّدٍ ﷺ.', true, ['نَبِيُّنا مُحَمَّدٌ ﷺ صاحِبُ نَهْرِ الكَوْثَرِ.', 15, 'overall_meaning']),
  tf('kawthar', 'six', 'سورَةُ الكَوْثَرِ سِتُّ آياتٍ.', false, [KAWTHAR_THREE, 15, 'verse_count']),
]

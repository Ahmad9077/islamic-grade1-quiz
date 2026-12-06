# التربية الإسلامية - الأول الابتدائي

A test-only practice site for the school's final test card «محتوى الاختبار النهائي للصف الأول» (مدرسة ابتدائية
للبنات). It has two subjects, each with its own lessons and mock test:

| Day | Subject | Lesson | Book |
| --- | --- | --- | --- |
| Mon 7 Dec 2026 | التربية الإسلامية | «اللهُ تعالى الخالقُ المصوِّر» (العقيدة) | section two, unit 3, pp. 110–119 |
| | | «أركان الإيمان» (الحديث: «أن تؤمن بالله وملائكته…») | pp. 120–127 |
| | | «كلمة التوحيد» (الحديث: «ما من عبد قال: لا إله إلا الله…») | pp. 128–135 |
| | | «الطهارة» (الفقه، «الطهور شطر الإيمان») | pp. 136–142 |
| | | «آداب الاستنجاء» (الفقه) | unit 4, pp. 150–157 |
| | | «نسب الرسول محمد ﷺ» (السيرة) | pp. 158–165 |
| | | «الاحترام» (الحديث: «ليس منا من لم يرحم صغيرنا…») | pp. 166–171 |
| Tue 8 Dec 2026 | القرآن الكريم | «سورة المسد» (lesson 7) | Quran book, unit 3, pp. 57–62 |
| | | «سورة النصر» (lesson 8) | pp. 63–67 |
| | | «سورة الكافرون» (lesson 9) | unit 4, pp. 73–78 |
| | | «سورة الكوثر» (lesson 10) | pp. 79–84 |

The books are the Ministry's Grade 1 term 1 books, saved in iCloud `Claude/Books/` («Islamic Education
Grade 1 - Term 1» PDF page = printed + 3 for section two; «Quran Grade 1 - Term 1» PDF page = printed + 1).

The questions copy the school papers' styles and the books' own activities and evaluations, each under its
printed instruction and «السؤال الأول :» heading: complete the hadith or the du'a, ✓/✗ sentences, «حوّط»
choices, «صل» boards, circling and marking pictures, «لوّن» (numbers, and land creatures green / sea
creatures blue), «رتّب» words and the six pillars of faith, and for the Quran: complete the verse, number
the verses, the next verse, listen and name the surah, word meanings, Makki or Madani, the number of
verses, «صل سورة … بمكملاتها» (the book's star), where a word comes in the surah, the reason it came
down, and the lesson's tajweed letter (ج, خ, د, ر). 238 questions (the second test's 119 and 119 new ones).

The Quran text is Tanzil's (Uthmani 1.1, the same files as the Hub's Quran pages), copied verbatim into
`src/data/quran.ts` and checked against `src/data/tanzil/*.json` by a unit test. The verses are heard only
in Sheikh Mishary Rashid Alafasy's recitation: Al-Masad and An-Nasr from `public/audio/quran/`, Al-Kafirun
and Al-Kawthar streamed from verses.quran.com exactly as the Hub's Quran pages play them (`audioSource()`);
no Quran text is ever sent to a speech engine. Al-Kafirun's verses 3 and 5 read the same, so the order board
accepts either in either place and no question offers both. Font: Scheherazade New (OFL, `public/fonts/`).

Voices (ElevenLabs eleven_v4, 19 November 2026, about 1,490 credits): Maryam (Kuwaiti, no diacritics) says
what to do in several ways per style and cheers (Kuwaiti only, none copied from the other quizzes, no «…»),
dealt from decks so nothing repeats; Layla (Modern Standard Arabic, with diacritics) reads the two hadiths,
the du'a, the sentences and the written choices. The letter names «حرف الجيم / الخاء» are the Arabic quiz's
earlier recordings. Every clip was checked with local whisper and the breath scan (`scripts/check-*.py`).

## سعود's edition (`saud/`)
A second page of the site for the Hub group of سعود, built from the same bundle: `saud/index.html`
marks the root with `data-edition="saud"`, `src/edition.ts` reads it, and `EDITIONS` in `src/data/catalog.ts` gives it
a Hub quiz of its own (`islamic-grade1-saud`: its own results, stars and assignments). The main page is unchanged.

- His school's card (Islamic education on Thursday 10 December 2026; Quran by his class timetable): «أركان الإيمان»،
  «آداب الاستنجاء»، «نسب الرسول محمد ﷺ»، «الاحترام» with the hadith «ليس منا…», and the surahs «الكافرون» and
  «الكوثر».
- He cannot read yet, so his questions are his own (`src/data/saudBank.ts`, 85 questions, keys `<lesson>:saud-…`,
  `simple: true` on the edition): every one is a single choice between two answers (three only for the book's three
  pictures), with no matching, ordering, marking or multi-pick boards. Layla reads the question, then each answer
  while its card lights up, then one short fact after he answers; the head of the question is one «اسمع السؤال»
  button. A hadith is read whole before its question; verses are heard only in the recitation. Single words are read
  in pausal form (`pausal()`), so «هاشِمٍ» is heard «هاشم». Maryam says how a style is answered once a round.
  His mock tests are shorter (`SIMPLE_TEST_PLANS`: 10 Islamic questions opening with the hadith, 8 Quran questions).
- Maryam speaks to a boy, with his name now and then (`SAUD_LINES`): his own welcome, test and results lines, and six
  cheers, two kind words and two streak lines added to the shared ones, in `public/audio/ar/ui/saud/`.
  `python3 scripts/generate-audio.py` records whatever is new; every clip was checked with
  `python3 scripts/check-audio.py <ids>` and `python3 scripts/check-breaths.py public/audio ar/ui/saud`.
- Its Hub seed is `integration/seed-islamic-grade1-saud.sql`; it creates no assignments and joins no group.
- A preview page of it alone: `npm run build:preview && node scripts/make-artifact-page.mjs saud`.

## Status
Final test published 2 December 2026 at https://haya-nt3lm.com/islamic-grade1-quiz/ (Hub migration 036). The new
lessons' sentences are read by Layla once the voice credits renew; until then they are read on screen. Not assigned
to any account by Claude.

سعود's edition published 6 December 2026 at https://haya-nt3lm.com/islamic-grade1-quiz/saud/ as the Hub quiz
`islamic-grade1-saud` (Hub migration 040). It was not assigned to any account or added to any group by Claude.

## Development
```bash
npm install
npm run dev            # preview mode at http://127.0.0.1:4201
npm run check          # lint, types, unit tests, seed check, preview build
npx playwright test    # iPhone/iPad WebKit + desktop Chromium flows and Hub contract
GALLERY=1 npx playwright test gallery --project=iphone-webkit   # a screenshot of every question style
npm run build:hub      # production Hub build into dist-hub/ (base /islamic-grade1-quiz/)
python3 scripts/generate-audio.py --dry-run   # what a new recording would cost
```

- Content, hadith texts and permanent question keys: `src/data/catalog.ts`
- Hub seed: `npm run generate:hub-seed` → `integration/seed-islamic-grade1.sql`

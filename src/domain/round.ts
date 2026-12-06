import { TOPICS, dressQuestion, subjectOf, type Edition, type Format, type Option, type Question, type Random, type Subject, type TopicId } from '../data/catalog'
import { EDITION } from '../edition'
import { dressRound } from './voice'
import { shuffle } from './variety'

export { shuffle }
export type { Random }

export const PRACTICE_SIZE = 8

/**
 * The mock tests, laid out like the school's papers. Each entry is one question of the test;
 * `slot` is the paper's «السؤال الأول، الثاني…» it belongs to.
 */
export const TEST_PLANS: Record<Subject, { slot: number; formats: Format[] }[]> = {
  // The Islamic education paper: the hadith first, ✓/✗ sentences, a «صل» board, «حوّط» questions, pictures.
  // The final test covers seven lessons, so every style has one more question than before.
  islamic: [
    { slot: 1, formats: ['cloze'] },
    { slot: 1, formats: ['cloze'] },
    { slot: 1, formats: ['cloze'] },
    { slot: 2, formats: ['tf'] },
    { slot: 2, formats: ['tf'] },
    { slot: 2, formats: ['tf'] },
    { slot: 3, formats: ['match'] },
    { slot: 4, formats: ['choose'] },
    { slot: 4, formats: ['choose'] },
    { slot: 4, formats: ['choose'] },
    { slot: 5, formats: ['circle', 'mark', 'colour', 'picture'] },
    { slot: 5, formats: ['circle', 'mark', 'colour', 'picture'] },
    { slot: 6, formats: ['order', 'fill'] },
  ],
  // The Quran book's evaluations: complete the verse, number the verses, meanings, the surah's type and facts.
  // The final test covers the four surahs.
  quran: [
    { slot: 1, formats: ['verse'] },
    { slot: 1, formats: ['verse'] },
    { slot: 1, formats: ['verse'] },
    { slot: 2, formats: ['ayat'] },
    { slot: 2, formats: ['ayat'] },
    { slot: 3, formats: ['match', 'meaning'] },
    { slot: 3, formats: ['match', 'meaning'] },
    { slot: 4, formats: ['tick', 'hub'] },
    { slot: 5, formats: ['fill', 'choose'] },
    { slot: 6, formats: ['tf'] },
    { slot: 6, formats: ['tf'] },
    { slot: 7, formats: ['next', 'listen', 'letter'] },
  ],
}

/**
 * سعود's mock tests: short, and every question is heard and answered with one tap.
 * The hadith first as on the school's paper, then ✓/✗ sentences, spoken questions and pictures.
 */
export const SIMPLE_TEST_PLANS: Record<Subject, { slot: number; formats: Format[] }[]> = {
  islamic: [
    { slot: 1, formats: ['hadith'] },
    { slot: 1, formats: ['cloze'] },
    { slot: 2, formats: ['tf'] },
    { slot: 2, formats: ['tf'] },
    { slot: 2, formats: ['tf'] },
    { slot: 3, formats: ['choose'] },
    { slot: 3, formats: ['choose'] },
    { slot: 3, formats: ['choose'] },
    { slot: 4, formats: ['picture'] },
    { slot: 4, formats: ['picture'] },
  ],
  quran: [
    { slot: 1, formats: ['next'] },
    { slot: 1, formats: ['next'] },
    { slot: 2, formats: ['listen'] },
    { slot: 2, formats: ['listen'] },
    { slot: 3, formats: ['ayah', 'picture'] },
    { slot: 3, formats: ['choose', 'picture'] },
    { slot: 4, formats: ['tf'] },
    { slot: 4, formats: ['tf'] },
  ],
}

export function testPlan(subject: Subject, edition: Edition = EDITION): { slot: number; formats: Format[] }[] {
  return (edition.simple ? SIMPLE_TEST_PLANS : TEST_PLANS)[subject]
}

export function testSize(subject: Subject, edition: Edition = EDITION): number {
  return testPlan(subject, edition).length
}

/** A lesson round: shorter when its questions are long boards. */
export function practiceSize(topic: TopicId, edition: Edition = EDITION): number {
  return Math.min(PRACTICE_SIZE, questionsFor(topic, edition).length)
}

/** Hub-preferred keys first (in plan order), then questions not seen recently, then the rest. */
export function orderQuestions(pool: readonly Question[], preferredKeys: readonly string[], recentKeys: readonly string[], random: Random = Math.random): Question[] {
  const byKey = new Map(pool.map((question) => [question.key, question]))
  const preferred = preferredKeys.map((key) => byKey.get(key)).filter((q): q is Question => Boolean(q))
  const used = new Set(preferred.map((question) => question.key))
  const recent = new Set(recentKeys)
  const rest = shuffle(
    pool.filter((question) => !used.has(question.key)),
    random,
  )
  const fresh = rest.filter((question) => !recent.has(question.key))
  const stale = rest.filter((question) => recent.has(question.key))
  return [...preferred, ...fresh, ...stale]
}

export function questionsFor(topic: TopicId, edition: Edition = EDITION): Question[] {
  return edition.questions.filter((question) => question.topic === topic)
}

export function buildPractice(topic: TopicId, preferredKeys: readonly string[] = [], recentKeys: readonly string[] = [], random: Random = Math.random, edition: Edition = EDITION): Question[] {
  const ordered = orderQuestions(questionsFor(topic, edition), preferredKeys, recentKeys, random)
  const size = practiceSize(topic, edition)
  // At most two of any one style, so a lesson round shows the paper's different questions.
  const counts = new Map<Format, number>()
  const chosen: Question[] = []
  for (const question of ordered) {
    if (chosen.length >= size) break
    const seen = counts.get(question.format) ?? 0
    if (seen >= 2) continue
    counts.set(question.format, seen + 1)
    chosen.push(question)
  }
  for (const question of ordered) if (chosen.length < size && !chosen.includes(question)) chosen.push(question)
  return dressRound(
    mixKinds(chosen, random).map((question) => dressQuestion(question, random)),
    random,
    edition,
  )
}

/** One question per entry of the subject's plan, from the edition's lessons, spread as evenly as the plan allows. */
export function buildTest(
  subject: Subject,
  preferredKeys: readonly string[] = [],
  recentKeys: readonly string[] = [],
  random: Random = Math.random,
  edition: Edition = EDITION,
): Question[] {
  const pool = edition.questions.filter((question) => subjectOf(question.topic) === subject)
  const ordered = orderQuestions(pool, preferredKeys, recentKeys, random)
  const picked: Question[] = []
  const perTopic = new Map<TopicId, number>()
  for (const entry of testPlan(subject, edition)) {
    const candidates = ordered.filter((question) => entry.formats.includes(question.format) && !picked.includes(question))
    const least = Math.min(...candidates.map((question) => perTopic.get(question.topic) ?? 0))
    const pick = candidates.find((question) => (perTopic.get(question.topic) ?? 0) === least) ?? candidates[0]!
    picked.push(pick)
    perTopic.set(pick.topic, (perTopic.get(pick.topic) ?? 0) + 1)
  }
  return dressRound(
    picked.map((question) => dressQuestion(question, random)),
    random,
    edition,
  )
}

/** The paper's question number for a test question. */
export function testSlot(subject: Subject, index: number, edition: Edition = EDITION): { slot: number; part: number; parts: number } {
  const plan = testPlan(subject, edition)
  const entry = plan[index]
  if (!entry) return { slot: index + 1, part: 1, parts: 1 }
  const same = plan.filter((other) => other.slot === entry.slot)
  return { slot: entry.slot, part: plan.slice(0, index + 1).filter((other) => other.slot === entry.slot).length, parts: same.length }
}

/**
 * Avoid runs of the same question style so a round keeps changing pace: each step takes a style
 * other than the last one, preferring the style with the most questions left, so none bunch up at the end.
 */
function mixKinds(questions: Question[], random: Random): Question[] {
  const result: Question[] = []
  const pool = shuffle(questions, random)
  while (pool.length > 0) {
    const last = result.at(-1)?.format
    const left = new Map<Format, number>()
    for (const question of pool) left.set(question.format, (left.get(question.format) ?? 0) + 1)
    let pickIndex = -1
    for (const [n, question] of pool.entries()) {
      if (question.format === last) continue
      if (pickIndex === -1 || left.get(question.format)! > left.get(pool[pickIndex]!.format)!) pickIndex = n
    }
    result.push(...pool.splice(pickIndex === -1 ? 0 : pickIndex, 1))
  }
  return result
}

/** Choices are shuffled every time; «صح» stays before «خطأ», and numbers stay in order. */
export function arrangeOptions(question: Question, random: Random = Math.random): Option[] {
  if (question.kind === 'pick') return question.fixedOrder ? [...question.options] : shuffle(question.options, random)
  if (question.kind === 'order') {
    // Never leave the items already in their right order.
    let order = shuffle(question.options, random)
    for (let tries = 0; tries < 8 && order.every((option, n) => option.id === question.options[n]!.id); tries += 1) order = shuffle(question.options, random)
    return order
  }
  if (question.kind === 'hub') return shuffle(question.options, random)
  return [...question.options]
}

export function starsFor(score: number, total: number): 1 | 2 | 3 {
  if (total === 0) return 1
  const ratio = score / total
  if (ratio >= 0.9) return 3
  if (ratio >= 0.6) return 2
  return 1
}

export const TOPIC_IDS = TOPICS.map((topic) => topic.id)

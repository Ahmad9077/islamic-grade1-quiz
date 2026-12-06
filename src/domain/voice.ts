import { ASK_LINES, arLines, cheers, clip, retries, shown, streaks, type ArGroup, type Edition, type EditionId, type Format, type Line, type Question, type Random } from '../data/catalog'
import { EDITION, EDITION_ID } from '../edition'
import { deck } from './variety'

/**
 * The question with its style's next line: said aloud first and shown under the instruction.
 * `avoid` holds the lines of this style already said in the round.
 */
export function voiceQuestion(question: Question, random: Random = Math.random, avoid: readonly number[] = []): { question: Question; line: number } {
  const texts = ASK_LINES[question.format]
  const n = deck(`ask:${question.format}`, texts.map((_, k) => k)).next(random, avoid)
  return { question: { ...question, ask: [clip.line(question.format, n), ...question.ask.slice(1)], help: shown(texts[n]!) }, line: n }
}

/** Styles whose line only says how to answer: in a simple edition it is said once a round, then the question comes straight away. */
const SAID_ONCE: readonly Format[] = ['choose', 'picture', 'tf']

/**
 * Gives every question of a round its spoken line, so no line of a style comes twice in one round.
 * In a simple edition a style's line is heard the first time only, unless the line itself is the question.
 */
export function dressRound(questions: Question[], random: Random = Math.random, edition: Edition = EDITION): Question[] {
  const said = new Map<string, number[]>()
  return questions.map((question) => {
    const avoid = said.get(question.format) ?? []
    const { question: voiced, line } = voiceQuestion(question, random, avoid)
    said.set(question.format, [...avoid, line])
    return edition.simple && avoid.length > 0 && SAID_ONCE.includes(question.format) ? { ...voiced, quiet: true } : voiced
  })
}

/** One of Maryam's lines for a moment, never the one said last time. */
export function sayLine(group: ArGroup, random: Random = Math.random, edition: EditionId = EDITION_ID): Line {
  return deck(`ar:${edition}:${group}`, arLines(group, edition)).next(random)
}

/** The cheer for a right answer: a streak cheer on the third and fifth right answer running, otherwise any cheer. */
export function cheerFor(streak: number, random: Random = Math.random, edition: EditionId = EDITION_ID): Line {
  const streakLines = streaks(edition)[streak]
  if (streakLines) return deck(`streak:${edition}:${streak}`, streakLines).next(random)
  return deck(`cheer:${edition}`, cheers(edition)).next(random)
}

/** The kind word after a wrong choice. */
export function kindWord(random: Random = Math.random, edition: EditionId = EDITION_ID): Line {
  return deck(`retry:${edition}`, retries(edition)).next(random)
}

/** The line at the end of a round. */
export function doneLine(great: boolean, random: Random = Math.random, edition: EditionId = EDITION_ID): Line {
  return sayLine(great ? 'done-great' : 'done-good', random, edition)
}

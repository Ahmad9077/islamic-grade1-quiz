import { expect, test } from '@playwright/test'
import { EDITIONS } from '../../src/data/catalog'
import { PRACTICE_SIZE, testSize } from '../../src/domain/round'
import { answer, current, noHorizontalScroll, start } from './helpers'

// سعود's edition: the same site on its own page, as a Hub quiz of its own, with his school
// card's lessons and lines said to a boy.
const saud = EDITIONS.saud

function listenForAudio(page: import('@playwright/test').Page): string[] {
  const audio: string[] = []
  page.on('request', (req) => {
    const { pathname } = new URL(req.url())
    if (pathname.endsWith('.mp3')) audio.push(pathname)
  })
  return audio
}

test('سعود’s page has his card: four lessons, two surahs, and his test days', async ({ page }) => {
  await page.goto('/saud/')
  await expect(page.locator('.splash-tagline')).toHaveText(saud.tagline)
  await page.getByRole('button', { name: /هيا نبدأ/ }).click()
  await expect(page.locator('.home')).toBeVisible()
  await expect(page.locator('.section-date')).toHaveText(['الخميس ١٠ ديسمبر', 'حسب جدول الحصص'])
  await expect(page.locator('.subject-islamic .topic-card')).toHaveCount(4)
  await expect(page.locator('.subject-quran .topic-card')).toHaveCount(2)
  await expect(page.locator('.topic-card-title')).toHaveText(saud.topics.map((topic) => topic.title))
  await expect(page.locator('.test-banner')).toHaveCount(2)
  // The pictures come from the site's shared folder.
  await expect.poll(() => page.locator('.home img').evaluateAll((images) => images.length > 0 && images.every((image) => (image as HTMLImageElement).complete && (image as HTMLImageElement).naturalWidth > 0))).toBe(true)
  await noHorizontalScroll(page)
})

test('a lesson round on his page cheers with his lines and keeps its stars apart', async ({ page }) => {
  test.setTimeout(120_000)
  const audio = listenForAudio(page)
  await start(page, '/saud/')
  await expect.poll(() => audio.some((path) => path.startsWith('/audio/ar/ui/saud/welcome-'))).toBe(true)
  await page.locator('.topic-card[data-topic="ihtiram"]').click()
  for (let n = 0; n < PRACTICE_SIZE; n += 1) {
    const question = await answer(page, n !== 2)
    expect(question.topic).toBe('ihtiram')
    await page.locator('.next-button').click()
  }
  await expect(page.locator('.results-card')).toBeVisible()
  // Clips live once, at the site's root, and his own cheers are loaded with the shared ones.
  const local = audio.filter((path) => !path.includes('/Alafasy/'))
  expect(local.length).toBeGreaterThan(0)
  expect(local.every((path) => path.startsWith('/audio/'))).toBe(true)
  expect(audio.some((path) => path.startsWith('/audio/ar/ui/saud/cheer-'))).toBe(true)
  expect(audio.some((path) => path.startsWith('/audio/ar/ui/saud/done-'))).toBe(true)
  expect(audio.some((path) => /^\/audio\/ar\/ui\/(welcome|done-great|done-good)-/.test(path))).toBe(false)
  const stored = await page.evaluate(() => Object.keys(localStorage).filter((key) => key.includes(':progress:')))
  expect(stored).toEqual(['islamic-grade1-saud:progress:v2'])
})

for (const subject of ['islamic', 'quran'] as const) {
  test(`his ${subject} mock test asks only from his lessons and opens with his own line`, async ({ page }) => {
    test.setTimeout(180_000)
    const audio = listenForAudio(page)
    await start(page, '/saud/')
    await page.locator(`.test-banner[data-test="${subject}"]`).click()
    await expect.poll(() => audio.some((path) => path.startsWith(`/audio/ar/ui/saud/intro-${subject}-`))).toBe(true)
    const card = new Set(saud.subjects[subject].topics)
    for (let n = 0; n < testSize(subject); n += 1) {
      const { question } = await current(page)
      expect(card.has(question.topic), question.key).toBe(true)
      await answer(page, true)
      await noHorizontalScroll(page)
      await page.locator('.next-button').click()
    }
    await expect(page.locator('.results-card')).toBeVisible()
    expect(audio.some((path) => /^\/audio\/ar\/ui\/intro-/.test(path))).toBe(false)
  })
}

test('the main page keeps its seven lessons, four surahs and shared lines', async ({ page }) => {
  const audio = listenForAudio(page)
  await start(page)
  await expect(page.locator('.subject-islamic .topic-card')).toHaveCount(7)
  await expect(page.locator('.subject-quran .topic-card')).toHaveCount(4)
  await expect.poll(() => audio.some((path) => path.startsWith('/audio/ar/ui/welcome-'))).toBe(true)
  await page.locator('.topic-card[data-topic="iman"]').click()
  await answer(page, true)
  await expect.poll(() => audio.some((path) => /^\/audio\/ar\/ui\/(cheer|streak)-/.test(path))).toBe(true)
  expect(audio.some((path) => path.includes('/saud/'))).toBe(false)
  const stored = await page.evaluate(() => Object.keys(localStorage).filter((key) => key.includes(':progress:')))
  expect(stored).toEqual(['islamic-grade1:progress:v2'])
})

test('production build asks the Hub guard for سعود’s own quiz', async ({ page }) => {
  await page.route('https://ahmad9077.github.io/quizzes-hub/**', async (route) => {
    const url = route.request().url()
    if (url.includes('config.js')) return route.fulfill({ contentType: 'text/javascript', body: 'window.QUIZZES_HUB_CONFIG = {}' })
    if (url.includes('access-guard.js')) {
      return route.fulfill({
        contentType: 'text/javascript',
        body: `window.__guardQuizId = document.currentScript.dataset.quizId;
               window.QuizzesHubAccessReady = Promise.resolve({ ok: true, quizId: 'islamic-grade1-saud', difficulty: 'easy' });`,
      })
    }
    return route.fulfill({ contentType: 'text/javascript', body: '' })
  })
  await page.goto('http://127.0.0.1:4203/islamic-grade1-quiz/saud/')
  await expect(page.getByRole('button', { name: /هيا نبدأ/ })).toBeVisible()
  expect(await page.evaluate(() => (window as unknown as { __guardQuizId: string }).__guardQuizId)).toBe('islamic-grade1-saud')
  await expect(page.locator('.preview-badge')).toHaveCount(0)
})

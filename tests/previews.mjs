import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { fileURLToPath } from 'node:url'

const demo = new URL('../examples/queue/index.html', import.meta.url)
const images = new URL('../docs/previews/', import.meta.url)
const browser = await chromium.launch()
try {
  for (const locale of ['en-US', 'zh-CN']) {
    const zh = locale === 'zh-CN'
    const page = await browser.newPage({ locale, viewport: { width: 1040, height: 520 } })
    page.setDefaultTimeout(4000)
    const shot = async (name, selector) => {
      const file = new URL(name + (zh ? '-zh' : '') + '.png', images)
      const target = selector ? page.locator(selector) : page
      if (!zh) assert.doesNotMatch(await page.locator(selector || 'body').innerText(), /\p{Script=Han}/u, name)
      await target.screenshot({ path: fileURLToPath(file), ...(!selector && { fullPage: true }) })
    }
    const button = (en, cn) => page.getByRole('button', { name: zh ? cn : en, exact: true })
    await page.goto(demo.href)
    await page.locator('#query').fill(zh ? '移动端' : 'Mobile')
    await page.locator('h1').click()
    await shot('compare')
    await page.selectOption('#profile', 'split')
    await page.locator('#task-3').click()
    assert.match(await page.innerText('#inspector'), /#3\b/)
    await shot('review')
    await page.setViewportSize({ width: 390, height: 740 })
    await page.locator('#inspector').waitFor({ state: 'hidden' })
    await page.locator('#task-3').press('Enter')
    await shot('phone')
    await page.keyboard.press('Escape')
    assert.equal(await page.evaluate(() => document.activeElement.id), 'task-3')

    await page.setViewportSize({ width: 1040, height: 520 })
    await page.locator('#inspector').waitFor()
    await page.check('#fail')
    await button('Rename', '重命名').click()
    const title = zh ? '移动端客服回答复核' : 'Mobile support review'
    await page.fill('#name', title)
    await page.click('#save')
    await page.getByText(zh ? /保存失败，草稿/ : /Save failed/).waitFor()
    assert.equal(await page.inputValue('#name'), title)
    await shot('retry', '#editor')
    await page.click('#save')
    await page.locator('#editor').waitFor({ state: 'hidden' })
    assert.equal(await page.evaluate(() => document.activeElement.id), 'task-3')
    assert.equal(await page.locator('#records button').count(), 2)
    assert((await page.innerText('#feedback')).includes('#3 · ' + title))
    await shot('saved')
    await button('Move to trash', '移至回收站').click()
    await shot('confirm', '#confirm')
    await page.click('#accept')
    await page.click('#trash')
    await page.locator('#task-3').click()
    await shot('trash')
    await button('Restore', '恢复').click()
    await page.click('#trash')
    assert((await page.innerText('#task-3')).includes(title))
    assert.equal(await page.locator('#records button').count(), 5)
    await page.close()
    console.log(locale + ' preview captured and restore verified')
  }
} finally {
  await browser.close()
}

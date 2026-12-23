import assert from 'node:assert/strict'
import { chromium } from 'playwright'

const browser = await chromium.launch()
const capture = process.argv.includes('--capture')
const page = await browser.newPage({ offline: true })
page.setDefaultTimeout(4000)
const errors = []
page.on('pageerror', e => errors.push(e.message))
const content = page.locator('.workspace')
const button = name => page.getByRole('button', {name, exact:true})
const click = async (...names) => {
  for (const name of names) await button(name).click()
}
const input = label => page.getByRole('textbox', {name:label,exact:true})
const expect = async text => assert((await content.innerText()).includes(text), page.url() + ' missing ' + text)
const fill = (label,value) => input(label).fill(value)
const select = (label,value) => page.getByRole('combobox',{name:label,exact:true}).selectOption({label:value})
const mode = ux => click(ux ? 'DESIGN.md + UX.md' : 'DESIGN.md')
const invalid = async text => {
  await expect(text)
  assert(await page.locator('[aria-invalid=true]').evaluate(el => el === document.activeElement))
}
async function layout() {
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), page.url() + ' overflow')
}
let runEnhanced
async function snapshot(key, extra) {
  await layout()
  const before = await page.locator('form').evaluate(f => [...new FormData(f)])
  for (const ux of [false,true]) {
    await mode(ux)
    await layout()
    assert.deepEqual(await page.locator('form').evaluate(f => [...new FormData(f)]),before)
    assert.equal((await content.innerText()).includes(extra),ux,key+' missing comparison')
    if (runEnhanced && capture && page.viewportSize().width === 1280) {
      await page.locator('main').screenshot({path:`enterprise/${key}/${ux ? 'design-ux' : 'design'}.png`})
    }
  }
  await mode(runEnhanced)
}
const paths = {
  async erp() {
    await click('Exceptions only')
    await snapshot('erp','4 × $24')
    await click('Check receipt GR-513','Back to match')
    await expect('1 of 3')
    await click('Check receipt GR-513','Send query to Receiving')
    await expect('Invoice not posted')
  },
  async hrm() {
    await page.getByRole('button',{name:/Tue/}).click()
    await page.getByRole('button',{name:/Wed/}).click()
    await snapshot('hrm','Over by 1')
    await click('Review dates')
    await expect('Choose one or two')
    if (runEnhanced) await click('Remove last selection')
    else await page.getByRole('button',{name:/Wed/}).click()
    await click('Review dates','Change dates','Review dates','Request leave')
    await expect('March 9, 10')
    await expect('Balance still 2')
  },
  async wms() {
    const name = 'Scan or type bin code'
    await fill(name,'A-11')
    await input(name).press('Enter')
    await invalid('Wrong location')
    await fill(name,'A-12')
    await input(name).press('Enter')
    if (runEnhanced) {
      await click('Empty bin')
      await expect('8 EA to reallocate')
    }
    await fill('Units picked · EA','9')
    await click('Check count')
    await invalid('0 to 8')
    await fill('Units picked · EA','6')
    await snapshot('wms','2 EA to reallocate')
    await click('Check count','Recount','Check count','Confirm short pick')
    await expect('6 picked · 2 outstanding')
  },
  async mes() {
    await fill('Good units','32')
    await click('Review output')
    await invalid('1–32 units')
    await fill('Good units','20')
    await click('Review output')
    await invalid('Choose the reason')
    await select('Defect for rejected units','Burr')
    await snapshot('mes','10 left to process')
    await click('Review output','Correct counts','Review output','Record once')
    await expect('70 processed · 67 good · 3 rejected')
    assert.equal(await button('Record once').count(),0)
  },
  async oa() {
    await click('Preview return')
    await invalid('Tell Lin')
    await fill('Revision note','Check date.')
    if (runEnhanced) await click('Add agenda request')
    else await fill('Revision note','Check date. Please attach the workshop agenda.')
    await snapshot('oa','The agenda is required')
    await click('Preview return','Edit note')
    assert.equal(await input('Revision note').inputValue(),'Check date. Please attach the workshop agenda.')
    await click('Preview return','Return to Lin')
    await expect('Finance received no task')
  },
  async crm() {
    await click('Review merge')
    await expect('Only the domain matches')
    await page.getByRole('button',{name:/L-42/}).click()
    await snapshot('crm','Same address')
    await click('Review merge','Cancel merge','Review merge','Merge two leads')
    await expect('L-43 remains separate')
  },
  async scm() {
    await click('Express')
    await snapshot('scm','SO-21 recovers')
    await click('Review scenario','Edit scenario','Review scenario','Submit proposal')
    await expect('remain Jun 15 and Jun 18')
  },
  async plm() {
    await click('Changed parts')
    await snapshot('plm','Parent 20')
    await click('Review change','Compare again')
    await expect('Full assembly')
    await click('Review change','Request approval')
    await expect('Revision B remains')
  },
  async qms() {
    const sample = 'Sample 03 · mm'
    await fill(sample,'')
    await click('Check measurement')
    await invalid('positive diameter')
    for (const value of ['9.95','10.05']) {
      await fill(sample,value)
      await click('Check measurement')
      await expect('Sample passed')
      await click('Correct reading')
    }
    await fill(sample,'10.08')
    await click('Check measurement')
    await snapshot('qms','0.03 mm above maximum')
    await click('Record inspection')
    await expect('QI-09 · Hold for review')
  },
  async bi() {
    await click('June')
    await page.getByRole('button',{name:/West/}).click()
    await snapshot('bi','5 + 4 + 3 = 12')
    await click('Back to regions')
    assert.equal(await page.evaluate(() => document.activeElement.dataset.act),'West')
    await expect('June 2026')
    if (runEnhanced) await expect('West ✓')
  },
  async admin() {
    await select('Requested scope','West')
    await click('Preview grant')
    await invalid('Outside East')
    await select('Requested scope','East')
    await click('Preview grant','Cancel','Read East')
    await expect('Read East · Denied')
    await click('Preview grant')
    await snapshot('admin','After change')
    await click('Grant reader','Read East')
    await expect('Read East · Allowed')
    await click('Adjust East')
    await expect('Adjust East · Denied')
    await click('Read West')
    await expect('Read West · Denied')
    await click('Review revocation','Cancel','Read East')
    await expect('Read East · Allowed')
    await click('Review revocation','Revoke reader','Read East')
    for (const text of ['Read East · Denied','Blocked · West','Granted · East','Revoked · East']) await expect(text)
  }
}
try {
  for (const [width, enhanced] of [[1280,true],[1280,false],[701,true],[700,true],[320,true],[320,false]]) {
    runEnhanced = enhanced
    await page.setViewportSize({width,height:950})
    await page.goto(new URL('../enterprise/index.html',import.meta.url).href)
    await page.reload()
    await layout()
    assert.equal(await page.locator('.directory a').count(),Object.keys(paths).length)
    for (const [id,path] of Object.entries(paths)) {
      await page.locator(`a[href="#${id}"]`).click()
      await page.locator('main.' + id).waitFor()
      await mode(runEnhanced)
      await layout()
      await path()
      await layout()
      await click('Reset')
      await page.locator('nav a').click()
      await page.locator('main.all').waitFor()
    }
    await page.locator('a[href="#oa"]').click()
    await fill('Revision note','<b>Agenda</b>')
    await page.locator('#workflow').selectOption('admin')
    await expect('No active grants')
    await page.locator('#workflow').selectOption('oa')
    assert.equal(await input('Revision note').inputValue(),'<b>Agenda</b>')
    await click('Preview return')
    await expect('<b>Agenda</b>')
    await click('Reset')
    assert.equal(await input('Revision note').inputValue(),'')
    await page.locator('nav a').click()
    await page.locator('main.all').waitFor()
    assert.deepEqual(errors,[])
    console.log('Enterprise workflows passed at',width,enhanced ? 'DESIGN + UX' : 'DESIGN')
  }
} finally { await browser.close() }

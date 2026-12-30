import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { acquireBrowser, releaseBrowser } from '../scripts/browser.mjs'
import decode from 'jsqr'

// Decode the actual browser screenshot, including its quiet zone.
async function scan(code) {
  const png = await code.screenshot()
  const {width,height,data} = await code.evaluate(async (el,url)=>{
    const img = new Image()
    img.src = url
    await img.decode()
    const canvas = document.createElement('canvas')
    const width = canvas.width = img.width
    const height = canvas.height = img.height
    const context = canvas.getContext('2d')
    context.drawImage(img,0,0)
    return {width,height,data:Array.from(context.getImageData(0,0,width,height).data)}
  }, 'data:image/png;base64,'+png.toString('base64'))
  return decode(new Uint8ClampedArray(data),width,height)?.data
}

const browser = await acquireBrowser()
const errors = []
try {
  for (const width of [1280,390,320]) {
    const touch = width < 800
    const page = await browser.newPage({offline:true,hasTouch:touch,locale:'zh-CN',viewport:{width,height:810}})
    page.setDefaultTimeout(5500)
    page.on('pageerror',e=>errors.push(e.message))
    page.on('request',r=>{if(/^https?:/.test(r.url())) errors.push(r.url())})
    const root = page.locator('.ex-preview')
    const get = s=>root.locator(s)
    const hit = target=>touch?target.tap():target.click()
    const act = name=>hit(root.getByRole('button',{name,exact:true}))
    const focus = s=>get(s).evaluate(el=>el===document.activeElement)
    const fits = async ()=>assert(await root.evaluate(el=>{
      const phone = el.querySelector('.ex-phone').getBoundingClientRect()
      const qr = el.querySelector('.ex-code')?.getBoundingClientRect()
      return (!phone.width||!qr||phone.left>=qr.right) &&
        document.documentElement.scrollWidth<=innerWidth &&
        [...el.querySelectorAll('fieldset,button,textarea,pre,.ex-note')].every(node=>{
          const r = node.getBoundingClientRect()
          return !r.width || (r.left>=0 && r.right<=innerWidth+1 && node.scrollWidth<=node.clientWidth+1)
        })
    }),'Clipped control or code at '+page.viewportSize().width)
    const link = get('#ex-link')
    const picker = get('[data-channel]')
    const received = get('#ex-received')
    const choose = index=>hit(get('fieldset label').nth(index))
    const verify = async (id,path)=>{
      const url = 'https://preview.example/'+path
      assert.equal(await link.inputValue(),url)
      assert.equal(await scan(get('.ex-code')),url)
      assert.equal(await get('h3').innerText(),'Build '+id)
      await act('Select link')
      assert(await link.evaluate(el=>el.selectionStart===0 && el.selectionEnd===el.value.length))
      await fits()
    }
    for (const gallery of [false,true]) for (const ux of [false,true]) {
      await page.goto(new URL(gallery?'../examples/gallery/index.html#expo':
        '../dist/expo_design'+(ux?'_ux':'')+'.html',import.meta.url).href)
      if(gallery) {
        await page.click('#reset')
        await page.click(ux?'#after':'#before')
      }
      await act('Release notes')
      if(gallery) {
        if(ux) {
          await hit(page.locator('[data-expand]'))
          await hit(page.locator('[data-expand]'))
        }
        for(const i of [0,1,2]) await hit(page.locator('[data-entry="'+i+'"]'))
        await hit(page.locator('.reader [data-view=main]'))
      } else {
        await hit(page.getByRole('button',{name:'Back to builds'}))
        await act('Release notes')
        await page.keyboard.press('Escape')
      }
      assert(await focus('[data-view]'))
      await verify('I-12','ios/i12')
      if(ux) {
        assert(await get('[data-clear]').isDisabled())
        await act('Prepare tester note')
        await received.fill(' i-12 ')
        assert.match(await get('#ex-match').innerText(),/matches the selected/)
      }
      await act('Android')
      await verify('A-28','android/a28')
      if(ux) {
        assert.match(await get('#ex-match').innerText(),/iOS I-12.*Expected Android A-28/)
        assert(await get('[download]').isHidden())
        await received.fill('UNKNOWN')
        assert.equal(await received.getAttribute('aria-invalid'),'true')
        await act('Clear')
        assert(await focus('#ex-received'))
        await received.fill('A-28')
        const pending = page.waitForEvent('download')
        await hit(get('[download]'))
        const file = await pending
        assert.equal(file.suggestedFilename(),'atlas-A-28.txt')
        assert.equal(readFileSync(await file.path(),'utf8'),
          'Internal · Android · A-28\nAtlas 3.4 · Mobile team access required\nhttps://preview.example/android/a28\n')
      }
      await hit(picker)
      await fits()
      await choose(1)
      await act('Cancel')
      assert(await focus('[data-channel]'))
      assert.equal(await link.inputValue(),'https://preview.example/android/a28')
      await picker.press('Enter')
      await page.keyboard.press('ArrowDown')
      assert(await get('fieldset input[value="1"]').isChecked())
      await page.keyboard.press('Escape')
      assert(await focus('[data-channel]'))
      await hit(picker)
      assert(await get('fieldset input[value="0"]').isChecked())
      await hit(get('h2'))
      assert(await get('fieldset').isHidden())
      await hit(picker)
      await choose(1)
      await act('Apply channel')
      assert.match(await root.innerText(),/No Android build/)
      assert.equal(await get('.ex-code,#ex-link,[download],.ex-note pre').count(),0)
      if(ux) {
        assert.match(await root.innerText(),/Note paused/)
        await act('Discard note')
        assert(await get('[data-alternate]').isDisabled())
        assert(await focus('[data-recover]'))
      }
      await fits()
      await get('[data-platform="1"]').press('ArrowLeft')
      await verify('I-14','ios/i14')
      if(ux) {
        assert.equal(await received.inputValue(),'A-28')
        await act('Clear')
        await act('Prepare tester note')
        assert.match(await get('pre').innerText(),/Candidate · iOS · I-14/)
      }
      await act('Android')
      await act('Use Internal for Android')
      assert(await focus('h3'))
      if(ux) assert.match(await get('pre').innerText(),/Internal · Android · A-28/)
      await get('[data-platform="1"]').press('Home')
      await hit(picker)
      await choose(0)
      await act('Apply channel')
      if(ux) await act('Discard note')
      await fits()
      console.log(width,gallery?'gallery':'file',ux?'UX':'DESIGN','passed')
    }
    await page.close()
  }
  assert.deepEqual(errors,[])
} finally {
  await releaseBrowser(browser)
}

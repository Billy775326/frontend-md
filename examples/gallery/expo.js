// Fixed sample addresses encoded as QR Model 2 matrices. The tests decode the rendered symbols.
const previewBuilds = [
  {os:'iOS',channel:'Internal',id:'I-12',url:'https://preview.example/ios/i12',rows:[
    '11111110111111110110001111111',
    '10000010001010010010001000001',
    '10111010101111000101001011101',
    '10111010010010011101001011101',
    '10111010000000011010001011101',
    '10000010101101101110001000001',
    '11111110101010101010101111111',
    '00000000001111000010000000000',
    '10100011011011011001000100101',
    '00101101011110001101101100011',
    '10101111010001101111010101101',
    '00111001010110111010110101000',
    '01000011111001100000101000001',
    '10100100100111100101101100011',
    '01010010011000010001001010001',
    '10000100110001000010010100000',
    '01110010011101011001101100001',
    '00010100011000001011111100111',
    '11011111101101101011101101001',
    '00101001010000111010011000000',
    '11011011000001101010111111010',
    '00000000100111100101100011101',
    '11111110100100011000101010001',
    '10000010011111010011100010011',
    '10111010010001010001111111000',
    '10111010010100010101000111110',
    '10111010111100110110110010011',
    '10000010010011000010111001000',
    '11111110100111010010110110001',
  ]},
  {os:'Android',channel:'Internal',id:'A-28',url:'https://preview.example/android/a28',rows:[
    '11111110100010011011101111111',
    '10000010110000110110101000001',
    '10111010001111110011101011101',
    '10111010100010000111001011101',
    '10111010011001000001001011101',
    '10000010010010101111001000001',
    '11111110101010101010101111111',
    '00000000110111100110100000000',
    '10110111001101110111101001011',
    '00111001011000000011111110001',
    '01001010100000100100001110110',
    '00100000001101111011111100001',
    '10000010010100011101000101100',
    '10101101011001010001001000111',
    '01001111110000100111111100111',
    '11101001011111010010000110010',
    '01110110110000000010110111010',
    '01000100100111010000110101110',
    '10000110001000011000000000100',
    '00000001011000011100111100100',
    '01001011101101011110111111100',
    '00000000101011100001100011111',
    '11111110110001000001101011010',
    '10000010100100000000100011010',
    '10111010001100110100111110110',
    '10111010110001111001100011001',
    '10111010101001100110000100101',
    '10000010001011010000101011010',
    '11111110110000010011101101010',
  ]},
  {os:'iOS',channel:'Candidate',id:'I-14',url:'https://preview.example/ios/i14',rows:[
    '11111110110010011011101111111',
    '10000010111010110110101000001',
    '10111010010011110011101011101',
    '10111010101110001111001011101',
    '10111010010101000001001011101',
    '10000010000000100111001000001',
    '11111110101010101010101111111',
    '00000000110101100110100000000',
    '10110111001101101111101001011',
    '00101101011010011111111110001',
    '11111011101000110100001110110',
    '10100000011001110011111100001',
    '11000011100100001101000101100',
    '00001100000101000001001000111',
    '00110010110000100111111100111',
    '00110000000101010000000110010',
    '01110111100110000010110111010',
    '01001001100011000010110101110',
    '10001111011000000110000000100',
    '00001000010100011110111100100',
    '01111111101001011100111111100',
    '00000000111111110111100011111',
    '11111110110001000011101011010',
    '10000010101010000010100011010',
    '10111010001110111100111110101',
    '10111010101000110001100011010',
    '10111010100111000000000100101',
    '10000010000100010000101011010',
    '11111110101101001001101101010',
  ]},
]

function previewCode(build) {
  const path = build.rows.map((row,y) => [...row.matchAll(/1+/g)].map(run =>
    'M'+(run.index+4)+' '+(y+4)+'h'+run[0].length+'v1h-'+run[0].length+'z').join('')).join('')
  const side = build.rows.length+8
  return `<svg class="ex-code" role="img" aria-label="QR for ${build.os} ${build.id}" viewBox="0 0 ${side} ${side}" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="white"/><path d="${path}" fill="black"/></svg>`
}

function deviceHandoff(state,labels) {
  const {flow,step,ux,alternate} = state
  const systems = ['iOS','Android']
  const os = systems[step]
  const channel = flow.candidate ? 'Candidate' : 'Internal'
  const build = previewBuilds.find(item=>item.os===os && item.channel===channel)
  const ready = Boolean(build)
  const note = ux && alternate
  const access = flow.candidate ? 'Release team access required' : 'Mobile team access required'
  const text = ready ? channel+' · '+os+' · '+build.id+'\nAtlas 3.4 · '+access+'\n'+build.url : ''
  const download = ready && note ? 'data:text/plain;charset=utf-8,'+encodeURIComponent(text+'\n') : ''
  const channels = ['Internal','Candidate']
  return `<div class="work ex-preview">
    <div class="brandbar"><strong><svg width="30" height="27" viewBox="0 0 30 27" aria-hidden="true"><path d="M2 22 12 5Q15 0 18 5L28 22 24 25 15 14 6 25Z" fill="currentColor"/></svg>Expo</strong><span>Atlas / Builds</span><button data-view="info">Release notes</button></div>
    <div class="ex-sky">
      <h2>Share a test build</h2>
      <p>Atlas 3.4 · Choose the tester’s device and channel.</p>
      <div class="ex-controls">
        <div class="ex-devices" role="group" aria-label="Device platform">
          ${systems.map((name,i)=>`<button data-platform="${i}" aria-pressed="${i===step}">${name}</button>`).join('')}
        </div>
        <div class="ex-channel">
          <button data-channel aria-controls="ex-options" aria-expanded="${!!flow.picker}">Channel · ${channel}<span aria-hidden="true">⌄</span></button>
          <fieldset id="ex-options" ${flow.picker?'':'hidden'}>
            <legend>Distribution channel</legend>
            ${channels.map((name,i)=>`<label><input type="radio" name="ex-track" value="${i}" ${name===channel?'checked':''}><span>${name}<small>${i?'Release team · iOS only':'Mobile team · Both platforms'}</small></span></label>`).join('')}
            <div><button data-cancel>Cancel</button><button class="ex-primary" data-use>Apply channel</button></div>
          </fieldset>
        </div>
      </div>
      <div class="ex-stage">
        <section class="ex-laptop" aria-label="Selected build">
          <div class="ex-title"><span>Atlas</span><span>Builds / ${channel}</span></div>
          <div class="ex-panel">
            <div class="ex-details">
              <div class="ex-channelname">${channel} channel</div>
              <h3 tabindex="-1" role="status">${ready?'Build '+build.id:'No Android build'}</h3>
              <p>${ready?os+' · '+access:'Candidate is available for iOS only.'}</p>
              ${ready?`<label for="ex-link">Preview link</label>
                <div class="ex-link"><textarea readonly id="ex-link" rows="2">${build.url}</textarea><button data-select>Select link</button></div>
                <small>Sample address · No installation</small>`:
                '<button data-recover class="ex-primary">Use Internal for Android</button>'}
            </div>
            ${ready?`<div class="ex-scan">${previewCode(build)}<span>${os} · ${build.id}</span></div>`:''}
          </div>
        </section>
        <div class="ex-base" aria-hidden="true"></div>
        <div class="ex-phone" aria-hidden="true">
          <div class="ex-island"></div>
          <div class="ex-appicon"><svg width="42" height="42" viewBox="0 0 42 42"><path d="M4 33 19 8l7 12 4-6 9 19Z" fill="#fff"/><path d="m9 33 12-12 12 12" fill="#9cdaff"/></svg></div>
          <strong>Atlas</strong>
          <span>${os}</span>
          <div>${ready?build.id:'Unavailable'}</div>
        </div>
      </div>
    </div>
    <div class="ex-review">
      <div class="ex-summary">
        <div><strong>${ready?os+' · '+channel+' channel':'Android · No candidate available'}</strong>
          <p>${ready?ux?'Check the build ID before sharing with a teammate.':'Use the link or scan the code on the test device.':'Choose Internal or switch to an iOS device.'}</p>
        </div>
        ${ux?`<button class="ex-primary" data-alternate aria-expanded="${note}" ${!ready&&!note?'disabled':''}>${note?labels.undo:labels.action}</button>`:''}
      </div>
      ${note?`<div class="ex-note decision-note" role="status">${ready?`<pre>${text}</pre><a download="atlas-${build.id}.txt" href="${download}">Download note ↓</a>`:'Note paused. No link can be shared for this device and channel.'}</div>`:''}
      ${ux&&ready?`<div class="ex-check decision-note">
        <label for="ex-received">Build ID on tester’s device</label>
        <div class="ex-link"><input id="ex-received" aria-describedby="ex-match" maxlength="16" autocomplete="off" placeholder="Enter the ID to check"><button data-clear>Clear</button></div>
        <div id="ex-match" role="status"></div>
      </div>`:''}
    </div>
  </div>`
}

function bindHandoff(scene,state,draw) {
  const root = scene.querySelector('.ex-preview')
  const {flow} = state
  const get = selector=>root.querySelector(selector)
  const received = get('#ex-received')
  if (received) {
    const current = previewBuilds.find(build=>build.url===get('#ex-link').value)
    const match = get('#ex-match')
    const check = () => {
      flow.received = received.value
      const value = received.value.trim().toUpperCase()
      const seen = previewBuilds.find(item=>item.id===value)
      const mismatch = !!value && seen !== current
      const detail = seen?seen.os+' '+seen.id+' ('+seen.channel+')':'Unknown build'
      match.textContent = !value?'Optional · Use the ID shown on the test device.':
        mismatch?detail+' does not match. Expected '+current.os+' '+current.id+'.':
        current.os+' '+current.id+' matches the selected build.'
      received.setAttribute('aria-invalid',String(mismatch))
      get('[data-clear]').disabled = !received.value
      const download = get('[download]')
      if (download) {
        download.hidden = mismatch
        if (mismatch) match.textContent += ' Correct or clear the ID to download.'
      }
    }
    received.value = flow.received || ''
    received.oninput = check
    check()
  }
  const picker = get('#ex-options')
  const trigger = get('[data-channel]')
  function show(selector) {
    flow.picker = false
    draw()
    scene.querySelector(selector).focus()
  }
  function toggle(open,restore=true) {
    flow.picker = open
    picker.hidden = !open
    trigger.setAttribute('aria-expanded', String(open))
    const active = picker.querySelector('[value="'+Number(!!flow.candidate)+'"]')
    active.checked = true
    if (open) active.focus()
    else if (restore) trigger.focus()
  }
  function outside(event) {
    if (flow.picker && !event.target.closest('.ex-channel')) toggle(false,false)
  }
  document.addEventListener('pointerdown',outside)
  root.onfocusout = event => {
    if (flow.picker && !event.relatedTarget?.closest('.ex-channel')) toggle(false,false)
  }
  root.onclick = event => {
    const button = event.target.closest('button')
    if (!button || button.hasAttribute('data-view')) return
    event.stopPropagation()
    const d = button.dataset
    if ('platform' in d) {
      state.step = Number(d.platform)
      show('[data-platform="'+state.step+'"]')
    } else if ('channel' in d) toggle(!flow.picker)
    else if ('cancel' in d) toggle(false)
    else if ('use' in d || 'recover' in d) {
      flow.candidate = 'use' in d && get('input[type=radio]:checked').value==='1'
      show('use' in d?'[data-channel]':'h3')
    } else if ('clear' in d) {
      received.value = ''
      received.oninput()
      received.focus()
    } else if ('select' in d) {
      const link = get('#ex-link')
      link.focus()
      link.select()
    } else if ('alternate' in d) {
      state.alternate = !state.alternate
      show(get('[data-recover]')?'[data-recover]':'[data-alternate]')
    }
  }
  root.onkeydown = event => {
    if (event.isComposing) return
    if (event.key==='Escape' && flow.picker) {
      event.preventDefault()
      toggle(false)
    } else if (event.target.hasAttribute('data-platform') && ['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) {
      event.preventDefault()
      const index = event.key==='Home'?0:event.key==='End'?1:1-state.step
      get('[data-platform="'+index+'"]').click()
    }
  }
  return () => {
    document.removeEventListener('pointerdown',outside)
    flow.picker = false
  }
}

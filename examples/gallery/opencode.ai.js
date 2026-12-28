// The sample CLI and its twelve files are fictional. No command is evaluated.
function manualExample(flow) {
  const format = flow.format || 'json'
  const parts = ['sample inspect','--format '+format]
  const continuation = ' ' + '\\' + '\n  '
  return {
    format,
    command:parts.join(flow.multi?continuation:' '),
    answer:format==='json'?'{ "files": 12 }':'12 files',
    description:format==='json'?'Single JSON object':'Plain text summary',
  }
}
function manualWord() {
  const letters = {
    o:['1111','1001','1001','1001','1111'],p:['1111','1001','1111','1000','1000'],
    e:['1111','1000','1110','1000','1111'],n:['1001','1101','1011','1001','1001'],
    c:['1111','1000','1000','1000','1111'],d:['1110','1001','1001','1001','1110'],
  }
  const rows = [...'opencode'].map((letter,i)=>letters[letter].map((row,y)=>
    [...row].map((cell,x)=>cell==='1'?`M${i*5+x} ${y}h1v1h-1z`:'').join('')).join(''))
  return `<svg class="oc-word" aria-hidden="true" viewBox="0 0 39 5" shape-rendering="crispEdges"><path fill="#969391" d="${rows.slice(0,4).join('')}"/><path fill="#fdfcfc" d="${rows.slice(4).join('')}"/></svg>`
}
function manualPage(state,labels) {
  const {step,ux,flow,alternate} = state
  const {command,format,answer,description} = manualExample(flow)
  const lines = flow.multi?'2 lines':'1 line'
  const choose = (key,title,options,value)=>`<div class="oc-options" role="group" aria-label="${title}">
    ${options.map(([id,text])=>`<button data-${key}="${id}" aria-pressed="${id===value}">${text}</button>`).join('')}
  </div>`
  return `<div class="work oc-guide">
    <div class="brandbar"><strong>opencode</strong><span>/ docs</span><button data-view="info">Options</button></div>
    <div class="oc-heading"><h2>Command reference</h2>
      <p>Count files in the current project with <code>sample inspect</code>.</p></div>
    <div class="oc-shell">
      <div class="oc-head"><span>~/field-notes</span><span>POSIX shell</span></div>
      ${manualWord()}
      <div class="oc-line">${step?'':'<span aria-hidden="true">$</span>'}<pre tabindex="0" aria-label="Command">${command}</pre></div>
      ${step?'':`<samp>${answer}</samp>`}
      <div class="oc-bar"><span>${step?'Ready to copy':'Shell transcript'} · ${lines}</span>
        <button data-copy>Copy command</button></div>
      <p class="oc-receipt" role="status" data-receipt></p>
    </div>
    <div class="oc-body">
      <div class="oc-controls">
        ${choose('format','Output format',[['json','JSON'],['text','Text']],format)}
        ${choose('multi','Line breaks',[['0','One line'],['1','Multiline']],flow.multi?'1':'0')}
        <button data-display>${step?'Show transcript':'Show command only'}</button>
      </div>
      <div class="oc-reference">
        <h3>Arguments</h3>
        <dl>
          <div><dt>inspect</dt><dd>Read the current folder. The sample project contains 12 files.</dd></div>
          <div><dt>--format ${format}</dt><dd>${format==='json'?'Return a file count for a script.':'Return a readable count for a teammate.'}
          ${ux?`<button data-alternate aria-expanded="${alternate}" aria-controls="oc-help">${alternate?labels.undo:labels.action}</button>`:''}</dd></div>
        </dl>
        ${ux?`<div id="oc-help" ${alternate?'':'hidden'}><strong>${description}</strong>
          <p>${format==='json'?'Read the files field as a number. The braces belong to the output.':'The number and its unit appear together. Switch to JSON for a numeric field.'}</p>
          <code>${answer}</code></div>`:''}
      </div>
      ${ux?`<div class="oc-check">
        <label for="oc-paste">Check a paste</label>
        <p id="oc-guide">Paste the copied command here to compare it with the current example. Nothing runs.</p>
        <textarea id="oc-paste" aria-describedby="oc-guide" spellcheck="false" rows="3" placeholder="Paste command"></textarea>
        <div class="oc-actions"><button data-test>Compare text</button><button data-clear>Clear</button></div>
        <p data-verdict role="status"></p>
      </div>`:''}
      <details ${flow.open?'open':''}><summary>How do line breaks work?</summary>
        <p>A trailing backslash joins the next line in this shell. Keep the newline immediately after it. Use One line when a teammate needs a single line.</p></details>
      <p class="oc-foot">Local example · Fictional CLI and sample output</p>
    </div>
  </div>`
}
function compareManualText(raw,command,answer) {
  if (!raw.trim()) return 'Paste the command first.'
  if (raw===command) return 'Exact match. Only the command is present.'
  if (/^\s*[$>]/m.test(raw)) return 'Shell prompt included. Copy the command without $ or >.'
  if (raw.includes(answer) || raw.includes('"files":') || raw.includes('12 files')) return 'Output included. Remove the result line.'
  if (raw.trimEnd()===command) return 'Extra trailing whitespace. Remove the final spaces or newline before pasting.'
  if (raw.includes('\n')!==command.includes('\n')) return 'Line breaks differ. Check One line or Multiline.'
  return 'Text differs. Check the format value, spaces and continuation characters.'
}
function bindManual(scene,state,draw) {
  const root = scene.querySelector('.oc-guide')
  const get = s=>root.querySelector(s)
  const {flow} = state
  const example = manualExample(flow)
  const input = get('#oc-paste')
  const details = get('details')
  const verdict = get('[data-verdict]')
  if (input) {
    input.value = flow.paste||''
    input.oninput = ()=>{
      flow.paste=input.value
      verdict.textContent=''
    }
  }
  details.ontoggle = ()=>{if (root.isConnected) flow.open = details.open}
  let ticket = 0
  async function copy(button) {
    const request = ++ticket
    const receipt = get('[data-receipt]')
    const active = ()=>root.isConnected && request===ticket
    receipt.textContent = 'Copying…'
    try {
      await navigator.clipboard.writeText(example.command)
      if (active()) receipt.textContent = flow.multi?'Copied two lines with the continuation.':'Copied one command line.'
    } catch {
      if (!active()) return
      const command = get('pre')
      if (document.activeElement===button || document.activeElement===document.body) {
        command.focus({preventScroll:true})
        window.getSelection().selectAllChildren(command)
      }
      receipt.textContent = 'Clipboard unavailable. Select the command and copy it manually.'
    }
  }
  const selectedCommand = ()=>{
    const selection = window.getSelection()
    return selection?.toString()===example.command && get('pre').contains(selection.anchorNode)
  }
  let keepSelection = false
  root.onpointerdown = event=>{
    keepSelection = Boolean(event.target.closest('[data-alternate]')) && selectedCommand()
  }
  root.onclick = event=>{
    const target = event.target.closest('button')
    if (!target || 'view' in target.dataset) return
    event.stopPropagation()
    const d = target.dataset
    if ('copy' in d) return copy(target)
    if ('test' in d) {
      verdict.textContent = compareManualText(input.value,example.command,example.answer)
      verdict.scrollIntoView({block:'nearest'})
      return
    }
    if ('clear' in d) {
      input.value = ''
      input.dispatchEvent(new Event('input'))
      input.focus()
      return
    }
    if ('display' in d) state.step = 1-state.step
    if ('format' in d) flow.format = d.format
    if ('multi' in d) flow.multi = d.multi==='1'
    if ('alternate' in d) state.alternate = !state.alternate
    flow.open = details.open
    const key = Object.keys(d)[0]
    const oldTop = target.getBoundingClientRect().top
    const highlighted = keepSelection || selectedCommand()
    draw()
    const current = scene.querySelector('.oc-guide [data-'+key+'="'+d[key]+'"]')
    current.focus({preventScroll:true})
    if (highlighted && 'alternate' in d)
      window.getSelection().selectAllChildren(scene.querySelector('.oc-guide pre'))
    window.scrollBy(0,current.getBoundingClientRect().top-oldTop)
    if ('alternate' in d && state.alternate) scene.querySelector('#oc-help').scrollIntoView({block:'nearest'})
  }
}

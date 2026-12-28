// Fictional local packages. The page never invokes an installer or probes the machine.
const llamaVersion = '1.2.0'
const llamaSystems = [
  {name:'macOS',file:'Ollama-demo-1.2.0.pkg',launcher:'open ./',shell:'Terminal'},
  {name:'Linux',file:'ollama-demo_1.2.0_amd64.deb',launcher:'sudo apt install ./',shell:'Terminal'},
  {name:'Windows',file:'Ollama-demo-1.2.0.msi',launcher:'msiexec /i .\\',shell:'PowerShell'},
]
const llamaVerify = 'ollama --version'
const llamaExpected = 'ollama version is '+llamaVersion
const llamaExamples = [
  ['Sample 1.2.0',llamaExpected],
  ['Sample 1.1.0','ollama version is 1.1.0'],
  ['Command missing','ollama: command not found'],
]
function llamaResult(raw,system) {
  const value = raw.trim()
  const version = /^ollama version is (\d+\.\d+\.\d+)$/.exec(value)?.[1]
  if (version === llamaVersion) return ['Version matches','The output reports '+version+'. This page cannot check your device.']
  if (version) return ['Version mismatch','Expected '+llamaVersion+', got '+version+'. Check the '+system.name+' package, then run the version command again.']
  if (/command not found|not recognized|not found: ollama/i.test(value))
    return ['Command unavailable','Open a new '+system.shell+' window. If the command still fails, check the installation and PATH.']
  return [value?'Unrecognized output':'Output required','Paste one version line, such as “'+llamaExpected+'”.']
}
function llamaMark() {
  return `<svg class="ol-llama" viewBox="0 0 112 114" fill="white" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M36 104c3-14 1-18-3-27-11-4-16-13-12-21-4-5-3-13 2-17-5-8-8-23-3-30 2-2 5-2 7 0 7 6 11 15 13 23 2-5 8-8 12-6 3-6 11-6 14-2 3-2 7-1 9 2 3-9 7-18 14-22 4-2 6 2 6 6 1 12-2 23-7 32 5 6 5 13 1 18 2 8-1 14-9 18-4 10-3 17-1 26"/>
    <path d="M28 38c-2-5-5-14-4-19 5 5 7 10 9 16m47-4c2-6 5-11 9-15 0 8-3 14-5 19M34 47q-2 6-1 10m45-12q2 6 1 9"/>
    <path d="M36 70q-1-13 18-14 19-1 20 12c2 11-7 16-19 16S36 80 36 70Z"/>
    <g fill="currentColor" stroke="none"><ellipse cx="40" cy="52" rx="2.8" ry="3.8"/><ellipse cx="70" cy="50" rx="2.8" ry="3.8"/><path d="M49 65q5-4 12-1-1 5-6 6-4 0-6-5"/></g>
    <path d="M55 69v4m-7 1q4 4 7-1 4 5 8 0M40 91l4 6 4-3 3 8m17-10-3 6M29 107q23-5 55-1"/>
  </svg>`
}
function llamaCopy(key,label) {
  return `<button data-copy="${key}" aria-label="Copy ${label}">
    <svg width="17" height="17" viewBox="0 0 20 20" stroke="currentColor" fill="none" stroke-width="1.6" aria-hidden="true"><rect x="6" y="6" width="11" height="11" rx="2"/><path d="M13 6V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h2"/></svg>
    <span>Copy</span></button>`
}
function llamaPage(state,labels) {
  const {flow,step,ux} = state
  const system = llamaSystems[step]
  flow.outputs ??= llamaSystems.map(()=>llamaExpected)
  const current = flow.outputs[step]
  const checked = ux && state.alternate
  const [title,detail] = checked ? llamaResult(current,system) : ['','']
  const sample = llamaExamples.find(([name,value])=>value===current)?.[0] || 'Custom output'
  const guide = [system.name+' setup practice','Sample package only. No installer is included.',system.launcher+system.file,
    'In a new '+system.shell+' window, run '+llamaVerify,'Expected: '+llamaExpected].join('\n')
  return `<div class="work ol-install">
    <div class="brandbar"><strong>Ollama</strong><button data-view="info"><span class="ol-wide">Installation</span> notes</button>
      <a download="ollama-${system.name.toLowerCase()}-guide.txt" href="data:text/plain;charset=utf-8,${encodeURIComponent(guide)}">Save guide ↓</a></div>
    <div class="ol-inner">
      <div class="ol-hero">${llamaMark()}<h2>Install Ollama locally</h2>
        <div class="ol-os" role="group" aria-label="Operating system">
          ${llamaSystems.map((s,i)=>`<button data-os="${i}" aria-pressed="${i===step}">${s.name}</button>`).join('')}
        </div>
        <p class="ol-package">${system.name} package · Sample build ${llamaVersion}</p>
        <div class="ol-pill"><code data-command="install" tabindex="0">${system.launcher+system.file}</code>${llamaCopy('install','install command')}</div>
        <p class="ol-receipt" data-receipt="install" role="status">Practice only. No installer is included.</p>
      </div>
      <div class="ol-check">
        <h3>Verify your version</h3>
        <p class="ol-sub decision-note">Run this separately in a new ${system.shell} window.</p>
        <div class="ol-terminal">
          <div class="ol-bar"><i aria-hidden="true"></i><i aria-hidden="true"></i><i aria-hidden="true"></i>
            <span>${system.shell}</span>${llamaCopy('verify','version command')}</div>
          <div class="ol-line"><span aria-hidden="true">${step===2?'PS>':'$'}</span> <code data-command="verify" tabindex="0">${llamaVerify}</code></div>
          <div class="ol-expected">Expected · ${llamaExpected}</div>
          <p role="status" data-receipt="verify"></p>
        </div>
        ${ux?`<div class="ol-compare">
          <div class="ol-label"><label for="ol-output">Terminal output</label>
            <div class="ol-picker">
              <button data-sample aria-expanded="false" aria-controls="ol-list">${sample}</button>
              <div id="ol-list" role="group" aria-label="Sample outputs" hidden>
                ${llamaExamples.map(([name,value],i)=>`<button data-example="${i}" aria-pressed="${current===value}">${name}</button>`).join('')}
              </div>
            </div>
          </div>
          <textarea id="ol-output" rows="2" spellcheck="false" aria-describedby="ol-help" placeholder="Paste one version line"></textarea>
          <div class="ol-actions"><span id="ol-help">Sample or pasted text only</span>
            <button data-alternate>${checked?labels.undo:labels.action}</button>
          </div>
          <div class="ol-result" role="status" ${checked?'':'hidden'}><strong>${title}</strong><p>${detail}</p></div>
        </div>`:''}
        <details><summary>Using a managed computer?</summary>
          <p>Ask your administrator for the approved ${system.name} package before installing. Once it is available, check the version in ${system.shell}.</p>
        </details>
      </div>
    </div>
  </div>`
}
function bindLlama(scene,state,draw,updateHint) {
  const root = scene.querySelector('.ol-install')
  const find = selector=>root.querySelector(selector)
  const picker = find('[data-sample]')
  const menu = find('#ol-list')
  const output = find('#ol-output')
  const refresh = selector=>{
    const expanded = find('details').open
    draw()
    scene.querySelector('.ol-install details').open = expanded
    const target = scene.querySelector(selector)
    target.focus({preventScroll:true})
    const rect = target.getBoundingClientRect()
    if (rect.top<0 || rect.bottom>innerHeight) target.scrollIntoView({block:'center'})
  }
  const tickets = {install:0,verify:0}
  async function copy(button,key) {
    const command = find('[data-command="'+key+'"]')
    const message = find('[data-receipt="'+key+'"]')
    const request = ++tickets[key]
    const live = ()=>request===tickets[key] && root.isConnected
    try {
      await navigator.clipboard.writeText(command.textContent)
      if (live()) message.textContent = key==='install'?'Install command copied. Run it separately.':'Version command copied. Run it in your terminal.'
    } catch {
      if (!live()) return
      const selection = window.getSelection()
      if (document.activeElement===button || document.activeElement===document.body)
        selection.selectAllChildren(command)
      message.textContent = 'Clipboard unavailable. Select the command and copy it manually.'
    }
  }
  function popup(open,restore=false) {
    if (!picker) return
    picker.setAttribute('aria-expanded',String(open))
    menu.hidden = !open
    if (open) {
      const bounds = picker.getBoundingClientRect()
      const above = bounds.top>innerHeight-bounds.bottom && bounds.bottom+menu.scrollHeight+10>innerHeight
      menu.classList.toggle('ol-above',above)
      menu.style.maxHeight = Math.max(80,(above?bounds.top:innerHeight-bounds.bottom)-12)+'px'
      const active = menu.querySelector('[aria-pressed=true]') || menu.firstElementChild
      active.focus()
    } else if (restore) picker.focus()
  }
  const outside = e=>{
    if (menu && !menu.hidden && !picker.parentElement.contains(e.target)) popup(false)
  }
  if (output) {
    output.value = state.flow.outputs[state.step]
    output.oninput = ()=>{
      const raw = output.value
      state.flow.outputs[state.step] = raw
      state.alternate = false
      find('.ol-result').hidden = true
      const index = llamaExamples.findIndex(([,value])=>value===raw)
      picker.textContent = llamaExamples[index]?.[0] || 'Custom output'
      Array.from(menu.children).forEach((el,i)=>el.setAttribute('aria-pressed',String(i===index)))
      find('[data-alternate]').textContent = 'Check sample output'
      updateHint?.()
    }
    document.addEventListener('pointerdown',outside)
    document.addEventListener('focusin',outside)
    root.onkeydown = e=>{
      if (menu.hidden) {
        if (e.target===picker && ['ArrowDown','ArrowUp'].includes(e.key)) {
          e.preventDefault()
          popup(true)
        }
        return
      }
      const items = [...menu.children]
      const index = items.indexOf(e.target)
      const last = items.length-1
      const next = {Home:0,End:last,ArrowDown:index===last?0:index+1,ArrowUp:index<=0?last:index-1}
      if (e.key==='Escape') {
        e.preventDefault()
        e.stopPropagation()
        popup(false,true)
      } else if (e.key in next) {
        e.preventDefault()
        items[next[e.key]].focus()
      }
    }
  }
  root.onclick = event=>{
    const button = event.target.closest('button')
    if (!button || button.hasAttribute('data-view')) return
    event.stopPropagation()
    const data = button.dataset
    if ('copy' in data) return copy(button,data.copy)
    if ('os' in data) {
      if (state.step===Number(data.os)) return
      state.step = Number(data.os)
      state.alternate = false
      return refresh('[data-os="'+state.step+'"]')
    }
    if ('sample' in data) return popup(menu.hidden)
    if ('example' in data) {
      output.value = llamaExamples[Number(data.example)][1]
      output.dispatchEvent(new Event('input'))
      return popup(false,true)
    }
    if ('alternate' in data) {
      state.alternate = !state.alternate
      refresh('[data-alternate]')
      if (state.alternate) scene.querySelector('.ol-result').scrollIntoView({block:'nearest'})
    }
  }
  return ()=>{
    document.removeEventListener('pointerdown',outside)
    document.removeEventListener('focusin',outside)
  }
}

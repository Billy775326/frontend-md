// All commits and review decisions are local to the Atlas exercise.
const atlasRevisions = [
  {number:7, hash:'c8be217', seconds:45},
  {number:8, hash:'9dc03ac', seconds:90},
  {number:9, hash:'af01b93', seconds:50},
  {number:10, hash:'b1695d4', seconds:55},
]
const atlasLimit = 60
function atlasReview(state,labels) {
  const {step,ux,flow,alternate} = state
  const current = atlasRevisions[step]
  const historical = step > 0 && flow.history
  const shown = historical ? atlasRevisions[0] : current
  const {number,seconds,hash} = shown
  const approved = !step || flow.approval === current.hash
  const compare = ux && alternate
  const before = compare ? atlasRevisions[0].seconds : 30
  const budget = atlasLimit - seconds
  const status = historical ? 'Past approval' : approved ? 'Approved' : 'Approval required'
  const reviewLine = (n,mark,text,kind='') => '<div class="bb-line '+kind+'"><span>'+n+'</span><b>'+mark+'</b><code>'+text+'</code></div>'
  const branch = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6v12m0-3c0-6 12 0 12-9"/><circle cx="6" cy="4" r="2.5"/><circle cx="18" cy="4" r="2.5"/><circle cx="6" cy="20" r="2.5"/></svg>'
  const graph = `<svg class="bb-graph" aria-hidden="true" viewBox="0 0 285 130" fill="none" stroke-width="5">
    <path d="M10 100H272" stroke="#1868db"/><path d="M54 99C82 99 69 30 113 30H231" stroke="#1868db"/>
    <path d="M231 30C271 30 240 100 272 100" stroke="#86ace3" stroke-dasharray="6 6"/>
    <g stroke="#1868db" fill="white"><circle cx="52" cy="100" r="10"/><circle cx="161" cy="100" r="10"/><circle cx="121" cy="30" r="10"/></g>
    <circle cx="231" cy="30" r="23" fill="${approved?'#d3f1a7':'#1868db'}"/>
    <path d="${approved?'M219 30l8 8 16-17':'M231 18v15m0 6v3'}" stroke="${approved?'#091e42':'white'}" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`
  return `<div class="work bb-review">
    <div class="brandbar"><strong><svg width="28" height="28" aria-hidden="true" viewBox="0 0 32 32"><path fill="#1868db" fill-rule="evenodd" d="M1 3h30l-4 26H5zM11 12h10l-1.5 9h-7z"/><path fill="#0052cc" d="m19.5 21 10-9L27 29H10l2.5-8z"/></svg>Bitbucket</strong><span>Atlas / Pull requests</span><button data-view="info">Change details</button></div>
    <div class="bb-banner"><div class="bb-wrap"><div>
      <div class="bb-kicker">Pull request #48 <span>Open</span></div>
      <h2>Extend the export timeout</h2>
      <div class="bb-by"><b>EL</b> Eli Park <span>·</span> Platform team</div>
    </div>${graph}</div></div>
    <div class="bb-body bb-wrap">
      <div class="bb-row bb-top">
        <div class="bb-path">${branch}<code>fix/export-timeout</code><span>→</span><code>main</code></div>
        <div class="bb-row">${step?`<button data-history aria-pressed="${!!historical}">${historical?'Return to revision '+current.number:'Compare revision 7'}</button>`:'<button class="bb-primary" data-load>Load new revision</button>'}</div>
      </div>
      ${historical?`<div class="bb-alert" role="status">Viewing revision 7 · Read only. The latest revision is ${current.number} (${current.seconds} s).</div>`:''}
      ${flow.stale&&!historical?`<div class="bb-alert" role="alert">Revision 9 was replaced before approval. Review the new value of ${seconds} s.</div>`:''}
      <section class="bb-sheet" aria-label="File review">
        <div class="bb-row bb-file">
          <div><strong>src/settings.ts</strong><span>Revision ${number} · ${hash}</span></div>
          ${ux?`<button data-alternate aria-expanded="${compare}">${compare?labels.undo:labels.action}</button>`:''}
        </div>
        ${compare?`<div class="bb-base">Approved baseline · 45 s <span>${seconds===45?'No change': '+'+(seconds-45)+' s since revision 7'}</span></div>`:''}
        <div class="bb-code" tabindex="-1" aria-label="Revision ${number}, timeout ${seconds} seconds" role="group">
          ${reviewLine(17,'','export const worker = {')}
          ${before!==seconds?reviewLine(18,'−','  timeoutSeconds: '+before+',','bb-cut'):''}
          ${reviewLine(18,before===seconds?'':'+','  timeoutSeconds: '+seconds+',',before===seconds?'':'bb-add')}
          ${reviewLine(19,'','  retries: 2,')}
          ${reviewLine(20,'','}')}
        </div>
        ${ux?`<div class="decision-note bb-budget" data-blocked="${budget<0}">
          <strong>${budget<0?'Gateway closes '+(-budget)+' s too early':budget+' s before the gateway closes'}</strong>
          <span>${seconds} s worker timeout · ${atlasLimit} s gateway limit</span>
          ${step&&!historical&&!approved?`<p>Revision 7 covered 45 s. This change needs a new review.</p>`:''}
        </div>`:''}
        <div class="bb-thread">
          <button data-thread aria-expanded="${!!flow.thread}">${flow.thread?'Hide discussion':'View discussion'} · ${step>=2?3:flow.requested?2:1}</button>
          ${flow.thread?`<div class="bb-comments"><p><strong>Sam · Infrastructure</strong> The gateway closes after 60 seconds. Keep the export timeout below that limit.</p>
          ${flow.requested?'<p><strong>You · Revision 8</strong> Please lower the timeout to leave room for a response.</p>':''}
          ${step>=2?'<p><strong>Eli · Revision 9</strong> Reduced to 50 seconds. Please review again.</p>':''}</div>`:''}
        </div>
      </section>
      <div class="bb-row bb-footer">
        <div role="status" tabindex="-1" class="bb-result"><strong>${status} · Revision ${number}</strong>
          <span>${historical?'Recorded for c8be217 only':approved?(step?'You approved ':'Sam approved ')+hash+' for main':flow.requested&&step===1?'Changes requested · New revision available':budget<0?'Gateway check failed · Approval blocked':'Gateway check passed · Target main'}</span>
        </div>
        ${!historical && !approved ? step===1 ?
          flow.requested?'<button data-load class="bb-primary">Load revision 9</button>':'<button data-request class="bb-primary">Request shorter timeout</button>'
          :`<button data-approve class="bb-primary">Approve revision ${number}</button>`
          :!historical&&step?'<button data-withdraw>Withdraw approval</button>':''}
      </div>
      <div class="bb-fine">Atlas · Local review exercise · No repository changes</div>
    </div>
    <dialog class="bb-dialog" aria-labelledby="bb-question">
      <h3 id="bb-question">Approve revision ${number}?</h3>
      <p>${hash} → main · Timeout ${seconds} s</p>
      <p>Approval covers this commit only. The pull request stays open.</p>
      <div class="bb-row"><button data-cancel autofocus>Cancel</button><button class="bb-primary" data-confirm>Confirm approval</button></div>
      ${step===2?'<button data-push>Simulate a new push</button>':''}
    </dialog>
  </div>`
}

function bindAtlas(scene,state,draw) {
  const {flow,step} = state
  const root = scene.querySelector('.bb-review')
  const dialog = root.querySelector('dialog')
  function refresh(selector) {
    draw()
    scene.querySelector(selector).focus()
  }
  function advance() {
    state.step++
    flow.history = false
    flow.thread = false
    flow.approval = null
    refresh('.bb-code')
  }
  root.onclick = event => {
    const button = event.target.closest('button')
    if (!button || button.hasAttribute('data-view')) return
    event.stopPropagation()
    const action = button.dataset
    if ('alternate' in action) {
      state.alternate = !state.alternate
      refresh('[data-alternate]')
    } else if ('thread' in action) {
      flow.thread = !flow.thread
      refresh('[data-thread]')
    } else if ('history' in action) {
      flow.history = !flow.history
      refresh('[data-history]')
    } else if ('load' in action) advance()
    else if ('request' in action) {
      flow.requested = flow.thread = true
      refresh('[data-load]')
    } else if ('withdraw' in action) {
      flow.approval = null
      refresh('[data-approve]')
    } else if ('approve' in action) dialog.showModal()
    else if ('cancel' in action) dialog.close()
    else if ('push' in action) {
      dialog.close()
      flow.stale = true
      advance()
    } else if ('confirm' in action && dialog.open && state.step === step && !flow.history && step >= 2) {
      dialog.close()
      flow.approval = atlasRevisions[step].hash
      flow.stale = false
      refresh('.bb-result')
    }
  }
  root.onkeydown = event => {
    if (event.key !== 'Escape' || dialog.open || event.isComposing) return
    const close = flow.thread ? '[data-thread]' : flow.history ? '[data-history]' :
      state.ux && state.alternate ? '[data-alternate]' : null
    if (close) {
      event.preventDefault()
      root.querySelector(close).click()
    }
  }
}

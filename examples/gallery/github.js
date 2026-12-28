// The issue and its embedded reproduction use fictional records.
const issueTasks = [
  {id:41,title:'Restore saved search',done:false},
  {id:42,title:'Announce result count',done:true},
  {id:43,title:'Keep keyboard focus',done:false},
]
function issueThread(state,labels) {
  const {step,ux,flow,alternate} = state
  const linked = ux && alternate
  const open = !!step || linked
  const tasks = issueTasks.filter(task=>!flow.filtered||!task.done)
  const jump = ux ? `<button data-alternate>${linked?labels.undo:labels.action}</button>` : ''
  const avatar = (letter,color)=>`<b class="gi-avatar" data-color="${color}" aria-hidden="true">${letter}</b>`
  const consoleView = `<div class="gi-demo">
    <div class="gi-filter">
      <label><input type="checkbox" ${flow.filtered?'checked':''}>Open tasks only</label>
      <span>${tasks.length} results</span>
    </div>
    ${tasks.map(row=>`<button data-task="${row.id}"><span>#${row.id}</span>${row.title}<small>${row.done?'Closed':'Open'}</small></button>`).join('')}
    <p role="status">${flow.last && tasks.some(t=>t.id===flow.last)?'Returned to #'+flow.last+' · Result '+(tasks.findIndex(t=>t.id===flow.last)+1):
      'Filter the list, open the second result, then close its details.'}</p>
    <dialog aria-labelledby="gi-task-name"><h4 id="gi-task-name"></h4><p></p><form method="dialog"><button autofocus>Close details</button></form></dialog>
  </div>`
  return `<div class="work gi-thread">
    <div class="brandbar">
      <strong><svg aria-hidden="true" width="29" height="29" viewBox="0 0 30 30" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="15" cy="15" r="13"/><circle cx="15" cy="15" r="4" fill="currentColor" stroke="none"/></svg>GitHub</strong>
      <span>Atlas / Issues</span><button data-view="info">Issue details</button>
    </div>
    <div class="gi-frame">
      <div class="gi-intro">
        <div class="gi-label">Atlas / Task list <span>Issue #62</span></div>
        <h2>Keep focus after closing a task</h2>
        <div class="gi-meta"><strong>✓ Resolved</strong><span>Mira opened this issue · Keyboard navigation</span></div>
      </div>
      ${ux?`<div class="gi-links decision-note">
        <div><strong>Shared references</strong><span>Follow a reply in the resolved discussion.</span></div>
        <div class="gi-actions">${!linked?jump:'<span>Viewing Jo’s reply</span>'}<button class="gi-text" data-missing>Open comment 19</button></div>
      </div>`:''}
      <div class="gi-line">
        <section class="gi-comment gi-parent" aria-label="Mira’s question">
          ${avatar('M','mint')}
          <div class="gi-by"><strong>Mira</strong> Maintainer <span>Comment 16</span></div>
          <h3>Can we keep focus on the same row?</h3>
          <p>After filtering for open tasks, I open the second result. When I close it, the keyboard jumps back to the search field.</p>
          ${ux&&flow.missing?`<div class="gi-removed" role="status">Comment 19 was removed. This is its parent question.<button data-dismiss>Dismiss notice</button></div>`:''}
          <div class="gi-actions"><button class="gi-primary" data-thread aria-expanded="${open}">${open?'Collapse resolved thread':'Reveal 2 replies'}</button></div>
        </section>
        ${open?`<section class="gi-comment gi-reply" aria-label="Eli’s change">
          ${avatar('E','sky')}
          <div class="gi-by"><strong>Eli</strong> Contributor <span>Comment 17</span></div>
          <p>I stored the task ID before opening details. On close I find that record in the filtered list and focus its button.</p>
          <code>restoreFocus(task.id)</code>
        </section>
        <section class="gi-comment gi-reply gi-jo" aria-label="Jo’s verification" data-linked="${linked}">
          ${avatar('J','lilac')}
          <div class="gi-by"><strong>Jo</strong> Reviewer <span>${linked?'Linked reply · ':''}Comment 18</span></div>
          <p>Verified with a keyboard. Task #43 is third in the full list and second after filtering. Escape brought me back to #43.</p>
          ${linked?'<div class="gi-context">Mira asked about focus loss. Eli restored focus by task ID.</div>':''}
          <div class="gi-actions"><button data-demo aria-expanded="${!!flow.demo}">${flow.demo?'Hide reproduction':'Try the reproduction'}</button>${linked?jump:''}</div>
          ${flow.demo?consoleView:''}
        </section>`:''}
        <section class="gi-comment gi-next" aria-label="Narrow layouts">
          ${avatar('S','sand')}
          <div class="gi-by"><strong>Sam</strong> Designer <span>Comment 20</span></div>
          <h3>What about narrow layouts?</h3>
          <p>Can we keep the task title readable at phone width?</p>
          <button data-other aria-expanded="${!!flow.other}">${flow.other?'Hide layout reply':'Reveal layout reply'}</button>
          ${flow.other?'<p class="gi-context"><strong>Eli · Comment 21</strong> The title wraps above the status on a narrow row. The task ID stays visible.</p>':''}
        </section>
      </div>
    </div>
  </div>`
}

function bindIssue(scene,state,draw) {
  const {flow} = state
  const root = scene.querySelector('.gi-thread')
  const get = selector=>root.querySelector(selector)
  const filter = get('.gi-filter input')
  function show(selector) {
    draw()
    scene.querySelector(selector).focus()
  }
  function visit(id) {
    state.alternate = id===18
    flow.missing = id===19
    state.onLink?.(id)
  }
  if (filter) {
    filter.onchange = () => {
      flow.filtered = filter.checked
      flow.last = null
      show('.gi-filter input')
    }
    const dialog = get('dialog')
    // Native focus restoration can precede the asynchronous close event.
    // Publish the result and focus the current record in the same turn.
    function finish(event) {
      event.preventDefault()
      dialog.close()
      show('[data-task="'+flow.last+'"]')
    }
    dialog.oncancel = finish
    dialog.querySelector('form').onsubmit = finish
  }
  root.onclick = event => {
    const button = event.target.closest('button')
    if (!button || button.hasAttribute('data-view')) return
    event.stopPropagation()
    const d = button.dataset
    if ('thread' in d) {
      state.step = state.step||state.alternate?0:1
      visit(null)
      show('[data-thread]')
    } else if ('alternate' in d) {
      visit(state.alternate?null:18)
      show('[data-alternate]')
    } else if ('missing' in d || 'dismiss' in d) {
      visit('missing' in d?19:null)
      show(flow.missing?'[data-dismiss]':'[data-missing]')
    } else if ('other' in d) {
      flow.other = !flow.other
      show('[data-other]')
    } else if ('demo' in d) {
      flow.demo = !flow.demo
      show('[data-demo]')
    } else if ('task' in d) {
      const task = issueTasks.find(row=>row.id===Number(d.task))
      flow.last = task.id
      const dialog = get('dialog')
      dialog.querySelector('h4').textContent = task.title
      dialog.querySelector('p').textContent = 'Task #'+task.id+' · '+(task.done?'Closed':'Open')
      dialog.showModal()
    }
  }
  root.onkeydown = event => {
    if (event.key!=='Escape' || event.isComposing || get('dialog[open]')) return
    const closer = get('[data-dismiss]') || get('[data-demo][aria-expanded=true]') ||
      (state.ux && state.alternate && get('[data-alternate]'))
    if (closer) {
      event.preventDefault()
      closer.click()
    }
  }
}

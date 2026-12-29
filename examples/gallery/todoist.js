// This exercise always starts on Monday, May 3, 2027.
function captureDates(title) {
  const days = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday']
  return days.filter(day=>new RegExp('\\b'+day+'\\b','i').test(title))
    .map(day=>day+' · May '+(days.indexOf(day)+3))
}
function taskDate(state) {
  const f = state.flow
  const dates = captureDates(f.title)
  const chosen = dates.includes(f.pick)?f.pick:dates.length===1?dates[0]:null
  return {dates,chosen,due:state.step?null:chosen}
}
function captureChoices(state) {
  const {dates,chosen,due} = taskDate(state)
  const prompt = dates.length>1&&!chosen?'Several weekdays found. Choose one or save without a date.':'No due date'
  const preview = state.ux&&state.alternate
  const label = due ? due+(state.flow.pick?' · Selected':' · Suggested') : prompt
  return `${preview&&!(dates.length>1&&!chosen)?'':'<div role="status">'+label+'</div>'}
    ${dates.length>1?`<div class="td-days" role="group" aria-label="Choose a due date">
      ${dates.map((day,i)=>`<button data-day="${i}" aria-pressed="${day===due}">${day}</button>`).join('')}
    </div>`:''}
    ${chosen?`<button data-date>${state.step?'Restore suggestion':'Remove date'}</button>`:''}
    ${state.ux&&!preview?`<small>${due?'A reminder will be attached to this task.':'No reminder will be set. Your title stays intact.'}</small>`:''}`
}

function quickTask(state,labels) {
  const {flow:f,ux} = state
  f.title ??= 'Write the Friday update'
  f.tasks ??= []
  const safe = text=>text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
  const preview = ux&&state.alternate
  const {due} = taskDate(state)
  const blank = !f.title.trim()
  return `<section class="work td-capture">
    <div class="brandbar"><strong>todoist</strong><button data-view="info">Task details</button></div>
    <div class="td-inner">
      <div class="td-top"><span>Personal / Studio updates</span><h2>Quick capture</h2></div>
      <div class="td-space">
        <section class="td-editor">
          ${preview?`<div class="td-proof" role="status">
            <h3>Task preview</h3><p>${safe(f.title)}</p>
            <b>${due?'Due · '+due:'No due date'}</b>
            <small>Studio updates · ${due?'Reminder on':'Reminder off'}</small>
          </div>`:`<label for="td-title">Task title</label>
          <textarea id="td-title" rows="3" placeholder="What needs doing?" aria-describedby="td-hint"></textarea>
          <small id="td-hint">${blank?'Enter a title to add a task.':'English weekdays · May 3–9, 2027'}</small>`}
          <div class="td-choice">${captureChoices(state)}</div>
          <div class="td-actions">
            ${ux?`<div class="decision-note"><button data-alternate aria-expanded="${!!preview}" ${blank?'disabled':''}>${preview?labels.undo:labels.action}</button></div>`:''}
            <button class="td-add" data-add ${blank?'disabled':''}>Add task</button>
          </div>
        </section>
        <section class="td-notebook">
          <div class="td-tag">Studio updates</div>
          <h3>My tasks · ${f.tasks.length}</h3>
          ${f.tasks.length?`<ol>${f.tasks.map((task,i)=>`<li>
            <label><input type="checkbox" data-task="${i}" ${task.done?'checked':''}><span>${safe(task.title)}</span></label>
            <small>${task.done?'Completed':task.due?task.due+' · Reminder on':'No due date · Reminder off'}</small>
          </li>`).join('')}</ol>`:`<p>New tasks will appear here.</p>`}
          ${f.tasks.length?`<button data-undo ${f.title?'disabled':''}>Undo last add</button>
          <small>${f.title?'Finish or clear the draft to undo.':'Undo returns the last title to the editor.'}</small>`:''}
        </section>
      </div>
      <div class="td-bottom"><span>Local example · Reminders are simulated</span><button data-start>Reset example</button></div>
    </div>
  </section>`
}

function bindQuickTask(scene,state,draw,updateHint) {
  const root = scene.querySelector('.td-capture')
  const f = state.flow
  const field = root.querySelector('textarea')
  function render(selector) {
    draw()
    const target = scene.querySelector(selector)
    target.focus({preventScroll:true})
    target.scrollIntoView({block:'nearest'})
  }
  if (field) {
    field.value = f.title
    field.oninput = event=>{
      event.stopPropagation()
      const before = taskDate(state).chosen
      f.title = field.value
      state.alternate = false
      if (!captureDates(f.title).includes(before)) {
        state.step = 0
        f.pick = null
      }
      const blank = !f.title.trim()
      root.querySelector('#td-hint').textContent = blank?'Enter a title to add a task.':'English weekdays · May 3–9, 2027'
      root.querySelectorAll('[data-add],[data-alternate]').forEach(button=>button.disabled=blank)
      root.querySelector('.td-choice').innerHTML = captureChoices(state)
      const undo = root.querySelector('[data-undo]')
      if (undo) {
        undo.disabled = !!f.title
        undo.nextElementSibling.textContent = f.title?'Finish or clear the draft to undo.':'Undo returns the last title to the editor.'
      }
      updateHint?.()
    }
  }
  root.onkeydown = event=>{
    if (event.isComposing||event.keyCode===229) return
    if (event.key==='Escape'&&state.ux&&state.alternate) {
      event.preventDefault()
      root.querySelector('[data-alternate]').click()
    }
    if (event.key==='Enter'&&!event.shiftKey&&event.target===field&&!event.repeat) {
      event.preventDefault()
      root.querySelector('[data-add]').click()
    }
  }
  root.onchange = event=>{
    const box = event.target.closest('[data-task]')
    if (!box) return
    f.tasks[box.dataset.task].done = box.checked
    render('[data-task="'+box.dataset.task+'"]')
  }
  root.onclick = event=>{
    const btn = event.target.closest('button')
    if (!btn||btn.hasAttribute('data-view')) return
    event.stopPropagation()
    const d = btn.dataset
    if ('alternate' in d) {
      state.alternate = !state.alternate
      return render(state.alternate?'[data-alternate]':'textarea')
    }
    if ('date' in d) {
      state.step = 1-state.step
      return render('[data-date]')
    }
    if ('day' in d) {
      f.pick = captureDates(f.title)[d.day]
      state.step = 0
      return render('[data-day="'+d.day+'"]')
    }
    if ('add' in d&&f.title.trim()) {
      f.tasks.unshift({title:f.title,due:taskDate(state).due,pick:f.pick,removed:state.step})
      f.title = ''
      f.pick = null
      state.step = 0
    } else if ('undo' in d&&!f.title&&f.tasks.length) {
      const task = f.tasks.shift()
      f.title = task.title
      f.pick = task.pick
      state.step = task.removed
    } else if ('start' in d) {
      state.flow = {}
      state.step = 0
    } else return
    state.alternate = false
    render('textarea')
  }
}

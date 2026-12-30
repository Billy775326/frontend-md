const touringWheels = [18,20]
const rimSize = (inches,metric)=>metric?(inches*254/10)+' mm':inches+' in'

function touringTrims(state,labels) {
  return `<section class="work touring-trims">
    <div class="brandbar"><strong>BMW</strong><button data-view="info">Vehicle guide</button></div>
    <div class="touring-cover">
      <div><span>Electric touring</span><h2>Compare trims</h2></div>
      <div class="touring-photo" role="img" aria-label="Silver Core and blue Sport electric tourers"></div>
    </div>
    <div class="touring-sheet">
      <div class="touring-filters">
        <div role="group" aria-label="Electric drive">
          <strong>Powertrain</strong><button data-motors="1">Single motor</button><button data-motors="2">Dual motor</button>
        </div>
        <div role="group" aria-label="Equipment group">
          <strong>Equipment</strong><button data-area="all">All</button><button data-area="cabin">Cabin</button><button data-area="road">Driving</button>
        </div>
      </div>
      <div class="touring-tools"><button data-diff></button>
        ${state.ux?`<button data-alternate data-metric="${labels.action}" data-inch="${labels.undo}"></button>`:''}
        <div role="status"></div>
      </div>
      <div class="touring-scroll" tabindex="0" role="region" aria-label="Trim comparison">
        <table><thead><tr><th scope="col">Feature</th><th scope="col">Core</th><th scope="col">Sport</th></tr></thead><tbody></tbody></table>
      </div>
      ${state.ux?`<div class="decision-note"></div>`:''}
      <button data-rims aria-haspopup="dialog">Inspect wheels</button>
    </div>
    <dialog aria-labelledby="touring-title">
      <h3 id="touring-title">Wheel diameter</h3>
      <div class="touring-rims">${touringWheels.map((size,i)=>`<div>
        <strong>${i?'Sport':'Core'}</strong>
        <svg aria-hidden="true" viewBox="-110 -110 220 220">
          <circle r="104" fill="#262626"/>
          <g transform="scale(${size/20})" fill="#eee" stroke="#999">
            <circle r="87" stroke-width="4"/>
            ${Array.from({length:i?10:5},(_,j)=>`<path transform="rotate(${j*(i?36:72)})" d="M-6 -14L-12 -80H12L6 -14Z" fill="#3c3c3c"/>`).join('')}
            <circle r="14" fill="#777"/>
            <path stroke="#1c69d4" stroke-width="5" d="M-87 0H87M-87 -10v20M87 -10v20"/>
          </g>
        </svg>
        <span></span>
      </div>`).join('')}</div>
      <p>The blue line measures the rim, excluding the tyre.</p>
      <button data-close autofocus>Close wheel view</button>
    </dialog>
  </section>`
}

function bindTouringTrims(scene,state) {
  const root = scene.querySelector('.touring-trims')
  const find = css=>root.querySelector(css)
  const f = state.flow
  f.motors ??= '1'
  f.area ??= 'all'
  const dialog = find('dialog')
  const unit = find('[data-alternate]')
  const filter = find('[data-diff]')
  const scroll = find('.touring-scroll')
  function update() {
    const twin = f.motors==='2'
    const metric = state.ux && state.alternate
    const common = (area,label,value)=>({area,label,values:[value,value]})
    const rows = [
      common('road','Drive',twin?'All-wheel':'Rear-wheel'),
      {area:'road',label:'Wheels',values:touringWheels},
      common('road','Motors',f.motors),
      common('road','Charging','AC / DC'),
      common('cabin','Seats','5'),
      common('cabin','Seat rows','2'),
      common('cabin','Climate','Dual zone'),
      common('cabin','Seat trim','Textile'),
    ]
    const visible = rows.filter(row=>(f.area==='all'||row.area===f.area) && (!state.step||row.values[0]!==row.values[1]))
    root.querySelectorAll('[data-motors]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.motors===f.motors))
    root.querySelectorAll('[data-area]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.area===f.area))
    filter.textContent = state.step?'Show all equipment':'Differences only'
    filter.setAttribute('aria-pressed',Boolean(state.step))
    if (unit) {
      unit.textContent = metric?unit.dataset.inch:unit.dataset.metric
      unit.setAttribute('aria-pressed',metric)
      const note = find('.decision-note')
      note.textContent = f.area==='cabin'?'Both trims have the same cabin equipment.':
        'Sport rims are '+rimSize(touringWheels[1]-touringWheels[0],metric)+' larger in diameter. Both trims use the selected '+(twin?'dual':'single')+' motor setup.'
    }
    find('[role=status]').textContent = state.step?(visible.length?'1 difference':'No differences in this group'):visible.length+' features'
    find('tbody').innerHTML = visible.length?visible.map(row=>
      `<tr><th scope="row">${row.label}</th>${row.values.map(n=>
        `<td>${row.values===touringWheels?rimSize(n,metric):n}</td>`).join('')}</tr>`).join(''):
      '<tr><td colspan="3">Select Show all equipment to inspect the shared features.</td></tr>'
    const sizes = root.querySelectorAll('.touring-rims span')
    sizes.forEach((el,i)=>el.textContent = rimSize(touringWheels[i],metric))
    find('[data-rims]').hidden = f.area==='cabin'
    if (unit) unit.hidden = f.area==='cabin'
  }
  update()
  scroll.onscroll = ()=>f.offset = scroll.scrollTop
  scroll.scrollTop = f.offset || 0
  root.onclick = e=>{
    const button = e.target.closest('button')
    if (!button || button.hasAttribute('data-view')) return
    e.stopPropagation()
    const d = button.dataset
    if ('rims' in d) {
      dialog.onclose = ()=>button.focus()
      return dialog.showModal()
    }
    if ('close' in d) return dialog.close()
    if (button===unit) state.alternate = !state.alternate
    else if (button===filter) state.step = 1-state.step
    else if (d.motors) f.motors = d.motors
    else if (d.area) f.area = d.area
    if (button===filter || d.area) scroll.scrollTop = 0
    update()
    button.focus()
  }
}

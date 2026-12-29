const watchSamples = {
  ALP:[1220,1231,1225,1236,1230,1234,1240,1237,1245,1248,1240,1251,1248,1262,1256,1265],
  BRK:[4260,4241,4253,4244,4230,4238,4220,4236,4248,4235,4220,4217,4210,4196,4201,4215],
}
const watchTime = index=>new Date(Date.UTC(2026,0,1,9,55+index)).toISOString().slice(11,16)

function quoteTrace(values,now,selected) {
  const low = Math.min(...values.filter(Number.isFinite))
  const high = Math.max(...values.filter(Number.isFinite))
  const x = i=>18+604*i/now
  const y = v=>148-116*(v-low)/(high-low)
  const points = values.map((value,i)=>{
    if (value===null) return `<path d="M${x(i)} 18V160" stroke="#929aa5" stroke-dasharray="4 6"/>`
    const prev = values[i-1]
    const line = prev==null?'':`<path d="M${x(i-1)} ${y(prev)}L${x(i)} ${y(value)}" fill="none" stroke="#fcd535" stroke-width="3"/>`
    return line+`<circle cx="${x(i)}" cy="${y(value)}" r="${selected===i?7:4}" fill="${selected===i?'white':'#fcd535'}"/>`
  })
  return `<svg viewBox="0 0 640 180" role="img" aria-label="Observed quotes in USD. Missing minutes have no connecting line.">
    <g stroke="#363d47">${[32,90,148].map(v=>`<path d="M0 ${v}H640"/>`).join('')}</g>
    ${points.join('')}
  </svg>`
}

function marketWatch(state,labels) {
  const {flow:f,ux,alternate} = state
  f.selected ??= 'ALP'
  f.now ??= 6
  f.series ??= Object.fromEntries(Object.entries(watchSamples).map(([id,prices])=>[id,prices.slice(0,7)]))
  const watched = f.selected
  const last = id=>f.series[id].findLastIndex(Number.isFinite)
  const price = (id,i=last(id))=>(f.series[id][i]/100).toFixed(2)
  const ids = f.order??Object.keys(f.series)
  const row = id=>{
    const index = last(id)
    const data = f.series[id]
    const diff = data[index]-data[0]
    return `<div class="bn-row" role="row" data-symbol="${id}">
      <div role="cell"><button data-watch="${id}" aria-pressed="${id===watched}">${id} / USD</button></div>
      <div role="cell">${price(id)}</div>
      <div role="cell" class="${diff>0?'bn-up':diff<0?'bn-down':''}">${diff>0?'+':''}${(diff/100).toFixed(2)}</div>
      <div role="cell">${watchTime(index)}</div>
      <div role="cell" class="${index<f.now?'bn-late':''}">${index<f.now?'Delayed':'Current'}</div>
    </div>`
  }
  const series = f.series[watched]
  const active = f.inspect??last(watched)
  const gaps = series.slice(0,last(watched)).filter(value=>value===null).length
  const difference = Math.abs(last('ALP')-last('BRK'))
  const timing = difference?f.paused+' trails '+(f.paused==='ALP'?'BRK':'ALP')+' by '+difference+(difference===1?' minute':' minutes'):
    'Quotes aligned · '+watchTime(f.now)+' UTC'
  const end = f.now===watchSamples.ALP.length-1
  return `<section class="work bn-market">
    <div class="brandbar"><strong>BINANCE</strong><span>Markets / Watchlist</span><button data-view="info">Feed settings</button></div>
    <div class="bn-wrap">
      <div class="bn-flex"><h2>Market watch</h2><span>Fictional instruments · Simulation</span></div>
      <div class="bn-split">
        <section class="bn-chart">
          <div class="bn-flex"><h3>${watched} / USD</h3><span>${watchTime(last(watched))} UTC · ${watched===f.paused?'Delayed':'Current'}</span></div>
          <strong class="bn-value">${price(watched)} <span>USD</span></strong>
          ${quoteTrace(series,f.now,active)}
          <div class="bn-flex"><span>09:55</span><span>${watchTime(f.now)} UTC</span></div>
          ${ux?`<div class="bn-history">
            <span data-readout>${watchTime(active)} UTC · ${price(watched,active)} USD</span>
            <div class="bn-actions"><button data-prev ${active===0?'disabled':''}>Previous quote</button>
              <button data-latest ${active===last(watched)?'disabled':''}>Latest quote</button></div>
          </div>`:''}
          ${gaps?`<p class="bn-gap">${gaps} missing ${gaps===1?'minute':'minutes'} · No quotes recorded in the gap.</p>`:''}
        </section>
        <section class="bn-feed">
          <div class="bn-flex"><h3>Replay</h3><strong>${watchTime(f.now)} UTC</strong></div>
          <p>${f.paused?f.paused+' paused · '+(f.paused==='ALP'?'BRK':'ALP')+' continues':end?'End of sample':'Pause '+watched+' to watch the other pair advance.'}</p>
          <div class="bn-buttons">
            <button class="bn-main" data-pause ${end&&!f.paused?'disabled':''}>${f.paused?'Resume feed':'Pause updates'}</button>
            <button data-advance ${end?'disabled':''}>Advance 1 min</button>
            <button data-start>Restart replay</button>
          </div>
        </section>
      </div>
      <div class="bn-flex bn-heading"><h3>Watchlist</h3>
        <span class="bn-legend">Δ from 09:55 UTC in USD</span>
        <button data-sort>${f.order?'Original order':'Highest quote first'}</button>
      </div>
      <div role="table" aria-label="USD watchlist" class="bn-table">
        <div class="bn-row bn-columns" role="row">${['Pair','Last USD','Δ since 09:55','UTC','Status'].map(name=>`<div role="columnheader">${name}</div>`).join('')}</div>
        ${ids.map(row).join('')}
      </div>
      <div class="decision-note">
        <span role="status">${watched} selected · ${f.message||'Replay starts at 10:01 UTC'}</span>
        ${ux?`<button data-alternate aria-expanded="${alternate}" aria-controls="bn-timing">${alternate?labels.undo:labels.action}</button>`:''}
      </div>
      ${ux?`<div id="bn-timing" ${alternate?'':'hidden'}>
        <strong>${timing}</strong>
        ${ids.map(id=>`<div class="bn-time"><b>${id}</b>
          <div>${f.series[id].map((v,i)=>`<i data-kind="${v!==null?'seen':i>last(id)?'waiting':'gap'}"></i>`).join('')}</div>
          <span>${watchTime(last(id))} UTC</span></div>`).join('')}
        <span>One block per minute · Empty blocks have no quote.</span>
      </div>`:''}
    </div>
  </section>`
}

function bindMarketWatch(scene,state,draw) {
  const {flow:f} = state
  const root = scene.querySelector('.bn-market')
  function render(selector) {
    draw()
    const target = scene.querySelector(selector)
    target.focus({preventScroll:true})
    const rect = target.getBoundingClientRect()
    if (rect.top<96||rect.bottom>innerHeight) target.scrollIntoView({block:'center'})
  }
  function advance() {
    f.now++
    for (const [id,series] of Object.entries(f.series)) {
      series.push(id===f.paused?null:watchSamples[id][f.now])
    }
    f.message = (f.paused?'One quote updated':'Both quotes updated')+' · '+watchTime(f.now)+' UTC'
  }
  root.onclick = event=>{
    const button = event.target.closest('button')
    if (!button||button.hasAttribute('data-view')) return
    event.stopPropagation()
    const d = button.dataset
    if ('start' in d) {
      state.flow = {selected:f.selected,order:f.order}
      state.step = 0
      return render('[data-pause]')
    }
    if ('watch' in d||'sort' in d) {
      if (d.watch) {
        f.selected = d.watch
        delete f.inspect
      } else {
        const latest = id=>f.series[id].findLast(Number.isFinite)
        f.order = f.order?null:Object.keys(f.series).sort((a,b)=>latest(b)-latest(a))
      }
      return render('[data-watch="'+f.selected+'"]')
    }
    if ('alternate' in d) {
      state.alternate = !state.alternate
      return render('[data-alternate]')
    }
    if ('prev' in d||'latest' in d) {
      if ('latest' in d) delete f.inspect
      else {
        const series = f.series[f.selected]
        const current = f.inspect??series.findLastIndex(Number.isFinite)
        f.inspect = series.slice(0,current).findLastIndex(Number.isFinite)
      }
      return render(f.inspect===0?'[data-latest]':'[data-prev]')
    }
    if ('pause' in d) {
      if (f.paused) {
        f.series[f.paused][f.now] = watchSamples[f.paused][f.now]
        f.message = f.paused+' reconnected · '+watchTime(f.now)+' UTC'
        delete f.paused
      } else {
        f.paused = f.selected
        advance()
      }
      state.step = Number(!!f.paused)
    } else if ('advance' in d) advance()
    const end = f.now===watchSamples.ALP.length-1
    render(end&&!f.paused?'[data-start]':end||'pause' in d?'[data-pause]':'[data-advance]')
  }
}

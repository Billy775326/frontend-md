// Every scene owns its states. Only static, trusted scene copy becomes markup.
const demos = new Map()
function demo(id, title, action, outcome, render) {
  if (demos.has(id)) throw Error('Duplicate example ' + id)
  demos.set(id, { title, action, outcome, render })
}
const escapeText = (text) =>
  String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
const block =
  (cls) =>
  (...items) =>
    '<div class="' + cls + '">' + items.filter(item => item !== false).join('') + '</div>'
const stack = block('stack'),
  row = block('row'),
  box = block('box stack'),
  note = block('note stack')
const inset = block('mini stack'),
  quote = block('left stack'),
  lead = block('lead')
const cols = (...items) =>
  '<div class="columns" style="--n:' + items.length + '">' + items.join('') + '</div>'
const label = (text) => '<small>' + text + '</small>'
const heading = (text) => '<h3>' + text + '</h3>'
const tag = (text) => '<span class="pill">' + text + '</span>'
const code = (text) => '<pre>' + escapeText(text) + '</pre>'
const strike = (text) => '<span class="cut">' + text + '</span>'
const field = (key, value) =>
  '<label>' + label(key) + '<input data-field="' + key + '" value="' + escapeText(value) + '"></label>'
function button(text, to = 1, style = 'primary') {
  return '<button type="button" data-to="' + to + '" class="' + style + '">' + text + '</button>'
}
const back = (text, to = 0) => button(text, to, '')
const flip = (s, first, second) => (s ? back(second) : button(first))
function tabs(s, ...names) {
  return row(
    ...names.map(
      (name, i) => '<button data-to="' + i + '" aria-pressed="' + (s === i) + '">' + name + '</button>',
    ),
  )
}
function grid(rows, selected = -1) {
  return (
    '<div role="table">' +
    rows
      .map(
        (cells, i) =>
          '<div role="row" class="line' +
          (i === selected ? ' hot' : '') +
          '" style="--rest:' +
          (cells.length - 1) +
          '">' +
          cells
            .map((value) => '<span role="' + (i ? 'cell' : 'columnheader') + '">' + value + '</span>')
            .join('') +
          '</div>',
      )
      .join('') +
    '</div>'
  )
}
const meter = (n) => '<div class="meter" aria-hidden="true"><i style="width:' + n + '%"></i></div>'
const stat = (title, value, percent) => stack(label(title), heading(value), meter(percent))
function wave(seed, completed) {
  return (
    '<div class="wave" aria-hidden="true">' +
    Array.from(
      { length: 62 },
      (_, i) =>
        '<i style="height:' +
        (12 + 74 * Math.abs(Math.sin(i / 8 + seed) * Math.cos(i * seed))) +
        '%;opacity:' +
        (i < completed * 0.62 ? 1 : 0.28) +
        '"></i>',
    ).join('') +
    '</div>'
  )
}
const palettes = [
  ['#ffba78', '#af3a51'],
  ['#7db3ef', '#293778'],
  ['#83cfc1', '#175856'],
  ['#ef99ce', '#7346ac'],
  ['#68728a', '#131927'],
  ['#fee791', '#e96528'],
]
function art(title, tone = 0, type = 'ridge') {
  const [sky, sea] = palettes[tone]
  const paths = {
    ridge:
      '<circle cx="330" cy="83" r="47" fill="#fff3ca"/><path d="M0 170 100 75 203 146 280 110 480 195V260H0" fill="#fff" opacity=".35"/><path d="M0 230 77 181 148 208 335 126 480 191V260H0" fill="#152844" opacity=".53"/><path d="M0 229 205 178 360 225 480 204V260H0" fill="#132040" opacity=".75"/>',
    rings: Array.from(
      { length: 14 },
      (_, i) =>
        '<ellipse cx="240" cy="126" rx="125" ry="57" fill="none" stroke="white" stroke-width="2" transform="rotate(' +
        (i * 9 + tone * 15) +
        ' 240 126)"/>',
    ).join(''),
    car:
      '<ellipse cx="241" cy="188" rx="195" ry="13" fill="#1116"/><path d="M42 159 55 129 124 117Q214 47 306 99L357 126 427 141 441 161 428 174H51Z" fill="' +
      sky +
      '" stroke="#fff" stroke-width="3"/><path d="M143 116Q210 64 295 101L335 124Z" fill="#172435"/><path d="M240 80 253 122M75 139 388 148" stroke="#fff9" stroke-width="3"/>' +
      [126, 365]
        .map(
          (x) =>
            '<circle cx="' +
            x +
            '" cy="164" r="35" fill="#121721"/><circle cx="' +
            x +
            '" cy="164" r="21" fill="#b8bfcc" stroke="#454e62" stroke-width="7"/>',
        )
        .join(''),
    shoe:
      '<g transform="rotate(-10 240 130)"><path d="M52 145 80 67Q106 134 197 54L275 125Q308 153 389 151L432 179Q302 223 54 175Z" fill="#fff8e8"/><path d="M51 162Q330 213 430 170L436 196Q310 228 47 182Z" fill="#162338"/><path d="m159 96 68-19m-49 39 69-20m-48 39 63-19" stroke="' +
      sea +
      '" stroke-width="10"/></g>',
    device:
      '<g transform="rotate(-12 244 130)"><rect x="136" y="39" width="211" height="162" rx="25" fill="#142234" stroke="#dbe6fc" stroke-width="3"/><rect x="148" y="51" width="187" height="137" rx="17" fill="' +
      sea +
      '"/><circle cx="242" cy="119" r="52" fill="none" stroke="' +
      sky +
      '" stroke-width="13"/><circle cx="273" cy="80" r="9" fill="#fff"/></g>',
    route:
      '<path d="M0 43H480M0 136H480M64 0V260M217 0V260M357 0V260M0 241 440 0" stroke="#fff6" stroke-width="8"/><path d="M64 138H217V43H357V136" fill="none" stroke="#16213a" stroke-width="7"/><circle cx="64" cy="138" r="12" fill="white"/><circle cx="357" cy="136" r="15" fill="' +
      sea +
      '" stroke="white" stroke-width="5"/>',
  }
  return (
    '<div class="art" style="--sky:' +
    sky +
    ';--sea:' +
    sea +
    '">' +
    (type === 'poster'
      ? '<div class="print">' + title + '</div>'
      : '<svg aria-hidden="true" viewBox="0 0 480 260">' +
        paths[type] +
        '</svg><strong>' +
        title +
        '</strong>') +
    '</div>'
  )
}

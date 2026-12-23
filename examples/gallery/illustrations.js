// Original drawings for fictional fixtures. Keep the same object and framing in both modes.
const repeatShapes = (n, draw) => Array.from({ length: n }, (_, i) => draw(i)).join('')
function wheel(x, y, r) {
  return `<g transform="translate(${x} ${y}) scale(${r / 40})">
    <circle r="40" fill="#12151e" stroke="#282b31" stroke-width="3"/>
    <circle r="30" fill="#313742" stroke="#bcc4cb" stroke-width="2"/>
    ${repeatShapes(10, (i) => '<path d="M-4 0L-1-29H4L2-4Z" fill="#ddd" transform="rotate(' + i * 36 + ')"/>')}
    <circle r="7" fill="#181b22" stroke="#888" stroke-width="2"/></g>`
}
function vehicle(type, color) {
  const bodies = {
    touring: [
      'M41 171L56 109L119 86Q216 55 310 101L354 125L421 138L440 164L426 184H58Z',
      'M90 112Q172 53 294 101L331 123Z',
      color,
    ],
    compact: [
      'M57 169L63 102L111 62H272L345 113L418 130L431 178H67Z',
      'M89 108L128 72H266L321 111Z',
      '#ffcb15',
    ],
    wedge: [
      'M24 166L50 130L161 115L257 84L295 85L384 134L453 164L431 181H37Z',
      'M185 116L259 90H291L353 125Z',
      color,
    ],
    coupe: [
      'M35 164Q35 116 132 112Q225 40 319 112Q425 123 443 171L420 184H51Z',
      'M152 111Q218 48 304 115Z',
      '#5391d4',
    ],
    heritage: [
      'M34 147L137 122Q220 48 294 109L323 125L433 138L444 171L38 177Z',
      'M155 120Q222 53 293 118Z',
      '#c52e29',
    ],
  }
  const [body, glass, paint] = bodies[type]
  return `
    <ellipse cx="238" cy="204" rx="216" ry="12" fill="#0006"/>
    <path d="${body}" fill="${paint}" stroke="#ffffffad" stroke-width="2"/>
    <path d="${glass}" fill="#132032" stroke="#fff8"/>
    <path d="M225 76L231 121M60 144L404 136" fill="none" stroke="#fffe" stroke-width="2"/>
    <path d="M166 164H311L307 176H168Z" fill="#0004"/>
    ${type === 'wedge' ? '<path d="M174 170L317 128L299 163Z" fill="#10141f"/>' : ''}
    ${type === 'coupe' ? '<path d="M238 80Q379 108 242 174" stroke="white" stroke-width="5" fill="none"/>' : ''}
    ${wheel(115, 172, 35) + wheel(354, 172, 35)}`
}
function illustration(type, sky, sea) {
  switch (type) {
    case 'alloy':
      return wheel(240, 130, 121)
    case 'compact':
    case 'coupe':
    case 'heritage':
    case 'wedge':
    case 'touring':
      return vehicle(type, sky)
    case 'sector1':
    case 'sector2':
      return `<g fill="none" stroke-width="17" stroke-linejoin="round">
      <path d="M80 145L58 85Q61 42 130 58L236 121L409 61Q458 62 379 187H123Z" stroke="#c9cfdb"/>
      <path d="${type === 'sector2' ? 'M236 121L409 61Q458 62 379 187' : 'M80 145L58 85Q61 42 130 58L236 121'}" stroke="#3ca2ff"/></g>
      <path d="M210 126L222 97M218 129L230 100" stroke="white" stroke-width="5"/>`
    case 'coast':
      return `<path d="M0 70Q140 12 225 82T480 76V260H0" fill="#22728a"/>
      <path d="M0 128L117 116L226 191L366 160L480 206V260H0" fill="#ffe4bb"/>
      <path d="M0 160L117 138L249 220L417 192L480 230V260H0" fill="#2c5748"/>
      <path d="M120 53V116H166Z" fill="white"/><path d="M105 120H174L158 128H109Z" fill="#192740"/>`
    case 'house':
    case 'loft':
    case 'listing':
      return `<circle cx="348" cy="57" r="36" fill="#fff0d6"/>
      <path d="M0 170L120 90L313 160L480 80V260H0" fill="#294845"/>
      <rect x="97" y="109" width="279" height="101" fill="#f5ebdd"/>
      <path d="${type === 'loft' ? 'M78 111V80H395V111Z' : 'M61 113L182 40L398 113Z'}" fill="#242536"/>
      ${repeatShapes(5, (i) => '<rect x="' + (118 + 49 * i) + '" y="127" width="33" height="68" fill="' + (i === 2 ? '#6a4333' : '#254758') + '"/>')}
      <path d="M0 223L480 190V260H0" fill="#122e2c" opacity=".7"/>`
    case 'satellite':
      return `<rect width="480" height="260" fill="#03060e"/>
      ${repeatShapes(50, (i) => '<circle cx="' + ((i * 83) % 480) + '" cy="' + ((i * i * 17) % 220) + '" r=".9" fill="#fff"/>')}
      <circle cx="102" cy="550" r="404" fill="#19315a" stroke="#7dd2ff" stroke-width="5"/>
      <ellipse cx="258" cy="145" rx="215" ry="67" transform="rotate(-24 258 145)" fill="none" stroke="#ddd"/>
      <g transform="translate(307,88) rotate(23)"><rect x="-88" y="-16" width="176" height="32" fill="#3865af" stroke="#ddeaff"/>
      <rect x="-16" y="-24" width="32" height="48" fill="#fbd486"/></g>`
    case 'vinyl':
      return `<circle cx="303" cy="113" r="140" fill="#101010"/>
      ${repeatShapes(14, (i) => '<circle cx="303" cy="113" r="' + (56 + i * 6) + '" fill="none" stroke="#333"/>')}
      <circle cx="303" cy="113" r="47" fill="#ffb097"/><circle cx="303" cy="113" r="8" fill="#202225"/>`
    case 'mobile':
      return `<rect x="164" y="12" width="152" height="233" rx="25" fill="#101a2b" stroke="#ddebf7" stroke-width="3"/>
      <rect x="175" y="30" width="130" height="184" rx="12" fill="#fcfcff"/>
      <path d="M195 67H282M195 90H248M195 166H281" stroke="${sea}" stroke-width="11"/>
      <circle cx="240" cy="228" r="6" fill="#fff"/>`
    case 'notebook':
    case 'desktop':
      return `<rect x="113" y="35" width="254" height="155" rx="5" fill="#dfe2dc" stroke="#323436" stroke-width="6"/>
      <rect x="125" y="46" width="230" height="130" fill="${sea}"/><path d="M125 149L194 92L249 120L355 67V176H125Z" fill="${sky}"/>
      <path d="${type === 'desktop' ? 'M222 190H258V215H302V224H178V215H222Z' : 'M113 193H367L398 218H82Z'}" fill="#e5e6e9"/>`
    case 'docs':
      return `<g stroke="#171f42" stroke-width="3"><path d="M80 55H202Q229 56 240 76Q252 56 278 55H400V203H280Q246 203 240 214Q233 203 206 203H80Z" fill="#fbf8e8"/><path d="M240 76V214"/></g>
      ${repeatShapes(6, (i) => '<path d="M102 ' + (86 + i * 17) + 'h114m47 0h113" stroke="#758295" stroke-width="5"/>')}`
    case 'clip':
      return `<rect x="63" y="39" width="354" height="182" rx="8" fill="#152342" stroke="white" stroke-width="3"/><path d="M210 76L302 127L210 178Z" fill="white"/><path d="M86 198H394" stroke="#617498" stroke-width="6"/><path d="M86 198H173" stroke="#ffc965" stroke-width="6"/>`
    case 'checkout':
      return `<rect x="100" y="25" width="280" height="212" rx="10" fill="#fffbef"/>
      <path d="M128 55H230M128 92H318M128 124H318" stroke="#959ca8" stroke-width="12"/><rect x="126" y="153" width="206" height="29" fill="#fff" stroke="${sea}" stroke-width="4"/>
      <path d="M288 175L317 223L324 202L354 200Z" fill="#192637"/>`
    case 'wallet':
    case 'pass':
      return `<g transform="rotate(-9 240 130)"><rect x="91" y="38" width="298" height="184" rx="18" fill="${type === 'wallet' ? sea : '#443127'}" stroke="#ffffff99" stroke-width="2"/>
      <rect x="124" y="91" width="44" height="34" rx="6" fill="#f7d292"/>
      ${repeatShapes(4, (i) => '<path d="M' + (125 + i * 60) + ' 158h41" stroke="#fffd" stroke-width="6"/>')}
      <path d="M282 41L386 118V55L366 38Z" fill="#fff2"/></g>`
    case 'skyline':
    case 'port':
      return `<circle cx="108" cy="68" r="38" fill="#fff6db"/>
      ${repeatShapes(16, (i) => '<rect x="' + i * 31 + '" y="' + (58 + ((i * 71) % 107)) + '" width="29" height="200" fill="' + (i % 2 ? '#1a3048' : '#2b4860') + '"/>')}
      <path d="M0 185H480V260H0" fill="#10243b"/>${type === 'port' ? '<path d="M204 138H396L368 182H222Z" fill="#faf4da"/><rect x="256" y="113" width="78" height="25" fill="#efe3bf"/>' : ''}`
    case 'river':
      return '<path d="M0 0H480V260H0" fill="#477e68"/><path d="M162 -30Q52 50 235 94T258 292" fill="none" stroke="#d7efe9" stroke-width="68"/><path d="M64 140L370 39M114 210L404 116" stroke="#273d31" stroke-width="8"/>'
    case 'sequence':
      return repeatShapes(
        8,
        (i) =>
          '<circle cx="' +
          (90 + i * 43) +
          '" cy="' +
          (140 + Math.sin(i * 0.8) * 55) +
          '" r="' +
          (10 + i * 4) +
          '" fill="none" stroke="#fff" stroke-width="3" opacity="' +
          (0.25 + i * 0.1) +
          '"/>',
      )
    case 'cover':
      return '<path d="M0 0H480V260H0" fill="#101116"/><path d="M0 215L355 0H480L135 260H0Z" fill="#a1ff8b"/><circle cx="307" cy="120" r="88" fill="#bc83ff"/><path d="M282 0L472 222H272Z" fill="#ff6649"/>'
    default:
      throw Error('Unknown illustration ' + type)
  }
}

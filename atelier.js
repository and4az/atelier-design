/* Atelier design system — vanilla helpers (no dependencies). Icons + the DOM side of the motion system, ported from
   Atelier's src/ui (icons.tsx, motion.ts, Swap, Disclose, Menu, Toast, Shimmer, AgentCards, TabBar). Every time and curve
   is read from the CSS tokens, so reduced motion (tokens = 0) switches all of it off. Rules: DESIGN-SYSTEM.md → Motion.
   A React/Preact app ports these as hooks (Atelier's own are the reference); a plain page uses them as they are. */
const Atelier = (() => {
  // Nucleo UI (licensed: at most 250 icons per project, never in a public repo). name → [grid, shapes]. Filled by build-kit.py.
  const ICONS = {"plus": [18, "<line x1=\"9\" y1=\"3.25\" x2=\"9\" y2=\"14.75\"></line><line x1=\"3.25\" y1=\"9\" x2=\"14.75\" y2=\"9\"></line>"], "tasks": [18, "<path d=\"m15.75,11.25c0,2.2091-1.7909,4-4,4h-5.5c-2.2091,0-4-1.7909-4-4v-3.5c0-2.2091,1.7909-4,4-4h5.5c2.2091,0,4,1.7909,4,4v3.5Z\"></path><path d=\"m15.75,8.25h.75c.2761,0,.5.2239.5.5v1.5c0,.2761-.2239.5-.5.5h-.75\"></path><path d=\"m2.25,8.25h-.75c-.2761,0-.5.2239-.5.5v1.5c0,.2761.2239.5.5.5h.75\"></path><path d=\"m9.75,14h-1.5c-.2761,0-.5.2239-.5.5v.75h2.5v-.75c0-.2761-.2239-.5-.5-.5Z\"></path><line x1=\"9\" y1=\"3.75\" x2=\"9\" y2=\"1.5\"></line><circle cx=\"6.25\" cy=\"10.25\" r=\"1.25\" fill=\"currentColor\" stroke-width=\"0\" stroke=\"none\"></circle><circle cx=\"11.75\" cy=\"10.25\" r=\"1.25\" fill=\"currentColor\" stroke-width=\"0\" stroke=\"none\"></circle>"], "kanban": [18, "<rect x=\"2.75\" y=\"2.75\" width=\"12.5\" height=\"12.5\" rx=\"2\" ry=\"2\"></rect><rect x=\"5.75\" y=\"5.75\" width=\"1.75\" height=\"6.5\" fill=\"currentColor\"></rect><rect x=\"10.5\" y=\"5.75\" width=\"1.75\" height=\"2.5\" fill=\"currentColor\"></rect>"], "folder": [18, "<path d=\"M2.25,8.75V4.75c0-1.105,.895-2,2-2h1.951c.607,0,1.18,.275,1.56,.748l.603,.752h5.386c1.105,0,2,.895,2,2v2.844\"></path><path d=\"M4.25,6.75H13.75c1.105,0,2,.895,2,2v4.5c0,1.105-.895,2-2,2H4.25c-1.105,0-2-.895-2-2v-4.5c0-1.105,.895-2,2-2Z\"></path>"], "chats": [18, "<path d=\"M8.75 6.25H14.25C15.078 6.25 15.75 6.922 15.75 7.75V16.25L13 13.75H8.75C7.922 13.75 7.25 13.078 7.25 12.25V7.75C7.25 6.922 7.922 6.25 8.75 6.25Z\"></path> <path d=\"M11.9726 3.25C11.6262 2.6548 10.9885 2.25 10.25 2.25H4.25C3.1454 2.25 2.25 3.1455 2.25 4.25V13.25L4.25 11.4319\"></path>"], "folder-open": [18, "<path d=\"M2.25,7.75v-3c0-1.105,.895-2,2-2h1.951c.607,0,1.18,.275,1.56,.748l.603,.752h5.386c1.105,0,2,.895,2,2v1.5\"></path><path d=\"M2.702,7.75H15.298c.986,0,1.703,.934,1.449,1.886l-1.101,4.129c-.233,.876-1.026,1.485-1.932,1.485H4.287c-.906,0-1.699-.609-1.932-1.485l-1.101-4.129c-.254-.952,.464-1.886,1.449-1.886Z\"></path>"], "copy": [18, "<path d=\"M2.25 6.75V13.25C2.25 14.355 3.145 15.25 4.25 15.25H11.75\"></path> <path d=\"M7.25 12.25H13.75C14.8546 12.25 15.75 11.355 15.75 10.25V4.75C15.75 3.645 14.8546 2.75 13.75 2.75H7.25C6.1454 2.75 5.25 3.645 5.25 4.75V10.25C5.25 11.355 6.1454 12.25 7.25 12.25Z\"></path>"], "check": [18, "<polyline points=\"2.75 9.25 6.75 14.25 15.25 3.75\"></polyline>"], "enter": [18, "<path d=\"m11.25,4.25h3c.8284,0,1.5.6716,1.5,1.5v4.5c0,.8284-.6716,1.5-1.5,1.5H2.25\"></path><polyline points=\"5.75 15.25 2.25 11.75 5.75 8.25\"></polyline>"], "more-horizontal": [18, "<circle cx=\"9\" cy=\"9\" r=\".5\" fill=\"currentColor\"></circle><circle cx=\"3.25\" cy=\"9\" r=\".5\" fill=\"currentColor\"></circle><circle cx=\"14.75\" cy=\"9\" r=\".5\" fill=\"currentColor\"></circle>"], "memory": [18, "<path d=\"M9 4.5C9 3.257 10.007 2.25 11.25 2.25C12.493 2.25 13.5 3.257 13.5 4.5C13.5 4.593 13.484 4.682 13.473 4.772C14.748 4.886 15.75 5.945 15.75 7.25C15.75 8.27 15.137 9.145 14.261 9.533C14.85 9.881 15.25 10.516 15.25 11.25C15.25 12.278 14.471 13.115 13.473 13.228C13.484 13.318 13.5 13.407 13.5 13.5C13.5 14.743 12.493 15.75 11.25 15.75C10.007 15.75 9 14.743 9 13.5\"></path> <path d=\"M5.49998 9.75H4.74998C4.38898 9.75 4.04499 9.673 3.73499 9.536\"></path> <path d=\"M14.265 9.536C13.955 9.673 13.611 9.75 13.25 9.75H12.5\"></path> <path d=\"M9 4.5C9 3.257 7.993 2.25 6.75 2.25C5.507 2.25 4.5 3.257 4.5 4.5C4.5 4.593 4.51599 4.682 4.52699 4.772C3.25199 4.886 2.25 5.945 2.25 7.25C2.25 8.27 2.863 9.145 3.739 9.533C3.15 9.881 2.75 10.516 2.75 11.25C2.75 12.278 3.52899 13.115 4.52699 13.228C4.51599 13.318 4.5 13.407 4.5 13.5C4.5 14.743 5.507 15.75 6.75 15.75C7.993 15.75 9 14.743 9 13.5\"></path> <path d=\"M9 13.5V4.5\"></path>"], "download": [18, "<path d=\"M15.25,11.75v1.5c0,1.105-.895,2-2,2H4.75c-1.105,0-2-.895-2-2v-1.5\"></path><polyline points=\"5.5 6.75 9 10.25 12.5 6.75\"></polyline><line x1=\"9\" y1=\"10.25\" x2=\"9\" y2=\"2.75\"></line>"], "stop-download": [18, "<path d=\"M10.75,7.75V2.5c0-.69-.564-1.25-1.25-1.25s-1.25,.56-1.25,1.25V7.75\"></path><path d=\"M13.25,7.75V3.75c0-.69-.564-1.25-1.25-1.25s-1.25,.56-1.25,1.25V7.75\"></path><path d=\"M8.25,7.75V3.75c0-.69-.564-1.25-1.25-1.25s-1.25,.56-1.25,1.25v7.465l-1.768-2.252c-.426-.543-1.215-.635-1.755-.211s-.604,1.131-.211,1.755l1.96,3.014c1.107,1.703,3,2.73,5.03,2.73h1.745c2.761,0,5-2.239,5-5V5.25c0-.69-.564-1.25-1.25-1.25s-1.25,.56-1.25,1.25v2.5\"></path>"], "file": [18, "<path d=\"M15.16,6.25h-3.41c-.552,0-1-.448-1-1V1.852\"></path><path d=\"M2.75,14.25V3.75c0-1.105,.895-2,2-2h5.586c.265,0,.52,.105,.707,.293l3.914,3.914c.188,.188,.293,.442,.293,.707v7.586c0,1.105-.895,2-2,2H4.75c-1.105,0-2-.895-2-2Z\"></path>"], "paperclip": [18, "<path d=\"M10.985,5.422l-4.773,4.773c-.586,.586-.586,1.536,0,2.121h0c.586,.586,1.536,.586,2.121,0l4.95-4.95c1.172-1.172,1.172-3.071,0-4.243h0c-1.172-1.172-3.071-1.172-4.243,0l-4.95,4.95c-1.757,1.757-1.757,4.607,0,6.364h0c1.757,1.757,4.607,1.757,6.364,0l4.773-4.773\"></path>"], "edit": [18, "<path d=\"M2.75,15.25s3.599-.568,4.546-1.515c.947-.947,7.327-7.327,7.327-7.327,.837-.837,.837-2.194,0-3.03-.837-.837-2.194-.837-3.03,0,0,0-6.38,6.38-7.327,7.327s-1.515,4.546-1.515,4.546h0Z\"></path>"], "x-lg": [18, "<line x1=\"14\" y1=\"4\" x2=\"4\" y2=\"14\"></line><line x1=\"4\" y1=\"4\" x2=\"14\" y2=\"14\"></line>"], "skill": [18, "<path d=\"M9,15.051c.17,0,.339-.045,.494-.134,.643-.371,1.732-.847,3.141-.845,.899,.001,1.667,.197,2.27,.435,.648,.255,1.344-.24,1.344-.937V4.487c0-.354-.181-.68-.486-.86-.637-.376-1.726-.863-3.14-.863-1.89,0-3.198,.872-3.624,1.182\"></path><path d=\"M9,15.051c-.17,0-.339-.045-.494-.134-.643-.371-1.732-.847-3.141-.845-.899,.001-1.667,.197-2.27,.435-.648,.255-1.344-.237-1.344-.933,0-2.593,0-7.472,0-9.09,0-.354,.181-.676,.486-.856,.637-.376,1.726-.863,3.14-.863,1.89,0,3.198,.872,3.624,1.182h0s0,11.104,0,11.104Z\"></path>"], "warning": [18, "<path d=\"M7.63796 3.48996L2.21295 12.89C1.60795 13.9399 2.36395 15.25 3.57495 15.25H14.425C15.636 15.25 16.392 13.9399 15.787 12.89L10.362 3.48996C9.75696 2.44996 8.24296 2.44996 7.63796 3.48996Z\"></path> <path d=\"M9 6.75V9.75\"></path> <path d=\"M9 13.5C8.448 13.5 8 13.05 8 12.5C8 11.95 8.448 11.5 9 11.5C9.552 11.5 10 11.9501 10 12.5C10 13.0499 9.552 13.5 9 13.5Z\" fill=\"currentColor\" data-stroke=\"none\" stroke=\"none\"></path>"], "stop": [18, "<rect x=\"2\" y=\"2\" width=\"14\" height=\"14\" rx=\"2.75\" ry=\"2.75\" fill=\"currentColor\" stroke=\"none\"></rect>"], "chevron-down": [12, "<polyline points=\"1.75 4.25 6 8.5 10.25 4.25\"></polyline>"], "chevron-right": [12, "<polyline points=\"4.25 10.25 8.5 6 4.25 1.75\"></polyline>"], "chevron-left": [12, "<polyline points=\"7.75 1.75 3.5 6 7.75 10.25\"></polyline>"], "x": [12, "<line x1=\"2.25\" y1=\"9.75\" x2=\"9.75\" y2=\"2.25\"></line><line x1=\"9.75\" y1=\"9.75\" x2=\"2.25\" y2=\"2.25\"></line>"], "play": [18, "<path d=\"M15.1,7.478L5.608,2.222c-.553-.306-1.206-.297-1.749,.023-.538,.317-.859,.877-.859,1.499V14.256c0,.622,.321,1.182,.859,1.499,.279,.164,.586,.247,.895,.247,.293,0,.586-.075,.854-.223l9.491-5.256c.556-.307,.901-.891,.901-1.522s-.345-1.215-.9-1.522Z\" fill=\"currentColor\" stroke=\"none\"></path>"], "pause": [18, "<rect x=\"2\" y=\"2\" width=\"5\" height=\"14\" rx=\"1.75\" ry=\"1.75\" fill=\"currentColor\" stroke=\"none\"></rect><rect x=\"11\" y=\"2\" width=\"5\" height=\"14\" rx=\"1.75\" ry=\"1.75\" fill=\"currentColor\" stroke=\"none\"></rect>"], "volume": [18, "<path d=\"M5,5.75H2.25c-.828,0-1.5,.672-1.5,1.5v3.5c0,.828,.672,1.5,1.5,1.5h2.75l5.48,3.508c.333,.213,.77-.026,.77-.421V2.664c0-.395-.437-.634-.77-.421l-5.48,3.508Z\"></path><path d=\"M13.914,7.586c.781,.781,.781,2.047,0,2.828\"></path><path d=\"M15.859,5.641c1.855,1.855,1.855,4.863,0,6.718\"></path>"], "mute": [18, "<path d=\"M12.75 7.25L16.25 10.75\"></path> <path d=\"M12.25 4.3064V2.6641C12.25 2.2691 11.813 2.0301 11.48 2.243L6 5.75011H3.25C2.422 5.75011 1.75 6.42201 1.75 7.25011V10.7501C1.75 11.5782 2.422 12.2501 3.25 12.2501H6L11.48 15.7582C11.8129 15.9711 12.25 15.7321 12.25 15.3371V13.7023\"></path> <path d=\"M16.25 7.25L12.75 10.75\"></path>"], "full-screen": [18, "<polyline points=\"10.75 2.75 15.25 2.75 15.25 7.25\"></polyline><line x1=\"15.25\" y1=\"2.75\" x2=\"10.75\" y2=\"7.25\"></line><polyline points=\"2.75 10.75 2.75 15.25 7.25 15.25\"></polyline><line x1=\"2.75\" y1=\"15.25\" x2=\"7.25\" y2=\"10.75\"></line>"], "exit-full-screen": [18, "<polyline points=\"15.25 7.25 10.75 7.25 10.75 2.75\"></polyline><line x1=\"10.75\" y1=\"7.25\" x2=\"15.25\" y2=\"2.75\"></line><polyline points=\"7.25 15.25 7.25 10.75 2.75 10.75\"></polyline><line x1=\"7.25\" y1=\"10.75\" x2=\"2.75\" y2=\"15.25\"></line>"]}

  // ---- tokens ----
  const css = () => getComputedStyle(document.documentElement)
  const token = (name) => css().getPropertyValue(name).trim()
  const tokenPx = (name) => parseFloat(token(name)) || 0
  const tokenMs = (name) => {
    const m = /^(-?\d*\.?\d+)(ms|s)$/.exec(token(name))
    const n = m ? parseFloat(m[1]) * (m[2] === 's' ? 1000 : 1) : 0
    return n > 0 ? n : 0
  }
  const motionOK = () => !matchMedia('(prefers-reduced-motion: reduce)').matches && tokenMs('--dur-in') > 0
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
  const soft = () => ({ duration: tokenMs('--dur-in'), easing: token('--ease-soft') })

  // ---- icons ----
  /** One icon as markup: outline, 1.5px stroke, currentColor; 18 grid = .icon, 12 grid = .icon.icon-sm. */
  function icon(name) {
    const [size, body] = ICONS[name]
    return `<svg class="icon${size === 12 ? ' icon-sm' : ''}" data-icon="${name}" viewBox="0 0 ${size} ${size}" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5">${body}</svg>`
  }
  /** Turn every <i data-icon="name"></i> placeholder under `scope` into its icon. */
  function icons(scope = document) {
    for (const el of scope.querySelectorAll('i[data-icon]')) el.outerHTML = icon(el.dataset.icon)
  }
  /** The app mark: a ring + one letter (`letter` = the path of the letter; Atelier's A is the default). `fill` 0–100 turns the ring into a meter. */
  const RING_R = 1220, RING_W = 162, RING_C = 2 * Math.PI * RING_R
  const LETTER_A = 'M1218.21 646.24H1383.79L1786.37 1620.22Q1818.83 1691.65 1853.73 1757.39Q1888.63 1823.13 1938.96 1904.3H1710.07Q1700.33 1852.35 1682.48 1789.86Q1664.62 1727.36 1622.41 1620.22L1301 842.66L979.59 1620.22Q939 1727.36 920.34 1789.86Q901.67 1852.35 891.93 1904.3H663.04Q713.37 1828 746.64 1765.51Q779.92 1703.01 809.14 1636.46Z'
  function logo(fill, letter = LETTER_A) {
    const meter = typeof fill === 'number'
    const ring = meter
      ? `<circle class="logo-track" cx="1301" cy="1301" r="${RING_R}" fill="none" stroke-width="${RING_W}"/><circle class="logo-used" cx="1301" cy="1301" r="${RING_R}" fill="none" stroke="currentColor" stroke-width="${RING_W}" stroke-dasharray="${(Math.max(0, Math.min(100, fill)) / 100) * RING_C} ${RING_C}" transform="rotate(-90 1301 1301)"/>`
      : `<circle cx="1301" cy="1301" r="${RING_R}" fill="none" stroke="currentColor" stroke-width="${RING_W}"/>`
    return `<svg class="logo${meter ? ' meter' : ''}" viewBox="0 0 2602 2602" aria-hidden="true"><path fill="currentColor" d="${letter}"/>${ring}</svg>`
  }
  /** Move a meter logo's ring to `pct` (it eases over --dur-in × 3). */
  function meter(svg, pct) {
    svg.querySelector('.logo-used')?.setAttribute('stroke-dasharray', `${(Math.max(0, Math.min(100, pct)) / 100) * RING_C} ${RING_C}`)
  }

  // ---- working marks ----
  /** The 3×3 status mark. state: working | still (queued) | done (green tick) | error (solid red); tone: 'claude' (orange, working only). */
  function loader(state = 'working', tone) {
    const look = state === 'working' ? (tone ? ` ${tone}` : '') : ` ${state}`
    return `<span class="loader${look}" aria-hidden="true">${'<i></i>'.repeat(9)}</span>`
  }
  const FLOW = ['110001001110', '100111000100', '101100011000']
  /** The tray row's working mark: a 3×6 window with blocks flowing right, one column a step. */
  function flow(tone) {
    const cells = FLOW.map((r) => (r + r).split('').map((c) => `<i${c === '1' ? ' class="on"' : ''}></i>`).join('')).join('')
    return `<span class="flow${tone ? ` ${tone}` : ''}" aria-hidden="true"><span class="flow-track">${cells}</span></span>`
  }
  /** The working label: a light sweeps across `el`'s text (compositor layers only). `on = false` ends it. */
  function shimmer(el, text = el.textContent, on = true) {
    el.querySelector(':scope > .shimmer-fx')?.remove()
    el.classList.toggle('shimmer', on)
    el.textContent = text
    if (el.dataset.shimmerBox) { el.style.removeProperty('display'); delete el.dataset.shimmerBox }
    if (!on) return
    el.insertAdjacentHTML('beforeend', `<span class="shimmer-fx" aria-hidden="true"><span class="shimmer-sweep" data-text="${esc(text)}"></span></span>`)
    // The light's copy of the text is laid out in the label's own box. An inline label (a <span> inside a sentence, next to a
    // counter) has a box as tall as the font, not the line, so the copy sat 1.5px lower than the text and the letters doubled
    // as the light passed. A box of its own puts the copy exactly on the text.
    const box = () => { if (el.isConnected && el.classList.contains('shimmer') && getComputedStyle(el).display === 'inline') { el.style.display = 'inline-block'; el.dataset.shimmerBox = '1' } }
    if (el.isConnected) box(); else requestAnimationFrame(box)
  }

  // ---- disclosure: the one expand / collapse (.disclose > div) ----
  function disclose(body, open) {
    body.classList.toggle('open', open)
    body.inert = !open
    body.classList.add('settling')
    clearTimeout(body._settle)
    body._settle = setTimeout(() => body.classList.remove('settling'), tokenMs('--dur-in'))
  }

  // ---- a label that changes in place (.swap): words swap, a lone count rolls ----
  const splitCount = (t) => { const m = /^(\D*?)(\d+)(\D*)$/s.exec(t); return m ? { head: m[1], n: parseInt(m[2], 10), tail: m[3] } : null }
  function swap(el, text) {
    const prev = el.dataset.text ?? el.textContent
    if (prev === text) return
    el.dataset.text = text
    el.classList.add('swap')
    clearTimeout(el._swap)
    if (!motionOK() || !prev) { el.textContent = text; return }
    const a = splitCount(prev), b = splitCount(text)
    if (a && b && a.head === b.head && a.tail === b.tail) {
      const dir = b.n > a.n ? 'up' : 'down'
      el.innerHTML = `<span>${esc(b.head)}<span class="roll"><span class="roll-out ${dir}" aria-hidden="true">${a.n}</span><span class="roll-in ${dir}">${b.n}</span></span>${esc(b.tail)}</span>`
    } else {
      el.innerHTML = `<span class="swap-out" aria-hidden="true">${esc(prev)}</span><span class="swap-in">${esc(text)}</span>`
    }
    el._swap = setTimeout(() => { el.textContent = text }, tokenMs('--dur-in'))
  }

  // ---- list motion (FLIP) + the one selection highlight ----
  function offsetIn(el, root) {
    let top = 0, left = 0
    for (let n = el; n && n !== root; n = n.offsetParent) {
      top += n.offsetTop
      left += n.offsetLeft
      if (!n.offsetParent) return null
    }
    return { top, left }
  }
  const gliding = new WeakMap()
  /** `el` was `dy` px lower and glides to where it is now; a glide still running is picked up where it is. */
  function glideFrom(el, dy) {
    const running = gliding.get(el)
    let from = dy
    if (running && running.playState === 'running') {
      const t = getComputedStyle(el).transform
      from += t && t !== 'none' ? new DOMMatrixReadOnly(t).m42 : 0
      running.cancel()
    }
    if (Math.abs(from) < 1) return null
    const a = el.animate([{ transform: `translateY(${from}px)` }, { transform: 'none' }], soft())
    gliding.set(el, a)
    return a
  }
  const measure = (root) => {
    const out = new Map()
    for (const el of root.querySelectorAll('[data-flip]')) {
      const at = el.offsetParent && offsetIn(el, root)
      if (at) out.set(el.dataset.flip, { el, ...at, w: el.offsetWidth, h: el.offsetHeight })
    }
    return out
  }
  /**
   * Change a list and let it move: rows ([data-flip="key"]) that changed place glide there, a row that jumps travels over the
   * ones it passes, new rows rise in, removed ones fade where they were. `root` must be positioned. Selection highlights
   * inside it follow. More than 4 rows in or out, or no shared row = another list: cut, no motion.
   */
  function flip(root, mutate) {
    const prev = measure(root)
    mutate()
    const next = measure(root)
    const ok = motionOK() && !document.hidden && prev.size > 0
    const enter = [...next.keys()].filter((k) => !prev.has(k))
    const leave = [...prev.keys()].filter((k) => !next.has(k))
    const shared = [...next.keys()].filter((k) => prev.has(k))
    if (ok && shared.length && enter.length + leave.length <= 4) {
      for (const k of shared) {
        const s = next.get(k), dy = prev.get(k).top - s.top
        const a = glideFrom(s.el, dy)
        if (a && Math.abs(dy) > s.h) {
          s.el.classList.add('flip-raised')
          const lower = () => { if (gliding.get(s.el) === a) { gliding.delete(s.el); s.el.classList.remove('flip-raised') } }
          a.onfinish = lower
          a.oncancel = lower
        }
      }
      for (const k of enter) next.get(k).el.animate([{ opacity: 0, transform: `translateY(${tokenPx('--rise')}px)` }, { opacity: 1, transform: 'none' }], soft())
      for (const k of leave) {
        const old = prev.get(k), ghost = old.el.cloneNode(true)
        ghost.removeAttribute('data-flip')
        ghost.classList.add('flip-ghost')
        ghost.setAttribute('aria-hidden', 'true')
        ghost.inert = true
        Object.assign(ghost.style, { top: `${old.top}px`, left: `${old.left}px`, width: `${old.w}px`, height: `${old.h}px` })
        root.appendChild(ghost)
        ghost.animate([{ opacity: 0 }], { duration: tokenMs('--dur'), easing: token('--ease'), fill: 'forwards' }).onfinish = () => ghost.remove()
      }
    }
    for (const mark of root.querySelectorAll('.sel-hl')) highlight(mark.parentElement)
  }
  /**
   * Put a host's one highlight (.sel-hl, its first child) on its selected row (.row.selected or [aria-current="page"]): it glides
   * there, fades out when nothing in this host is selected, and fades in in place (never slides in) after it was hidden.
   */
  function highlight(host, { cut = false } = {}) {
    const mark = host.querySelector(':scope > .sel-hl')
    if (!mark) return
    const sel = [...host.querySelectorAll('.row.selected:not(.flip-ghost), [aria-current="page"]')].find((e) => e.offsetParent !== null)
    const at = sel && offsetIn(sel, host)
    if (!at) { mark.classList.remove('on'); mark._spot = null; return }
    const first = mark._spot === undefined, hidden = !mark.classList.contains('on')
    mark._spot = at
    const place = () => Object.assign(mark.style, { transform: `translate(${at.left}px, ${at.top}px)`, width: `${sel.offsetWidth}px`, height: `${sel.offsetHeight}px` })
    if (cut || first || hidden || !motionOK()) {
      mark.classList.add(cut || first ? 'cut' : 'place')
      place()
      mark.classList.add('on')
      void mark.offsetWidth
      mark.classList.remove('cut', 'place')
    } else {
      place()
    }
  }
  /** Something just put on the screen (a page you went to, another chat's transcript) fades in. */
  const fadeIn = (el) => (el && motionOK() ? el.animate([{ opacity: 0 }, { opacity: 1 }], soft()) : null)
  /** A block put on the screen after the first paint (a new tile, a note, a thread item): `hidden` comes off, it rises 4px
   *  and fades in (220 soft). Same look as `.item.enter`, for markup that has no `.item`. */
  function rise(el) {
    if (!el) return null
    el.getAnimations().forEach((x) => x.cancel()) // an exit still running is called off
    el.hidden = false
    return motionOK() && !document.hidden
      ? el.animate([{ opacity: 0, transform: `translateY(${tokenPx('--rise')}px)` }, { opacity: 1, transform: 'none' }], soft())
      : null
  }
  /** A block leaving: fades where it is (lift: true → also 4px up, like `rise-out`), 120 ease-out, then it is removed
   *  (keep: true → only hidden). Returns a promise that resolves when it is gone, so a caller can wait for several.
   *  Cancelling it (`rise(el)`, or `el.getAnimations()` → cancel) calls the exit off: the block stays. */
  function exit(el, { lift = false, keep = false } = {}) {
    if (!el) return Promise.resolve()
    let a = null
    const gone = () => { if (keep) { el.hidden = true; a?.cancel() } else el.remove() }
    if (!motionOK() || document.hidden) return Promise.resolve(gone())
    a = el.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: lift ? `translateY(-${tokenPx('--rise')}px)` : 'none' }],
      { duration: tokenMs('--dur'), easing: token('--ease'), fill: 'forwards' })
    return a.finished.then(gone, () => {})
  }

  // ---- menu: hangs from its trigger, grows out of the corner that touches it, stays inside the window ----
  let openMenu = null
  function closeMenu(focusTrigger = false) {
    if (!openMenu) return
    const { trigger, pop, off } = openMenu
    openMenu = null
    off()
    trigger.setAttribute('aria-expanded', 'false')
    pop.classList.add('out')
    pop.inert = true
    setTimeout(() => { if (pop.classList.contains('out')) pop.hidden = true }, tokenMs('--dur'))
    if (focusTrigger) trigger.focus()
  }
  function menu(trigger, pop, { align = 'start', keyboard = false } = {}) {
    if (openMenu?.pop === pop) return closeMenu()
    closeMenu()
    const r = trigger.getBoundingClientRect()
    const gap = tokenPx('--s1'), margin = tokenPx('--s3'), minW = tokenPx('--menu-min-w')
    const rows = pop.querySelectorAll('.menu-item, .menu-heading').length
    const need = Math.min(rows * tokenPx('--control-h') + tokenPx('--s4'), tokenPx('--menu-max-h') || Infinity)
    const down = innerHeight - r.bottom >= need + margin || r.top < need + margin
    const roomStart = innerWidth - r.left - margin, roomEnd = r.right - margin
    let side = align, room = side === 'start' ? roomStart : roomEnd
    const other = side === 'start' ? roomEnd : roomStart
    if (room < minW && other > room) { side = side === 'start' ? 'end' : 'start'; room = other }
    Object.assign(pop.style, {
      top: down ? `${r.bottom + gap}px` : '', bottom: down ? '' : `${innerHeight - r.top + gap}px`,
      left: side === 'start' ? `${Math.max(0, r.left)}px` : '', right: side === 'end' ? `${Math.max(0, innerWidth - r.right)}px` : '',
      maxWidth: `${Math.max(room, 0)}px`, transformOrigin: `${side === 'start' ? 'left' : 'right'} ${down ? 'top' : 'bottom'}`,
    })
    pop.hidden = false
    pop.inert = false
    pop.classList.remove('out')
    pop.tabIndex = -1
    trigger.setAttribute('aria-expanded', 'true')
    const items = () => [...pop.querySelectorAll('[role^=menuitem]')]
    ;(keyboard ? (pop.querySelector('[aria-checked=true]') ?? items()[0]) : pop)?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') { e.stopPropagation(); return closeMenu(true) }
      if (e.key === 'Tab') { e.preventDefault(); return closeMenu(true) }
      if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) return
      e.preventDefault()
      const els = items(), i = els.indexOf(document.activeElement), d = e.key === 'ArrowDown'
      const n = e.key === 'Home' ? 0 : e.key === 'End' ? els.length - 1 : i < 0 ? (d ? 0 : els.length - 1) : d ? i + 1 : i - 1
      els[(n + els.length) % els.length]?.focus()
    }
    const onDown = (e) => { if (!pop.contains(e.target) && !trigger.contains(e.target)) closeMenu() }
    const onPick = (e) => { if (e.target.closest('[role^=menuitem]:not([data-keep])')) closeMenu(true) }
    const dismiss = () => closeMenu()
    document.addEventListener('keydown', onKey, true)
    document.addEventListener('pointerdown', onDown, true)
    pop.addEventListener('click', onPick)
    addEventListener('resize', dismiss)
    openMenu = { trigger, pop, off: () => { document.removeEventListener('keydown', onKey, true); document.removeEventListener('pointerdown', onDown, true); pop.removeEventListener('click', onPick); removeEventListener('resize', dismiss) } }
  }

  // ---- toast: one short line, one at a time, 3 s (a failure 5 s) ----
  let toastTimer = 0
  function toast(text, failed = false) {
    let wrap = document.querySelector('.toast-wrap')
    if (!wrap) {
      wrap = Object.assign(document.createElement('div'), { className: 'toast-wrap' })
      wrap.setAttribute('role', 'status')
      wrap.style.cssText = 'position:fixed;top:auto;bottom:max(var(--s5),env(safe-area-inset-bottom))' // a page without a composer: --s5 above the window's bottom
      document.body.appendChild(wrap)
    }
    clearTimeout(toastTimer)
    wrap.innerHTML = `<div class="toast t-ui">${esc(text)}</div>`
    const el = wrap.firstElementChild
    toastTimer = setTimeout(() => {
      el.classList.add('out')
      setTimeout(() => el.remove(), tokenMs('--dur'))
    }, failed ? 5000 : 3000)
  }

  // ---- small ones ----
  /** Copy: the icon turns into a check that grows in and stays 1.5 s (.copied keeps hover-revealed actions up). */
  async function copy(btn, text) {
    try { await navigator.clipboard.writeText(text) } catch { return toast('Couldn’t copy', true) }
    const label = btn.getAttribute('aria-label')
    btn.classList.add('copied')
    btn.innerHTML = icon('check')
    btn.setAttribute('aria-label', 'Copied')
    clearTimeout(btn._copied)
    btn._copied = setTimeout(() => { btn.classList.remove('copied'); btn.innerHTML = icon('copy'); btn.setAttribute('aria-label', label === 'Copied' ? 'Copy' : label) }, 1500)
  }
  /** Phone tab bar: slide the one pill to tab `i` (.moving only while it travels). */
  function tab(bar, i) {
    const tabs = [...bar.querySelectorAll('.tab')]
    bar.style.setProperty('--tabs', tabs.length)
    if (motionOK()) {
      bar.classList.add('moving')
      clearTimeout(bar._moving)
      bar._moving = setTimeout(() => bar.classList.remove('moving'), tokenMs('--dur-in'))
    }
    bar.style.setProperty('--tab-i', i)
    tabs.forEach((t, n) => (n === i ? t.setAttribute('aria-current', 'page') : t.removeAttribute('aria-current')))
  }
  /** A Segmented row's one pill (.segmented-glide, the row's first child) slides and resizes to `chip` (a .segmented-opt). */
  function chip(row, target, { cut = false } = {}) {
    const pill = row.querySelector('.segmented-glide')
    row.querySelectorAll('.segmented-opt').forEach((c) => (c === target ? c.setAttribute('aria-current', 'true') : c.removeAttribute('aria-current')))
    pill.classList.toggle('cut', cut)
    Object.assign(pill.style, { transform: `translateX(${target.offsetLeft}px)`, width: `${target.offsetWidth}px` })
    if (cut) { void pill.offsetWidth; pill.classList.remove('cut') }
  }
  /** Smooth writing: `text` is written into `el` at an even pace, each new word fading in over --dur-word (.fresh). Returns a stop function. */
  function write(el, text, cps = 40) {
    el.textContent = ''
    if (!motionOK()) { el.textContent = text; return () => {} }
    const words = text.match(/\S+\s*/g) ?? []
    let i = 0, due = performance.now(), frame = 0
    const step = (now) => {
      while (i < words.length && now >= due) {
        const span = Object.assign(document.createElement('span'), { className: 'fresh', textContent: words[i] })
        span.addEventListener('animationend', () => span.replaceWith(span.textContent), { once: true })
        el.appendChild(span)
        due += (words[i++].length / cps) * 1000
      }
      if (i < words.length) frame = requestAnimationFrame(step)
    }
    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }

  // ---- player: the one video / sound player (kit addition, DESIGN-SYSTEM.md → Viewer → Player). No browser controls. ----
  const clock = (s) => {
    s = Math.floor(isFinite(s) && s > 0 ? s : 0)
    const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, r = String(s % 60).padStart(2, '0')
    return h ? `${h}:${String(m).padStart(2, '0')}:${r}` : `${m}:${r}`
  }
  const fullEl = () => document.fullscreenElement ?? document.webkitFullscreenElement
  /** Bars of a sound: `count` heights 0–1 from decoded peaks (max per bucket), or a flat line while there are none. */
  function bars(peaks, count) {
    if (!peaks?.length) return new Array(count).fill(0)
    const out = []
    for (let i = 0; i < count; i++) {
      const a = Math.floor((i * peaks.length) / count), b = Math.max(a + 1, Math.floor(((i + 1) * peaks.length) / count))
      let m = 0
      for (let j = a; j < b; j++) m = Math.max(m, peaks[j])
      out.push(m)
    }
    const top = Math.max(...out) || 1
    return out.map((v) => Math.pow(v / top, 0.8))
  }
  /** Read a sound's loudness (256 peaks) in the browser; null when it cannot (another origin, too big, not decodable). */
  async function peaksOf(src, maxBytes = 16 << 20) {
    const Ctx = window.OfflineAudioContext ?? window.webkitOfflineAudioContext
    if (!Ctx || !src) return null
    const stop = new AbortController()
    try {
      const res = await fetch(src, { signal: stop.signal })
      if (!res.ok || Number(res.headers.get('content-length') || 0) > maxBytes) { stop.abort(); return null }
      const buf = await res.arrayBuffer()
      const audio = await new Ctx(1, 1, 44100).decodeAudioData(buf)
      const data = audio.getChannelData(0), n = 256, step = Math.max(1, Math.floor(data.length / n)), out = []
      for (let i = 0; i < n; i++) {
        let m = 0
        for (let j = i * step, e = Math.min(data.length, j + step); j < e; j += 16) m = Math.max(m, Math.abs(data[j]))
        out.push(m)
      }
      return out
    } catch { return null }
  }
  /**
   * Turn a <video> or <audio> into the kit's player: play/pause, a scrub bar (a waveform for a sound), time / length,
   * mute + volume, full screen (video). Keys inside the player: Space or K play/pause, ← → 5 s, M mute, F full screen.
   * `peaks` (0–1 numbers, or data-peaks="0.2,0.7,…") skips decoding the sound in the browser. Returns { el, media, toggle, destroy }.
   * A media that fails to load is replaced by the viewer's note line ("Couldn’t play this video. Download it to watch.").
   */
  function player(media, { peaks } = {}) {
    if (media._player) return media._player
    const video = media.tagName === 'VIDEO'
    const box = Object.assign(document.createElement('div'), { className: `player ${video ? 'video' : 'audio'}` })
    media.replaceWith(box)
    media.controls = false
    media.removeAttribute('controls')
    if (media.preload !== 'auto') media.preload = 'metadata'
    if (video) media.playsInline = true
    const full = video && (document.fullscreenEnabled || document.webkitFullscreenEnabled || media.webkitEnterFullscreen)
    const slider = (cls, label, track) => `<div class="${cls}" role="slider" tabindex="0" aria-label="${label}" aria-valuemin="0">${track}<span class="player-knob"></span></div>`
    box.innerHTML = (video ? '<div class="player-stage"></div>' : '') +
      '<div class="player-bar">' +
      `<button type="button" class="btn ghost t-ui icon player-play" aria-label="Play">${icon('play')}</button>` +
      slider('player-seek', 'Seek', video
        ? '<span class="player-track"><span class="player-done"></span></span>'
        : '<span class="player-track"><span class="player-wave"></span><span class="player-done"><span class="player-wave"></span></span></span>') +
      '<span class="player-time t-meta" aria-hidden="true"><span>0:00</span> / <span>0:00</span></span>' +
      `<button type="button" class="btn ghost t-ui icon player-mute" aria-label="Mute">${icon('volume')}</button>` +
      slider('player-vol', 'Volume', '<span class="player-track"><span class="player-done"></span></span>') +
      (full ? `<button type="button" class="btn ghost t-ui icon player-full" aria-label="Full screen">${icon('full-screen')}</button>` : '') +
      '</div>'
    ;(video ? box.firstElementChild : box).prepend(media)
    const $ = (s) => box.querySelector(s)
    const play = $('.player-play'), seek = $('.player-seek'), vol = $('.player-vol'), mute = $('.player-mute'), fs = $('.player-full')
    const [now, len] = $('.player-time').children
    const set = (btn, name, label) => { if (btn.getAttribute('aria-label') !== label) { btn.innerHTML = icon(name); btn.setAttribute('aria-label', label) } }
    let frame = 0, dragging = null
    const dur = () => (isFinite(media.duration) ? media.duration : 0)
    const paint = () => {
      const d = dur(), t = Math.min(media.currentTime, d || media.currentTime)
      seek.style.setProperty('--p', `${d ? (t / d) * 100 : 0}%`)
      now.textContent = clock(t)
      len.textContent = clock(d)
      seek.setAttribute('aria-valuemax', String(Math.round(d)))
      seek.setAttribute('aria-valuenow', String(Math.round(t)))
      seek.setAttribute('aria-valuetext', `${clock(t)} of ${clock(d)}`)
    }
    const tick = () => { paint(); frame = media.paused ? 0 : requestAnimationFrame(tick) } // runs only while playing
    const state = () => {
      set(play, media.paused ? 'play' : 'pause', media.paused ? 'Play' : 'Pause')
      if (!media.paused && !frame) frame = requestAnimationFrame(tick)
      paint()
    }
    const sound = () => {
      const v = media.muted ? 0 : media.volume
      set(mute, v === 0 ? 'mute' : 'volume', v === 0 ? 'Unmute' : 'Mute')
      vol.style.setProperty('--p', `${v * 100}%`)
      vol.setAttribute('aria-valuemax', '100')
      vol.setAttribute('aria-valuenow', String(Math.round(v * 100)))
      vol.setAttribute('aria-valuetext', `${Math.round(v * 100)}%`)
    }
    const toggle = () => (media.paused || media.ended ? media.play()?.catch?.(() => {}) : media.pause())
    const to = (t) => { const d = dur(); if (!d) return; media.currentTime = Math.max(0, Math.min(d, t)); paint() }
    const setVol = (v) => { v = Math.max(0, Math.min(1, v)); media.volume = v; media.muted = v === 0; sound() }
    const toggleFull = () => {
      if (!full) return
      if (fullEl()) return (document.exitFullscreen ?? document.webkitExitFullscreen).call(document)
      const go = box.requestFullscreen ?? box.webkitRequestFullscreen
      if (go && (document.fullscreenEnabled || document.webkitFullscreenEnabled)) go.call(box)
      else media.webkitEnterFullscreen?.() // iPhone: only the video itself can go full screen (the system's own player)
    }
    const fullState = () => fs && set(fs, fullEl() === box ? 'exit-full-screen' : 'full-screen', fullEl() === box ? 'Exit full screen' : 'Full screen')
    // waveform: as many 2 px bars as the track holds, redrawn when the row resizes
    let levels = peaks ?? (media.dataset.peaks ? media.dataset.peaks.split(',').map(Number) : null)
    const waves = box.querySelectorAll('.player-wave')
    const drawWave = () => {
      if (!waves.length) return
      const w = waves[0].parentElement.clientWidth, step = tokenPx('--rule') * 2
      const html = bars(levels, Math.max(1, Math.floor((w + step / 2) / step))).map((h) => `<i style="--h:${(h * 100).toFixed(1)}%"></i>`).join('')
      for (const el of waves) el.innerHTML = html
    }
    // a row too narrow for the volume bar drops it (the scrub bar keeps at least 3 × --rail-w); Mute stays
    const fit = () => {
      const volRoom = tokenPx('--rail-w') + tokenPx('--s2') + tokenPx('--s1')
      const room = seek.clientWidth + (box.classList.contains('narrow') ? 0 : volRoom)
      box.classList.toggle('narrow', room - volRoom < tokenPx('--rail-w') * 3)
    }
    const ro = new ResizeObserver(() => { fit(); drawWave() })
    ro.observe($('.player-bar'))
    if (waves.length && !levels) peaksOf(media.currentSrc || media.src).then((p) => { if (p) { levels = p; drawWave() } })
    // pointer: drag anywhere on a slider; keys: the slider pattern
    const drag = (el, apply) => {
      el.addEventListener('pointerdown', (e) => {
        if (e.button) return
        e.preventDefault()
        el.focus({ preventScroll: true })
        el.setPointerCapture(e.pointerId)
        dragging = el
        el.classList.add('dragging')
        const at = (ev) => { const r = el.querySelector('.player-track').getBoundingClientRect(); apply(Math.max(0, Math.min(1, (ev.clientX - r.left) / r.width))) }
        at(e)
        const move = (ev) => at(ev)
        const up = () => { dragging = null; el.classList.remove('dragging'); el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up) }
        el.addEventListener('pointermove', move)
        el.addEventListener('pointerup', up)
        el.addEventListener('pointercancel', up)
      })
    }
    drag(seek, (f) => to(f * dur()))
    drag(vol, (f) => setVol(f))
    const keys = (el, step, page, get, apply, max) => el.addEventListener('keydown', (e) => {
      const d = { ArrowRight: step, ArrowUp: step, ArrowLeft: -step, ArrowDown: -step, PageUp: page, PageDown: -page }[e.key]
      if (d !== undefined) apply(get() + d)
      else if (e.key === 'Home') apply(0)
      else if (e.key === 'End') apply(max())
      else return
      e.preventDefault()
      e.stopPropagation() // ← → here move the playhead, not the viewer to the next file
    })
    keys(seek, 5, 30, () => media.currentTime, to, dur)
    keys(vol, 0.1, 0.25, () => (media.muted ? 0 : media.volume), setVol, () => 1)
    play.addEventListener('click', toggle)
    mute.addEventListener('click', () => { if (media.muted || media.volume === 0) { media.muted = false; if (media.volume === 0) media.volume = 1 } else media.muted = true; sound() })
    fs?.addEventListener('click', toggleFull)
    if (video) { media.addEventListener('click', toggle); media.addEventListener('dblclick', toggleFull) }
    box.addEventListener('keydown', (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.target.closest('input, textarea, select')) return
      const k = e.key.toLowerCase()
      if (k === 'k' || (k === ' ' && !e.target.closest('button'))) toggle()
      else if (k === 'm') mute.click()
      else if (k === 'f' && fs) toggleFull()
      else return
      e.preventDefault()
    })
    for (const ev of ['play', 'pause', 'ended', 'loadedmetadata', 'durationchange', 'seeked']) media.addEventListener(ev, state)
    media.addEventListener('timeupdate', () => { if (media.paused) paint() })
    media.addEventListener('volumechange', sound)
    const onFull = () => fullState()
    document.addEventListener('fullscreenchange', onFull)
    document.addEventListener('webkitfullscreenchange', onFull)
    const fail = () => {
      const note = Object.assign(document.createElement('p'), { className: 'viewer-note t-ui', textContent: video ? 'Couldn’t play this video. Download it to watch.' : 'Couldn’t play this sound. Download it to listen.' })
      destroy()
      box.replaceWith(note)
      note.dispatchEvent(new CustomEvent('playerfail', { bubbles: true, detail: { media } }))
    }
    media.addEventListener('error', fail)
    media.querySelector('source:last-of-type')?.addEventListener('error', fail)
    function destroy() {
      cancelAnimationFrame(frame)
      frame = 0
      ro.disconnect()
      media.pause()
      document.removeEventListener('fullscreenchange', onFull)
      document.removeEventListener('webkitfullscreenchange', onFull)
    }
    state()
    sound()
    if (media.error) queueMicrotask(fail)
    return (media._player = { el: box, media, toggle, destroy })
  }

  /**
   * Wire the declarative parts under `scope` (call again on markup you add later):
   *   <i data-icon="name"></i> → the icon · <span data-loader="working|still|done|error" [data-tone="claude"]></span> → the 3×3 mark ·
   *   <span data-logo></span> → the app mark (data-logo="35" = a meter at 35%) · <span data-shimmer>Label</span> → a working label ·
   *   <button data-copy="text"> → copies, shows a check · a button whose aria-controls names a .disclose toggles it ·
   *   a button with aria-haspopup="menu" opens the .menu that follows it in its .menu-wrap · every .sel-hl is put on its selected row ·
   *   <video data-player> / <audio data-player> → the kit's player (no browser controls).
   */
  let resized = null
  function wire(scope = document) {
    icons(scope)
    for (const el of scope.querySelectorAll('[data-loader]:empty')) el.innerHTML = loader(el.dataset.loader || 'working', el.dataset.tone)
    for (const el of scope.querySelectorAll('[data-logo]:empty')) el.innerHTML = logo(el.dataset.logo ? Number(el.dataset.logo) : undefined)
    for (const el of scope.querySelectorAll('[data-shimmer]:not(.shimmer)')) shimmer(el)
    for (const pop of scope.querySelectorAll('.menu-wrap > .menu')) { pop.hidden = true; pop.setAttribute('role', 'menu') }
    for (const m of scope.querySelectorAll('video[data-player], audio[data-player]')) player(m)
    // A highlight is put in place at once, and again whenever its box changes size (a resized sidebar, rows that grew for touch).
    resized ??= new ResizeObserver((entries) => { for (const e of entries) highlight(e.target, { cut: true }) })
    for (const host of new Set([...scope.querySelectorAll('.sel-hl')].map((m) => m.parentElement))) { highlight(host, { cut: true }); resized.observe(host) }
    if (scope._wired) return
    scope._wired = true
    scope.addEventListener('click', (e) => {
      const cp = e.target.closest('[data-copy]')
      if (cp) copy(cp, cp.dataset.copy)
      const btn = e.target.closest('button, [role=button]')
      if (!btn) return
      const body = btn.getAttribute('aria-controls') && document.getElementById(btn.getAttribute('aria-controls'))
      if (body?.classList.contains('disclose')) {
        const open = btn.getAttribute('aria-expanded') !== 'true'
        btn.setAttribute('aria-expanded', String(open))
        disclose(body, open)
      }
      const pop = btn.getAttribute('aria-haspopup') === 'menu' && btn.closest('.menu-wrap')?.querySelector(':scope > .menu')
      if (pop) menu(btn, pop, { align: btn.dataset.align || 'start', keyboard: e.detail === 0 })
    })
  }

  return { ICONS, token, tokenPx, tokenMs, motionOK, icon, icons, logo, meter, loader, flow, shimmer, disclose, swap, flip, glideFrom, highlight, fadeIn, rise, exit, menu, closeMenu, toast, copy, tab, chip, write, player, wire }
})()

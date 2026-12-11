// 회로 모범답안용 작은 SVG 그리기 도구
// 도형 목록([종류, ...값]) 을 받아 SVG 문자열을 만든다.
const SVG = (() => {
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

  // 여러 줄 글자(\n) 지원
  function txt(x, y, s, anchor = 'middle', cls = '') {
    const lines = String(s).split('\n');
    const top = y - (lines.length - 1) * 7;
    let out = `<text x="${x}" y="${top}" text-anchor="${anchor}" class="${cls}">`;
    lines.forEach((l, i) => { out += `<tspan x="${x}" dy="${i ? 14 : 0}">${esc(l)}</tspan>`; });
    return out + '</text>';
  }

  // 트랜지스터(세로): 위 단자 (x+12, y-26), 아래 단자 (x+12, y+26), 게이트 입력 (x-22, y)
  function mos(x, y, isP, rot) {
    let s = `<path d="M${x} ${y - 14}V${y + 14}M${x - 6} ${y - 10}V${y + 10}` +
      `M${x} ${y - 14}H${x + 12}V${y - 26}M${x} ${y + 14}H${x + 12}V${y + 26}` +
      `M${x - 22} ${y}H${isP ? x - 12 : x - 6}"/>`;
    if (isP) s += `<circle cx="${x - 9}" cy="${y}" r="3"/>`;
    return rot ? `<g transform="rotate(${rot} ${x} ${y})">${s}</g>` : s;
  }

  function gate(type, x, y, h = 30) {
    const r = h / 2, m = y + r;
    if (type === 'and') return `<path d="M${x} ${y}h20a${r} ${r} 0 0 1 0 ${h}h-20z"/>`;
    if (type === 'or') return `<path d="M${x} ${y}q12 ${r} 0 ${h}q${20 + r} 0 ${20 + r} -${r}q-8 -${r} -${20 + r} -${r}z"/>`;
    // not: 입력 (x, m) 출력 (x+30, m)
    return `<path d="M${x} ${y}L${x} ${y + h}L${x + 24} ${m}z"/><circle cx="${x + 27}" cy="${m}" r="3"/>`;
  }

  const draw = {
    b: (x, y, w, h, l = '', fill) => `<rect x="${x}" y="${y}" width="${w}" height="${h}"${fill ? ' class="fill"' : ''}/>` + (l ? txt(x + w / 2, y + h / 2 + 4, l) : ''),
    c: (x, y, r, l = '', fill) => `<circle cx="${x}" cy="${y}" r="${r}"${fill ? ' class="fill"' : ''}/>` + (l ? txt(x, y + 4, l) : ''),
    t: (x, y, s, a = 'm', cls = '') => txt(x, y, s, { m: 'middle', s: 'start', e: 'end' }[a], cls),
    l: (pts, arrow, dash) => `<polyline points="${pts.join(' ')}"${arrow ? ' marker-end="url(#ah)"' : ''}${dash ? ' class="dash"' : ''}/>`,
    m: (x, y, h, l = '') => `<path d="M${x} ${y}L${x + 18} ${y + 10}V${y + h - 10}L${x} ${y + h}z"/>` + (l ? txt(x + 9, y - 6, l, 'middle', 'sm') : ''),
    alu: (x, y, w, h, l = 'ALU') => `<path d="M${x} ${y}L${x + w} ${y + h * .25}V${y + h * .75}L${x} ${y + h}V${y + h * .58}L${x + 12} ${y + h / 2}L${x} ${y + h * .42}z"/>` + txt(x + w * .6, y + h / 2 + 4, l),
    g: (type, x, y, h) => gate(type, x, y, h),
    n: (x, y, rot) => mos(x, y, false, rot),
    p: (x, y, rot) => mos(x, y, true, rot),
    d: (x, y) => `<circle cx="${x}" cy="${y}" r="3" class="dot"/>`,
    cap: (x, y) => `<path d="M${x - 15} ${y}h30M${x - 15} ${y + 10}h30"/>`,
    gnd: (x, y) => `<path d="M${x} ${y}v8M${x - 10} ${y + 8}h20M${x - 6} ${y + 13}h12M${x - 2} ${y + 18}h4"/>`,
    vdd: (x, y) => `<path d="M${x - 10} ${y}h20"/>` + txt(x, y - 6, 'VDD', 'middle', 'sm'),
    inv: (x, y, dir = 1) => dir > 0
      ? `<path d="M${x} ${y - 12}V${y + 12}L${x + 26} ${y}z"/><circle cx="${x + 29}" cy="${y}" r="3"/>`
      : `<path d="M${x + 32} ${y - 12}V${y + 12}L${x + 6} ${y}z"/><circle cx="${x + 3}" cy="${y}" r="3"/>`,
  };

  return function render(dg) {
    let body = '';
    for (const [k, ...a] of dg.s) body += draw[k](...a);
    return `<svg viewBox="0 0 ${dg.w} ${dg.h}" class="dg" role="img">` +
      `<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto-start-reverse">` +
      `<path d="M0 0L10 5L0 10z" class="arrow"/></marker></defs>${body}</svg>`;
  };
})();

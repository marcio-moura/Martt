// Carrossel 3 da Dra. Bruna Prestes · Por que esse resultado parece natural · versão clara (06/12)
// Fotos da paciente sem filtro e sem retoque: só recorte, montagem e desenhos explicativos por cima.
const AC = '#9C7A55', TX = '#2B2724';
// pontos do perfil (coordenadas da foto recortada, 358x638), medidos na borda da pele
const P = {
  'perfil-antes.jpg':    { n:[28,259], l:[53,306], q:[70,359] },
  'perfil-depois.jpg':   { n:[19,248], l:[40,299], q:[52,361] },
  'perfil-antes-2.jpg':  { n:[28,257], l:[53,304], q:[70,357] },
  'perfil-depois-2.jpg': { n:[19,247], l:[40,297], q:[52,359] },
};
let uid = 0;
function foto({ src, w, h, k, pad = 0, vy = 0, vh = h, chip, ov = () => '' }) {
  const u = 1 / k, id = 'c' + (uid++);
  const W = (w + pad) * k, H = vh * k;
  const chipSvg = chip ? `<g transform="translate(${16*u},${vy + vh - 52*u})"><rect width="${(chip.length*15+36)*u}" height="${36*u}" rx="${18*u}" fill="rgba(43,39,36,.72)"/>
     <text x="${18*u}" y="${24*u}" font-family="Inter" font-weight="700" font-size="${17*u}" letter-spacing="${3.4*u}" fill="#fff">${chip.toUpperCase()}</text></g>` : '';
  return `<svg width="${W}" height="${H}" viewBox="${-pad} ${vy} ${w + pad} ${vh}">
    <defs><clipPath id="${id}"><rect x="0" y="${vy}" width="${w}" height="${vh}" rx="${20*u}"/></clipPath></defs>
    <image href="fotos/${src}" x="0" y="0" width="${w}" height="${h}" clip-path="url(#${id})" preserveAspectRatio="none"/>
    ${chipSvg}${ov(u)}</svg>`;
}
const ponto = (u, [x, y]) => `<circle cx="${x}" cy="${y}" r="${9*u}" fill="#fff" stroke="${AC}" stroke-width="${3*u}"/>`;
const rotulo = (u, [x, y], txt, lx) => `<line x1="${lx + 8*u}" y1="${y}" x2="${x - 10*u}" y2="${y}" stroke="${AC}" stroke-width="${2*u}"/>
  <text x="${lx}" y="${y + 8*u}" text-anchor="end" font-family="Inter" font-weight="700" font-size="${30*u}" fill="${TX}">${txt}</text>`;
function linhaE(u, p) { // linha de referência: ponta do nariz ao queixo, prolongada
  const [x1, y1] = p.n, [x2, y2] = p.q, dx = x2 - x1, dy = y2 - y1, e = 0.45;
  return `<line x1="${x1 - dx*e}" y1="${y1 - dy*e}" x2="${x2 + dx*e}" y2="${y2 + dy*e}" stroke="${AC}" stroke-width="${3*u}" stroke-dasharray="${10*u} ${7*u}"/>` + ponto(u, p.n) + ponto(u, p.q);
}
window.SLIDES = {
  '01': { al:'centro',
    area: foto({ src:'perfil-antes.jpg', w:358, h:638, k:1.37, chip:'antes' }) + foto({ src:'perfil-depois.jpg', w:358, h:638, k:1.37, chip:'depois' }),
    h:'Por que esse resultado parece <i>natural</i>?', p:'Um planejamento que considera o perfil facial como um todo.' },
  '02': { area: foto({ src:'baixo-antes.jpg', w:720, h:636, k:1.31, chip:'antes' }),
    h:'A <i>queixa</i> dela', cit:'“Meu nariz e meu queixo me incomodavam e eu sentia que meu perfil poderia ter mais harmonia.”' },
  '03': { area: foto({ src:'perfil-antes-2.jpg', w:358, h:638, k:1.35, pad:250, chip:'antes', ov: u => {
      const p = P['perfil-antes-2.jpg'], lx = -60;
      return rotulo(u, p.n, 'Nariz', lx) + rotulo(u, p.l, 'Lábios', lx) + rotulo(u, p.q, 'Queixo', lx)
        + `<path d="M ${lx-110} ${p.n[1]-10} L ${lx-124} ${p.n[1]-10} L ${lx-124} ${p.q[1]+10} L ${lx-110} ${p.q[1]+10}" fill="none" stroke="${AC}" stroke-width="${2*u}"/>`
        + `<text x="${lx-136}" y="${(p.n[1]+p.q[1])/2}" text-anchor="middle" transform="rotate(-90 ${lx-136} ${(p.n[1]+p.q[1])/2})" font-family="Inter" font-weight="700" font-size="${15*u}" letter-spacing="${3*u}" fill="${AC}">EM CONJUNTO</text>`
        + ponto(u, p.n) + ponto(u, p.l) + ponto(u, p.q); } }),
    h:'O que eu <i>observei</i>', p:'Na avaliação, percebi que nariz, queixo e lábios precisavam ser analisados em conjunto, pois são regiões que influenciam diretamente o equilíbrio do perfil.' },
  '04': { area: foto({ src:'baixo-depois.jpg', w:720, h:637, k:1.31, chip:'depois' }),
    h:'O que foi <i>feito</i>', chips:['Nariz','Queixo','Lábios'], p:'Planejamento de perfiloplastia, contemplando nariz, queixo e lábios, respeitando as características e proporções individuais.' },
  '05': { area: foto({ src:'perfil-depois-2.jpg', w:358, h:638, k:1.35, pad:250, chip:'depois', ov: u => {
      const p = P['perfil-depois-2.jpg'], lx = -60;
      return `<polyline points="${p.n} ${p.l} ${p.q}" fill="none" stroke="${AC}" stroke-width="${3*u}"/>`
        + `<text x="${lx}" y="${p.n[1]-6}" text-anchor="end" font-family="Inter" font-weight="700" font-size="${30*u}" fill="${TX}">Três regiões,</text>`
        + `<text x="${lx}" y="${p.n[1]+30}" text-anchor="end" font-family="Inter" font-weight="700" font-size="${30*u}" fill="${TX}">um só plano</text>`
        + `<line x1="${lx+8*u}" y1="${p.l[1]}" x2="${p.l[0]-12*u}" y2="${p.l[1]}" stroke="${AC}" stroke-width="${2*u}" stroke-dasharray="${4*u} ${4*u}"/>`
        + ponto(u, p.n) + ponto(u, p.l) + ponto(u, p.q); } }),
    h:'O que escolhi <i>não</i> fazer', p:'Não tratar cada região de forma isolada. A proposta foi buscar equilíbrio entre as três estruturas, sem exageros e respeitando a identidade facial.' },
  '06': { al:'centro',
    area: foto({ src:'perfil-antes-2.jpg', w:358, h:638, k:1.37, chip:'antes', ov: u => linhaE(u, P['perfil-antes-2.jpg']) })
        + foto({ src:'perfil-depois-2.jpg', w:358, h:638, k:1.37, chip:'depois', ov: u => linhaE(u, P['perfil-depois-2.jpg']) }),
    k:'Linha tracejada: da ponta do nariz ao queixo', h:'O <i>resultado</i>', p:'Um perfil planejado de forma integrada, buscando harmonia entre nariz, queixo e lábios, sem perder a naturalidade.' },
  '07': { area: foto({ src:'01-bruna-uniforme.jpg', w:1932, h:2576, k:0.5, vy:380, vh:1520 }),
    h:'Cada rosto é <i>único</i>.', p:'Cada rosto tem suas particularidades e merece um planejamento individualizado.', b:'Agende sua avaliação.',
    ass:'DRA. BRUNA PRESTES<br>ODONTOLOGIA ESTÉTICA | HARMONIZAÇÃO FACIAL<br>CRO-GO 19320' },
};

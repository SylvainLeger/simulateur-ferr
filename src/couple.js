// Fenêtre « Impôt du couple » : un résumé de l'impôt des deux conjoints pour une année.
// Le choix de partager ou non se fait à un seul endroit, l'étape 4 ; la fenêtre le rappelle et montre les deux totaux.
Object.assign(I18N.fr, {
  cp_btn: 'Voir l\'impôt du couple', cp_title: (y) => `L'impôt du couple, année ${y}`, cp_prev: 'Année précédente', cp_next: 'Année suivante',
  cp_set_on: 'Réglage de l\'étape 4 : <b>revenus partagés entre conjoints</b>', cp_set_off: 'Réglage de l\'étape 4 : <b>chacun paie sur ses propres revenus</b>', cp_edit: 'Modifier à l\'étape 4',
  cp_on: 'Avec partage', cp_off: 'Sans partage', cp_pick: 'Votre choix', cp_tot: 'Impôt total du couple : impôt fédéral et du Québec', cp_tot_c: 'Impôt total du couple : impôt fédéral et du Québec, et PSV récupérée',
  cp_save_on: (x) => `Le partage vous fait économiser <b class="num">${x}</b> cette année.`,
  cp_save_off: (x) => `En partageant, vous économiseriez <b class="num">${x}</b> cette année.`,
  cp_save_0: 'Cette année, le partage ne change pas l\'impôt.', cp_why65: 'Le FERR ne se partage qu\'à partir de 65 ans.',
  cp_A: (a) => `La personne, ${a} ans`, cp_B: (a) => `Le conjoint, ${a} ans`, cp_balance: 'Revenu net de chacun',
  cp_r_pen: 'Retraits de FERR et rentes de retraite', cp_r_rrq: 'Rente RRQ', cp_r_oth: 'Autres revenus', cp_r_inv: 'Revenus de placement', cp_r_oas: 'PSV', cp_r_gis: 'SRG (non imposable)',
  cp_r_out: 'Imposé chez l\'autre conjoint', cp_r_in: 'Reçu de l\'autre conjoint',
  cp_r_net: 'Revenu net', cp_r_fed: 'Impôt fédéral', cp_r_qc: 'Impôt du Québec', cp_r_claw: 'PSV récupérée', cp_r_pay: 'Impôt à payer',
  cp_note_eq: (p) => `${p} des retraits de FERR et rentes de retraite admissibles sont imposés chez l'autre conjoint, pour équilibrer les revenus.`,
  cp_note_best: (p, x) => `Une part de ${p} économiserait encore ${x}.`,
  cp_rrqdiv: 'Les rentes RRQ sont divisées à parts égales (Retraite Québec).',
  cp_dollars: (y) => `Montants en dollars de ${y}.`,
  cp_share_t: 'Ce qui se partage', cp_share: ['Jusqu\'à 50 % des retraits du FERR et des rentes de retraite, à 65 ans et plus, au fédéral et au Québec', 'Les rentes RRQ, si la division a été demandée à Retraite Québec', 'Les crédits non utilisés (âge, pension), transférés au conjoint'],
  cp_same_t: 'Ce qui ne change pas', cp_same: ['La PSV de chacun (non partageable)', 'Prime RAMQ, crédit pour soutien aux aînés, SRG et soins dentaires : déjà calculés sur le revenu du couple'],
  cp_rep: 'L\'impôt du couple',
});
Object.assign(I18N.en, {
  cp_btn: 'See the couple\'s tax', cp_title: (y) => `The couple's tax, year ${y}`, cp_prev: 'Previous year', cp_next: 'Next year',
  cp_set_on: 'Step 4 setting: <b>income shared between spouses</b>', cp_set_off: 'Step 4 setting: <b>each pays tax on their own income</b>', cp_edit: 'Change in step 4',
  cp_on: 'With sharing', cp_off: 'Without sharing', cp_pick: 'Your choice', cp_tot: 'Couple\'s total tax: federal and Quebec tax', cp_tot_c: 'Couple\'s total tax: federal and Quebec tax, and OAS recovered',
  cp_save_on: (x) => `Sharing saves you <b class="num">${x}</b> this year.`,
  cp_save_off: (x) => `By sharing, you would save <b class="num">${x}</b> this year.`,
  cp_save_0: 'This year, sharing does not change the tax.', cp_why65: 'RRIF income can be shared only from age 65.',
  cp_A: (a) => `The person, age ${a}`, cp_B: (a) => `The spouse, age ${a}`, cp_balance: 'Net income of each',
  cp_r_pen: 'RRIF withdrawals and pensions', cp_r_rrq: 'QPP pension', cp_r_oth: 'Other income', cp_r_inv: 'Investment income', cp_r_oas: 'OAS', cp_r_gis: 'GIS (not taxable)',
  cp_r_out: 'Taxed in the other spouse\'s hands', cp_r_in: 'Received from the other spouse',
  cp_r_net: 'Net income', cp_r_fed: 'Federal tax', cp_r_qc: 'Quebec tax', cp_r_claw: 'OAS recovered', cp_r_pay: 'Tax to pay',
  cp_note_eq: (p) => `${p} of the eligible RRIF withdrawals and pensions are taxed in the other spouse's hands, to balance the incomes.`,
  cp_note_best: (p, x) => `A ${p} share would save another ${x}.`,
  cp_rrqdiv: 'QPP pensions are divided equally (Retraite Québec).',
  cp_dollars: (y) => `Amounts in ${y} dollars.`,
  cp_share_t: 'What can be shared', cp_share: ['Up to 50% of RRIF withdrawals and pensions, at 65 and over, federally and in Quebec', 'QPP pensions, if the division was requested from Retraite Québec', 'Unused credits (age, pension), transferred to the spouse'],
  cp_same_t: 'What does not change', cp_same: ['Each person\'s OAS (cannot be shared)', 'RAMQ premium, senior assistance credit, GIS and dental care: already based on the couple\'s income'],
  cp_rep: 'The couple\'s tax',
});

// Calcule l'année idx : avec partage, sans partage, et la colonne qui correspond au réglage de l'étape 4
function coupleYear(r, idx) {
  const y = r.years[idx], inp = inputs();
  const on = household({ ...inp, split: true }, y, y.w, y.cgReal * .5, null, { explore: true });
  // « sans partage » garde les mêmes revenus de base que « avec partage »
  const off = { ...on, ...on.none, none: undefined, best: undefined };
  return { y, on, off, cur: S.split ? on : off, best: on.best, save: off.total - on.total };
}
// Lignes d'une colonne (mêmes lignes pour les deux conjoints)
function coupleRows(c) {
  const h = c.cur, b = h.base, sp = h.spouse, y = c.y, si = spouseIncome(S);
  const othA = S.other * y.k, othB = si.other * y.k;
  // b.other et sp.other contiennent la rente RRQ (divisée ou non) plus les autres revenus
  const lines = [
    ['cp_r_pen', b.ferr + b.rente, sp.rente, true],
    ['cp_r_rrq', b.other - othA, sp.other - othB, true],
    ['cp_r_oth', othA, othB, false],
    ['cp_r_inv', y.interest + y.div * (1 + P.divGross) + b.cg, 0, false],
    ['cp_r_oas', h.oas, h.sOas, true],
  ];
  const out = lines.filter(l => l[3] || l[1] > .5 || l[2] > .5).map(l => ({ l: tr(l[0]), a: l[1], b: l[2] }));
  if (Math.abs(h.amt) > .5) out.push({ a: -h.amt, b: h.amt, mv: true });
  return out;
}
function coupleHTML(c, idx, n) {
  const m = money, h = c.cur, ta = h.ta, tb = h.tb;
  const tax = t => t.fed + t.qc + t.claw;
  const anyClaw = ta.claw + tb.claw > .5, anyGis = h.gis + h.sGis > .5;
  const rows = coupleRows(c);
  const col = (who, t, age) => {
    const v = r => who === 'a' ? r.a : r.b;
    const body = rows.map(r => {
      const x = v(r);
      if (r.mv) return Math.abs(x) < .5 ? '' : `<tr class="${x < 0 ? 'mv' : 'mv in'}"><td>${tr(x < 0 ? 'cp_r_out' : 'cp_r_in')}</td><td class="num">${x < 0 ? '−' : '+'}${m(Math.abs(x))}</td></tr>`;
      return `<tr><td>${r.l}</td><td class="num">${m(x)}</td></tr>`;
    }).join('')
      + `<tr class="sub"><td>${tr('cp_r_net')}</td><td class="num">${m(t.netBefore)}</td></tr>`
      + `<tr><td>${tr('cp_r_fed')}</td><td class="num">${m(t.fed)}</td></tr><tr><td>${tr('cp_r_qc')}</td><td class="num">${m(t.qc)}</td></tr>`
      + (anyClaw ? `<tr><td>${tr('cp_r_claw')}</td><td class="num">${m(t.claw)}</td></tr>` : '')
      + `<tr class="tot"><td>${tr('cp_r_pay')}</td><td class="num">${m(tax(t))}</td></tr>`;
    return `<div class="cp-card"><h3>${tr(who === 'a' ? 'cp_A' : 'cp_B', age)}</h3><table><tbody>${body}</tbody></table>${anyGis && (who === 'a' ? h.gis : h.sGis) > .5 ? `<p class="small muted cp-gis">${tr('cp_r_gis')}${tr('sep')}${m(who === 'a' ? h.gis : h.sGis)}</p>` : ''}</div>`;
  };
  const totOn = tax(c.on.ta) + tax(c.on.tb), totOff = tax(c.off.ta) + tax(c.off.tb);
  const save = totOff - totOn;
  const elig = c.on.eligA + c.on.eligB > .5;
  const band = save < 1 ? `${tr('cp_save_0')}${!elig ? ' ' + tr('cp_why65') : ''}` : tr(S.split ? 'cp_save_on' : 'cp_save_off', m(save));
  const notes = [];
  if (S.split && Math.abs(h.amt) > .5) notes.push(tr('cp_note_eq', pct(h.f, 0)));
  if (S.split && c.best && h.total - c.best.total >= 25) notes.push(tr('cp_note_best', pct(c.best.f, 0), m(h.total - c.best.total)));
  if (h.rrqDiv) notes.push(tr('cp_rrqdiv'));
  if (c.y.year > 2026) notes.push(tr('cp_dollars', c.y.year));
  const mx = Math.max(1, ta.netBefore, tb.netBefore);
  const box = (key, v, pick) => `<div class="cp-big ${pick ? 'pick' : ''}">${pick ? `<span class="cp-tag">${tr('cp_pick')}</span>` : ''}<b class="num">${m(v)}</b><span>${tr(key)}</span></div>`;
  return `<div class="dlg-in cp">
    <div class="dlg-head"><h2 id="coupleT">${tr('cp_title', c.y.year)}</h2>
      <div class="cp-nav"><button class="btn" id="cpPrev" aria-label="${esc(tr('cp_prev'))}" ${idx <= 0 ? 'disabled' : ''}>◀</button><button class="btn" id="cpNext" aria-label="${esc(tr('cp_next'))}" ${idx >= n - 1 ? 'disabled' : ''}>▶</button><button class="btn" id="cpClose">${tr('close')}</button></div></div>
    <div class="cp-chip"><span>${tr(S.split ? 'cp_set_on' : 'cp_set_off')}</span><button class="linkbtn" id="cpEdit">${tr('cp_edit')}</button></div>
    <div class="cp-cmp">${box('cp_on', totOn, S.split)}${box('cp_off', totOff, !S.split)}</div>
    <p class="small muted cp-totl">${tr(anyClaw ? 'cp_tot_c' : 'cp_tot')}</p>
    <div class="cp-band ${save < 1 ? 'zero' : ''}">${band}</div>
    <div class="cp-scale" role="img" aria-label="${esc(tr('cp_balance') + tr('sep') + m(ta.netBefore) + ' / ' + m(tb.netBefore))}">
      <div class="row"><span>${tr('cp_A', c.y.age)}</span><div class="bar"><i style="width:${ta.netBefore / mx * 100}%"></i><em class="num">${m(ta.netBefore)}</em></div></div>
      <div class="row"><span>${tr('cp_B', c.y.sAge)}</span><div class="bar b"><i style="width:${tb.netBefore / mx * 100}%"></i><em class="num">${m(tb.netBefore)}</em></div></div>
    </div>
    <div class="cp-cols">${col('a', ta, c.y.age)}${col('b', tb, c.y.sAge)}</div>
    ${notes.length ? `<p class="small muted">${notes.join(' ')}</p>` : ''}
    <div class="cp-lists"><div><h4>${tr('cp_share_t')}</h4><ul>${trl('cp_share').map(x => `<li>${x}</li>`).join('')}</ul></div>
      <div><h4>${tr('cp_same_t')}</h4><ul>${trl('cp_same').map(x => `<li>${x}</li>`).join('')}</ul></div></div>
  </div>`;
}
// idx : année choisie dans le simulateur ; null depuis le questionnaire (simulation calculée sur place, première année)
let cpState = null;
function openCouple(idx) {
  let r = R;
  if (idx == null || !r) { const st = S.strat === 'best' ? { kind: 'min' } : stratObj(); r = simulate(inputs(), st); idx = 0; }
  cpState = { r, idx, fromSim: S.view === 'sim' };
  const d = $('#coupleDlg'); if (!d.open) d.showModal();
  renderCouple(true);
}
function renderCouple(focusClose) {
  const d = $('#coupleDlg'), st = cpState; if (!d.open || !st) return;
  const n = st.r.years.length;
  d.innerHTML = coupleHTML(coupleYear(st.r, st.idx), st.idx, n);
  const go = di => { st.idx = Math.max(0, Math.min(n - 1, st.idx + di)); if (st.fromSim && S.view === 'sim') { S.sel = st.idx; save(); renderYear(); } renderCouple(); const b = $(di < 0 ? '#cpPrev' : '#cpNext'); (b && !b.disabled ? b : $('#cpClose')).focus(); };
  $('#cpPrev').onclick = () => go(-1); $('#cpNext').onclick = () => go(1);
  $('#cpClose').onclick = () => d.close();
  $('#cpEdit').onclick = () => { d.close(); if (S.view === 'wizard' && S.step === 4) { const b = $('[data-ck="split"][aria-pressed="true"]'); if (b) b.focus(); } else goWizard(4); };
  if (focusClose) $('#cpClose').focus();
}
$('#coupleDlg').addEventListener('click', e => { if (e.target === e.currentTarget) e.currentTarget.close(); });

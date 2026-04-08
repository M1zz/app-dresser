// app.js — Main application logic
let currentFile = 'main';

function cfgT() { return window.TABCFG.find(t => t.id === state.tabStyle); }
function curLay() { return state.tabLayouts[state.tabStyle === 'notab' ? 0 : state.activeTab] || 'appstore'; }

function renderScreen() {
  const T = TH[state.theme], scr = document.getElementById('phoneScreen');
  scr.style.background = T.bg;
  let h = renderTpl(curLay()) + '<div class="p-pad"></div>';
  const c = cfgT();
  if (c.icons.length) {
    h += `<div class="p-tabbar" style="background:${T.bg}ee;backdrop-filter:blur(14px)">${c.icons.map((ic, i) =>
      `<div class="p-tab${i === state.activeTab ? ' active' : ''}" ${i === state.activeTab ? `style="color:${T.pri};opacity:1"` : ''} onclick="state.activeTab=${i};buildPanel();render()"><span class="ti">${ic}</span>${LBL[i] || c.labels[i] || ''}</div>`
    ).join('')}</div>`;
  }
  scr.innerHTML = h;
}

function buildPanel() {
  // Colors
  const cp = document.getElementById('colorPicker'); cp.innerHTML = '';
  TH.forEach((t, i) => {
    const d = document.createElement('div');
    d.className = 'color-btn' + (state.theme === i ? ' active' : '');
    d.style.background = `linear-gradient(135deg,${t.pri},${t.sec})`;
    d.onclick = () => { state.theme = i; buildPanel(); render(); };
    cp.appendChild(d);
  });
  // Tab style
  const to = document.getElementById('tabOpts'); to.innerHTML = '';
  TABCFG.forEach(t => {
    const d = document.createElement('div');
    d.className = 'tab-opt' + (state.tabStyle === t.id ? ' active' : '');
    d.innerHTML = `<div class="tab-opt-thumb">${Thumbs.tab(t.id)}</div><div class="tab-opt-name">${t.name}</div>`;
    d.onclick = () => { state.tabStyle = t.id; state.activeTab = 0; state.tabLayouts = {}; t.def.forEach((l, i) => state.tabLayouts[i] = l); buildPanel(); render(); };
    to.appendChild(d);
  });
  // Tab editor
  const c = cfgT(), teS = document.getElementById('tabEditorSection'), ntS = document.getElementById('noTabTplSection');
  if (c.icons.length) {
    teS.style.display = ''; ntS.style.display = 'none';
    const te = document.getElementById('tabEditor'); te.innerHTML = '';
    c.icons.forEach((ic, i) => {
      const d = document.createElement('div');
      d.className = 'tab-ed-btn' + (state.activeTab === i ? ' active' : '');
      const lay = state.tabLayouts[i] || 'appstore', tI = TPL.find(t => t.id === lay);
      d.innerHTML = `<span class="tab-em">${ic}</span><span>${c.labels[i]}</span><span class="tab-ed-label">${tI ? tI.emoji + '' + tI.name : ''}</span>`;
      d.onclick = () => { state.activeTab = i; buildPanel(); render(); };
      te.appendChild(d);
    });
    buildTplGrid('tplGrid', state.activeTab);
  } else {
    teS.style.display = 'none'; ntS.style.display = '';
    buildTplGrid('tplGridNoTab', 0);
  }
  // Icon
  document.getElementById('iconCurrent').textContent = state.icon;
  const dd = document.getElementById('iconDD'); dd.innerHTML = '';
  ICONS.forEach(ic => {
    const d = document.createElement('div');
    d.className = 'icon-dd-btn' + (state.icon === ic ? ' active' : '');
    d.textContent = ic;
    d.onclick = e => { e.stopPropagation(); state.icon = ic; dd.classList.remove('open'); buildPanel(); render(); };
    dd.appendChild(d);
  });
}

function buildTplGrid(cid, idx) {
  const c = document.getElementById(cid); c.innerHTML = '';
  const cur = state.tabLayouts[idx] || 'appstore';
  TPL.forEach(t => {
    const d = document.createElement('div');
    d.className = 'tpl-card' + (cur === t.id ? ' active' : '');
    d.innerHTML = `<div class="tpl-thumb">${Thumbs.tpl(t.id)}</div><div class="tpl-name">${t.emoji} ${t.name}</div><div class="tpl-desc">${t.desc}</div>`;
    d.onclick = () => { state.tabLayouts[idx] = t.id; buildPanel(); render(); };
    c.appendChild(d);
  });
}

function toggleIconDD() { document.getElementById('iconDD').classList.toggle('open'); }
document.addEventListener('click', e => { if (!e.target.closest('.icon-picker-compact')) document.getElementById('iconDD').classList.remove('open'); });

function switchMode(m) {
  document.querySelectorAll('.mode-tab').forEach((t, i) => t.classList.toggle('active', i === (m === 'design' ? 0 : 1)));
  document.getElementById('designPanel').classList.toggle('hidden', m === 'code');
  document.getElementById('codePanel').classList.toggle('visible', m === 'code');
  if (m === 'code') renderCode();
}

function switchFile(f, el) {
  currentFile = f;
  document.querySelectorAll('.code-file-tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  renderCode();
}

function copyCode() {
  const r = document.getElementById('codeArea').textContent;
  navigator.clipboard.writeText(r).then(() => {
    const b = document.getElementById('copyBtn');
    b.textContent = '✅ Copied!';
    setTimeout(() => { b.textContent = '📋 Copy'; }, 1600);
  });
}

function render() {
  renderScreen();
  if (document.getElementById('codePanel').classList.contains('visible')) renderCode();
}

function renderCode() {
  const area = document.getElementById('codeArea');
  let raw = '';
  if (currentFile === 'main') raw = CodeGen.genMain();
  else if (currentFile === 'model') raw = CodeGen.genModel();
  else raw = CodeGen.genTheme();
  area.innerHTML = highlight(raw);
}

function openExport() {
  document.getElementById('exportModal').classList.add('open');
  document.getElementById('exportOptions').style.display = '';
  document.getElementById('exportProgress').classList.remove('active');
}
function closeExport() { document.getElementById('exportModal').classList.remove('open'); }

// Init
buildPanel();
render();

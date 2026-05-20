// ================================================================
// script.js – Lévi · Complexo 34
// ================================================================

var WHATSAPP = '5555996631402';
var IMG      = 'WhatsApp_Image_2026-05-09_at_14_53_54.jpeg';

// ── Planos ───────────────────────────────────
var PLANOS = [
  { id:'avulso',    nome:'Avulso',          unidades:1,  preco:22.90, icon:'🍱', badge:'',           badgeCor:'' },
  { id:'semanal',   nome:'Semanal',         unidades:7,  preco:21.90, icon:'📅', badge:'Mais pedido', badgeCor:'' },
  { id:'quinzenal', nome:'Quinzenal',       unidades:15, preco:20.90, icon:'🗓️', badge:'',           badgeCor:'' },
  { id:'mensal',    nome:'Mensal',          unidades:30, preco:19.90, icon:'💎', badge:'Melhor preço',badgeCor:'lar' }
];

// ── Cardápio ─────────────────────────────────
var MARMITAS = [
  { id:1,  num:'1',  proteina:'Frango Grelhado',            carbo:'Arroz',            legumes:'Legumes Diversos' },
  { id:2,  num:'2',  proteina:'Frango Grelhado',            carbo:'Arroz + Feijão',   legumes:'Legumes Diversos' },
  { id:3,  num:'3',  proteina:'Carne Moída',                carbo:'Arroz + Lentilha', legumes:'Legumes Diversos' },
  { id:4,  num:'4',  proteina:'Escalópes Grelhado',         carbo:'Arroz',            legumes:'Legumes Diversos' },
  { id:5,  num:'5',  proteina:'Frango ao Molho',            carbo:'Macarrão',         legumes:'Legumes Diversos' },
  { id:6,  num:'6',  proteina:'Carne Moída',                carbo:'Polenta',          legumes:'Legumes Diversos' },
  { id:7,  num:'7',  proteina:'Frango Desfiado',            carbo:'Purê de Cabotiá',  legumes:'Legumes Diversos' },
  { id:8,  num:'8',  proteina:'Strogonoff Light de Frango', carbo:'Arroz',            legumes:'Legumes Diversos' },
  { id:9,  num:'9',  proteina:'Almôndega de Carne',         carbo:'Macarrão',         legumes:'Legumes Diversos' },
  { id:10, num:'10', proteina:'Frango Desfiado',            carbo:'Purê de Mandioca', legumes:'Legumes Diversos' },
  { id:11, num:'11', proteina:'Frango Acebolado',           carbo:'Purê de Batatas',  legumes:'Legumes Diversos' },
  { id:12, num:'12', proteina:'Frango Xadrez',              carbo:'Macarrão',         legumes:'Legumes Diversos' }
];

// ── Estado ───────────────────────────────────
var sacola     = [];
var planoAtivo = PLANOS[0];
var popupSugerido   = null;
var jaPopup = { semanal:false, quinzenal:false, mensal:false };

// ── DOM ──────────────────────────────────────
var header      = document.getElementById('header');
var scrollBarEl = document.getElementById('scrollBar');
var nav         = document.getElementById('nav');
var hamburger   = document.getElementById('hamburger');
var backTop     = document.getElementById('backTop');
var sacolaBtn   = document.getElementById('sacolaBtn');
var heroSacBtn  = document.getElementById('heroSacBtn');
var sacolaEl    = document.getElementById('sacola');
var sacolaX     = document.getElementById('sacolaX');
var overlay     = document.getElementById('overlay');
var sacolaLista = document.getElementById('sacolaLista');
var sacolaVazia = document.getElementById('sacolaVazia');
var sacolaRod   = document.getElementById('sacolaRodape');
var sacolaCount = document.getElementById('sacolaCount');
var subtotalEl  = document.getElementById('subtotal');
var totalEl     = document.getElementById('total');
var btnFinal    = document.getElementById('btnFinalizar');
var formErro    = document.getElementById('formErro');
var prodGrid    = document.getElementById('prodGrid');
var planoTabs   = document.getElementById('planoTabs');
var planoResumo = document.getElementById('planoResumo');
var planosGrid  = document.getElementById('planosGrid');
var popupBg     = document.getElementById('popupBg');
var popupTit    = document.getElementById('popupTit');
var popupMsg    = document.getElementById('popupMsg');
var popupSim    = document.getElementById('popupSim');
var popupNao    = document.getElementById('popupNao');
var bvBg        = document.getElementById('bvBg');
var bvX         = document.getElementById('bvX');
var bvCta       = document.getElementById('bvCta');

// ================================================================
// INIT
// ================================================================
document.addEventListener('DOMContentLoaded', function () {
  // Boas-vindas
  bvBg.style.opacity="1"; bvBg.classList.add("aberto"); document.body.style.overflow="hidden";

  renderPlanosGrid();
  renderPlanoTabs();
  renderCards();
  bindEventos();
  iniciarScroll();
});

// ================================================================
// BOAS-VINDAS
// ================================================================
function fecharBV() {
  bvBg.style.opacity    = '0';
  bvBg.style.pointerEvents = 'none';
  document.body.style.overflow = '';
  setTimeout(function () { bvBg.style.display = 'none'; }, 400);
}

bvX.addEventListener('click', fecharBV);

bvCta.addEventListener('click', function () {
  fecharBV();
  setTimeout(function () {
    var el = document.getElementById('cardapio');
    if (el) window.scrollTo({ top: el.offsetTop - 80, behavior: 'smooth' });
  }, 450);
});

// Fecha ao clicar fora do modal
bvBg.addEventListener('click', function (e) {
  if (e.target === bvBg) fecharBV();
});

// ================================================================
// GRID DE PLANOS (seção #planos)
// ================================================================
function renderPlanosGrid() {
  planosGrid.innerHTML = '';
  PLANOS.forEach(function (p) {
    var tot = p.id === 'avulso' ? '' : 'R$ ' + (p.preco * p.unidades).toFixed(2).replace('.', ',');
    var div = document.createElement('div');
    div.className = 'plano-card reveal' + (p.id === planoAtivo.id ? ' ativo' : '');
    div.innerHTML =
      (p.badge ? '<div class="pc-badge ' + p.badgeCor + '">' + p.badge + '</div>' : '') +
      '<div class="pc-check">✓</div>' +
      '<div class="pc-icon">' + p.icon + '</div>' +
      '<div class="pc-nome">' + p.nome + '</div>' +
      '<div class="pc-un">' + (p.id === 'avulso' ? 'Por unidade' : p.unidades + ' marmitas') + '</div>' +
      '<div class="pc-preco">R$ ' + p.preco.toFixed(2).replace('.', ',') + '<small>/un</small></div>' +
      (tot ? '<div class="pc-total">' + p.unidades + ' un = <strong>' + tot + '</strong></div>' : '<div class="pc-total">Sem compromisso</div>');
    div.addEventListener('click', function () { selecionarPlano(p); });
    planosGrid.appendChild(div);
    setTimeout(function () { div.classList.add('visible'); }, 60);
  });
}

// ================================================================
// ABAS DE PLANO (seção #cardapio)
// ================================================================
function renderPlanoTabs() {
  planoTabs.innerHTML = '';
  PLANOS.forEach(function (p) {
    var btn = document.createElement('button');
    btn.className = 'plano-tab' + (p.id === planoAtivo.id ? ' ativo' : '');
    btn.innerHTML = '<span>' + p.nome + '</span><span class="tp">R$ ' + p.preco.toFixed(2).replace('.', ',') + '/un</span>';
    btn.addEventListener('click', function () { selecionarPlano(p); });
    planoTabs.appendChild(btn);
  });
  var p = planoAtivo;
  if (p.id === 'avulso') {
    planoResumo.innerHTML = '<strong>Avulso:</strong> R$ ' + p.preco.toFixed(2).replace('.', ',') + '/un · sem compromisso de quantidade.';
  } else {
    var tot = (p.preco * p.unidades).toFixed(2).replace('.', ',');
    planoResumo.innerHTML = '<strong>' + p.nome + ':</strong> ' + p.unidades + ' un × R$ ' + p.preco.toFixed(2).replace('.', ',') + ' = <strong>R$ ' + tot + ' total</strong>';
  }
}

function selecionarPlano(p) {
  planoAtivo = p;
  renderPlanosGrid();
  renderPlanoTabs();
  renderCards();
  renderSacola();
}

// ================================================================
// CARDS DE MARMITA
// ================================================================
function renderCards() {
  prodGrid.innerHTML = '';
  MARMITAS.forEach(function (m, i) {
    var preco = planoAtivo.preco.toFixed(2).replace('.', ',');
    var c = document.createElement('div');
    c.className = 'pcard reveal';
    c.innerHTML =
      '<div class="pcard-img">' +
        '<img src="' + IMG + '" alt="Marmita ' + m.num + '" loading="lazy"/>' +
        '<span class="pcard-num">Nº ' + m.num + '</span>' +
      '</div>' +
      '<div class="pcard-body">' +
        '<div class="pcard-nome">Marmita ' + m.num + ' – ' + m.proteina + '</div>' +
        '<div class="pcard-tags">' +
          '<span class="ptag p">' + m.proteina + '</span>' +
          '<span class="ptag c">' + m.carbo + '</span>' +
          '<span class="ptag l">' + m.legumes + '</span>' +
        '</div>' +
        '<div class="pcard-foot">' +
          '<div class="pcard-preco">R$ ' + preco + '<small>' + planoAtivo.nome + '</small></div>' +
          '<button class="btn-add" data-id="' + m.id + '">+ Adicionar</button>' +
        '</div>' +
      '</div>';
    prodGrid.appendChild(c);
    setTimeout(function () { c.classList.add('visible'); }, i * 40);
  });
}

// ================================================================
// ADICIONAR NA SACOLA
// ================================================================
function adicionarItem(m) {
  var ex = sacola.find(function (i) { return i.m.id === m.id; });
  if (ex) { ex.qtd++; } else { sacola.push({ m: m, qtd: 1 }); }
  renderSacola();
  verificarSugestao();
  sacolaBtn.style.transform = 'scale(1.18)';
  setTimeout(function () { sacolaBtn.style.transform = ''; }, 220);
}

function alterarQtd(id, d) {
  var it = sacola.find(function (i) { return i.m.id === id; });
  if (!it) return;
  it.qtd += d;
  if (it.qtd <= 0) sacola = sacola.filter(function (i) { return i.m.id !== id; });
  renderSacola();
  if (d > 0) verificarSugestao();
}

function removerItem(id) {
  sacola = sacola.filter(function (i) { return i.m.id !== id; });
  renderSacola();
}

// ================================================================
// CALCULAR GRUPOS (distribuição por plano em cascata)
// Ex: 10 un = 1 grupo semanal (7) + 3 avulsas
// ================================================================
function calcGrupos() {
  var lista = [];
  sacola.forEach(function (it) {
    for (var q = 0; q < it.qtd; q++) lista.push(it.m);
  });

  var rest   = lista.slice();
  var grupos = [];
  var ordem  = [PLANOS[3], PLANOS[2], PLANOS[1]]; // mensal, quinzenal, semanal

  ordem.forEach(function (p) {
    while (rest.length >= p.unidades) {
      var fatia = rest.splice(0, p.unidades);
      var mapa  = {};
      fatia.forEach(function (m) {
        if (!mapa[m.id]) mapa[m.id] = { m: m, qtd: 0 };
        mapa[m.id].qtd++;
      });
      grupos.push({ plano: p, itens: Object.values(mapa) });
    }
  });

  // Resto = avulso
  if (rest.length > 0) {
    var mapa = {};
    rest.forEach(function (m) {
      if (!mapa[m.id]) mapa[m.id] = { m: m, qtd: 0 };
      mapa[m.id].qtd++;
    });
    grupos.push({ plano: PLANOS[0], itens: Object.values(mapa) });
  }

  return grupos;
}

// ================================================================
// RENDERIZAR SACOLA
// ================================================================
function renderSacola() {
  var totalUn = sacola.reduce(function (a, i) { return a + i.qtd; }, 0);
  sacolaCount.textContent = totalUn;

  if (sacola.length === 0) {
    sacolaVazia.style.display = 'flex';
    sacolaRod.style.display   = 'none';
    sacolaLista.innerHTML     = '';
    return;
  }

  sacolaVazia.style.display = 'none';
  sacolaRod.style.display   = 'block';
  sacolaLista.innerHTML     = '';

  var grupos   = calcGrupos();
  var totalVal = 0;

  grupos.forEach(function (g) {
    var isAv    = g.plano.id === 'avulso';
    var isMen   = g.plano.id === 'mensal';
    var cls     = isAv ? 'ga' : (isMen ? 'gl' : 'gv');
    var totUn   = g.itens.reduce(function (a, i) { return a + i.qtd; }, 0);
    var totPrc  = (g.plano.preco * totUn).toFixed(2).replace('.', ',');
    var label   = isAv
      ? 'Avulso · R$ ' + g.plano.preco.toFixed(2).replace('.', ',') + '/un'
      : g.plano.nome + ' · ' + g.plano.unidades + ' un · R$ ' + g.plano.preco.toFixed(2).replace('.', ',') + '/un';

    var wrap = document.createElement('div');
    wrap.className = 'grupo ' + cls;
    wrap.innerHTML = '<div class="grp-hd"><span>' + g.plano.icon + ' ' + label + '</span><span>R$ ' + totPrc + '</span></div>';

    g.itens.forEach(function (it) {
      var pUn  = g.plano.preco;
      var pTot = (pUn * it.qtd).toFixed(2).replace('.', ',');
      totalVal += pUn * it.qtd;

      var row = document.createElement('div');
      row.className = 'sac-item';
      row.innerHTML =
        '<img class="si-img" src="' + IMG + '" alt="Marmita ' + it.m.num + '"/>' +
        '<div class="si-info">' +
          '<div class="si-nome">Marmita ' + it.m.num + ' – ' + it.m.proteina + '</div>' +
          '<div class="si-preco">R$ ' + pTot + '</div>' +
        '</div>' +
        '<div class="si-ctrl">' +
          '<button class="cb cm" data-id="' + it.m.id + '">−</button>' +
          '<span class="cq">' + it.qtd + '</span>' +
          '<button class="cb cp" data-id="' + it.m.id + '">+</button>' +
          '<button class="cd" data-id="' + it.m.id + '">🗑️</button>' +
        '</div>';
      wrap.appendChild(row);
    });

    sacolaLista.appendChild(wrap);
  });

  // Bind botões
  sacolaLista.querySelectorAll('.cm').forEach(function (b) {
    b.addEventListener('click', function () { alterarQtd(parseInt(this.dataset.id), -1); });
  });
  sacolaLista.querySelectorAll('.cp').forEach(function (b) {
    b.addEventListener('click', function () { alterarQtd(parseInt(this.dataset.id), +1); });
  });
  sacolaLista.querySelectorAll('.cd').forEach(function (b) {
    b.addEventListener('click', function () { removerItem(parseInt(this.dataset.id)); });
  });

  var fmt = function (v) { return 'R$ ' + v.toFixed(2).replace('.', ','); };
  subtotalEl.textContent = fmt(totalVal);
  totalEl.textContent    = fmt(totalVal);
}

// ================================================================
// SUGESTÃO DE PLANO
// ================================================================
function verificarSugestao() {
  var total = sacola.reduce(function (a, i) { return a + i.qtd; }, 0);
  var sug   = null;
  if      (total >= 30 && !jaPopup.mensal)    sug = PLANOS[3];
  else if (total >= 15 && !jaPopup.quinzenal) sug = PLANOS[2];
  else if (total >= 7  && !jaPopup.semanal)   sug = PLANOS[1];
  if (sug) { jaPopup[sug.id] = true; abrirPopup(sug, total); }
}

function abrirPopup(p, qtd) {
  popupSugerido = p;
  var eco = ((PLANOS[0].preco - p.preco) * qtd).toFixed(2).replace('.', ',');
  var tot = (p.preco * p.unidades).toFixed(2).replace('.', ',');
  popupTit.textContent = '💡 Você pode economizar!';
  popupMsg.innerHTML   =
    'Você tem <strong>' + qtd + ' marmitas</strong> na sacola! ' +
    'Com o <strong>' + p.nome + '</strong> você paga <strong>R$ ' + p.preco.toFixed(2).replace('.', ',') + '/un</strong> ' +
    '(' + p.unidades + ' un = R$ <strong>' + tot + '</strong>) e economiza <strong>R$ ' + eco + '</strong>.<br/><br/>Quer migrar para o ' + p.nome + '?';
  popupBg.classList.add('show');
}

function fecharPopup() { popupBg.classList.remove('show'); popupSugerido = null; }

popupSim.addEventListener('click', function () { if (popupSugerido) selecionarPlano(popupSugerido); fecharPopup(); abrirSacola(); });
popupNao.addEventListener('click', fecharPopup);
popupBg.addEventListener('click', function (e) { if (e.target === popupBg) fecharPopup(); });

// ================================================================
// FINALIZAR PEDIDO
// ================================================================
function finalizarPedido() {
  var nome   = document.getElementById('fNome').value.trim();
  var end    = document.getElementById('fEnd').value.trim();
  var bairro = document.getElementById('fBairro').value.trim();
  var pag    = document.querySelector('input[name="pag"]:checked');
  var obs    = document.getElementById('fObs').value.trim();

  if (!nome || !end || !bairro || !pag) {
    formErro.textContent = '⚠️ Preencha nome, endereço, bairro e pagamento.';
    formErro.classList.add('show');
    formErro.scrollIntoView({ behavior: 'smooth', block: 'center' });
    return;
  }
  formErro.classList.remove('show');

  var grupos   = calcGrupos();
  var lista    = '';
  var totalVal = 0;

  grupos.forEach(function (g) {
    g.itens.forEach(function (it) {
      var pUn  = g.plano.preco;
      var pTot = (pUn * it.qtd).toFixed(2).replace('.', ',');
      lista   += it.qtd + 'x Marmita ' + it.m.num + ' (' + it.m.proteina + ') – ' + g.plano.nome + ' – R$ ' + pUn.toFixed(2).replace('.', ',') + '/un = R$ ' + pTot + '\n';
      totalVal += pUn * it.qtd;
    });
  });

  var msg =
    'Olá! Quero fazer um pedido na Lévi 🍱\n\n' +
    '👤 *Nome:* ' + nome + '\n' +
    '📍 *Endereço:* ' + end + '\n' +
    '🏘️ *Bairro:* ' + bairro + '\n' +
    '💳 *Pagamento:* ' + pag.value + '\n\n' +
    '🛍️ *Pedido:*\n' + lista + '\n' +
    '💰 *Total: R$ ' + totalVal.toFixed(2).replace('.', ',') + '*' +
    (obs ? '\n\n📝 *Observações:* ' + obs : '');

  window.open('https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(msg), '_blank');
}

// ================================================================
// EVENTOS
// ================================================================
function bindEventos() {
  // Adicionar ao clicar no card
  prodGrid.addEventListener('click', function (e) {
    var btn = e.target.closest('.btn-add');
    if (!btn) return;
    var id = parseInt(btn.dataset.id);
    var m  = MARMITAS.find(function (x) { return x.id === id; });
    if (!m) return;
    adicionarItem(m);
    var orig = btn.textContent;
    btn.textContent = '✅ Ok!';
    btn.style.background = 'var(--verde-dk)';
    setTimeout(function () { btn.textContent = orig; btn.style.background = ''; }, 1200);
  });

  // Sacola
  sacolaBtn.addEventListener('click', abrirSacola);
  if (heroSacBtn) heroSacBtn.addEventListener('click', abrirSacola);
  sacolaX.addEventListener('click', fecharSacola);
  overlay.addEventListener('click', fecharSacola);
  btnFinal.addEventListener('click', finalizarPedido);

  // Menu mobile
  hamburger.addEventListener('click', function () {
    hamburger.classList.toggle('open');
    nav.classList.toggle('open');
  });
  document.querySelectorAll('.nl').forEach(function (l) {
    l.addEventListener('click', function () { hamburger.classList.remove('open'); nav.classList.remove('open'); });
  });

  // Voltar ao topo
  backTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

  // Links âncora
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var alvo = document.querySelector(this.getAttribute('href'));
      if (!alvo) return;
      e.preventDefault();
      window.scrollTo({ top: alvo.getBoundingClientRect().top + window.scrollY - header.offsetHeight - 6, behavior: 'smooth' });
    });
  });

  // Galeria drag
  var gal = document.querySelector('.gal-strip');
  if (gal) {
    var drag=false,ix=0,si=0;
    gal.addEventListener('mousedown',  function(e){drag=true;ix=e.pageX-gal.offsetLeft;si=gal.scrollLeft;gal.style.cursor='grabbing'});
    gal.addEventListener('mouseleave', function(){drag=false;gal.style.cursor=''});
    gal.addEventListener('mouseup',    function(){drag=false;gal.style.cursor=''});
    gal.addEventListener('mousemove',  function(e){if(!drag)return;e.preventDefault();gal.scrollLeft=si-(e.pageX-gal.offsetLeft-ix)*1.5});
  }
}

function abrirSacola()  { sacolaEl.classList.add('open'); overlay.classList.add('show'); document.body.style.overflow='hidden'; }
function fecharSacola() { sacolaEl.classList.remove('open'); overlay.classList.remove('show'); document.body.style.overflow=''; }

// ================================================================
// SCROLL
// ================================================================
function iniciarScroll() {
  var secs  = document.querySelectorAll('section[id]');
  var links = document.querySelectorAll('.nl');

  window.addEventListener('scroll', function () {
    var y    = window.scrollY;
    var docH = document.documentElement.scrollHeight - window.innerHeight;
    scrollBarEl.style.width = ((y/docH)*100) + '%';
    header.classList.toggle('scrolled', y > 60);
    backTop.classList.toggle('visible', y > 400);

    document.querySelectorAll('.reveal:not(.visible)').forEach(function (el) {
      if (el.getBoundingClientRect().top < window.innerHeight * .9) el.classList.add('visible');
    });

    var off = header.offsetHeight + 30;
    secs.forEach(function (s) {
      var top = s.offsetTop - off;
      if (y >= top && y < top + s.offsetHeight) {
        links.forEach(function (l) { l.classList.remove('active'); });
        var a = document.querySelector('.nl[href="#' + s.id + '"]');
        if (a) a.classList.add('active');
      }
    });
  }, { passive: true });
}
// ── VITRINE CARROSSEL – auto-scroll infinito ──────
(function() {
  var track = document.getElementById('vitrineTrack');
  var prevBtn  = document.getElementById('vitPrev');
  var nextBtn  = document.getElementById('vitNext');
  var pauseBtn = document.getElementById('vitPause');
  if (!track) return;

  // Duplica os cards para efeito infinito
  var origCards = Array.from(track.querySelectorAll('.vitrine-card'));
  origCards.forEach(function(c) {
    track.appendChild(c.cloneNode(true));
  });

  var SPEED   = 0.6;   // px por frame
  var paused  = false;
  var raf     = null;
  var isDragging = false;
  var startX  = 0;
  var startScroll = 0;

  function getCardW() {
    var c = track.querySelector('.vitrine-card');
    return c ? c.offsetWidth + 16 : 276;
  }

  var halfWidth = 0;
  function calcHalf() {
    halfWidth = origCards.length * getCardW();
  }
  calcHalf();
  window.addEventListener('resize', calcHalf);

  // Loop infinito: ao atingir metade do scroll, volta ao início (imperceptível)
  function autoScroll() {
    if (!paused && !isDragging) {
      track.scrollLeft += SPEED;
      if (track.scrollLeft >= halfWidth) {
        track.scrollLeft = 0;
      }
    }
    raf = requestAnimationFrame(autoScroll);
  }
  raf = requestAnimationFrame(autoScroll);

  // Prev / Next por card
  function stepBy(dir) {
    var cw = getCardW();
    track.scrollLeft += dir * cw * 1;
    if (track.scrollLeft >= halfWidth) track.scrollLeft = 0;
    if (track.scrollLeft < 0) track.scrollLeft = halfWidth - cw;
  }
  if (prevBtn) prevBtn.addEventListener('click', function() { stepBy(-1); });
  if (nextBtn) nextBtn.addEventListener('click', function() { stepBy(1); });

  // Pause / Play
  if (pauseBtn) pauseBtn.addEventListener('click', function() {
    paused = !paused;
    pauseBtn.textContent = paused ? '▶' : '⏸';
  });

  // Pause ao hover
  track.addEventListener('mouseenter', function() { paused = true; });
  track.addEventListener('mouseleave', function() { if (!isDragging) paused = false; });

  // Drag to scroll
  track.addEventListener('mousedown', function(e) {
    isDragging = true;
    paused = true;
    startX = e.pageX;
    startScroll = track.scrollLeft;
    track.classList.add('is-dragging');
  });
  window.addEventListener('mouseup', function() {
    if (!isDragging) return;
    isDragging = false;
    paused = false;
    track.classList.remove('is-dragging');
  });
  window.addEventListener('mousemove', function(e) {
    if (!isDragging) return;
    var dx = e.pageX - startX;
    track.scrollLeft = startScroll - dx;
    if (track.scrollLeft >= halfWidth) track.scrollLeft = 0;
    if (track.scrollLeft < 0) track.scrollLeft = halfWidth - 1;
  });

  // Touch
  track.addEventListener('touchstart', function(e) {
    isDragging = true;
    paused = true;
    startX = e.touches[0].pageX;
    startScroll = track.scrollLeft;
  }, { passive: true });
  track.addEventListener('touchend', function() {
    isDragging = false;
    paused = false;
  }, { passive: true });
  track.addEventListener('touchmove', function(e) {
    if (!isDragging) return;
    var dx = e.touches[0].pageX - startX;
    track.scrollLeft = startScroll - dx;
    if (track.scrollLeft >= halfWidth) track.scrollLeft = 0;
    if (track.scrollLeft < 0) track.scrollLeft = halfWidth - 1;
  }, { passive: true });
})();
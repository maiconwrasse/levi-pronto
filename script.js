// ================================================================
// script.js – Lévi · Complexo 34
// Sistema de pedidos com lógica de planos e pop-up de sugestão
// ================================================================

// ── Número WhatsApp ──────────────────────────
var WHATSAPP = '5555996631402';

// ── Planos de compra ─────────────────────────
// Edite preços aqui se precisar
var planos = [
  { id: 'avulso',    nome: 'Avulso',          unidades: 1,  preco: 22.90, icon: '🍱', badge: '' },
  { id: 'semanal',   nome: 'Plano Semanal',   unidades: 7,  preco: 21.90, icon: '📅', badge: 'Mais pedido' },
  { id: 'quinzenal', nome: 'Plano Quinzenal', unidades: 15, preco: 20.90, icon: '🗓️', badge: '' },
  { id: 'mensal',    nome: 'Plano Mensal',    unidades: 30, preco: 19.90, icon: '💎', badge: 'Melhor preço' }
];

// ── Cardápio: 12 marmitas ────────────────────
// Para adicionar: copie um objeto e ajuste os campos
var marmitas = [
  { id:1,  num:'1',  proteina:'Frango Grelhado',           carbo:'Arroz',            legumes:'Legumes Diversos', imagem:'WhatsApp_Image_2026-05-09_at_14_53_54.jpeg' },
  { id:2,  num:'2',  proteina:'Frango Grelhado',           carbo:'Arroz + Feijão',   legumes:'Legumes Diversos', imagem:'WhatsApp_Image_2026-05-09_at_14_53_54.jpeg' },
  { id:3,  num:'3',  proteina:'Carne Moída',               carbo:'Arroz + Lentilha', legumes:'Legumes Diversos', imagem:'WhatsApp_Image_2026-05-09_at_14_53_54.jpeg' },
  { id:4,  num:'4',  proteina:'Escalópes Grelhado',        carbo:'Arroz',            legumes:'Legumes Diversos', imagem:'WhatsApp_Image_2026-05-09_at_14_53_54.jpeg' },
  { id:5,  num:'5',  proteina:'Frango ao Molho',           carbo:'Macarrão',         legumes:'Legumes Diversos', imagem:'WhatsApp_Image_2026-05-09_at_14_53_54.jpeg' },
  { id:6,  num:'6',  proteina:'Carne Moída',               carbo:'Polenta',          legumes:'Legumes Diversos', imagem:'WhatsApp_Image_2026-05-09_at_14_53_54.jpeg' },
  { id:7,  num:'7',  proteina:'Frango Desfiado',           carbo:'Purê de Cabotiá',  legumes:'Legumes Diversos', imagem:'WhatsApp_Image_2026-05-09_at_14_53_54.jpeg' },
  { id:8,  num:'8',  proteina:'Strogonoff Light de Frango',carbo:'Arroz',            legumes:'Legumes Diversos', imagem:'WhatsApp_Image_2026-05-09_at_14_53_54.jpeg' },
  { id:9,  num:'9',  proteina:'Almôndega de Carne',        carbo:'Macarrão',         legumes:'Legumes Diversos', imagem:'WhatsApp_Image_2026-05-09_at_14_53_54.jpeg' },
  { id:10, num:'10', proteina:'Frango Desfiado',           carbo:'Purê de Mandioca', legumes:'Legumes Diversos', imagem:'WhatsApp_Image_2026-05-09_at_14_53_54.jpeg' },
  { id:11, num:'11', proteina:'Frango Acebolado',          carbo:'Purê de Batatas',  legumes:'Legumes Diversos', imagem:'WhatsApp_Image_2026-05-09_at_14_53_54.jpeg' },
  { id:12, num:'12', proteina:'Frango Xadrez',             carbo:'Macarrão',         legumes:'Legumes Diversos', imagem:'WhatsApp_Image_2026-05-09_at_14_53_54.jpeg' }
];

// ── Estado do app ────────────────────────────
var planoAtivo   = planos[0]; // começa no avulso
var sacola       = [];
var popupPlano   = null;      // plano sugerido no pop-up
var popupPendente= null;      // marmita pendente de confirmação

// ── DOM ──────────────────────────────────────
var header        = document.getElementById('header');
var scrollBarEl   = document.getElementById('scrollBar');
var nav           = document.getElementById('nav');
var hamburger     = document.getElementById('hamburger');
var backTop       = document.getElementById('backTop');
var sacolaBtn     = document.getElementById('sacolaBtn');
var heroSacolaBtn = document.getElementById('heroSacolaBtn');
var sacolaEl      = document.getElementById('sacola');
var sacolaX       = document.getElementById('sacolaX');
var overlay       = document.getElementById('overlay');
var sacolaLista   = document.getElementById('sacolaLista');
var sacolaVazia   = document.getElementById('sacolaVazia');
var sacolaRodape  = document.getElementById('sacolaRodape');
var sacolaCount   = document.getElementById('sacolaCount');
var subtotalEl    = document.getElementById('subtotal');
var totalEl       = document.getElementById('total');
var btnFinalizar  = document.getElementById('btnFinalizar');
var formErro      = document.getElementById('formErro');
var productsGrid  = document.getElementById('productsGrid');
var planoTabs     = document.getElementById('planoTabs');
var planoResumo   = document.getElementById('planoResumo');
var planosCards   = document.getElementById('planosCards');
var popupBg       = document.getElementById('popupBg');
var popupTitulo   = document.getElementById('popupTitulo');
var popupMsg      = document.getElementById('popupMsg');
var popupSim      = document.getElementById('popupSim');
var popupNao      = document.getElementById('popupNao');

// ── Init ─────────────────────────────────────
document.addEventListener('DOMContentLoaded', function () {
  renderizarPlanosCards();
  renderizarPlanoTabs();
  renderizarCards();
  iniciarEventos();
  iniciarScroll();
  animarContadores();
});

// ================================================================
// 1. CARDS DE PLANO (seção #planos)
// ================================================================
function renderizarPlanosCards() {
  planosCards.innerHTML = '';
  planos.forEach(function (p) {
    var totalPlano = (p.preco * p.unidades).toFixed(2).replace('.', ',');
    var div = document.createElement('div');
    div.className = 'plano-card reveal' + (p.id === planoAtivo.id ? ' ativo' : '');
    div.setAttribute('data-plano', p.id);

    var badgeHtml = p.badge
      ? '<div class="plano-card-badge">' + p.badge + '</div>'
      : '';

    var totalHtml = p.id === 'avulso'
      ? '<div class="plano-card-total">Sem compromisso de quantidade</div>'
      : '<div class="plano-card-total">' + p.unidades + ' un = <strong>R$ ' + totalPlano + '</strong></div>';

    div.innerHTML =
      badgeHtml +
      '<div class="plano-card-check">✓</div>' +
      '<div class="plano-card-icon">' + p.icon + '</div>' +
      '<div class="plano-card-nome">' + p.nome + '</div>' +
      '<div class="plano-card-un">' + (p.id === 'avulso' ? 'Por unidade' : p.unidades + ' marmitas') + '</div>' +
      '<div class="plano-card-preco-un">R$ ' + p.preco.toFixed(2).replace('.', ',') + '<small>/unidade</small></div>' +
      totalHtml;

    div.addEventListener('click', function () {
      selecionarPlano(p);
    });

    planosCards.appendChild(div);
    setTimeout(function () { div.classList.add('visible'); }, 50);
  });
}

// ================================================================
// 2. ABAS DE PLANO (seção #cardapio)
// ================================================================
function renderizarPlanoTabs() {
  planoTabs.innerHTML = '';
  planos.forEach(function (p) {
    var btn = document.createElement('button');
    btn.className = 'plano-tab' + (p.id === planoAtivo.id ? ' ativo' : '');
    btn.setAttribute('data-plano', p.id);
    btn.innerHTML =
      '<span>' + p.nome + '</span>' +
      '<span class="tab-preco">R$ ' + p.preco.toFixed(2).replace('.', ',') + '/un</span>';
    btn.addEventListener('click', function () { selecionarPlano(p); });
    planoTabs.appendChild(btn);
  });

  // Resumo
  if (planoAtivo.id === 'avulso') {
    planoResumo.innerHTML = '<strong>Avulso:</strong> R$ ' + planoAtivo.preco.toFixed(2).replace('.', ',') + '/un · sem compromisso de quantidade.';
  } else {
    var tot = (planoAtivo.preco * planoAtivo.unidades).toFixed(2).replace('.', ',');
    planoResumo.innerHTML =
      '<strong>' + planoAtivo.nome + ':</strong> ' +
      planoAtivo.unidades + ' unidades × R$ ' + planoAtivo.preco.toFixed(2).replace('.', ',') +
      ' = <strong>R$ ' + tot + ' total</strong>';
  }
}

// ── Selecionar plano (sincroniza cards + abas + sacola) ──────────
function selecionarPlano(p) {
  planoAtivo = p;
  renderizarPlanosCards();
  renderizarPlanoTabs();
  renderizarCards();
  atualizarSacola();
}

// ================================================================
// 3. CARDS DE MARMITA
// ================================================================
function renderizarCards() {
  productsGrid.innerHTML = '';
  marmitas.forEach(function (m, idx) {
    var precoUn = planoAtivo.preco.toFixed(2).replace('.', ',');
    var card = document.createElement('div');
    card.className = 'card reveal';
    card.innerHTML =
      '<div class="card-img">' +
        '<img src="' + m.imagem + '" alt="Marmita ' + m.num + '" loading="lazy"/>' +
        '<span class="card-num">Cardápio ' + m.num + '</span>' +
      '</div>' +
      '<div class="card-body">' +
        '<h3>Marmita ' + m.num + ' – ' + m.proteina + '</h3>' +
        '<div class="card-macro">' +
          '<span class="macro-tag prot">🍗 ' + m.proteina + ' 120g</span>' +
          '<span class="macro-tag carb">🍚 ' + m.carbo + ' 100g</span>' +
          '<span class="macro-tag leg">🥦 ' + m.legumes + ' 80g</span>' +
        '</div>' +
        '<div class="card-preco-wrap">' +
          '<div class="card-preco">R$ ' + precoUn + '<small>' + planoAtivo.nome + '</small></div>' +
          '<button class="btn-add" data-id="' + m.id + '">+ Adicionar</button>' +
        '</div>' +
      '</div>';
    productsGrid.appendChild(card);
    setTimeout(function () { card.classList.add('visible'); }, idx * 50);
  });
}

// ================================================================
// 4. LÓGICA DE SUGESTÃO DE PLANO
// Calcula total de marmitas avulsas na sacola e sugere upgrade
// ================================================================
function verificarSugestaoPlano() {
  if (planoAtivo.id !== 'avulso') return; // só sugere se estiver no avulso

  // Conta total de unidades avulsas na sacola
  var totalAvulso = sacola.reduce(function (acc, item) {
    return item.plano.id === 'avulso' ? acc + item.qtd : acc;
  }, 0);

  // Thresholds de sugestão
  var sugestao = null;
  if (totalAvulso >= 30) {
    sugestao = planos.find(function (p) { return p.id === 'mensal'; });
  } else if (totalAvulso >= 15) {
    sugestao = planos.find(function (p) { return p.id === 'quinzenal'; });
  } else if (totalAvulso >= 7) {
    sugestao = planos.find(function (p) { return p.id === 'semanal'; });
  }

  if (sugestao) {
    abrirPopupSugestao(sugestao, totalAvulso);
  }
}

// ================================================================
// 5. POP-UP DE SUGESTÃO
// ================================================================
function abrirPopupSugestao(planoSugerido, qtdAtual) {
  popupPlano = planoSugerido;

  var economia = ((planos[0].preco - planoSugerido.preco) * qtdAtual).toFixed(2).replace('.', ',');
  var totalSugerido = (planoSugerido.preco * planoSugerido.unidades).toFixed(2).replace('.', ',');

  popupTitulo.textContent = '💡 Você pode economizar!';
  popupMsg.innerHTML =
    'Você já tem <strong>' + qtdAtual + ' marmitas</strong> no carrinho. ' +
    'Com o <strong>' + planoSugerido.nome + '</strong> você paga apenas ' +
    '<strong>R$ ' + planoSugerido.preco.toFixed(2).replace('.', ',') + '/un</strong> ' +
    'e economiza <strong>R$ ' + economia + '</strong> nessa compra! ' +
    '<br/><br/>Quer migrar para o ' + planoSugerido.nome + '?';

  popupBg.classList.add('show');
  document.body.style.overflow = 'hidden';
}

function fecharPopup() {
  popupBg.classList.remove('show');
  popupPlano = null;
  document.body.style.overflow = '';
}

// ================================================================
// 6. LÓGICA DE CUSTO MISTO
// Ex: 10 unidades avulsas = 7 no plano semanal + 3 avulsas
// Essa função recalcula os preços da sacola ao mudar o plano
// ================================================================
function recalcularPrecosMistos() {
  if (planoAtivo.id === 'avulso') return;

  var limiteDoPlano = planoAtivo.unidades; // ex: 7 semanal, 15 quinzenal, 30 mensal
  var contagem = 0;

  // Atualiza cada item: os primeiros N ganham o preço do plano, o restante fica avulso
  sacola.forEach(function (item) {
    for (var q = 0; q < item.qtd; q++) {
      if (contagem < limiteDoPlano) {
        item.plano  = planoAtivo;
        item.preco  = planoAtivo.preco;
      } else {
        item.plano  = planos[0]; // avulso
        item.preco  = planos[0].preco;
      }
      contagem++;
    }
  });
}

// ================================================================
// 7. SACOLA: ADICIONAR
// ================================================================
function adicionarNaSacola(marmita) {
  var chave = marmita.id + '-' + planoAtivo.id;
  var existente = sacola.find(function (i) { return i.chave === chave; });

  if (existente) {
    existente.qtd++;
  } else {
    sacola.push({
      chave:   chave,
      marmita: marmita,
      plano:   Object.assign({}, planoAtivo),
      preco:   planoAtivo.preco,
      qtd:     1
    });
  }

  atualizarSacola();

  // Verifica sugestão de upgrade de plano
  verificarSugestaoPlano();

  // Pulsar botão
  sacolaBtn.style.transform = 'scale(1.18)';
  setTimeout(function () { sacolaBtn.style.transform = ''; }, 220);
}

// ================================================================
// 8. SACOLA: ATUALIZAR VISUAL
// ================================================================
function atualizarSacola() {
  var totalItens = sacola.reduce(function (acc, i) { return acc + i.qtd; }, 0);
  var totalValor = sacola.reduce(function (acc, i) { return acc + i.preco * i.qtd; }, 0);

  sacolaCount.textContent = totalItens;

  if (sacola.length === 0) {
    sacolaVazia.style.display  = 'flex';
    sacolaRodape.style.display = 'none';
    sacolaLista.innerHTML      = '';
    return;
  }

  sacolaVazia.style.display  = 'none';
  sacolaRodape.style.display = 'block';

  var fmt = function (v) { return 'R$ ' + v.toFixed(2).replace('.', ','); };
  subtotalEl.textContent = fmt(totalValor);
  totalEl.textContent    = fmt(totalValor);

  // Renderiza itens
  sacolaLista.innerHTML = '';
  sacola.forEach(function (item) {
    var div = document.createElement('div');
    div.className = 'sacola-item';
    div.innerHTML =
      '<img class="item-img" src="' + item.marmita.imagem + '" alt="Marmita ' + item.marmita.num + '"/>' +
      '<div class="item-info">' +
        '<div class="item-nome">Marmita ' + item.marmita.num + ' – ' + item.marmita.proteina + '</div>' +
        '<div class="item-plano">' + item.plano.nome + ' · R$ ' + item.preco.toFixed(2).replace('.', ',') + '/un</div>' +
        '<div class="item-preco">' + fmt(item.preco * item.qtd) + '</div>' +
      '</div>' +
      '<div class="item-ctrl">' +
        '<button class="ctrl-btn ctrl-menos" data-chave="' + item.chave + '">−</button>' +
        '<span class="ctrl-qtd">' + item.qtd + '</span>' +
        '<button class="ctrl-btn ctrl-mais" data-chave="' + item.chave + '">+</button>' +
        '<button class="ctrl-del" data-chave="' + item.chave + '" title="Remover">🗑️</button>' +
      '</div>';
    sacolaLista.appendChild(div);
  });

  // Botões de qty
  sacolaLista.querySelectorAll('.ctrl-menos').forEach(function (b) {
    b.addEventListener('click', function () { alterarQtd(this.dataset.chave, -1); });
  });
  sacolaLista.querySelectorAll('.ctrl-mais').forEach(function (b) {
    b.addEventListener('click', function () { alterarQtd(this.dataset.chave, +1); });
  });
  sacolaLista.querySelectorAll('.ctrl-del').forEach(function (b) {
    b.addEventListener('click', function () { removerItem(this.dataset.chave); });
  });
}

// ================================================================
// 9. ALTERAR QTD / REMOVER
// ================================================================
function alterarQtd(chave, delta) {
  var item = sacola.find(function (i) { return i.chave === chave; });
  if (!item) return;
  item.qtd += delta;
  if (item.qtd <= 0) { removerItem(chave); return; }
  atualizarSacola();
  if (delta > 0) verificarSugestaoPlano();
}
function removerItem(chave) {
  sacola = sacola.filter(function (i) { return i.chave !== chave; });
  atualizarSacola();
}

// ================================================================
// 10. FINALIZAR PEDIDO
// ================================================================
function finalizarPedido() {
  var nome    = document.getElementById('fNome').value.trim();
  var end     = document.getElementById('fEndereco').value.trim();
  var bairro  = document.getElementById('fBairro').value.trim();
  var pagEl   = document.querySelector('input[name="pag"]:checked');
  var obs     = document.getElementById('fObs').value.trim();

  if (!nome || !end || !bairro || !pagEl) {
    formErro.textContent = '⚠️ Preencha nome, endereço, bairro e forma de pagamento.';
    formErro.classList.add('show');
    formErro.scrollIntoView({ behavior: 'smooth', block: 'center' });
    return;
  }
  formErro.classList.remove('show');

  // Agrupa itens por plano para a mensagem
  var grupos = {};
  sacola.forEach(function (item) {
    var chave = item.plano.id;
    if (!grupos[chave]) grupos[chave] = { plano: item.plano, itens: [] };
    grupos[chave].itens.push(item);
  });

  var listaItens = '';
  var totalValor = 0;

  Object.keys(grupos).forEach(function (k) {
    var g = grupos[k];
    g.itens.forEach(function (item) {
      var precoUn  = item.preco.toFixed(2).replace('.', ',');
      var precoTot = (item.preco * item.qtd).toFixed(2).replace('.', ',');
      if (item.plano.id === 'avulso') {
        listaItens += item.qtd + 'x Marmita ' + item.marmita.num + ' (' + item.marmita.proteina + ') – Avulso – R$ ' + precoUn + '/un = R$ ' + precoTot + '\n';
      } else {
        listaItens += item.qtd + 'x Marmita ' + item.marmita.num + ' (' + item.marmita.proteina + ') – ' + item.plano.nome + ' (' + item.plano.unidades + ' un × R$ ' + precoUn + ') = R$ ' + precoTot + '\n';
      }
      totalValor += item.preco * item.qtd;
    });
  });

  var msg =
    'Olá! Quero fazer um pedido na Lévi 🍱\n\n' +
    '👤 *Nome:* ' + nome + '\n' +
    '📍 *Endereço:* ' + end + '\n' +
    '🏘️ *Bairro:* ' + bairro + '\n' +
    '💳 *Pagamento:* ' + pagEl.value + '\n\n' +
    '🛍️ *Pedido:*\n' + listaItens + '\n' +
    '💰 *Total: R$ ' + totalValor.toFixed(2).replace('.', ',') + '*' +
    (obs ? '\n\n📝 *Observações:* ' + obs : '');

  window.open('https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(msg), '_blank');
}

// ================================================================
// 11. EVENTOS
// ================================================================
function iniciarEventos() {

  // Adicionar à sacola (delegação)
  productsGrid.addEventListener('click', function (e) {
    var btn = e.target.closest('.btn-add');
    if (!btn) return;
    var id = parseInt(btn.getAttribute('data-id'));
    var marmita = marmitas.find(function (m) { return m.id === id; });
    if (!marmita) return;
    adicionarNaSacola(marmita);
    feedbackBotao(btn);
  });

  // Pop-up: aceitar plano sugerido
  popupSim.addEventListener('click', function () {
    if (popupPlano) {
      selecionarPlano(popupPlano);
      fecharPopup();
      abrirSacola();
    }
  });

  // Pop-up: recusar
  popupNao.addEventListener('click', fecharPopup);
  popupBg.addEventListener('click', function (e) {
    if (e.target === popupBg) fecharPopup();
  });

  // Sacola
  sacolaBtn.addEventListener('click', abrirSacola);
  if (heroSacolaBtn) heroSacolaBtn.addEventListener('click', abrirSacola);
  sacolaX.addEventListener('click', fecharSacola);
  overlay.addEventListener('click', fecharSacola);

  // Finalizar
  btnFinalizar.addEventListener('click', finalizarPedido);

  // Menu mobile
  hamburger.addEventListener('click', function () {
    hamburger.classList.toggle('open');
    nav.classList.toggle('open');
  });
  document.querySelectorAll('.nav-link').forEach(function (l) {
    l.addEventListener('click', function () {
      hamburger.classList.remove('open');
      nav.classList.remove('open');
    });
  });

  // Voltar ao topo
  backTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

  // Links âncora suaves
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var alvo = document.querySelector(this.getAttribute('href'));
      if (!alvo) return;
      e.preventDefault();
      window.scrollTo({ top: alvo.getBoundingClientRect().top + window.scrollY - header.offsetHeight - 8, behavior: 'smooth' });
    });
  });

  // Galeria drag
  var galeria = document.querySelector('.gallery-strip');
  if (galeria) {
    var drag = false, iniX = 0, scrollIni = 0;
    galeria.addEventListener('mousedown', function (e) { drag = true; iniX = e.pageX - galeria.offsetLeft; scrollIni = galeria.scrollLeft; galeria.style.cursor = 'grabbing'; });
    galeria.addEventListener('mouseleave', function () { drag = false; galeria.style.cursor = ''; });
    galeria.addEventListener('mouseup',    function () { drag = false; galeria.style.cursor = ''; });
    galeria.addEventListener('mousemove',  function (e) { if (!drag) return; e.preventDefault(); galeria.scrollLeft = scrollIni - (e.pageX - galeria.offsetLeft - iniX) * 1.5; });
  }
}

// ================================================================
// 12. SACOLA: ABRIR / FECHAR
// ================================================================
function abrirSacola() {
  sacolaEl.classList.add('open');
  overlay.classList.add('show');
  document.body.style.overflow = 'hidden';
}
function fecharSacola() {
  sacolaEl.classList.remove('open');
  overlay.classList.remove('show');
  document.body.style.overflow = '';
}

// ================================================================
// 13. SCROLL: header, barra, reveal, nav ativo, back-top
// ================================================================
function iniciarScroll() {
  var secoes = document.querySelectorAll('section[id]');
  var links  = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', function () {
    var y   = window.scrollY;
    var docH = document.documentElement.scrollHeight - window.innerHeight;
    scrollBarEl.style.width = ((y / docH) * 100) + '%';
    header.classList.toggle('scrolled', y > 50);
    backTop.classList.toggle('visible', y > 400);

    document.querySelectorAll('.reveal:not(.visible)').forEach(function (el) {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.9) el.classList.add('visible');
    });

    var off = header.offsetHeight + 30;
    secoes.forEach(function (sec) {
      var top = sec.offsetTop - off;
      if (y >= top && y < top + sec.offsetHeight) {
        links.forEach(function (l) { l.classList.remove('active'); });
        var ativo = document.querySelector('.nav-link[href="#' + sec.id + '"]');
        if (ativo) ativo.classList.add('active');
      }
    });
  }, { passive: true });
}

// ================================================================
// 14. CONTADORES DO HERO
// ================================================================
function animarContadores() {
  var els = document.querySelectorAll('.count');
  var ok  = false;
  function rodar() {
    if (ok) return;
    var hero = document.getElementById('inicio');
    if (hero && hero.getBoundingClientRect().bottom > 0) {
      ok = true;
      els.forEach(function (el) {
        var alvo = parseInt(el.getAttribute('data-target'), 10);
        var atual = 0, passo = alvo / 60;
        var t = setInterval(function () {
          atual += passo;
          if (atual >= alvo) { atual = alvo; clearInterval(t); }
          el.textContent = Math.floor(atual);
        }, 16);
      });
    }
  }
  window.addEventListener('scroll', rodar, { passive: true });
  rodar();
}

// ================================================================
// 15. FEEDBACK VISUAL NO BOTÃO ADICIONAR
// ================================================================
function feedbackBotao(btn) {
  var original = btn.textContent;
  btn.textContent      = '✅ Adicionado!';
  btn.style.background = 'var(--verde)';
  setTimeout(function () {
    btn.textContent      = original;
    btn.style.background = '';
  }, 1400);
}
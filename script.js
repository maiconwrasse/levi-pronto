// =============================================
// script.js – Lévi Comida Saudável
// Interatividade completa e comentada
// =============================================

document.addEventListener('DOMContentLoaded', function () {

  // ── Referências ──────────────────────────────
  const header       = document.getElementById('header');
  const hamburger    = document.getElementById('hamburger');
  const nav          = document.getElementById('nav');
  const navLinks     = document.querySelectorAll('.nav-link');
  const scrollBar    = document.getElementById('scrollProgress');
  const backTop      = document.getElementById('backTop');
  const sections     = document.querySelectorAll('section[id]');
  const aosEls       = document.querySelectorAll('[data-aos]');
  const filterBtns   = document.querySelectorAll('.fbtn');
  const cards        = document.querySelectorAll('.card');
  const countEls     = document.querySelectorAll('.count');


  // =============================================
  // 1. HEADER: sombra + barra de progresso ao rolar
  // =============================================
  function onScroll() {
    const scrollTop    = window.scrollY;
    const docHeight    = document.documentElement.scrollHeight - window.innerHeight;
    const progress     = (scrollTop / docHeight) * 100;

    // Barra de progresso
    scrollBar.style.width = progress + '%';

    // Adiciona classe ao passar de 60px
    if (scrollTop > 60) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Botão voltar ao topo
    if (scrollTop > 400) {
      backTop.classList.add('visible');
    } else {
      backTop.classList.remove('visible');
    }

    // Verifica reveal e link ativo
    checkReveal();
    highlightNav();
  }

  window.addEventListener('scroll', onScroll, { passive: true });


  // =============================================
  // 2. MENU MOBILE
  // =============================================
  hamburger.addEventListener('click', function () {
    hamburger.classList.toggle('open');
    nav.classList.toggle('open');
  });

  // Fecha ao clicar em um link
  document.querySelectorAll('.nav-link, .nav-cta').forEach(function (link) {
    link.addEventListener('click', function () {
      hamburger.classList.remove('open');
      nav.classList.remove('open');
    });
  });


  // =============================================
  // 3. SCROLL SUAVE com offset do header
  // =============================================
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = header.offsetHeight + 10;
      const top    = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });


  // =============================================
  // 4. BOTÃO VOLTAR AO TOPO
  // =============================================
  backTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });


  // =============================================
  // 5. ANIMAÇÕES DE REVEAL (Intersection Observer)
  //    Mais performático que calcular no scroll
  // =============================================
  var revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('aos-animate');
        revealObserver.unobserve(entry.target); // revela só uma vez
      }
    });
  }, { threshold: 0.12 });

  aosEls.forEach(function (el) {
    revealObserver.observe(el);
  });

  // Fallback simples para navegadores antigos
  function checkReveal() {
    aosEls.forEach(function (el) {
      var top = el.getBoundingClientRect().top;
      if (top < window.innerHeight * 0.9) {
        el.classList.add('aos-animate');
      }
    });
  }


  // =============================================
  // 6. DESTAQUE DO LINK ATIVO NO NAV
  // =============================================
  function highlightNav() {
    var offset = header.offsetHeight + 40;
    sections.forEach(function (section) {
      var top    = section.offsetTop - offset;
      var bottom = top + section.offsetHeight;
      var scroll = window.scrollY;
      var id     = section.getAttribute('id');

      if (scroll >= top && scroll < bottom) {
        navLinks.forEach(function (link) { link.classList.remove('active'); });
        var active = document.querySelector('.nav-link[href="#' + id + '"]');
        if (active) active.classList.add('active');
      }
    });
  }


  // =============================================
  // 7. FILTRO DE PRODUTOS
  // =============================================
  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      // Atualiza botão ativo
      filterBtns.forEach(function (b) { b.classList.remove('active'); });
      this.classList.add('active');

      var filter = this.getAttribute('data-filter');

      cards.forEach(function (card) {
        var cat = card.getAttribute('data-cat');
        if (filter === 'all' || cat === filter) {
          card.classList.remove('hidden');
          card.style.display = '';
        } else {
          card.classList.add('hidden');
          // Esconde com pequeno delay para a animação
          setTimeout(function () {
            if (card.classList.contains('hidden')) card.style.display = 'none';
          }, 320);
        }
      });
    });
  });


  // =============================================
  // 8. CONTADOR ANIMADO nas estatísticas do hero
  // =============================================
  var counted = false;

  function animateCounts() {
    if (counted) return;
    var heroSection = document.getElementById('inicio');
    if (!heroSection) return;
    var rect = heroSection.getBoundingClientRect();
    // Quando o hero está na tela
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      counted = true;
      countEls.forEach(function (el) {
        var target   = parseInt(el.getAttribute('data-target'), 10);
        var duration = 1400; // ms
        var step     = target / (duration / 16); // ~60fps
        var current  = 0;

        var timer = setInterval(function () {
          current += step;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          el.textContent = Math.floor(current);
        }, 16);
      });
    }
  }

  window.addEventListener('scroll', animateCounts, { passive: true });
  animateCounts(); // tenta na carga


  // =============================================
  // 9. HOVER nos cards: efeito de tilt suave
  // =============================================
  cards.forEach(function (card) {
    card.addEventListener('mousemove', function (e) {
      var rect   = card.getBoundingClientRect();
      var x      = e.clientX - rect.left;
      var y      = e.clientY - rect.top;
      var cx     = rect.width / 2;
      var cy     = rect.height / 2;
      var tiltX  = ((y - cy) / cy) * 4;  // máx 4deg
      var tiltY  = ((cx - x) / cx) * 4;
      card.style.transform = 'translateY(-8px) rotateX(' + tiltX + 'deg) rotateY(' + tiltY + 'deg)';
    });

    card.addEventListener('mouseleave', function () {
      card.style.transform = '';
    });
  });


  // =============================================
  // 10. GALERIA: scroll automático lento (parallax)
  // =============================================
  var galleryStrip = document.querySelector('.gallery-strip');
  if (galleryStrip) {
    var isDragging  = false;
    var startX      = 0;
    var scrollLeft  = 0;

    // Drag para rolar a galeria no desktop
    galleryStrip.addEventListener('mousedown', function (e) {
      isDragging = true;
      startX     = e.pageX - galleryStrip.offsetLeft;
      scrollLeft = galleryStrip.scrollLeft;
      galleryStrip.style.cursor = 'grabbing';
    });
    galleryStrip.addEventListener('mouseleave', function () {
      isDragging = false;
      galleryStrip.style.cursor = '';
    });
    galleryStrip.addEventListener('mouseup', function () {
      isDragging = false;
      galleryStrip.style.cursor = '';
    });
    galleryStrip.addEventListener('mousemove', function (e) {
      if (!isDragging) return;
      e.preventDefault();
      var x    = e.pageX - galleryStrip.offsetLeft;
      var walk = (x - startX) * 1.5;
      galleryStrip.scrollLeft = scrollLeft - walk;
    });
  }


  // =============================================
  // 11. RIPPLE nos botões principais
  // =============================================
  document.querySelectorAll('.btn, .cbtn, .wbtn').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      var ripple = document.createElement('span');
      var rect   = btn.getBoundingClientRect();
      var size   = Math.max(rect.width, rect.height);
      ripple.style.cssText = [
        'position:absolute',
        'border-radius:50%',
        'background:rgba(255,255,255,.35)',
        'pointer-events:none',
        'width:'  + size + 'px',
        'height:' + size + 'px',
        'left:'   + (e.clientX - rect.left  - size / 2) + 'px',
        'top:'    + (e.clientY - rect.top   - size / 2) + 'px',
        'transform:scale(0)',
        'animation:rippleAnim .55s ease-out forwards'
      ].join(';');

      btn.style.position = 'relative';
      btn.style.overflow = 'hidden';
      btn.appendChild(ripple);

      setTimeout(function () { ripple.remove(); }, 600);
    });
  });

  // CSS do ripple injetado dinamicamente
  var rippleStyle = document.createElement('style');
  rippleStyle.textContent = '@keyframes rippleAnim { to { transform:scale(2.5); opacity:0; } }';
  document.head.appendChild(rippleStyle);


  // Chama scroll uma vez para o estado inicial
  onScroll();

  console.log('🥗 Lévi – Comida Saudável carregada com sucesso!');

}); // fim DOMContentLoaded
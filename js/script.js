/* ==================================================================
   ELAINE LIMA | PSICANALISTA — Interações e medição (GA4)
   ================================================================== */
document.addEventListener('DOMContentLoaded', function () {
  var NUMERO = '5513988835617'; // EDITAR se o número do WhatsApp mudar

  function track(name, params) {
    try { if (window.gtag) window.gtag('event', name, params || {}); } catch (e) {}
  }

  /* ---- Aviso de cookies (Google Consent Mode v2) ---- */
  var CK = 'elaine_cookie_consent';
  var banner = document.getElementById('cookieBanner');
  function lerConsent() { try { return localStorage.getItem(CK); } catch (e) { return null; } }
  function gravarConsent(valor) {
    try { localStorage.setItem(CK, valor); } catch (e) {}
    if (window.gtag) window.gtag('consent', 'update', { analytics_storage: valor === 'granted' ? 'granted' : 'denied' });
    if (banner) banner.hidden = true;
  }
  if (banner) {
    if (!lerConsent()) banner.hidden = false;
    document.getElementById('cookieAccept').addEventListener('click', function () { gravarConsent('granted'); });
    document.getElementById('cookieReject').addEventListener('click', function () { gravarConsent('denied'); });
  }
  var abrir = document.getElementById('openCookies');
  if (abrir && banner) abrir.addEventListener('click', function () { banner.hidden = false; document.getElementById('cookieAccept').focus(); });

  /* ---- Menu mobile ---- */
  var navToggle = document.getElementById('navToggle');
  var navMenu = document.getElementById('navMenu');
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function () {
      var isOpen = navMenu.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
    navMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---- Submenu "Áreas de atuação" ---- */
  var sub = document.querySelector('.has-sub');
  if (sub) {
    var subBtn = sub.querySelector('.sub-toggle');
    var fechaSub = function () { sub.classList.remove('open'); subBtn.setAttribute('aria-expanded', 'false'); };
    subBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      var aberto = sub.classList.toggle('open');
      subBtn.setAttribute('aria-expanded', aberto ? 'true' : 'false');
    });
    document.addEventListener('click', function (e) { if (!sub.contains(e.target)) fechaSub(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') fechaSub(); });
    sub.querySelectorAll('.submenu a').forEach(function (a) { a.addEventListener('click', fechaSub); });
  }

  /* ---- Header com sombra + botão "voltar ao topo" (leve, 1x por frame) ---- */
  var header = document.getElementById('siteHeader');
  var backToTop = document.getElementById('backToTop');
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      var y = window.scrollY;
      if (header) header.classList.toggle('scrolled', y > 30);
      if (backToTop) backToTop.classList.toggle('show', y > 500);
      ticking = false;
    });
  }, { passive: true });
  if (backToTop) {
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---- Animações ao rolar ---- */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in-view'); });
  }

  /* ---- Acordeão do FAQ ---- */
  document.querySelectorAll('.faq-item').forEach(function (item) {
    var question = item.querySelector('.faq-question');
    var answer = item.querySelector('.faq-answer');
    question.addEventListener('click', function () {
      var isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(function (openItem) {
        if (openItem !== item) {
          openItem.classList.remove('open');
          openItem.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
          openItem.querySelector('.faq-answer').style.maxHeight = null;
        }
      });
      item.classList.toggle('open', !isOpen);
      question.setAttribute('aria-expanded', (!isOpen).toString());
      answer.style.maxHeight = !isOpen ? answer.scrollHeight + 'px' : null;
      if (!isOpen) track('faq_open', { pergunta: question.textContent.trim().slice(0, 80) });
    });
  });

  /* ---- Áreas de atuação: levam ao formulário com o assunto já escolhido ---- */
  var assunto = document.getElementById('assunto');
  document.querySelectorAll('[data-assunto]').forEach(function (chip) {
    chip.addEventListener('click', function () {
      var tema = chip.getAttribute('data-assunto');
      if (assunto) assunto.value = tema;
      track('area_click', { area: tema });
    });
  });

  /* ---- Medição de cliques (GA4) ---- */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    var section = a.closest('section, header, footer');
    var local = section ? (section.id || section.className.split(' ')[0]) : 'pagina';
    if (href.indexOf('wa.me') !== -1) {
      track('whatsapp_click', { local: local });
    } else if (href.indexOf('instagram.com') !== -1 || href.indexOf('facebook.com') !== -1 || href.indexOf('youtube.com') !== -1) {
      track('social_click', { destino: href.split('/')[2], local: local });
    } else if (href.indexOf('hotmart.com') !== -1) {
      track('ebook_click', { produto: a.getAttribute('data-produto') || 'ebook', local: local });
    } else if (href.indexOf('mailto:') === 0) {
      track('email_click', { local: local });
    } else if (a.getAttribute('data-track')) {
      track(a.getAttribute('data-track'));
    }
  });

  /* ---- Formulário -> WhatsApp (conta como lead no GA4) ---- */
  var contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var nome = document.getElementById('nome').value.trim();
      var tema = assunto ? assunto.value : '';
      var pais = document.getElementById('pais') ? document.getElementById('pais').value : '';
      var mensagem = document.getElementById('mensagem').value.trim();
      var texto = 'Olá, Elaine! Meu nome é ' + nome + '.' +
        '\nAssunto: ' + tema +
        (pais ? '\nMoro em: ' + pais : '') +
        '\nMensagem: ' + mensagem;
      track('generate_lead', { assunto: tema, pais: pais });
      window.open('https://wa.me/' + NUMERO + '?text=' + encodeURIComponent(texto), '_blank', 'noopener,noreferrer');
    });
  }

});

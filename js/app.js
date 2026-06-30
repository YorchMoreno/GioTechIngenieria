// js/app.js - GioTech Ingenieria
document.addEventListener('DOMContentLoaded', function() {

  // ── AÑO DINAMICO EN FOOTER ──────────────────────────────────
  document.querySelectorAll('.footer-year').forEach(function(el) {
    el.textContent = new Date().getFullYear();
  });

  // ── PROGRESS BAR DE SCROLL ──────────────────────────────────
  var progressBar = document.createElement('div');
  progressBar.id = 'scrollProgress';
  progressBar.style.cssText = 'position:fixed;top:0;left:0;height:3px;background:linear-gradient(90deg,#00d4ff,#00ff95);z-index:9999;width:0%;transition:width 0.1s linear;';
  document.body.appendChild(progressBar);

  window.addEventListener('scroll', function() {
    var scrollTop = window.scrollY;
    var docHeight = document.documentElement.scrollHeight - window.innerHeight;
    var pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = pct + '%';
  }, { passive: true });

  // ── NAVBAR SCROLL EFFECT ────────────────────────────────────
  var navbar = document.querySelector('.navbar-giotech');
  if (navbar) {
    window.addEventListener('scroll', function() {
      if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 30px rgba(0,212,255,0.1)';
      } else {
        navbar.style.boxShadow = 'none';
      }
    }, { passive: true });
  }

  // ── SMOOTH SCROLL ───────────────────────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
      var href = this.getAttribute('href');
      if (href !== '#' && href.length > 1) {
        var target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          var navMobile = document.getElementById('navMobile');
          if (navMobile && navMobile.classList.contains('show')) {
            var bsCollapse = bootstrap.Collapse.getInstance(navMobile);
            if (bsCollapse) bsCollapse.hide();
          }
        }
      }
    });
  });

  // ── PREVENIR ENLACES VACIOS ─────────────────────────────────
  document.querySelectorAll('a[href="#"]').forEach(function(link) {
    link.addEventListener('click', function(e) {
      if (!this.getAttribute('onclick')) e.preventDefault();
    });
  });

  // ── INTERSECTION OBSERVER — ANIMACIONES AL SCROLL ───────────
  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in-up');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.demo-card, .stat-card, .cotizador-card').forEach(function(el) {
    observer.observe(el);
  });

  // ── TOOLTIPS BOOTSTRAP ──────────────────────────────────────
  var tooltipEls = document.querySelectorAll('[data-bs-toggle="tooltip"]');
  tooltipEls.forEach(function(el) {
    new bootstrap.Tooltip(el, { trigger: 'hover' });
  });

  // ── TOAST AL ENVIAR SOLICITUD ───────────────────────────────
  window.mostrarToast = function(msg, tipo) {
    var existing = document.getElementById('gioToast');
    if (existing) existing.remove();

    var color = tipo === 'success'
      ? 'linear-gradient(135deg,#00d4ff,#00ff95)'
      : 'linear-gradient(135deg,#ff5f57,#ff9f43)';

    var toast = document.createElement('div');
    toast.id = 'gioToast';
    toast.style.cssText = [
      'position:fixed', 'bottom:100px', 'left:50%', 'transform:translateX(-50%) translateY(20px)',
      'background:' + color, 'color:#0a0f1c', 'font-weight:700', 'padding:0.85rem 1.8rem',
      'border-radius:50px', 'font-size:0.9rem', 'z-index:9999', 'opacity:0',
      'transition:all 0.4s ease', 'box-shadow:0 8px 30px rgba(0,0,0,0.3)',
      'font-family:Poppins,sans-serif', 'white-space:nowrap'
    ].join(';');
    toast.innerHTML = '<i class="bi bi-check-circle-fill me-2"></i>' + msg;
    document.body.appendChild(toast);

    requestAnimationFrame(function() {
      toast.style.opacity = '1';
      toast.style.transform = 'translateX(-50%) translateY(0)';
    });
    setTimeout(function() {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(-50%) translateY(20px)';
      setTimeout(function() { toast.remove(); }, 400);
    }, 3000);
  };

  // ── EFECTO RIPPLE EN BOTONES ────────────────────────────────
  document.querySelectorAll('.btn-primary-giotech, .btn-whatsapp, .btn-outline-giotech').forEach(function(btn) {
    btn.style.position = 'relative';
    btn.style.overflow = 'hidden';
    btn.addEventListener('click', function(e) {
      var rect = btn.getBoundingClientRect();
      var ripple = document.createElement('span');
      var size = Math.max(rect.width, rect.height);
      ripple.style.cssText = [
        'position:absolute', 'border-radius:50%',
        'width:' + size + 'px', 'height:' + size + 'px',
        'left:' + (e.clientX - rect.left - size / 2) + 'px',
        'top:' + (e.clientY - rect.top - size / 2) + 'px',
        'background:rgba(255,255,255,0.25)', 'transform:scale(0)',
        'animation:rippleAnim 0.5s linear', 'pointer-events:none'
      ].join(';');
      btn.appendChild(ripple);
      setTimeout(function() { ripple.remove(); }, 600);
    });
  });

  // ── HIGHLIGHT LINK ACTIVO EN NAVBAR AL SCROLL ───────────────
  var sections = document.querySelectorAll('section[id]');
  var navLinks = document.querySelectorAll('.nav-link-custom');

  window.addEventListener('scroll', function() {
    var scrollY = window.scrollY + 120;
    sections.forEach(function(section) {
      if (scrollY >= section.offsetTop && scrollY < section.offsetTop + section.offsetHeight) {
        navLinks.forEach(function(link) {
          link.style.color = '';
          if (link.getAttribute('href') === '#' + section.id) {
            link.style.color = 'var(--accent-blue)';
          }
        });
      }
    });
  }, { passive: true });

  // ── BACK TO TOP ─────────────────────────────────────────────
  var backTop = document.createElement('button');
  backTop.id = 'backToTop';
  backTop.innerHTML = '<i class="bi bi-arrow-up"></i>';
  backTop.setAttribute('aria-label', 'Volver al inicio');
  backTop.style.cssText = [
    'position:fixed', 'bottom:170px', 'right:24px', 'z-index:998',
    'width:42px', 'height:42px', 'border-radius:50%', 'border:none',
    'background:rgba(0,212,255,0.15)', 'border:1px solid rgba(0,212,255,0.3)',
    'color:var(--accent-blue)', 'font-size:1rem', 'cursor:pointer',
    'display:none', 'align-items:center', 'justify-content:center',
    'transition:all 0.3s', 'backdrop-filter:blur(10px)'
  ].join(';');
  document.body.appendChild(backTop);

  backTop.addEventListener('click', function() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  backTop.addEventListener('mouseenter', function() {
    this.style.background = 'rgba(0,212,255,0.3)';
    this.style.transform = 'translateY(-3px)';
  });
  backTop.addEventListener('mouseleave', function() {
    this.style.background = 'rgba(0,212,255,0.15)';
    this.style.transform = 'translateY(0)';
  });

  window.addEventListener('scroll', function() {
    backTop.style.display = window.scrollY > 400 ? 'flex' : 'none';
  }, { passive: true });

});

// ── RIPPLE KEYFRAME (inyectado una sola vez) ─────────────────
(function() {
  var style = document.createElement('style');
  style.textContent = '@keyframes rippleAnim{to{transform:scale(2.5);opacity:0}}';
  document.head.appendChild(style);
})();

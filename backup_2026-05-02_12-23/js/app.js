// js/app.js - GioTech Ingenieria
document.addEventListener('DOMContentLoaded', function() {
  // Dynamic year in footer
  var yearEls = document.querySelectorAll('.footer-year');
  yearEls.forEach(function(el) { el.textContent = new Date().getFullYear(); });

  // Scroll animations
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

  // Navbar scroll effect
  var navbar = document.querySelector('.navbar-giotech');
  if (navbar) {
    window.addEventListener('scroll', function() {
      if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 30px rgba(0,212,255,0.1)';
      } else {
        navbar.style.boxShadow = 'none';
      }
    });
  }

  // Smooth scroll para los enlaces del menu
  document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
      var href = this.getAttribute('href');
      if (href !== '#' && href.length > 1) {
        var target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          
          // Cerrar menu mobile si esta abierto
          var navMobile = document.getElementById('navMobile');
          if (navMobile && navMobile.classList.contains('show')) {
            var bsCollapse = bootstrap.Collapse.getInstance(navMobile);
            if (bsCollapse) bsCollapse.hide();
          }
        }
      }
    });
  });

  // Prevenir comportamiento por defecto en enlaces vacios
  document.querySelectorAll('a[href="#"]').forEach(function(link) {
    link.addEventListener('click', function(e) {
      if (!this.getAttribute('onclick')) {
        e.preventDefault();
      }
    });
  });
});
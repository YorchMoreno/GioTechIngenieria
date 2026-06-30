// js/cotizador.js - GioTech Ingenieria — Cotizador de servicios
(function() {
  'use strict';

  function actualizarResumen() {
    var tipo = document.getElementById('tipoPagina');
    var tipoVal = tipo.value;
    var tipoText = tipoVal ? tipo.options[tipo.selectedIndex].text : '';
    var extras = [];
    document.querySelectorAll('.extra-check:checked').forEach(function(cb) {
      extras.push(cb.value);
    });
    var desc = document.getElementById('descripcion').value.trim();
    var rs = document.getElementById('resumenSection');
    var rp = document.getElementById('resumenPlaceholder');

    if (tipoVal || extras.length > 0 || desc) {
      rs.style.display = 'block';
      rp.style.display = 'none';
      document.getElementById('tipoResult').textContent = tipoText || 'Tipo no seleccionado';
      var extrasEl = document.getElementById('extrasResult');
      if (extras.length > 0) {
        extrasEl.innerHTML = '<strong>Funcionalidades:</strong><br>' + extras.join(', ');
      } else {
        extrasEl.innerHTML = '';
      }
    } else {
      rs.style.display = 'none';
      rp.style.display = 'block';
    }
  }

  function enviarSolicitud() {
    var tipo = document.getElementById('tipoPagina');
    var tipoText = tipo.value ? tipo.options[tipo.selectedIndex].text : 'No especificado';
    var extras = [];
    document.querySelectorAll('.extra-check:checked').forEach(function(cb) {
      extras.push(cb.value);
    });
    var desc = document.getElementById('descripcion').value.trim();
    var msg = 'Hola, me interesa una pagina web con GioTech Ingenieria.\n\nTipo: ' + tipoText;
    if (extras.length > 0) msg += '\nFuncionalidades: ' + extras.join(', ');
    if (desc) msg += '\n\nDescripcion: ' + desc;
    msg += '\n\nQuedo atento a su cotizacion.';
    openWhatsApp(msg);
    if (typeof mostrarToast === 'function') {
      mostrarToast('Solicitud enviada por WhatsApp!', 'success');
    }
  }

  // Exponer al scope global para compatibilidad con atributos HTML
  window.actualizarResumen = actualizarResumen;
  window.enviarSolicitud = enviarSolicitud;
})();

// js/cotizador.js - GioTech Ingenieria
const PRECIOS = {
  base: {
    informativa: 200000,
    landing: 250000,
    tienda: 450000,
    sistema: 600000,
    restaurante: 350000,
    negocio: 280000
  },
  extras: {
    seo: 80000,
    blog: 100000,
    galeria: 60000,
    formulario: 50000,
    chat: 70000,
    reservas: 120000,
    pagos: 150000,
    multiidioma: 130000
  }
};

function calcularPrecio() {
  const tipo = document.getElementById('tipoPagina').value;
  if (!tipo) { document.getElementById('precioResult').textContent = '0'; return; }
  let total = PRECIOS.base[tipo] || 200000;
  document.querySelectorAll('.extra-check:checked').forEach(function(cb) {
    total += PRECIOS.extras[cb.value] || 0;
  });
  document.getElementById('precioResult').textContent = total.toLocaleString('es-CO');
  document.getElementById('tipoResult').textContent = document.getElementById('tipoPagina').options[document.getElementById('tipoPagina').selectedIndex].text;
  document.getElementById('precioSection').style.display = 'block';
  return total;
}

function enviarCotizacion() {
  const tipo = document.getElementById('tipoResult').textContent;
  const precio = parseInt(document.getElementById('precioResult').textContent.replace(/\./g,''));
  if (!tipo || tipo === '-') { alert('Selecciona un tipo de pagina primero'); return; }
  openWhatsApp(WA_MESSAGES.cotizacion(tipo, precio));
}
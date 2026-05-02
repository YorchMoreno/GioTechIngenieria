// js/whatsapp.js - GioTech Ingenieria
const WA_NUMBER = '573502837223';

function openWhatsApp(msg) {
  const url = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(msg);
  window.open(url, '_blank');
}

const WA_MESSAGES = {
  general:     'Hola, vi la pagina de GioTech Ingenieria y quiero mas informacion.',
  informativa: 'Hola, vi la demo de pagina informativa y quiero algo similar para mi negocio.',
  landing:     'Hola, vi la demo de landing page y me interesa una para mi negocio.',
  tienda:      'Hola, vi la demo de tienda online y quiero vender mis productos en internet.',
  sistema:     'Hola, vi la demo de sistema web y necesito una solucion personalizada.',
  restaurante: 'Hola, vi la demo de restaurante y quiero algo similar para mi negocio.',
  negocio:     'Hola, vi la demo de negocio local y quiero una pagina para mi empresa.',
  personalizado: 'Hola, quiero desarrollar un proyecto web personalizado con GioTech Ingenieria.',
  cotizacion: function(tipo, precio) {
    return 'Hola, use el cotizador de GioTech y me salio: ' + tipo + ' por $' + precio.toLocaleString('es-CO') + ' COP. Quiero mas informacion.';
  }
};

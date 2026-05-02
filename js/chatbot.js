// js/chatbot.js - GioTech Ingenieria — Asesora Virtual: Georgina
(function() {
  var isOpen = false;

  // Detecta si estamos en un demo (subcarpeta) o en el index
  var isDemo = window.location.pathname.indexOf('/demos/') !== -1;
  var base = isDemo ? '../' : '';

  function demoPath(page) {
    return isDemo ? page : 'demos/' + page;
  }

  function init() {
    var toggle = document.getElementById('chatbotToggle');
    var win    = document.getElementById('chatbotWindow');
    var closeBtn = document.getElementById('chatbotClose');
    if (!toggle || !win) return;

    // Actualizar textos del header al nombre Georgina
    var nameEl   = win.querySelector('.chatbot-name');
    var statusEl = win.querySelector('.chatbot-status');
    var avatarEl = win.querySelector('.chatbot-avatar');
    if (nameEl)   nameEl.textContent  = 'Georgina';
    if (statusEl) statusEl.textContent = 'Asesora virtual';
    if (avatarEl) avatarEl.innerHTML   = '<i class="bi bi-person-hearts"></i>';

    // Actualizar boton toggle
    toggle.innerHTML = '<i class="bi bi-chat-heart-fill me-2"></i>Hablar con Georgina';

    toggle.addEventListener('click', function() {
      isOpen = !isOpen;
      if (isOpen) {
        win.classList.add('open');
        if (!win.dataset.initialized) {
          win.dataset.initialized = '1';
          showWelcome();
        }
      } else {
        win.classList.remove('open');
      }
    });

    if (closeBtn) closeBtn.addEventListener('click', function() {
      isOpen = false;
      win.classList.remove('open');
    });
  }

  function getMessages() {
    return document.getElementById('chatMessages');
  }

  function typing(cb, delay) {
    var msgs = getMessages();
    var dot = document.createElement('div');
    dot.className = 'chat-msg bot chat-typing';
    dot.innerHTML = '<span></span><span></span><span></span>';
    msgs.appendChild(dot);
    msgs.scrollTop = msgs.scrollHeight;
    setTimeout(function() {
      dot.remove();
      cb();
    }, delay || 900);
  }

  function addMsg(text, type) {
    var msgs = getMessages();
    var div = document.createElement('div');
    div.className = 'chat-msg ' + (type || 'bot');
    div.innerHTML = text;
    msgs.appendChild(div);
    msgs.scrollTop = msgs.scrollHeight;
    return div;
  }

  function addOptions(options) {
    var msgs = getMessages();
    var wrap = document.createElement('div');
    wrap.className = 'chat-options';
    options.forEach(function(opt) {
      var btn = document.createElement('button');
      btn.className = 'chat-option-btn';
      btn.innerHTML = opt.label;
      btn.addEventListener('click', function() {
        wrap.remove();
        addMsg(opt.label.replace(/<[^>]+>/g, ''), 'user');
        setTimeout(function() { opt.action(); }, 400);
      });
      wrap.appendChild(btn);
    });
    msgs.appendChild(wrap);
    msgs.scrollTop = msgs.scrollHeight;
  }

  function addActions(actions) {
    var msgs = getMessages();
    var wrap = document.createElement('div');
    wrap.className = 'chat-action-btns';
    actions.forEach(function(a) {
      var btn = document.createElement('button');
      btn.className = 'chat-action-btn ' + a.cls;
      btn.innerHTML = a.label;
      btn.addEventListener('click', a.action);
      wrap.appendChild(btn);
    });
    msgs.appendChild(wrap);
    msgs.scrollTop = msgs.scrollHeight;
  }

  // ── BIENVENIDA ──────────────────────────────────────────────
  function showWelcome() {
    typing(function() {
      addMsg('Hola! Soy <strong>Georgina</strong>, tu asesora virtual de <strong>GioTech Ingenieria</strong>.');
      typing(function() {
        addMsg('Estoy aqui para ayudarte a encontrar la pagina web perfecta para tu negocio. Para empezar... <strong>que tipo de negocio tienes?</strong>');
        setTimeout(function() {
          addOptions([
            { label: '<i class="bi bi-building me-1"></i>Empresa o consultora',      action: respInformativa },
            { label: '<i class="bi bi-bag-heart-fill me-1"></i>Tienda / productos',   action: respTienda },
            { label: '<i class="bi bi-cup-hot-fill me-1"></i>Restaurante o cafe',     action: respRestaurante },
            { label: '<i class="bi bi-shop-window me-1"></i>Negocio local',           action: respNegocio },
            { label: '<i class="bi bi-megaphone-fill me-1"></i>Lanzar un producto',   action: respLanding },
            { label: '<i class="bi bi-speedometer2 me-1"></i>Necesito un sistema',    action: respSistema },
            { label: '<i class="bi bi-question-circle me-1"></i>No estoy seguro',     action: respNoSeguro }
          ]);
        }, 400);
      }, 800);
    }, 700);
  }

  // ── RESPUESTAS ───────────────────────────────────────────────
  function respInformativa() {
    typing(function() {
      addMsg('Una <strong>pagina informativa</strong> es perfecta para ti. Podemos incluir: quienes somos, servicios, equipo, testimonios y formulario de contacto.');
      typing(function() {
        addMsg('Mira como quedaria para una consultora real. Recuerda que los colores, fuentes y contenido son <strong>100% personalizados</strong> para tu marca.');
        setTimeout(function() {
          addActions([
            { cls: 'demo',     label: '<i class="bi bi-eye-fill me-1"></i>Ver demo',     action: function() { window.location.href = demoPath('informativa.html'); } },
            { cls: 'cotizar',  label: '<i class="bi bi-chat-text me-1"></i>Cotizar',     action: function() { window.location.href = base + 'index.html#cotizador'; } },
            { cls: 'whatsapp', label: '<i class="bi bi-whatsapp me-1"></i>Escribir',     action: function() { openWhatsApp(WA_MESSAGES.informativa); } }
          ]);
        }, 400);
        setTimeout(function() { addMsg('Tambien puedo mostrarte mas opciones si quieres.'); preguntarMas(); }, 2000);
      }, 800);
    }, 700);
  }

  function respTienda() {
    typing(function() {
      addMsg('Una <strong>tienda online</strong> te permite vender tus productos las 24 horas, los 7 dias de la semana, desde cualquier lugar del mundo.');
      typing(function() {
        addMsg('Incluye catalogo con fotos, carrito de compras, y los pedidos llegan directo a tu <strong>WhatsApp</strong>. Sin complicaciones.');
        setTimeout(function() {
          addActions([
            { cls: 'demo',     label: '<i class="bi bi-eye-fill me-1"></i>Ver demo',     action: function() { window.location.href = demoPath('tienda.html'); } },
            { cls: 'cotizar',  label: '<i class="bi bi-chat-text me-1"></i>Cotizar',     action: function() { window.location.href = base + 'index.html#cotizador'; } },
            { cls: 'whatsapp', label: '<i class="bi bi-whatsapp me-1"></i>Escribir',     action: function() { openWhatsApp(WA_MESSAGES.tienda); } }
          ]);
        }, 400);
        setTimeout(function() { addMsg('Tambien puedo mostrarte mas opciones si quieres.'); preguntarMas(); }, 2000);
      }, 800);
    }, 700);
  }

  function respRestaurante() {
    typing(function() {
      addMsg('Para un <strong>restaurante o cafe</strong> tenemos algo especial: menu digital con fotos, sistema de reservas, galeria y pedidos a domicilio por WhatsApp.');
      typing(function() {
        addMsg('Tus clientes podran ver el menu desde el celular y hacer su pedido en segundos. Mira el demo.');
        setTimeout(function() {
          addActions([
            { cls: 'demo',     label: '<i class="bi bi-eye-fill me-1"></i>Ver demo',     action: function() { window.location.href = demoPath('restaurante.html'); } },
            { cls: 'cotizar',  label: '<i class="bi bi-chat-text me-1"></i>Cotizar',     action: function() { window.location.href = base + 'index.html#cotizador'; } },
            { cls: 'whatsapp', label: '<i class="bi bi-whatsapp me-1"></i>Escribir',     action: function() { openWhatsApp(WA_MESSAGES.restaurante); } }
          ]);
        }, 400);
        setTimeout(function() { addMsg('Tambien puedo mostrarte mas opciones si quieres.'); preguntarMas(); }, 2000);
      }, 800);
    }, 700);
  }

  function respNegocio() {
    typing(function() {
      addMsg('Para un <strong>negocio local</strong> como ferreteria, taller, consultorio o tienda, creamos una pagina con catalogo, horarios, ubicacion y contacto directo.');
      typing(function() {
        addMsg('Tus clientes te encontraran en Google y podran contactarte con un solo clic. Mira el demo.');
        setTimeout(function() {
          addActions([
            { cls: 'demo',     label: '<i class="bi bi-eye-fill me-1"></i>Ver demo',     action: function() { window.location.href = demoPath('negocio.html'); } },
            { cls: 'cotizar',  label: '<i class="bi bi-chat-text me-1"></i>Cotizar',     action: function() { window.location.href = base + 'index.html#cotizador'; } },
            { cls: 'whatsapp', label: '<i class="bi bi-whatsapp me-1"></i>Escribir',     action: function() { openWhatsApp(WA_MESSAGES.negocio); } }
          ]);
        }, 400);
        setTimeout(function() { addMsg('Tambien puedo mostrarte mas opciones si quieres.'); preguntarMas(); }, 2000);
      }, 800);
    }, 700);
  }

  function respLanding() {
    typing(function() {
      addMsg('Una <strong>landing page</strong> es ideal para lanzar un producto, captar clientes o promocionar un servicio especifico con una sola pagina de alto impacto.');
      typing(function() {
        addMsg('Incluye formulario de captura, testimonios, preguntas frecuentes y llamadas a la accion que convierten visitantes en clientes.');
        setTimeout(function() {
          addActions([
            { cls: 'demo',     label: '<i class="bi bi-eye-fill me-1"></i>Ver demo',     action: function() { window.location.href = demoPath('landing.html'); } },
            { cls: 'cotizar',  label: '<i class="bi bi-chat-text me-1"></i>Cotizar',     action: function() { window.location.href = base + 'index.html#cotizador'; } },
            { cls: 'whatsapp', label: '<i class="bi bi-whatsapp me-1"></i>Escribir',     action: function() { openWhatsApp(WA_MESSAGES.landing); } }
          ]);
        }, 400);
        setTimeout(function() { addMsg('Tambien puedo mostrarte mas opciones si quieres.'); preguntarMas(); }, 2000);
      }, 800);
    }, 700);
  }

  function respSistema() {
    typing(function() {
      addMsg('Un <strong>sistema web</strong> es una solucion a medida: panel de administracion, gestion de usuarios, inventario, pedidos, reportes y mucho mas.');
      typing(function() {
        addMsg('Automatiza los procesos de tu negocio y ten todo bajo control desde cualquier dispositivo. Mira como luce un panel real.');
        setTimeout(function() {
          addActions([
            { cls: 'demo',     label: '<i class="bi bi-eye-fill me-1"></i>Ver demo',     action: function() { window.location.href = demoPath('sistema.html'); } },
            { cls: 'cotizar',  label: '<i class="bi bi-chat-text me-1"></i>Cotizar',     action: function() { window.location.href = base + 'index.html#cotizador'; } },
            { cls: 'whatsapp', label: '<i class="bi bi-whatsapp me-1"></i>Escribir',     action: function() { openWhatsApp(WA_MESSAGES.sistema); } }
          ]);
        }, 400);
        setTimeout(function() { addMsg('Tambien puedo mostrarte mas opciones si quieres.'); preguntarMas(); }, 2000);
      }, 800);
    }, 700);
  }

  function respNoSeguro() {
    typing(function() {
      addMsg('No te preocupes, es muy normal! Muchos clientes llegan sin una idea clara y juntos encontramos la solucion perfecta.');
      typing(function() {
        addMsg('Te propongo dos caminos: explorar todos los demos para que te inspires, o hablar directamente con George para que te asesore sin compromiso.');
        setTimeout(function() {
          addActions([
            { cls: 'demo',     label: '<i class="bi bi-grid-fill me-1"></i>Ver todos los demos', action: function() { window.location.href = base + 'index.html#demos'; } },
            { cls: 'cotizar',  label: '<i class="bi bi-lightbulb-fill me-1"></i>Pagina de prueba', action: function() { openWhatsApp('Hola, no tengo claro que tipo de pagina necesito. Me podrian hacer una pagina de prueba para ver opciones?'); } },
            { cls: 'whatsapp', label: '<i class="bi bi-whatsapp me-1"></i>Hablar con George',     action: function() { openWhatsApp(WA_MESSAGES.general); } }
          ]);
        }, 400);
      }, 800);
    }, 700);
  }

  // ── PREGUNTAR SI QUIERE VER MAS ──────────────────────────────
  function preguntarMas() {
    setTimeout(function() {
      addOptions([
        { label: '<i class="bi bi-arrow-left me-1"></i>Ver otras opciones', action: function() {
          typing(function() {
            addMsg('Claro! Que otro tipo de negocio te interesa?');
            setTimeout(function() {
              addOptions([
                { label: '<i class="bi bi-building me-1"></i>Empresa o consultora',    action: respInformativa },
                { label: '<i class="bi bi-bag-heart-fill me-1"></i>Tienda / productos', action: respTienda },
                { label: '<i class="bi bi-cup-hot-fill me-1"></i>Restaurante o cafe',   action: respRestaurante },
                { label: '<i class="bi bi-shop-window me-1"></i>Negocio local',         action: respNegocio },
                { label: '<i class="bi bi-megaphone-fill me-1"></i>Lanzar un producto', action: respLanding },
                { label: '<i class="bi bi-speedometer2 me-1"></i>Necesito un sistema',  action: respSistema }
              ]);
            }, 400);
          }, 600);
        }},
        { label: '<i class="bi bi-whatsapp me-1"></i>Listo, quiero cotizar', action: function() {
          typing(function() {
            addMsg('Perfecto! George te atendera personalmente y te enviara una propuesta a medida. Haz clic abajo para escribirle ahora.');
            setTimeout(function() {
              addActions([
                { cls: 'whatsapp', label: '<i class="bi bi-whatsapp me-1"></i>Escribir a George ahora', action: function() { openWhatsApp(WA_MESSAGES.general); } }
              ]);
            }, 400);
          }, 600);
        }}
      ]);
    }, 500);
  }

  document.addEventListener('DOMContentLoaded', init);
})();

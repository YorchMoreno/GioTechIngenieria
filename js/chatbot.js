// js/chatbot.js - GioTech Ingenieria — Asesora Virtual: Georgina
(function() {
  var isOpen = false;

  // Detecta si estamos en un demo (subcarpeta) o en el index
  var isDemo = window.location.pathname.indexOf('/demos/') !== -1;
  var base = isDemo ? '../' : '';

  function demoPath(page) {
    return isDemo ? page : 'demos/' + page;
  }

  // ── DATOS DE DEMOS WEB ─────────────────────────────────────────
  var demos = {
    informativa: {
      msg1: 'Una <strong>pagina informativa</strong> es perfecta para ti. Podemos incluir: quienes somos, servicios, equipo, testimonios y formulario de contacto.',
      msg2: 'Mira como quedaria para una consultora real. Recuerda que todo es <strong>100% personalizado</strong> para tu marca.',
      demoFile: 'informativa.html',
      waKey: 'informativa'
    },
    tienda: {
      msg1: 'Una <strong>tienda online</strong> te permite vender tus productos 24/7 desde cualquier lugar.',
      msg2: 'Incluye catalogo con fotos, carrito de compras, y los pedidos llegan directo a tu <strong>WhatsApp</strong>. Facil para ti y para tus clientes.',
      demoFile: 'tienda.html',
      waKey: 'tienda'
    },
    restaurante: {
      msg1: 'Para un <strong>restaurante o cafe</strong> tenemos algo genial: menu digital con fotos, reservas online y pedidos a domicilio por WhatsApp.',
      msg2: 'Tus clientes ven el menu desde el celular y hacen su pedido en segundos. Mira como se ve.',
      demoFile: 'restaurante.html',
      waKey: 'restaurante'
    },
    negocio: {
      msg1: 'Para un <strong>negocio local</strong> (ferreteria, taller, consultorio, tienda) creamos una pagina con catalogo, horarios, ubicacion y contacto directo.',
      msg2: 'Tus clientes te encontraran en Google y podran contactarte con un solo clic.',
      demoFile: 'negocio.html',
      waKey: 'negocio'
    },
    landing: {
      msg1: 'Una <strong>landing page</strong> es ideal para lanzar un producto o captar clientes con una pagina de alto impacto.',
      msg2: 'Incluye testimonios, preguntas frecuentes y llamadas a la accion que convierten visitantes en clientes reales.',
      demoFile: 'landing.html',
      waKey: 'landing'
    },
    sistema: {
      msg1: 'Un <strong>sistema web</strong> es una solucion a medida: panel de admin, usuarios, inventario, pedidos, reportes y mas.',
      msg2: 'Automatiza procesos y ten todo bajo control desde cualquier dispositivo. Mira como luce un panel real.',
      demoFile: 'sistema.html',
      waKey: 'sistema'
    }
  };

  function init() {
    var toggle = document.getElementById('chatbotToggle');
    var win    = document.getElementById('chatbotWindow');
    var closeBtn = document.getElementById('chatbotClose');
    if (!toggle || !win) return;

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

  // ── BIENVENIDA (mejorada - 3 servicios) ─────────────────────
  function showWelcome() {
    typing(function() {
      addMsg('Hola! Soy <strong>Georgina</strong>, tu asesora virtual en <strong>GioTech Ingenieria</strong>. Estoy aqui para ayudarte.');
      typing(function() {
        addMsg('Ofrecemos tres servicios principales. <strong>En que te puedo ayudar hoy?</strong>');
        setTimeout(function() {
          addOptions([
            { label: '<i class="bi bi-code-slash me-1"></i>Necesito una pagina web',           action: flujoWeb },
            { label: '<i class="bi bi-camera-video-fill me-1"></i>Quiero camaras de seguridad', action: flujoCamaras },
            { label: '<i class="bi bi-headset me-1"></i>Necesito soporte tecnico',              action: flujoSoporte },
            { label: '<i class="bi bi-question-circle me-1"></i>Quiero saber mas sobre GioTech', action: flujoInfo }
          ]);
        }, 400);
      }, 800);
    }, 700);
  }

  // ── FLUJO: PAGINAS WEB ──────────────────────────────────────
  function flujoWeb() {
    typing(function() {
      addMsg('Genial! Creamos paginas web <strong>100% personalizadas</strong>. Cada sitio se disena exclusivamente para tu marca: tus colores, tu estilo, tu contenido.');
      typing(function() {
        addMsg('Para recomendarte el demo ideal, cuentame: <strong>que tipo de negocio tienes?</strong>');
        setTimeout(function() {
          addOptions([
            { label: '<i class="bi bi-building me-1"></i>Empresa o consultora',      action: function() { mostrarDemo('informativa'); } },
            { label: '<i class="bi bi-bag-heart-fill me-1"></i>Tienda / productos',   action: function() { mostrarDemo('tienda'); } },
            { label: '<i class="bi bi-cup-hot-fill me-1"></i>Restaurante o cafe',     action: function() { mostrarDemo('restaurante'); } },
            { label: '<i class="bi bi-shop-window me-1"></i>Negocio local',           action: function() { mostrarDemo('negocio'); } },
            { label: '<i class="bi bi-megaphone-fill me-1"></i>Lanzar un producto',   action: function() { mostrarDemo('landing'); } },
            { label: '<i class="bi bi-speedometer2 me-1"></i>Necesito un sistema',    action: function() { mostrarDemo('sistema'); } }
          ]);
        }, 400);
      }, 800);
    }, 700);
  }

  function mostrarDemo(key) {
    var data = demos[key];
    typing(function() {
      addMsg(data.msg1);
      typing(function() {
        addMsg(data.msg2);
        setTimeout(function() {
          addActions([
            { cls: 'demo',     label: '<i class="bi bi-eye-fill me-1"></i>Ver demo',   action: function() { window.location.href = demoPath(data.demoFile); } },
            { cls: 'cotizar',  label: '<i class="bi bi-chat-text me-1"></i>Cotizar',   action: function() { window.location.href = base + 'index.html#cotizador'; } },
            { cls: 'whatsapp', label: '<i class="bi bi-whatsapp me-1"></i>Escribir',   action: function() { openWhatsApp(WA_MESSAGES[data.waKey]); } }
          ]);
        }, 400);
        setTimeout(function() { ofrecerMasOpciones(); }, 2200);
      }, 800);
    }, 700);
  }

  // ── FLUJO: CAMARAS DE SEGURIDAD ─────────────────────────────
  function flujoCamaras() {
    typing(function() {
      addMsg('Excelente! La seguridad es fundamental. Instalamos <strong>sistemas de videovigilancia profesional</strong> con monitoreo desde tu celular.');
      typing(function() {
        addMsg('Trabajamos con camaras HD y 4K, vision nocturna, deteccion de movimiento y grabacion continua. <strong>Es para un negocio o para tu hogar?</strong>');
        setTimeout(function() {
          addOptions([
            { label: '<i class="bi bi-building-fill me-1"></i>Para mi negocio o empresa', action: function() { camarasDetalle('negocio'); } },
            { label: '<i class="bi bi-house-door-fill me-1"></i>Para mi hogar',           action: function() { camarasDetalle('hogar'); } },
            { label: '<i class="bi bi-chat-dots me-1"></i>Quiero que me asesoren',        action: function() { openWhatsApp(WA_MESSAGES.camaras); } }
          ]);
        }, 400);
      }, 900);
    }, 700);
  }

  function camarasDetalle(tipo) {
    typing(function() {
      if (tipo === 'negocio') {
        addMsg('Para negocios instalamos sistemas con <strong>multiples camaras</strong>, cobertura de puntos criticos, acceso remoto multi-usuario y grabacion en DVR/NVR.');
      } else {
        addMsg('Para hogares configuramos camaras con <strong>vision nocturna, alertas al celular, audio bidireccional</strong> y respaldo en la nube. Toda tu familia protegida.');
      }
      typing(function() {
        addMsg('George puede visitarte para <strong>evaluar tu espacio sin costo</strong> y recomendarte el sistema ideal. Quieres agendar una visita?');
        setTimeout(function() {
          addActions([
            { cls: 'whatsapp', label: '<i class="bi bi-whatsapp me-1"></i>Si, contactar a George', action: function() { openWhatsApp(WA_MESSAGES.camaras); } },
            { cls: 'cotizar',  label: '<i class="bi bi-arrow-left me-1"></i>Ver otros servicios',  action: volverMenuPrincipal }
          ]);
        }, 400);
      }, 800);
    }, 700);
  }

  // ── FLUJO: SOPORTE TECNICO ──────────────────────────────────
  function flujoSoporte() {
    typing(function() {
      addMsg('Claro! Ofrecemos <strong>soporte tecnico profesional</strong> para que tu negocio nunca se detenga por problemas tecnologicos.');
      typing(function() {
        addMsg('<strong>Que problema tienes?</strong> Asi puedo orientarte mejor.');
        setTimeout(function() {
          addOptions([
            { label: '<i class="bi bi-pc-display me-1"></i>Mi PC va lenta o tiene problemas',    action: function() { soporteDetalle('pc'); } },
            { label: '<i class="bi bi-wifi-off me-1"></i>Problemas con internet o WiFi',         action: function() { soporteDetalle('red'); } },
            { label: '<i class="bi bi-download me-1"></i>Necesito instalar software',             action: function() { soporteDetalle('software'); } },
            { label: '<i class="bi bi-tools me-1"></i>Otro problema tecnico',                     action: function() { soporteDetalle('otro'); } }
          ]);
        }, 400);
      }, 800);
    }, 700);
  }

  function soporteDetalle(tipo) {
    var mensajes = {
      pc: 'Hacemos <strong>mantenimiento preventivo y correctivo</strong>: limpieza interna, optimizacion de sistema, eliminacion de virus y recuperacion de datos.',
      red: 'Configuramos <strong>routers, puntos de acceso WiFi, cableado estructurado</strong> y solucionamos problemas de conectividad para que tu red sea estable.',
      software: 'Instalamos <strong>Windows, Office, antivirus, drivers</strong> y cualquier software que necesites. Todo configurado y listo para trabajar.',
      otro: 'No hay problema! George puede diagnosticar cualquier falla tecnica. Atendemos <strong>presencial o de forma remota</strong> segun lo que necesites.'
    };
    typing(function() {
      addMsg(mensajes[tipo]);
      typing(function() {
        addMsg('Podemos atenderte <strong>presencial o de forma remota</strong>. Escribele a George y te solucionamos rapido.');
        setTimeout(function() {
          addActions([
            { cls: 'whatsapp', label: '<i class="bi bi-whatsapp me-1"></i>Contactar a George', action: function() { openWhatsApp(WA_MESSAGES.soporte); } },
            { cls: 'cotizar',  label: '<i class="bi bi-arrow-left me-1"></i>Ver otros servicios', action: volverMenuPrincipal }
          ]);
        }, 400);
      }, 800);
    }, 700);
  }

  // ── FLUJO: INFO SOBRE GIOTECH ───────────────────────────────
  function flujoInfo() {
    typing(function() {
      addMsg('<strong>GioTech Ingenieria</strong> es una empresa de soluciones tecnologicas fundada por George Moreno. Nos especializamos en tres areas:');
      typing(function() {
        addMsg('<strong>1.</strong> Desarrollo de paginas web profesionales<br><strong>2.</strong> Instalacion de camaras de seguridad<br><strong>3.</strong> Soporte tecnico (mantenimiento, redes, software)');
        typing(function() {
          addMsg('Trabajamos con negocios y personas en Colombia. Todo personalizado y con atencion directa por WhatsApp. <strong>Que servicio te interesa explorar?</strong>');
          setTimeout(function() {
            addOptions([
              { label: '<i class="bi bi-code-slash me-1"></i>Paginas web',       action: flujoWeb },
              { label: '<i class="bi bi-camera-video-fill me-1"></i>Camaras',    action: flujoCamaras },
              { label: '<i class="bi bi-headset me-1"></i>Soporte tecnico',      action: flujoSoporte },
              { label: '<i class="bi bi-whatsapp me-1"></i>Hablar con George',   action: function() { openWhatsApp(WA_MESSAGES.general); } }
            ]);
          }, 400);
        }, 900);
      }, 900);
    }, 700);
  }

  // ── VOLVER AL MENU PRINCIPAL ─────────────────────────────────
  function volverMenuPrincipal() {
    typing(function() {
      addMsg('Sin problema! <strong>En que mas te puedo ayudar?</strong>');
      setTimeout(function() {
        addOptions([
          { label: '<i class="bi bi-code-slash me-1"></i>Paginas web',           action: flujoWeb },
          { label: '<i class="bi bi-camera-video-fill me-1"></i>Camaras',        action: flujoCamaras },
          { label: '<i class="bi bi-headset me-1"></i>Soporte tecnico',          action: flujoSoporte },
          { label: '<i class="bi bi-whatsapp me-1"></i>Hablar con George',       action: function() { openWhatsApp(WA_MESSAGES.general); } }
        ]);
      }, 400);
    }, 600);
  }

  // ── OFRECER MAS OPCIONES (despues de mostrar demo) ───────────
  function ofrecerMasOpciones() {
    addOptions([
      { label: '<i class="bi bi-arrow-left me-1"></i>Ver otros demos', action: function() {
        typing(function() {
          addMsg('Claro! Que tipo de negocio te interesa ahora?');
          setTimeout(function() {
            addOptions([
              { label: '<i class="bi bi-building me-1"></i>Empresa',        action: function() { mostrarDemo('informativa'); } },
              { label: '<i class="bi bi-bag-heart-fill me-1"></i>Tienda',   action: function() { mostrarDemo('tienda'); } },
              { label: '<i class="bi bi-cup-hot-fill me-1"></i>Restaurante', action: function() { mostrarDemo('restaurante'); } },
              { label: '<i class="bi bi-shop-window me-1"></i>Negocio local', action: function() { mostrarDemo('negocio'); } },
              { label: '<i class="bi bi-megaphone-fill me-1"></i>Landing',  action: function() { mostrarDemo('landing'); } },
              { label: '<i class="bi bi-speedometer2 me-1"></i>Sistema',    action: function() { mostrarDemo('sistema'); } }
            ]);
          }, 400);
        }, 600);
      }},
      { label: '<i class="bi bi-grid-3x3-gap me-1"></i>Otros servicios (camaras, soporte)', action: volverMenuPrincipal },
      { label: '<i class="bi bi-whatsapp me-1"></i>Listo, quiero cotizar', action: function() {
        typing(function() {
          addMsg('Perfecto! George te atendera personalmente. Haz clic para escribirle ahora y recibir tu propuesta a medida.');
          setTimeout(function() {
            addActions([
              { cls: 'whatsapp', label: '<i class="bi bi-whatsapp me-1"></i>Escribir a George', action: function() { openWhatsApp(WA_MESSAGES.general); } }
            ]);
          }, 400);
        }, 600);
      }}
    ]);
  }

  document.addEventListener('DOMContentLoaded', init);
})();

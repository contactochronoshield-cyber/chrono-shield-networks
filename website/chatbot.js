(function () {
  var WA = '573164937227', MAIL = 'contactochronoshield@gmail.com';
  var GH = 'https://github.com/contactochronoshield-cyber/';
  function el(tag, css, text) {
    var e = document.createElement(tag); e.style.cssText = css || '';
    if (text) e.textContent = text; return e;
  }
  var btn = el('button', 'position:fixed;right:16px;bottom:16px;z-index:9999;background:#0a6cff;color:#fff;border:0;border-radius:30px;padding:14px 18px;font:600 15px sans-serif;box-shadow:0 4px 14px #0005', '💬 ¿Te ayudamos?');
  var box = el('div', 'position:fixed;right:16px;bottom:76px;z-index:9999;width:min(340px,calc(100vw - 32px));max-height:70vh;overflow:auto;display:none;background:#fff;color:#0f2344;border-radius:14px;padding:14px;box-shadow:0 8px 30px #0006;font:14px/1.4 sans-serif');
  var opt = 'display:block;width:100%;margin-top:8px;padding:10px;border:1px solid #0a6cff;border-radius:8px;background:#fff;color:#0a6cff;font:600 14px sans-serif;text-align:left;text-decoration:none;box-sizing:border-box';
  function say(t) { box.appendChild(el('p', 'margin:8px 0', t)); }
  function choice(t, fn) { var b = el('button', opt, t); b.onclick = fn; box.appendChild(b); }
  function link(t, url) { var a = el('a', opt, t); a.href = url; a.target = '_blank'; a.rel = 'noopener'; box.appendChild(a); }
  function clear() { box.textContent = ''; }
  function start() {
    clear(); say('Hola, soy el asistente automático de Chrono Shield. ¿Qué necesitas?');
    ['Red privada / VPN', 'Ciberseguridad', 'Red 5G privada'].forEach(function (s) { choice(s, function () { quote(s); }); });
    choice('Problema con un repositorio de GitHub', repos);
  }
  function quote(service) {
    clear(); say(service + ': cuéntanos tu nombre, ciudad y qué necesitas.');
    var t = el('textarea', 'width:100%;height:90px;box-sizing:border-box;padding:8px;font:14px sans-serif');
    box.appendChild(t);
    var note = el('p', 'margin:6px 0;font-size:12px', 'No escribas contraseñas ni datos de tarjetas.');
    box.appendChild(note);
    function msg() { return 'Hola, me interesa: ' + service + '.\n' + t.value.trim(); }
    function need() { if (t.value.trim()) return true; note.textContent = 'Primero escribe tu solicitud.'; return false; }
    choice('Enviar por WhatsApp', function () { if (need()) window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(msg()), '_blank'); });
    choice('Enviar por correo', function () { if (need()) location.href = 'mailto:' + MAIL + '?subject=' + encodeURIComponent('Cotización: ' + service) + '&body=' + encodeURIComponent(msg()); });
    choice('← Volver', start);
  }
  function repos() {
    clear(); say('Elige el repositorio. El reporte en GitHub es público: no incluyas claves ni datos personales.');
    [['CSN IA', 'csn-ia-app'], ['Sentinel Civic', 'Sentinel-Civil'], ['Chrono Shield Onion', 'Chrono-Shield-Onion'], ['ChronoOS', 'ChronoOS-'], ['Sitio de CSN', 'chrono-shield-networks']].forEach(function (r) {
      link(r[0], GH + r[1] + '/issues/new');
    });
    link('Es una falla de seguridad (en privado)', 'mailto:' + MAIL + '?subject=' + encodeURIComponent('Reporte de seguridad'));
    choice('← Volver', start);
  }
  btn.onclick = function () {
    var open = box.style.display === 'none';
    box.style.display = open ? 'block' : 'none';
    btn.textContent = open ? '✕ Cerrar' : '💬 ¿Te ayudamos?';
    if (open) start();
  };
  document.body.appendChild(box); document.body.appendChild(btn);
})();

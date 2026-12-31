(function () {
  var $ = function (id) { return document.getElementById(id); };
  var reglas = [
    [/urgente|hoy mismo|ahora|inmediat|24 horas/i, 'Mete prisa'],
    [/bloque|suspend|cancelad|multa/i, 'Amenaza con bloquear o cobrar'],
    [/clave|contraseña|c[oó]digo|tarjeta|pin\b/i, 'Pide claves o datos'],
    [/https?:|www\.|bit\.ly|\.top\b|\.xyz\b/i, 'Trae un enlace'],
    [/gan[oó]|ganaste|premio|sorteo|gratis|regalo/i, 'Promete un premio']
  ];
  $('demo-analizar').onclick = function () {
    var t = $('demo-mensaje').value.trim();
    if (!t) { $('demo-resultado').textContent = 'Escribe o pega un mensaje de ejemplo.'; return; }
    var v = reglas.filter(function (r) { return r[0].test(t); }).map(function (r) { return r[1]; });
    $('demo-resultado').textContent = v.length
      ? (v.length > 1 ? '🔴 Riesgo alto: ' : '🟡 Sospechoso: ') + v.join(', ') + '.'
      : 'La demo no encontró señales. Eso no garantiza que el mensaje sea seguro.';
  };
  var cmd = {
    ayuda: 'Comandos: ping, red, reto',
    ping: 'PING simulado a 192.168.1.1\nrespuesta: 12 ms\nrespuesta: 11 ms',
    red: 'Red simulada: 192.168.1.10\nPuerta de enlace: 192.168.1.1',
    reto: '¿Qué puerto usa HTTPS? Escribe el número.',
    '443': '✅ Correcto. En la app hay más lecciones y retos.'
  };
  $('demo-terminal').onkeydown = function (e) {
    if (e.key !== 'Enter') return;
    var c = this.value.trim().toLowerCase(); this.value = '';
    $('demo-salida').textContent = '$ ' + c + '\n' + (Object.prototype.hasOwnProperty.call(cmd, c) ? cmd[c] : 'No disponible en la demo. Escribe: ayuda');
  };
})();

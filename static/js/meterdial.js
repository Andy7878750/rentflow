// A meter tile drawn as a real meter (2026-11-27, макет docs/mockups/2026-11-27-meter-tiles-dial.html, вариант В):
// water — a round body with «ears», electricity and gas — a square one, the rim in the kind's colour; inside the short
// kind (ХВС), the drums (the last «стало», only the last drum red), the tariff, «№ …», whose it is. One look for the
// object window (app.js) and «Выберите счётчики» of the service window (services.js).
(function () {
  'use strict';
  var SHORT = { electricity: 'Э/Э', water: 'ХВС', hot_water: 'ГВС', gas: 'ГАЗ', heating: 'Т/Э' };
  var SQUARE = { electricity: true, gas: true, heating: true };
  var LEGAL = /^(ИП|ООО|ОАО|ЗАО|ПАО|АО|НКО|Арендатор)$/i;

  function esc(text) {
    return String(text == null ? '' : text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  // «Салон "Ногти"» → «Салон», «ИП Иванов» → «Иванов»; a long word — 8 letters and «.»
  function shortWho(name) {
    var words = String(name || '').replace(/[«»"']/g, ' ').split(/\s+/).filter(function (w) { return w && !LEGAL.test(w); });
    var first = words[0] || String(name || '');
    return first.length > 9 ? first.slice(0, 8) + '.' : first;
  }
  // o: {kind, name, serial, tariff, who: {text, cls, title}, cls, attrs, corner, title}
  // 2026-11-29 (variant В): no drums on the tile — kind · № in light cells (variant Д, a digit a cell) · tariff pale ·
  // whose. Whatever is too long fades out (.fade, app.js), never «…».
  function serialCells(serial) {
    if (!serial) return '<span class="md-sn"><i>№</i>—</span>';
    return '<span class="md-sn fade"><i>№</i>' + String(serial).split('').map(function (c) { return '<b>' + esc(c) + '</b>'; }).join('') + '</span>';
  }
  function tile(o, tag) {
    var kind = o.kind || 'custom';
    var who = o.who || {};
    tag = tag || 'div';
    return '<' + tag + ' class="md-tile mk-' + esc(kind) + (SQUARE[kind] ? ' is-sq' : '') + (o.cls ? ' ' + o.cls : '') + '"' +
      (o.title ? ' title="' + esc(o.title) + '"' : '') + (o.attrs || '') + '>' +
      '<span class="md-ears"></span><span class="md-body">' +
      '<span class="md-kind fade">' + esc(SHORT[kind] || o.name || '') + '</span>' +
      serialCells(o.serial) +
      '<span class="md-tar fade' + (o.tariff ? '' : ' is-none') + '">' + esc(o.tariff || 'нет тарифа') + '</span>' +
      (who.text ? '<span class="who-badge md-who ' + (who.cls || '') + '"' + (who.title ? ' title="' + esc(who.title) + '"' : '') + '><span class="fade">' + esc(who.text) + '</span></span>' : '') +
      '</span>' + (o.corner || '') + '</' + tag + '>';
  }

  window.rentflowDial = { tile: tile, shortWho: shortWho, short: SHORT };
})();

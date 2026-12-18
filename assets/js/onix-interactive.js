/* hugo-onix-theme: sort and filter for static pages. No dependencies. */
(function () {
  'use strict';

  function $(sel) {
    try { return document.querySelector(sel); } catch (e) { return null; }
  }

  function sortContainer(box, btn) {
    var key = btn.getAttribute('data-onix-sort-key');
    var num = btn.getAttribute('data-onix-sort-type') === 'num';
    var dir = btn.getAttribute('aria-sort') === 'ascending' ? -1 : 1;
    var attr = 's-' + key;
    var items = Array.prototype.slice.call(box.children).map(function (el, i) {
      var raw = el.getAttribute('data-' + attr);
      var empty = raw === null || raw.trim() === '';
      var v = raw;
      if (!empty && num) {
        v = parseFloat(raw);
        if (isNaN(v)) { empty = true; }
      }
      return { el: el, i: i, v: v, empty: empty };
    });
    items.sort(function (a, b) {
      if (a.empty !== b.empty) { return a.empty ? 1 : -1; } /* empty last in both directions */
      var c = 0;
      if (!a.empty) {
        c = num ? a.v - b.v : String(a.v).localeCompare(String(b.v), undefined, { numeric: true, sensitivity: 'base' });
      }
      if (c !== 0) { return c * dir; }
      return a.i - b.i; /* stable */
    });
    items.forEach(function (it) { box.appendChild(it.el); });
    Array.prototype.forEach.call(document.querySelectorAll('[data-onix-sort-key]'), function (b) {
      if (b.getAttribute('data-onix-for') === btn.getAttribute('data-onix-for')) {
        if (b === btn) { b.setAttribute('aria-sort', dir === 1 ? 'ascending' : 'descending'); }
        else { b.removeAttribute('aria-sort'); }
      }
    });
  }

  function applyFilter(sel) {
    var box = $(sel);
    if (!box) { return; }
    var groups = {};
    Array.prototype.forEach.call(document.querySelectorAll('[data-onix-filter]'), function (b) {
      if (b.getAttribute('data-onix-for') !== sel || b.getAttribute('aria-pressed') !== 'true') { return; }
      var spec = b.getAttribute('data-onix-filter');
      var i = spec.indexOf(':');
      if (i < 1) { return; }
      var f = spec.slice(0, i);
      (groups[f] = groups[f] || []).push(spec.slice(i + 1));
    });
    var shown = 0;
    Array.prototype.forEach.call(box.children, function (el) {
      var ok = Object.keys(groups).every(function (f) {
        var have = (el.getAttribute('data-f-' + f) || '').split(/\s+/);
        return groups[f].some(function (v) { return have.indexOf(v) !== -1; });
      });
      el.hidden = !ok;
      if (ok) { shown++; }
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-onix-count-for]'), function (c) {
      if (c.getAttribute('data-onix-count-for') === sel) { c.textContent = String(shown); }
    });
  }

  document.addEventListener('click', function (ev) {
    var btn = ev.target.closest ? ev.target.closest('button[data-onix-for]') : null;
    if (!btn) { return; }
    var sel = btn.getAttribute('data-onix-for');
    var box = $(sel);
    if (!box) { return; }
    if (btn.hasAttribute('data-onix-sort-key') && box.hasAttribute('data-onix-sort')) {
      sortContainer(box, btn);
    } else if (btn.hasAttribute('data-onix-filter')) {
      btn.setAttribute('aria-pressed', btn.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
      applyFilter(sel);
    }
  });

  document.addEventListener('DOMContentLoaded', function () {
    var seen = {};
    Array.prototype.forEach.call(document.querySelectorAll('[data-onix-count-for]'), function (c) {
      var s = c.getAttribute('data-onix-count-for');
      if (!seen[s]) { seen[s] = 1; applyFilter(s); }
    });
  });
}());

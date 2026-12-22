/**
 * asafmoran.co.il - Synchronous Guide Pre-Gate Guard
 * Include <script src="assets/js/guide-guard.js"></script> in <head> of every existing and future guide page.
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'am_unlocked_guides';
  var file = (window.location.pathname.split('/').pop() || '').split('?')[0].split('#')[0];
  if (!file) return;
  if (file.indexOf('.') === -1) {
    file = file + '.html';
  }

  var unlockKey = (file.indexOf('brain-dump-') === 0) ? 'brain-dump' : file;

  try {
    var raw = sessionStorage.getItem(STORAGE_KEY);
    var map = raw ? JSON.parse(raw) : {};
    if (!map || !map[unlockKey]) {
      window.location.replace('guide-gate.html?guide=' + encodeURIComponent(file));
    }
  } catch (e) {
    window.location.replace('guide-gate.html?guide=' + encodeURIComponent(file));
  }
})();


(function () {
  'use strict';

  if (!window.Capacitor ||
      typeof window.Capacitor.registerPlugin !== 'function') {
    console.error('Inomesto Media: Capacitor не найден');
    return;
  }

  window.InomestoMedia = window.Capacitor.registerPlugin('Media');
  console.log('Inomesto Media: plugin registered');
})();

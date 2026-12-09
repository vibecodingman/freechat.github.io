(function () {
  'use strict';

  if (!window.Capacitor ||
      typeof window.Capacitor.registerPlugin !== 'function') {
    console.error('Inomesto Gallery: Capacitor не найден');
    return;
  }

  window.InomestoGallery = window.Capacitor.registerPlugin('InomestoGallery');
  console.log('Inomesto Gallery: plugin registered');
})();

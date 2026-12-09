(function () {
  'use strict';

  if (!window.Capacitor ||
      typeof window.Capacitor.registerPlugin !== 'function') {
    console.warn('InomestoSpeech: Capacitor недоступен');
    return;
  }

  window.InomestoSpeech =
    window.Capacitor.registerPlugin('InomestoSpeech');
})();

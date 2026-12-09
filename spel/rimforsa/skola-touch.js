/* Suppress native menus and drag/selection, not taps, scrolling or keys. */
(function () {
  'use strict';
  function editable(target) {
    return target instanceof Element && Boolean(target.closest('textarea, input:not([type]), input[type="text"], input[type="search"], input[type="email"], input[type="tel"], input[type="url"], input[type="password"], input[type="number"], [contenteditable]:not([contenteditable="false"])'));
  }
  function suppress(event) {
    if (!editable(event.target) && event.cancelable) event.preventDefault();
  }
  ['selectstart', 'contextmenu', 'dragstart'].forEach(function (type) {
    document.addEventListener(type, suppress, { capture: true, passive: false });
  });
})();

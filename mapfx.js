window.__MAPFX = window.__MAPFX || { hazards: false, buffs: false, items: [], hazT: 300, buffT: 420 };
window.__setMapFx = function (k, v, btn) {
  window.__MAPFX[k] = !!v;
  if (btn && btn.parentElement) Array.prototype.forEach.call(btn.parentElement.querySelectorAll('.diff-pill'), function (b) { b.classList.toggle('active', b === btn); });
};

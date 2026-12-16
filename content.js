const total = [...document.querySelectorAll('[data-tooltip$="total installs"]')]
  .reduce((sum, el) => sum + (parseInt(el.dataset.tooltip, 10) || 0), 0);

document.querySelector('#details h1')?.insertAdjacentHTML(
  'afterend',
  `<p class="installs"><span class="minw">Installs</span>${total.toLocaleString()}</p>`
);

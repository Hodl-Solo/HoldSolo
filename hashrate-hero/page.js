// Without JS the years are links to the eight scenes in document order.
const timeline = document.querySelector('.timeline');
const years = Array.from(timeline.querySelectorAll('a'));
const scenes = years.map(year => document.querySelector(year.hash));

function showEra(index) {
  years.forEach((year, i) => {
    year.tabIndex = i === index ? 0 : -1;
    year.setAttribute('aria-selected', String(i === index));
    scenes[i].hidden = i !== index;
  });
}

timeline.setAttribute('role', 'tablist');
years.forEach((year, i) => {
  year.id = 'year-' + year.textContent;
  year.setAttribute('role', 'tab');
  year.setAttribute('aria-controls', scenes[i].id);
  scenes[i].setAttribute('role', 'tabpanel');
  scenes[i].setAttribute('aria-labelledby', year.id);
  scenes[i].tabIndex = 0;
  year.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    showEra(i);
  });
  year.addEventListener('keydown', event => {
    const next = {
      ArrowLeft: (i + years.length - 1) % years.length,
      ArrowRight: (i + 1) % years.length,
      Home: 0,
      End: years.length - 1
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    showEra(next);
    years[next].focus();
  });
});
showEra(Math.max(0, years.findIndex(year => year.hash === location.hash)));

// These are v1.6 halvingForecast results from a single run on 28 Oct 2012.
// The game checks profitability again at the cut. The preview never opens a save.
const forecast = document.querySelector('.forecast');
const powerDeal = forecast.querySelector('[value="deal"]');
const park = document.getElementById('park');
const net = document.getElementById('net');
const impact = document.getElementById('impact');

function showForecast() {
  const rate = powerDeal.checked ? 3.29 : park.checked ? 0.40 : -1.00;
  net.textContent = (rate > 0 ? '+' : '−') + Math.abs(rate).toFixed(2) + ' BTC/s';
  net.classList.toggle('loss', rate < 0);
  impact.textContent = powerDeal.checked
    ? 'All 15 rigs cover their costs at the lower tariff. The discount lasts 30 game seconds.'
    : park.checked
      ? 'Parking 9 rigs leaves 6 running at a profit. You keep the equipment offer.'
      : '9 of 15 rigs would lose money. Try parking them or taking the power deal.';
}

forecast.addEventListener('change', showForecast);
window.addEventListener('pageshow', showForecast);
showForecast();
forecast.hidden = false;

const menu = document.querySelector('.nav-toggle');
const links = document.querySelector('.site-nav');
menu.addEventListener('click', event => {
  if (event.detail === 0 && links.classList.contains('open')) links.querySelector('a').focus();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && links.classList.contains('open')) {
    menu.click();
    menu.focus();
  }
});
document.addEventListener('click', event => {
  if (links.classList.contains('open') && !event.target.closest('.navigation')) menu.click();
});

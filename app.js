'use strict';

const $ = selector => document.querySelector(selector);
const zh = document.documentElement.lang === 'zh-CN';
const text = (en, cn) => zh ? cn : en;
const scenes = [...document.querySelectorAll('[data-scene]')];
const baseline = $('#baseline');
const lens = $('#lens');
const initial = new URLSearchParams(location.search);
let chosen = scenes.find(item => item.dataset.scene === initial.get('scene')) || scenes[0];
if ([...baseline.options].some(item => item.value === initial.get('method'))) {
  baseline.value = initial.get('method');
}

function linkState(url) {
  const params = url.searchParams;
  if (chosen === scenes[0]) params.delete('scene');
  else params.set('scene', chosen.dataset.scene);
  if (baseline.selectedIndex === 0) params.delete('method');
  else params.set('method', baseline.value);
  return url;
}

function updateView() {
  const {scene, size, crop, note} = chosen.dataset;
  const [w, h] = size.split(' ').map(Number);
  const [x, y, cw, ch] = crop.split(' ').map(Number);
  const title = chosen.textContent;
  const method = baseline.selectedOptions[0].textContent;
  const path = key => 'assets/views/' + scene + '/' + key + '.png';
  for (const item of scenes) item.setAttribute('aria-pressed', item === chosen);
  $('#scene-title').textContent = title;
  $('#observation').textContent = note;
  $('#baseline-title').textContent = method;
  $('#open-full').href = path('location');
  const full = $('#location');
  full.width = w;
  full.height = h;
  full.alt = title + text(' · Full ground truth with the crop outlined in red', ' · 真值全图，红框标出局部放大区域');
  if (full.getAttribute('src') !== path('location')) full.src = path('location');
  Object.assign($('#crop-marker').style, {
    left: x / w * 100 + '%', top: y / h * 100 + '%',
    width: cw / w * 100 + '%', height: ch / h * 100 + '%'
  });
  const stages = [
    ['#truth', 'GT', text('Ground truth', '真值')],
    ['#other', baseline.value, method],
    ['#vdgs', 'VDGS', 'VDGS']
  ];
  for (const [id, key, label] of stages) {
    const image = $(id);
    image.width = cw;
    image.height = ch;
    image.alt = title + ' · ' + label + text(' crop', ' 局部');
    if (image.getAttribute('src') !== path(key)) image.src = path(key);
  }
  $('.language-toggle').href = linkState(new URL($('.language-toggle').href)).href;
  if (location.protocol !== 'file:') history.replaceState(null, '', linkState(new URL(location.href)));
}

for (const item of scenes) item.addEventListener('click', () => {
  chosen = item;
  updateView();
});
baseline.addEventListener('change', updateView);
updateView();

function moveDivider() {
  const value = $('#divider').value;
  $('.wipe').style.setProperty('--divider', value + '%');
  $('#divider').setAttribute('aria-valuetext', $('#left-label').textContent + ' ' + value + '%, VDGS ' + (100 - value) + '%');
}

function updateLens() {
  const reference = $('#show-truth').checked;
  const image = $(reference ? '#truth' : '#other');
  $('#left-label').textContent = reference ? text('Ground truth', '真值') : $('#baseline-title').textContent;
  $('#lens-left').src = image.src;
  $('#lens-left').alt = image.alt;
  $('#lens-right').src = $('#vdgs').src;
  $('#lens-right').alt = $('#vdgs').alt;
  moveDivider();
}

$('#open-lens').addEventListener('click', () => {
  $('#lens-title').textContent = chosen.textContent + text(' · Crop comparison', ' · 局部对比');
  $('#show-truth').checked = false;
  $('#divider').value = 50;
  updateLens();
  lens.showModal();
  $('#divider').focus({preventScroll: true});
});
$('#show-truth').addEventListener('change', updateLens);
$('#divider').addEventListener('input', moveDivider);
lens.addEventListener('click', event => {
  if (event.target !== lens) return;
  const box = lens.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right ||
      event.clientY < box.top || event.clientY > box.bottom) lens.close();
});

// Two units of total activity keep H between zero and one in this example.
const balance = $('#balance');
const angle = $('#angle');
const score = $('#score');
function showScore() {
  const format = value => (Math.round((value + 1e-12) * 100) / 100).toFixed(2);
  const share = Number(balance.value);
  const left = 2 * share / 100;
  const right = 2 - left;
  const h = 2 * left * right / (left + right);
  const c = 1 - Math.cos(Number(angle.value) * Math.PI / 180);
  const valid = h > 0;
  angle.disabled = !valid;
  $('#balance-value').textContent = share + '% / ' + (100 - share) + '%';
  $('#angle-value').textContent = valid ? angle.value + '°' : '—';
  for (const [key, value] of [['h', h], ['c', valid ? c : 0], ['s', h * c]]) {
    $('#' + key + '-meter').value = value;
    $('#' + key + '-value').textContent = !valid && key === 'c' ? '—' : format(value);
  }
  $('#formula').textContent = valid
    ? 's = H × C = ' + format(h * c)
    : text('One inactive side gives s = 0', '一侧无响应，s = 0');
}
for (const input of [balance, angle]) {
  const value = initial.get(input.id);
  if (value !== null && /^\d+$/.test(value)) input.value = value;
  input.addEventListener('input', showScore);
}
showScore();
if (location.hash === '#score' || initial.has('balance') || initial.has('angle')) score.open = true;

// The illustration fixes the activity of each visible sample to one.
const sightings = $('#sightings');
const parentB = $('[data-parent="B"]');
const order = [1, 6, 3, 9, 2, 0, 5, 7, 8, 4];
function showVisibility() {
  const count = Number(sightings.value);
  const slots = parentB.querySelectorAll('.samples i');
  order.forEach((position, rank) => slots[position].classList.toggle('seen', rank < count));
  parentB.querySelector('.count').textContent = count + '/10';
  parentB.querySelector('.sum').textContent = count;
  $('#count').textContent = count;
  sightings.setAttribute('aria-valuetext', count + text(' visible samples out of 10', ' 次可见，共 10 次采样'));
}
if (initial.has('visible') && /^\d+$/.test(initial.get('visible'))) sightings.value = initial.get('visible');
sightings.addEventListener('input', showVisibility);
showVisibility();

// Keep the reader's position and example when switching languages.
$('.language-toggle').addEventListener('click', event => {
  const dest = linkState(new URL(event.currentTarget.href));
  const top = $('.site-header').getBoundingClientRect().bottom;
  const sections = [...document.querySelectorAll('main > section, #comparison, #score, .study[id], #paper')];
  const visible = sections.filter(el => el.getBoundingClientRect().top <= top + 100 &&
    el.getBoundingClientRect().bottom > top + 12);
  const atBottom = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  const section = atBottom ? $('#sampling') : visible.pop();
  dest.hash = section ? section.id : 'overview';
  if (sightings.value !== '8') dest.searchParams.set('visible', sightings.value);
  if (score.open) {
    dest.searchParams.set('balance', balance.value);
    dest.searchParams.set('angle', angle.value);
  }
  event.currentTarget.href = dest.href;
});
document.documentElement.classList.add('ready');

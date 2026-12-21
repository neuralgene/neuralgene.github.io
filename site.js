if (document.querySelector('.tools')) {
const search = document.querySelector('input');
const area = document.querySelector('select');
const works = [...document.querySelectorAll('li[data-area]')];
function filterWorks() {
  const query = search.value.toLowerCase().trim();
  let count = 0;
  for (const work of works) {
    work.hidden = (area.selectedIndex > 0 && area.value !== work.dataset.area)
      || !work.textContent.toLowerCase().includes(query);
    if (!work.hidden) count++;
  }
  document.querySelector('output').textContent = count
    ? `${count} of ${works.length} works` : 'No matches. Try another term or reset.';
}
document.querySelector('.tools').hidden = false;
search.addEventListener('input', filterWorks);
area.addEventListener('change', filterWorks);
document.querySelector('button').addEventListener('click', () => {
  area.selectedIndex = 0;
  search.value = '';
  filterWorks();
  search.focus();
});
filterWorks();
}

// Decorative torus knot, projected and depth sorted. No molecular coordinates.
if (document.querySelector('canvas')) {
const ctx = document.querySelector('canvas').getContext('2d');
ctx.scale(2, 2);
ctx.translate(310, 259);
ctx.rotate(-0.36);
const points = [];
for (let i = 0; i < 580; i++) {
  const t = i * Math.PI * 2 / 580;
  for (let j = -14; j <= 14; j++) {
    const a = 3*t + .009*j;
    const radius = 151 + 75*Math.cos(a) + j*2.9*Math.cos(4*t);
    const z = 80*Math.sin(a) + j*3*Math.sin(4*t);
    points.push({x:radius*Math.cos(2*t), y:radius*Math.sin(2*t)*.87+z*.33,
      z, accent:j===14 && i>260 && i<407, edge:j===14 || j===-14});
  }
}
for (const p of points.sort((a,b)=>a.z-b.z)) {
  ctx.fillStyle = p.accent ? '#e76239' : `hsl(172,65%,${36-p.z*.18}%)`;
  ctx.beginPath();
  ctx.arc(p.x,p.y,p.accent?3:p.edge?2:1.32+p.z*.003,0,2*Math.PI);
  ctx.fill();
}
}

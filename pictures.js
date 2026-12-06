const viewer = document.querySelector('#picture-view');
const image = viewer.querySelector('img');
const status = viewer.querySelector('[aria-live]');
let group = [];
let current = 0;
function show(index) {
  current = (index + group.length) % group.length;
  const link = group[current];
  const example = viewer.querySelector('#big-example');
  const illustrated = link.classList.contains('word-picture');
  image.hidden = illustrated;
  if (example) example.hidden = !illustrated;
  if (illustrated) {
    example.replaceChildren(...Array.from(link.children, child => child.cloneNode(true)));
    example.classList.toggle('second', current % 2 === 1);
  } else {
    image.src = link.href;
    image.alt = link.querySelector('img').alt;
  }
  status.textContent = 'Picture ' + (current + 1) + ' of ' + group.length;
}
document.addEventListener('click', event => {
  const link = event.target.closest('.picture-card, .word-picture');
  if (!link || !viewer.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  group = Array.from(link.parentElement.querySelectorAll('.picture-card, .word-picture'));
  show(group.indexOf(link));
  viewer.showModal();
});
viewer.querySelector('#back-picture').onclick = () => show(current - 1);
viewer.querySelector('#next-picture').onclick = () => show(current + 1);
viewer.onkeydown = event => {
  if (event.key === 'ArrowLeft') show(current - 1);
  if (event.key === 'ArrowRight') show(current + 1);
};

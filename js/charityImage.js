const items = document.querySelectorAll('.charity-item');
const image = document.getElementById('charityImage');
const label = document.querySelector('.charity-label');

items.forEach(item => {
  const header = item.querySelector('.charity-head');
  const icon = header.querySelector('i');

  header.addEventListener('click', () => {
    const isActive = item.classList.contains('active');

    // close all
    items.forEach(i => {
      i.classList.remove('active');
      i.querySelector('i').className = 'fa-solid fa-chevron-down';
    });

    // if it was NOT active → open it
    if (!isActive) {
      item.classList.add('active');
      icon.className = 'fa-solid fa-chevron-up';

      image.src = item.dataset.img;
      label.textContent = item.querySelector('.title').textContent;
    }
  });
});

/* initial state */
window.addEventListener('DOMContentLoaded', () => {
  const first = items[0];
  first.classList.add('active');
  first.querySelector('i').className = 'fa-solid fa-chevron-up';
  image.src = first.dataset.img;
  label.textContent = first.querySelector('.title').textContent;
});

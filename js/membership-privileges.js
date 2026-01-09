const memSection = document.querySelectorAll('.donor-section')[2];
  const memItems = memSection.querySelectorAll('.membership-privileges-list li');
  const memImage = document.getElementById('membership-privileges');

  memItems.forEach(item => {
    item.addEventListener('click', () => {
      memItems.forEach(i => i.classList.remove('active'));
      item.classList.add('active');
      memImage.src = item.dataset.img;
    });
  });
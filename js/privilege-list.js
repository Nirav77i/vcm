const items1 = document.querySelectorAll('.privilege-list li');
  const image1 = document.getElementById('donorImage');

  items1.forEach(item => {
    item.addEventListener('click', () => {
      items1.forEach(i => i.classList.remove('active'));
      item.classList.add('active');
      image1.src = item.dataset.img;
    });
  });
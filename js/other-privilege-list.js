const otherSection = document.querySelectorAll('.donor-section')[1];
  const otherItems = otherSection.querySelectorAll('.other-privilege-list li');
  const otherImage = document.getElementById('donorImageOther');

  otherItems.forEach(item => {
    item.addEventListener('click', () => {
      otherItems.forEach(i => i.classList.remove('active'));
      item.classList.add('active');
      otherImage.src = item.dataset.img;
    });
  });
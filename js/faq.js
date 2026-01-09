const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const head = item.querySelector('.faq-head');

    head.addEventListener('click', () => {
      const isOpen = item.classList.contains('active');

      // close all first
      faqItems.forEach(i => i.classList.remove('active'));

      // toggle current
      if (!isOpen) {
        item.classList.add('active');
      }
    });
  });
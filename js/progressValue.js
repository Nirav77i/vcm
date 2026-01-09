
  const progressCircle = document.querySelector('.progress-circle');
  const progressValue = document.getElementById('progressValue');

  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const targetPercent = 53.75;

  progressCircle.style.strokeDasharray = circumference;

  function animateProgress() {
    let percent = 0;

    // RESET TO 0
    progressCircle.style.strokeDashoffset = circumference;
    progressValue.textContent = '0%';

    // ⏸ HOLD AT 0 FOR 0.5s
    setTimeout(() => {
      const interval = setInterval(() => {
        percent += 0.25;

        if (percent >= targetPercent) {
          percent = targetPercent;

          const offset = circumference - (percent / 100) * circumference;
          progressCircle.style.strokeDashoffset = offset;
          progressValue.textContent = percent.toFixed(2) + '%';

          clearInterval(interval);

          // ⏸ HOLD AT FULL FOR 3s
          setTimeout(() => {
            animateProgress();
          }, 2000);

          return;
        }

        const offset = circumference - (percent / 100) * circumference;
        progressCircle.style.strokeDashoffset = offset;
        progressValue.textContent = percent.toFixed(2) + '%';

      }, 20);
    }, 500); // 🔹 0.5 second pause at 0
  }

  animateProgress();

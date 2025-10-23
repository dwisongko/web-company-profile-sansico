// Hero slider
    const slider = document.getElementById('slider');
    const slides = slider.children;
    let index = 0;

    document.getElementById('next').onclick = () => {
      index = (index + 1) % slides.length;
      slider.style.transform = `translateX(-${index * 100}%)`;
    };
    document.getElementById('prev').onclick = () => {
      index = (index - 1 + slides.length) % slides.length;
      slider.style.transform = `translateX(-${index * 100}%)`;
    };

    // Client slider simulation (optional)
    document.getElementById('clientPrev').onclick = () => {
      document.getElementById('clientContainer').scrollBy({ left: -100, behavior: 'smooth' });
    };
    document.getElementById('clientNext').onclick = () => {
      document.getElementById('clientContainer').scrollBy({ left: 100, behavior: 'smooth' });
    };
// Fade each section in as it scrolls into view.
// If the browser is too old for this, the page simply shows everything.
if ('IntersectionObserver' in window) {
  // The "js" class tells style.css to hide sections until they appear.
  document.documentElement.classList.add('js');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
        }
      });
    },
    { rootMargin: '0px 0px -40px' }
  );

  document.querySelectorAll('section').forEach((section) => {
    observer.observe(section);
  });
}

// Glide to a section when a menu link or button is clicked.
const SCROLL_TIME = 800; // milliseconds; raise this for a slower glide

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    const id = link.getAttribute('href').slice(1);
    const target = id ? document.getElementById(id) : null; // "#" means Home
    const start = window.scrollY;
    // 70 leaves room for the menu at the top.
    const end = target ? Math.max(target.offsetTop - 70, 0) : 0;
    let startTime;

    function step(time) {
      if (startTime === undefined) startTime = time;
      const progress = Math.min((time - startTime) / SCROLL_TIME, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // slows down at the end
      window.scrollTo({ top: start + (end - start) * eased, behavior: 'instant' });
      if (progress < 1) requestAnimationFrame(step);
    }

    event.preventDefault();
    requestAnimationFrame(step);
  });
});
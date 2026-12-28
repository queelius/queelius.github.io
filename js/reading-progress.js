// Reading Progress Bar
// Shows how much of the article's own text has gone by. What follows it doesn't count.

(function() {
  'use strict';

  // Opt-out hook on <html>, <body>, <main>, or the target <article>
  if (document.documentElement.hasAttribute('data-no-progress') ||
      document.body.hasAttribute('data-no-progress')) {
    return;
  }

  const mainEl = document.querySelector('main');
  if (mainEl && mainEl.hasAttribute('data-no-progress')) return;

  const targetArticle = document.querySelector('article.single-post') ||
                        document.querySelector('main article');
  if (targetArticle && targetArticle.hasAttribute('data-no-progress')) return;

  // A page of cards has several articles and nothing to measure.
  const text = document.querySelector('main [itemprop="articleBody"], main article > .content') ||
               (document.querySelectorAll('main article').length === 1 ? targetArticle : null);
  if (!text) return;

  // Avoid duplicate injection if script is included twice
  if (document.getElementById('reading-progress')) return;

  // Create progress bar element
  const progressBar = document.createElement('div');
  progressBar.id = 'reading-progress';
  progressBar.setAttribute('role', 'progressbar');
  progressBar.setAttribute('aria-label', 'Reading progress');
  progressBar.setAttribute('aria-valuemin', '0');
  progressBar.setAttribute('aria-valuemax', '100');
  progressBar.setAttribute('aria-valuenow', '0');

  // Style the progress bar
  const style = document.createElement('style');
  style.textContent = `
    #reading-progress {
      position: fixed;
      top: 0;
      left: 0;
      height: 3px;
      background: var(--mf-accent, #075e61);
      width: 0%;
      z-index: 9999;
      transition: width 0.1s ease-out;
    }

    @media (prefers-reduced-motion: reduce) {
      #reading-progress {
        transition: none;
      }
    }
  `;

  document.head.appendChild(style);
  document.body.appendChild(progressBar);

  // Update progress on scroll
  function updateProgress() {
    const box = text.getBoundingClientRect();
    const distance = box.height - window.innerHeight;
    const read = distance > 0 ? -box.top / distance : Number(box.bottom <= window.innerHeight);
    const scrollPercent = Math.min(100, Math.max(0, read * 100));

    progressBar.style.width = scrollPercent + '%';
    progressBar.setAttribute('aria-valuenow', Math.round(scrollPercent));
  }

  // Throttle scroll events for performance
  let ticking = false;
  window.addEventListener('scroll', function() {
    if (!ticking) {
      window.requestAnimationFrame(function() {
        updateProgress();
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  // Initial update
  updateProgress();
})();

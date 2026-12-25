// Sections open once, when they come into view.
const once = (selector: string, className: string, options: IntersectionObserverInit) => {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add(className);
      observer.unobserve(entry.target);
    }
  }, options);
  document.querySelectorAll(selector).forEach((element) => observer.observe(element));
};

once('.proj, .about, .sec, .eds, .contact', 'in', { threshold: 0.1 });
once('.cut', 'go', { rootMargin: '0px 0px -14% 0px' });

export {};

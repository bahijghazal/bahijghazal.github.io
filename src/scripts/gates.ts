import { choices } from './choices';

// CliniLink: which of the five gates stops each request. 5 means it gets through.
const stopsAt = [5, 1, 2, 3, 4];
const gates = [...document.querySelectorAll<HTMLElement>('#gate .gates li')];
const results = [...document.querySelectorAll<HTMLElement>('#gate .res p')];
let sent = false;

const send = (request: number) => {
  sent = true;
  const stop = stopsAt[request];
  gates.forEach((gate) => (gate.className = ''));
  void gates[0].offsetWidth; // restarts the animation
  gates.forEach((gate, i) => (gate.className = i < stop ? 'pass' : i === stop ? 'stop' : ''));
  results.forEach((result, i) => {
    result.hidden = i !== request;
    result.style.setProperty('--n', String(Math.min(stop + 1, 5)));
  });
};

choices('.send', send);

const observer = new IntersectionObserver(
  ([entry]) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    if (!sent) send(0);
  },
  { threshold: 0.4 },
);
observer.observe(document.querySelector('.gates')!);

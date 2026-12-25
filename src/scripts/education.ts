import { monthOf, MONTHS } from '@/data/education';

const chart = document.querySelector<HTMLElement>('.eds')!;
const today = new Date();
const month = monthOf(today.getFullYear(), today.getMonth() + 1) + (today.getDate() - 1) / 31;

// Until the studies end, the chart stops at today and later months stay empty.
if (month < MONTHS) {
  chart.querySelector('.now')!.classList.add('live');
  chart.style.setProperty('--now', `${(month / MONTHS) * 100}%`);
  chart.querySelectorAll<HTMLElement>('.bar i').forEach((slice) => {
    if (Number(slice.dataset.m) > month) slice.replaceChildren();
  });
}

new IntersectionObserver(([entry]) => chart.classList.toggle('on', entry.isIntersecting)).observe(chart);

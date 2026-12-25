import { choices, dollars } from './choices';

// Fleet: the same three rules, in the same order, as the platform's pricing code. All amounts in cents.
const vehicles = [
  { name: 'Sedan', rate: 120 },
  { name: 'SUV', rate: 150 },
  { name: 'Truck', rate: 200 },
  { name: 'Van', rate: 180 },
];
const MINIMUM = 500;
const PEAK = 0.25;
const HIGHEST = 60 * 200 * (1 + PEAK);

const fare = document.querySelector<HTMLElement>('.fare')!;
const distance = fare.querySelector<HTMLInputElement>('#km')!;
const distanceText = fare.querySelector<HTMLOutputElement>('#kmo')!;
const cells = [...fare.querySelectorAll<HTMLElement>('.sum > div')];
const bars = [...fare.querySelectorAll<HTMLElement>('.bill i')];
let vehicle = vehicles[0];
let peak = false;

/** Halves go to the even cent, as decimal rounding does in .NET. */
const roundHalfEven = (value: number) => {
  const floor = Math.floor(value);
  const rest = value - floor;
  return rest > 0.5 || (rest === 0.5 && floor % 2) ? floor + 1 : floor;
};

const draw = () => {
  const km = Number(distance.value);
  const base = km * vehicle.rate;
  const topUp = Math.max(0, MINIMUM - base);
  const surcharge = peak ? roundHalfEven((base + topUp) * PEAK) : 0;
  const total = base + topUp + surcharge;

  const rows = [
    { amount: base, prefix: '', how: `${km} km at ${dollars(vehicle.rate)}` },
    {
      amount: topUp,
      prefix: '+ ',
      how: `${topUp ? 'Raises the price to' : 'Already above'} ${dollars(MINIMUM)}`,
    },
    { amount: surcharge, prefix: '+ ', how: peak ? '25% more' : 'Not in peak hours' },
    { amount: total, prefix: '', how: vehicle.name + (peak ? ', peak hours' : '') },
  ];
  rows.forEach(({ amount, prefix, how }, i) => {
    const [value, note] = cells[i].querySelectorAll('dd');
    value.textContent = prefix + dollars(amount);
    note.textContent = how;
    cells[i].classList.toggle('off', !amount);
  });

  let start = 0;
  [base, topUp, surcharge].forEach((amount, i) => {
    bars[i].style.transform = `translateX(${(start / HIGHEST) * 100}%) scaleX(${amount / HIGHEST})`;
    start += amount;
  });
  distanceText.textContent = `${km} km`;
};

choices('.veh', (i) => {
  vehicle = vehicles[i];
  draw();
});
choices('.peak', (i) => {
  peak = i === 1;
  draw();
});
distance.addEventListener('input', draw);
draw();

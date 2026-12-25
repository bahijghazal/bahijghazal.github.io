import { choices, dollars } from './choices';

// Exchain: the same arithmetic as the transfer service, in cents, with an example fee.
const FEE = 0.02;
const amounts = [5000, 10000, 25000];
const steps = [...document.querySelectorAll<HTMLElement>('.flow li')];
let amount = amounts[1];
let receiverPays = false;

const draw = () => {
  const fee = amount * FEE;
  const values = [receiverPays ? amount : amount + fee, fee, receiverPays ? amount - fee : amount];
  steps.forEach((step, i) => {
    step.querySelector('span')!.textContent = dollars(values[i]);
    step.className = '';
    void step.offsetWidth; // restarts the animation
    step.className = 'pass';
  });
};

choices('.amt', (i) => {
  amount = amounts[i];
  draw();
});
choices('.payer', (i) => {
  receiverPays = i === 1;
  draw();
});
draw();

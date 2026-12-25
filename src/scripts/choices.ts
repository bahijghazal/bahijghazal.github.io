/** A row of buttons where exactly one is pressed. */
export const choices = (selector: string, onChoose: (index: number) => void) => {
  const buttons = [...document.querySelectorAll<HTMLButtonElement>(`${selector} button`)];
  buttons.forEach((button, index) =>
    button.addEventListener('click', () => {
      buttons.forEach((other) => other.setAttribute('aria-pressed', String(other === button)));
      onChoose(index);
    }),
  );
};

export const dollars = (cents: number) => `$${(cents / 100).toFixed(2)}`;

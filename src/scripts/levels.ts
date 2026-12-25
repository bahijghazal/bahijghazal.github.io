import { choices } from './choices';

// Assembly station: one text for each Arcadia level.
const texts = document.querySelectorAll<HTMLElement>('.lvr p');
choices('.lvs', (level) => texts.forEach((text, i) => (text.hidden = i !== level)));

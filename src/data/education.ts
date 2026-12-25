/** Months count from September 2022. The chart covers 58 months, to June 2027. */
export const MONTHS = 58;

export const monthOf = (year: number, month: number) => (year - 2022) * 12 + month - 9;

export const education = [
  {
    school: 'Université de Pau et des Pays de l’Adour',
    detail: 'Master’s in Computer Science, Industry 4.0, in France',
    period: '2026 to 2027',
    from: monthOf(2026, 9),
    to: monthOf(2027, 6),
  },
  {
    school: 'Inmind Academy',
    detail: 'Backend development track, with distinction',
    period: 'February to April 2026',
    from: monthOf(2026, 2),
    to: monthOf(2026, 4),
  },
  {
    school: 'Antonine University',
    detail: 'Computer and Communications Engineering, specialised in software engineering, in Lebanon',
    period: '2022 to 2027',
    from: monthOf(2022, 9),
    to: monthOf(2027, 6),
    note: 'My final year at Antonine runs alongside the master’s, as an exchange.',
  },
];

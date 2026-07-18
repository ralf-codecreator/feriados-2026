import { addDays } from 'date-fns';

const getPascoa = (Y: number) => {
  const C = Math.floor(Y / 100), N = Y - 19 * Math.floor(Y / 19), K = Math.floor(C / 25), I = C - Math.floor(C / 4) - Math.floor((C - Math.floor((C - 17) / 25)) / 3) + 19 * N + 15;
  const H = (I - 30 * Math.floor(I / 30)) % 30, L = H - Math.floor(H / 28) * (1 - Math.floor(29 / (H + 1)) * Math.floor((21 - N) / 11)), P = Y + Math.floor(Y / 4) + L + 2 - C + Math.floor(C / 4);
  const D = 1 + (P % 7);
  return new Date(Y, 3, L + D - 1);
};

export const getHolidays = (year: number) => {
  const pascoa = getPascoa(year);
  return [
    { date: `${year}-01-01`, name: 'Confraternização Universal' },
    { date: addDays(pascoa, -47).toISOString().split('T')[0], name: 'Carnaval' },
    { date: `${year}-04-21`, name: 'Tiradentes' },
    { date: `${year}-05-01`, name: 'Dia do Trabalho' },
    { date: addDays(pascoa, 60).toISOString().split('T')[0], name: 'Corpus Christi' },
    { date: `${year}-09-07`, name: 'Independência' },
    { date: `${year}-12-25`, name: 'Natal' }
  ];
};
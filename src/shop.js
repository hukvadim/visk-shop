// Правила магазину без жодного зв'язку зі сторінкою. Перевірка: node --test
export const GOODS = [
  { id: "hvoia", name: "Хвоя", scent: "смерека, смола, дим", feel: "Ліс після роботи", weight: 180, hours: 40, price: 420 },
  { id: "med", name: "Мед", scent: "віск, липа, прянощі", feel: "Тепла кухня", weight: 180, hours: 40, price: 420 },
  { id: "doshch", name: "Дощ", scent: "мокра трава, камінь", feel: "Вікно відчинене", weight: 180, hours: 38, price: 420 },
  { id: "tysha", name: "Тиша", scent: "майже без запаху", feel: "Нічого не треба", weight: 180, hours: 42, price: 390 },
];
export const PER_WEEK = 20, DELIVERY = 80, FREE_FROM = 1200, MAX = 99;
// Навчальний понеділок з умови: черги немає, перша п'ятниця 8 січня.
export const MONDAY = Date.UTC(2027, 0, 4);

export function clean(raw) {
  const cart = {};
  for (const g of GOODS) { const n = Math.trunc(Number(raw?.[g.id])); if (n > 0) cart[g.id] = Math.min(n, MAX); }
  return cart;
}
export function total(raw) {
  const cart = clean(raw), lines = GOODS.filter((g) => cart[g.id]).map((g) => ({ ...g, qty: cart[g.id], sum: cart[g.id] * g.price }));
  const count = lines.reduce((s, l) => s + l.qty, 0), goods = lines.reduce((s, l) => s + l.sum, 0);
  const delivery = !count || goods >= FREE_FROM ? 0 : DELIVERY, weeks = Math.ceil(count / PER_WEEK);
  return { lines, count, goods, delivery, pay: goods + delivery, toFree: Math.max(0, FREE_FROM - goods), weeks, sendAt: count ? new Date(MONDAY + (4 + (weeks - 1) * 7) * 864e5) : null };
}
export const day = (d) => new Intl.DateTimeFormat("uk", { day: "numeric", month: "long", timeZone: "UTC" }).format(d);
export const candles = (n) => { const p = new Intl.PluralRules("uk").select(n); return `${n} ${{ one: "свічка", few: "свічки" }[p] ?? "свічок"}`; };

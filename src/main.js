import { GOODS, MAX, PER_WEEK, total, clean, day, candles } from "./shop.js";
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const KEY = "visk-cart", money = (n) => `${n.toLocaleString("uk")} грн`;
let cart = {};
try { cart = clean(JSON.parse(localStorage.getItem(KEY))); } catch { /* сховище закрите, кошик живе до закриття сторінки */ }

// Сцени. Однакові щоразу, тому власний «випадок».
const rnd = ((s) => () => ((s = (s * 48271) % 2147483647) / 2147483647))(7);
const firs = (y, h, fill, step) => { let d = `M-40 900V${y}`; for (let x = -40; x < 860; x += step) { const k = h * (.55 + rnd() * .6), w = step * 1.45; d += `L${x} ${y}`; const n = 5; for (let i = n; i > 0; i--) d += `L${x + w / 2 - (w / 2) * (i / n)} ${y - k * (1 - i / n)}L${x + w / 2 - (w / 2) * ((i - .55) / n)} ${y - k * (1 - i / n) - 2}`; d += `L${x + w / 2} ${y - k}`; for (let i = 1; i <= n; i++) d += `L${x + w / 2 + (w / 2) * ((i - .55) / n)} ${y - k * (1 - i / n) - 2}L${x + w / 2 + (w / 2) * (i / n)} ${y - k * (1 - i / n)}`; } return `<path d="${d}L860 ${y}V900Z" fill="${fill}"/>`; };
const rain = Array.from({ length: 46 }, () => { const x = rnd() * 420 + 190, y = rnd() * 460, l = 26 + rnd() * 40; return `M${x.toFixed()} ${y.toFixed()}l-6 ${l.toFixed()}`; }).join("");
const blades = Array.from({ length: 70 }, (_, i) => { const x = 188 + i * 6.2, h = 26 + rnd() * 60; return `M${x} 566q${(rnd() * 14 - 7).toFixed()} ${-h / 2} ${(rnd() * 26 - 13).toFixed()} ${-h}`; }).join("");
const linden = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 0C10 60 4 120-10 176" stroke="#6d4a16" stroke-width="5" fill="none"/><path d="M2 40c50-34 96-20 104 8-40 26-80 24-104-8ZM0 88c-50-32-94-16-102 12 40 26 80 20 102-12Z" fill="#7d7a2a"/><g fill="#ffe08a"><circle cx="-14" cy="186" r="13"/><circle cx="8" cy="196" r="11"/><circle cx="-32" cy="200" r="10"/><circle cx="-8" cy="212" r="12"/></g></g>`;
const SCENE = {
  hvoia: `<defs><linearGradient id="g1" x2="0" y2="1"><stop stop-color="#e8b98a"/><stop offset=".55" stop-color="#7fa08a"/></linearGradient></defs><rect width="800" height="900" fill="url(#g1)"/><circle cx="560" cy="250" r="62" fill="#ffe6c2"/>${firs(470, 210, "#6f9482", 74)}${firs(560, 290, "#3f6b5b", 104)}${firs(690, 420, "#1d4337", 150)}`,
  med: `<defs><linearGradient id="g2" x2="0" y2="1"><stop stop-color="#f2b13f"/><stop offset="1" stop-color="#d9861f"/></linearGradient></defs><rect width="800" height="900" fill="url(#g2)"/><path d="M250 96h300v360H250Z" fill="#fff0c0"/><path d="M250 330q80-60 160-20t140-16v162H250Z" fill="#c9b85a"/><circle cx="470" cy="210" r="44" fill="#fffbe6"/><path d="M250 96h300v360H250ZM400 96v360M250 262h300" fill="none" stroke="#8a4d12" stroke-width="16"/><path d="M232 456h336v22H232Z" fill="#8a4d12"/><path d="M60 700l210-190h330l-150 190Z" fill="#ffd676" opacity=".55"/>${linden(150, 60, 8)}${linden(660, 40, -10)}`,
  doshch: `<rect width="800" height="900" fill="#6f8c9b"/><path d="M188 70h424v500H188Z" fill="#c3d3d6"/><path d="M188 400q120-70 220-30t204-20v220H188Z" fill="#8aa79c"/><path d="M188 480q150-50 424 0v90H188Z" fill="#55796a"/><path d="${blades}" stroke="#2f5648" stroke-width="4" fill="none" stroke-linecap="round"/><path class="rain" d="${rain}" stroke="#f2f8f8" stroke-width="2.5" stroke-linecap="round" opacity=".85"/><path d="M188 70h424v500H188Z" fill="none" stroke="#eef1ea" stroke-width="18"/><path d="M188 70 70 24v610l118-64ZM612 70l118-46v610l-118-64Z" fill="#dfe8e6" opacity=".55"/><path d="M188 70 70 24v610l118-64M70 322l118-6M612 70l118-46v610l-118-64M730 322l-118-6" fill="none" stroke="#eef1ea" stroke-width="16"/><path class="curtain" d="M150-10h190q-20 210-70 330T170 660q-20-300-20-670Z" fill="#f7f6ee" opacity=".82"/>`,
  tysha: `<rect width="800" height="900" fill="#2c2430"/><defs><radialGradient id="g4"><stop stop-color="#8a4f3a"/><stop offset=".5" stop-color="#4a3036"/><stop offset="1" stop-color="#2c2430"/></radialGradient></defs><circle class="halo" cx="400" cy="440" r="430" fill="url(#g4)"/>`,
};
const TABLE = { hvoia: "#14302a", med: "#8a4d12", doshch: "#33505c", tysha: "#1a141d" };

const jar = (g) => `<svg class="jar" viewBox="-10 -150 420 650" aria-hidden="true">
<g class="fire"><circle class="glow" cx="200" cy="-20" r="190"/><path class="flame" d="M200-92c34 44 40 64 40 88a40 40 0 0 1-80 0c0-24 12-44 40-88Z" fill="#ffb545"/><path class="flame in" d="M200-44c16 22 20 32 20 44a20 20 0 0 1-40 0c0-12 6-22 20-44Z" fill="#fff4cf"/><path d="M200 66V24" stroke="#22130c" stroke-width="7" stroke-linecap="round"/></g>
<ellipse cx="200" cy="80" rx="160" ry="22" fill="#4b2413"/><ellipse cx="200" cy="84" rx="146" ry="15" fill="#f3dcae"/>
<path d="M35 82q0 20 165 22t165-22v361a42 42 0 0 1-42 42H77a42 42 0 0 1-42-42Z" fill="url(#glass)"/>
<g class="lid"><rect x="30" y="29" width="340" height="75" rx="15" fill="url(#lid)"/><ellipse cx="200" cy="32" rx="168" ry="17" fill="#222125" stroke="#464448" stroke-width="3"/></g>
<path d="M54 181Q200 193 346 181V373Q200 392 54 373Z" fill="#f4ead7"/>
<g fill="#24140d" text-anchor="middle"><text x="200" y="226" class="l1">Віск</text><text x="200" y="305" class="l2">${g.name}</text><text x="200" y="352" class="l3">${g.weight} г, горить ${g.hours} год</text></g>
<path d="M61 425Q62 463 118 462" stroke="#edb576" stroke-opacity=".4" stroke-width="7" fill="none"/></svg>`;

$("#shelf").innerHTML = GOODS.map((g) => `<li class="band" id="${g.id}" style="--table:${TABLE[g.id]}">
<svg class="scene" viewBox="0 0 800 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${SCENE[g.id]}</svg><div class="shade"></div><div class="table"></div>
<button class="open" aria-expanded="false" aria-controls="${g.id}-more"><span class="feel">${g.feel}</span><span class="name">${g.name}</span></button>${jar(g)}
<div class="more" id="${g.id}-more"><h2>${g.feel}</h2><p>Пахне так: ${g.scent}. Важить ${g.weight} г, горить ${g.hours} годин.</p><div class="buy"><b>${money(g.price)}</b><span class="qty" data-id="${g.id}"></span></div></div></li>`).join("");

const qty = (g, n) => n ? `<button data-step="-1" aria-label="Менше: ${g.name}">−</button><input inputmode="numeric" value="${n}" aria-label="Скільки: ${g.name}" id="q-${g.id}"><button data-step="1" aria-label="Більше: ${g.name}">+</button>` : `<button class="add" data-step="1">Беру</button>`;
function open(id, move) {
  $$(".band").forEach((b) => { const on = b.id === id; b.classList.toggle("on", on); $(".open", b).setAttribute("aria-expanded", on); $(".more", b).inert = !on; });
  if (move && innerWidth < 800) requestAnimationFrame(() => $("#" + id).scrollIntoView({ block: "start" }));
}
$("#shelf").addEventListener("click", (e) => { const b = e.target.closest(".band"); if (b && !e.target.closest(".more")) open(b.id, true); });

function set(id, n) { cart = clean({ ...cart, [id]: n }); try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch { /* див. вище */ } draw(); }
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-step]"); if (!b) return; const id = b.closest("[data-id]").dataset.id, place = b.closest("[data-id]");
  set(id, Math.min(MAX, (cart[id] || 0) + Number(b.dataset.step))); (place.isConnected ? $(`[data-step="${b.dataset.step}"]`, place) ?? $("button", place) : null)?.focus({ preventScroll: true });
});
document.addEventListener("change", (e) => { const q = e.target.closest("[data-id]"); if (q && e.target.matches("input")) set(q.dataset.id, e.target.value); });

function draw() {
  const t = total(cart);
  $$(".band .qty").forEach((q) => { const g = GOODS.find((x) => x.id === q.dataset.id); q.innerHTML = qty(g, cart[g.id]); });
  document.body.classList.toggle("has", t.count > 0);
  $("#bar-sum").textContent = `${candles(t.count)}, ${money(t.goods)}`; $("#bar-when").textContent = t.count ? `Поїде в п’ятницю, ${day(t.sendAt)}` : "";
  $("#lines").innerHTML = t.lines.map((l) => `<li><span class="ln">${l.name}</span><span class="qty" data-id="${l.id}">${qty(l, l.qty)}</span><span class="ls">${money(l.sum)}</span></li>`).join("");
  $("#empty").hidden = !!t.count; $("#order").hidden = !t.count;
  $("#ship").textContent = t.delivery ? money(t.delivery) : "безкоштовно"; $("#pay").textContent = money(t.pay);
  $("#free").textContent = t.delivery ? `Ще ${money(t.toFree)}, і доставка безкоштовна.` : "";
  $("#when").textContent = t.count ? day(t.sendAt) : "";
  const late = t.weeks > 1;
  $("#why").innerHTML = late ? `Соломія робить ${PER_WEEK} свічок на тиждень. Посилка чекає, поки будуть готові всі ${t.count}. <button type="button" id="less">Залишити ${PER_WEEK} і отримати раніше</button>` : "Усе поїде однією посилкою.";
  $("#less")?.addEventListener("click", () => { let left = PER_WEEK; const c = {}; for (const l of t.lines) { c[l.id] = Math.min(l.qty, left); left -= c[l.id]; } cart = clean(c); set(t.lines[0].id, cart[t.lines[0].id]); $("#when").focus(); });
}
$("#form").addEventListener("submit", (e) => {
  e.preventDefault(); const t = total(cart), name = $("#who").value.trim(); if (!t.count) return;
  $("#done-text").textContent = `${name}, твоя посилка на ${money(t.pay)} поїде у п’ятницю, ${day(t.sendAt)}. Справжня Соломія тепер написала б тобі сама. Це навчальний магазин, тож дані нікуди не пішли.`;
  $("#done").showModal(); cart = {}; set("hvoia", 0); e.target.reset();
});
open("hvoia"); draw(); requestAnimationFrame(() => document.body.classList.add("live"));
new IntersectionObserver(([x]) => document.body.classList.toggle("at-order", x.isIntersecting), { rootMargin: "0px 0px -35% 0px" }).observe($("#kasa"));

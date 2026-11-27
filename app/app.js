// Porchlight Budget — hash-routed views over the household data in data.js.
// All state lives in memory; adding a transaction updates the list, the totals
// and the budget bars immediately. No network calls anywhere.
import { HOUSEHOLD, CATEGORIES, HISTORY, TRANSACTIONS, GOALS, CATEGORY_LABELS } from "./data.js";

const app = document.getElementById("app");
const money = (n) => "$" + Math.abs(Math.round(n)).toLocaleString("en-US");
const signed = (n) => (n < 0 ? "−" + money(n) : "+" + money(n));
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

// Working copy of the transactions so the add form can change the page live.
let txns = TRANSACTIONS.map((t) => ({ ...t }));

const totalSpent = () => txns.filter((t) => t.amount < 0 && t.category !== "savings").reduce((s, t) => s + -t.amount, 0);
const catActual = (id) => txns.filter((t) => t.category === id).reduce((s, t) => s + -t.amount, 0);
const savingsRate = () => Math.round((HOUSEHOLD.plannedSavings / HOUSEHOLD.income) * 100);

function navActive(route) {
  document.querySelectorAll("[data-nav]").forEach((a) =>
    a.classList.toggle("active", a.dataset.nav === route));
}

function overview() {
  const spent = totalSpent();
  const left = HOUSEHOLD.income - spent - HOUSEHOLD.plannedSavings;
  const maxSpent = Math.max(...HISTORY.map((h) => h.spent));
  const bars = HISTORY.map((h) => `
    <div class="col"><span class="val">${money(h.spent)}</span>
    <div class="bar" style="height:${Math.round((h.spent / maxSpent) * 78)}px"></div>
    <span class="lab">${h.month}</span></div>`).join("");
  const topCats = [...CATEGORIES].sort((a, b) => catActual(b.id) - catActual(a.id)).slice(0, 3);
  return `
  <h1>November at a glance</h1>
  <p class="lede">${esc(HOUSEHOLD.name)} — take-home pay ${money(HOUSEHOLD.income)} a month.
  Spending is on plan, the emergency fund is three-quarters full, and ${money(left)} is still unassigned this month.</p>
  <section class="cards" aria-label="November totals">
    <div class="card"><div class="k">Take-home pay</div><div class="v">${money(HOUSEHOLD.income)}</div><div class="s">Ada ${money(3900)} + Ben ${money(2950)}</div></div>
    <div class="card"><div class="k">Spent so far</div><div class="v">${money(spent)}</div><div class="s">of ${money(4450)} budgeted</div></div>
    <div class="card good"><div class="k">Saved this month</div><div class="v">${money(HOUSEHOLD.plannedSavings)}</div><div class="s">Savings rate ${savingsRate()}%</div></div>
    <div class="card"><div class="k">Still unassigned</div><div class="v">${money(left)}</div><div class="s">Goes to the car fund on the 28th</div></div>
  </section>
  <div class="grid2">
    <section class="panel"><h2>Spending, June – November</h2>
      <div class="trend">${bars}</div>
      <p class="s" style="color:var(--muted);font-size:13px">Monthly spending has stayed between ${money(4210)} and ${money(4471)} for six months — no surprises, and November sits in the middle of that range.</p>
    </section>
    <section class="panel"><h2>Biggest costs this month</h2>
      ${topCats.map((c) => `<div class="bar-row"><span>${esc(c.label)}</span>
        <div class="bar-track"><div class="bar-fill" style="width:${Math.round((catActual(c.id) / c.budget) * 100)}%"></div></div>
        <span class="num">${money(catActual(c.id))} <span style="color:var(--muted)">/ ${money(c.budget)}</span></span></div>`).join("")}
      <p style="margin:12px 0 0"><a href="#/budget">See the full budget →</a></p>
    </section>
  </div>
  <section class="panel"><h2>What needs attention</h2>
    <p>! <strong>Dining out is $24 over budget</strong> ($284 of $260) — two takeaways this week. The fix is already planned: cook at home on Friday and the month lands back on target.</p>
    <p>! <strong>Fun &amp; kids is $31 over</strong> ($351 of $320) — the football boots were a one-off, not a habit. Nothing else is over budget.</p>
    <p><a href="#/transactions">Review every transaction →</a> &nbsp;·&nbsp; <a href="#/goals">Check the savings goals →</a></p>
  </section>`;
}

function budget() {
  const rows = CATEGORIES.map((c) => {
    const actual = catActual(c.id);
    const diff = c.budget - actual;
    const pct = Math.min(100, Math.round((actual / c.budget) * 100));
    const cls = actual > c.budget ? "over" : pct >= 85 ? "warn" : "";
    const tag = actual > c.budget
      ? `<span class="over-tag">over by ${money(-diff)}</span>`
      : `<span class="under-tag">${money(diff)} left</span>`;
    return `<div class="bar-row"><span><strong>${esc(c.label)}</strong><br><span style="font-size:13px;color:var(--muted)">${esc(c.note)}</span></span>
      <div class="bar-track"><div class="bar-fill ${cls}" style="width:${pct}%"></div></div>
      <span class="num">${money(actual)} / ${money(c.budget)}<br>${tag}</span></div>`;
  }).join("");
  const spent = CATEGORIES.reduce((s, c) => s + catActual(c.id), 0);
  const planned = CATEGORIES.reduce((s, c) => s + c.budget, 0);
  return `
  <h1>Budget vs actual — November</h1>
  <p class="lede">Every dollar has a job before the month starts. Bars fill as money is spent; red means a category went over its plan.</p>
  <section class="cards">
    <div class="card"><div class="k">Planned spending</div><div class="v">${money(planned)}</div><div class="s">Nine categories</div></div>
    <div class="card"><div class="k">Actually spent</div><div class="v">${money(spent)}</div><div class="s">${money(planned - spent)} under plan</div></div>
    <div class="card"><div class="k">Planned savings</div><div class="v">${money(HOUSEHOLD.plannedSavings)}</div><div class="s">${savingsRate()}% of take-home pay</div></div>
    <div class="card"><div class="k">Over-budget categories</div><div class="v">2 of 9</div><div class="s">Dining out, Fun &amp; kids</div></div>
  </section>
  <section class="panel"><h2>By category</h2>${rows}</section>
  <section class="panel"><h2>Income</h2>
    ${HOUSEHOLD.incomeSources.map((s) => `<div class="bar-row"><span>${esc(s.source)}</span><div></div><span class="num">${money(s.amount)}</span></div>`).join("")}
    <div class="bar-row"><span><strong>Total take-home</strong></span><div></div><span class="num"><strong>${money(HOUSEHOLD.income)}</strong></span></div>
  </section>
  <div class="tip"><strong>House rule:</strong> if a category goes over, the difference comes out of next month's Fun &amp; kids — never out of savings.</div>`;
}

let filterCat = "all";
let sortMode = "date-desc";

function transactions() {
  const cats = [...new Set(txns.map((t) => t.category))];
  const shown = txns
    .filter((t) => filterCat === "all" || t.category === filterCat)
    .sort((a, b) => {
      if (sortMode === "date-asc") return a.date.localeCompare(b.date);
      if (sortMode === "amount-desc") return Math.abs(b.amount) - Math.abs(a.amount);
      if (sortMode === "amount-asc") return Math.abs(a.amount) - Math.abs(b.amount);
      return b.date.localeCompare(a.date);
    });
  const out = shown.filter((t) => t.amount < 0).reduce((s, t) => s + -t.amount, 0);
  const inn = shown.filter((t) => t.amount > 0).reduce((s, t) => s + t.amount, 0);
  const savingsOut = shown.filter((t) => t.amount < 0 && t.category === "savings").reduce((s, t) => s + -t.amount, 0);
  return `
  <h1>Transactions — November</h1>
  <p class="lede">${txns.length} entries so far. Filter by category, sort by date or amount, or add a new one — the totals below update at once.</p>
  <div class="toolbar">
    <label>Category <select id="f-cat"><option value="all">All categories</option>
      ${cats.map((c) => `<option value="${c}" ${c === filterCat ? "selected" : ""}>${esc(CATEGORY_LABELS[c] ?? c)}</option>`).join("")}</select></label>
    <label>Sort <select id="f-sort">
      <option value="date-desc" ${sortMode === "date-desc" ? "selected" : ""}>Newest first</option>
      <option value="date-asc" ${sortMode === "date-asc" ? "selected" : ""}>Oldest first</option>
      <option value="amount-desc" ${sortMode === "amount-desc" ? "selected" : ""}>Largest amount</option>
      <option value="amount-asc" ${sortMode === "amount-asc" ? "selected" : ""}>Smallest amount</option>
    </select></label>
    <span style="margin-left:auto">Out <strong class="neg">${money(out)}</strong>${savingsOut ? ` <span style="font-size:13px;color:var(--muted)">(incl. ${money(savingsOut)} to savings)</span>` : ""} · In <strong class="pos">${money(inn)}</strong></span>
  </div>
  <section class="panel" style="margin-top:0">
  <table><thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th></tr></thead><tbody>
  ${shown.map((t) => `<tr><td>${t.date.slice(5)}</td><td>${esc(t.payee)}</td>
    <td><span class="pill">${esc(CATEGORY_LABELS[t.category] ?? t.category)}</span></td>
    <td class="num ${t.amount < 0 ? "neg" : "pos"}">${signed(t.amount)}</td></tr>`).join("")}
  </tbody></table></section>
  <section class="panel"><h2>Add a transaction</h2>
  <form class="add" id="add-form">
    <div><label for="a-date">Date</label><input id="a-date" type="date" value="2026-11-27" required></div>
    <div><label for="a-payee">What was it?</label><input id="a-payee" type="text" placeholder="e.g. Market Fresh" required></div>
    <div><label for="a-cat">Category</label><select id="a-cat">
      ${CATEGORIES.map((c) => `<option value="${c.id}">${esc(c.label)}</option>`).join("")}</select></div>
    <div><label for="a-amount">Amount ($)</label><input id="a-amount" type="number" min="1" step="0.01" placeholder="25.00" required></div>
    <button type="submit">Add expense</button>
  </form>
  <p id="add-msg" style="color:var(--green);font-weight:700"></p></section>`;
}

function goals() {
  return `
  <h1>Savings goals</h1>
  <p class="lede">Four goals, one automatic transfer of ${money(HOUSEHOLD.plannedSavings)} on the 17th of every month. Nothing here is a wish — each goal has a target, a date and a monthly amount.</p>
  ${GOALS.map((g) => {
    const pct = Math.round((g.saved / g.target) * 100);
    const left = g.target - g.saved;
    return `<section class="panel goal"><div class="row"><h3>${esc(g.name)}</h3>
      <span class="pct">${pct}% — ${money(g.saved)} of ${money(g.target)}</span></div>
      <div class="meter"><div style="width:${pct}%"></div></div>
      <p style="margin:8px 0 0">${esc(g.note)} <strong>${money(left)} to go</strong>, due ${esc(g.due)}.</p></section>`;
  }).join("")}
  <div class="ok-note"><strong>On track:</strong> at ${money(HOUSEHOLD.plannedSavings)} a month the emergency fund hits its ${money(12000)} target in January, and the holiday gifts goal closes in December — ${money(120)} short, covered by the unassigned ${money(991)}.</div>`;
}

function calculator() {
  const needs = Math.round(HOUSEHOLD.income * 0.5);
  const wants = Math.round(HOUSEHOLD.income * 0.3);
  const saves = HOUSEHOLD.income - needs - wants;
  const actualNeeds = CATEGORIES.filter((c) => ["housing", "groceries", "transport", "utilities", "health"].includes(c.id))
    .reduce((s, c) => s + catActual(c.id), 0);
  const actualWants = CATEGORIES.filter((c) => ["dining", "fun", "clothing", "misc"].includes(c.id))
    .reduce((s, c) => s + catActual(c.id), 0);
  return `
  <h1>50/30/20 calculator</h1>
  <p class="lede">A rule of thumb, not a law: 50% of take-home pay for needs, 30% for wants, 20% for savings and extra debt payments. Type your own take-home pay and see your split — then compare it with how this household actually spends.</p>
  <section class="panel"><h2>Your numbers</h2>
    <div class="toolbar"><label>Monthly take-home pay ($) <input id="c-income" type="number" min="0" step="50" value="${HOUSEHOLD.income}"></label>
    <button id="c-run" type="button">Calculate</button>
    <button id="c-reset" type="button" class="ghost">Use the Okafors' ${money(HOUSEHOLD.income)}</button></div>
    <div class="calc-out" id="c-out">
      <div class="calc-box needs"><div class="k">Needs — 50%</div><div class="v" id="c-needs">${money(needs)}</div><div class="s">Rent, food, transport, bills</div></div>
      <div class="calc-box wants"><div class="k">Wants — 30%</div><div class="v" id="c-wants">${money(wants)}</div><div class="s">Eating out, fun, clothes</div></div>
      <div class="calc-box saves"><div class="k">Savings — 20%</div><div class="v" id="c-saves">${money(saves)}</div><div class="s">Emergency fund, goals, debt</div></div>
    </div>
  </section>
  <section class="panel"><h2>How the Okafors compare</h2>
    <div class="bar-row"><span>Needs</span><div class="bar-track"><div class="bar-fill" style="width:${Math.round((actualNeeds / HOUSEHOLD.income) * 100)}%"></div></div>
      <span class="num">${money(actualNeeds)} · ${Math.round((actualNeeds / HOUSEHOLD.income) * 100)}% (rule: 50%)</span></div>
    <div class="bar-row"><span>Wants</span><div class="bar-track"><div class="bar-fill warn" style="width:${Math.round((actualWants / HOUSEHOLD.income) * 100)}%"></div></div>
      <span class="num">${money(actualWants)} · ${Math.round((actualWants / HOUSEHOLD.income) * 100)}% (rule: 30%)</span></div>
    <div class="bar-row"><span>Savings</span><div class="bar-track"><div class="bar-fill" style="width:${savingsRate()}%"></div></div>
      <span class="num">${money(HOUSEHOLD.plannedSavings)} · ${savingsRate()}% (rule: 20%)</span></div>
    <p style="margin:12px 0 0">The household runs lean on wants (13% vs the 30% rule) and puts the difference into savings — 22% instead of 20%. That is how the emergency fund got to 75% in two years.</p>
  </section>
  <div class="tip"><strong>Try it:</strong> type your own take-home pay and see your 50/30/20 split — the shares stay exactly 50/30/20 whatever you type, so changing the income rescales all three slices but never changes the shares. The habit that matters is saving something every month, even $50.</div>`;
}

const ROUTES = { overview, budget, transactions, goals, calculator };

function render() {
  const hash = location.hash.replace(/^#\/?/, "") || "overview";
  const name = ROUTES[hash] ? hash : "overview";
  navActive(name);
  app.innerHTML = ROUTES[name]();
  if (name === "transactions") wireTransactions();
  if (name === "calculator") wireCalculator();
  window.scrollTo(0, 0);
}

function wireTransactions() {
  document.getElementById("f-cat").addEventListener("change", (e) => { filterCat = e.target.value; render(); });
  document.getElementById("f-sort").addEventListener("change", (e) => { sortMode = e.target.value; render(); });
  document.getElementById("add-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const payee = document.getElementById("a-payee").value.trim();
    const amount = Number(document.getElementById("a-amount").value);
    if (!payee || !(amount > 0)) return;
    txns.unshift({
      date: document.getElementById("a-date").value || "2026-11-27",
      payee, category: document.getElementById("a-cat").value, amount: -amount,
    });
    render();
    document.getElementById("add-msg").textContent =
      `Added “${payee}” — ${money(amount)}. The totals and the budget page now include it.`;
  });
}

function wireCalculator() {
  const run = () => {
    const income = Math.max(0, Number(document.getElementById("c-income").value) || 0);
    document.getElementById("c-needs").textContent = money(Math.round(income * 0.5));
    document.getElementById("c-wants").textContent = money(Math.round(income * 0.3));
    document.getElementById("c-saves").textContent = money(income - Math.round(income * 0.5) - Math.round(income * 0.3));
  };
  document.getElementById("c-run").addEventListener("click", run);
  document.getElementById("c-income").addEventListener("input", run);
  document.getElementById("c-reset").addEventListener("click", () => {
    document.getElementById("c-income").value = String(HOUSEHOLD.income); run();
  });
}

window.addEventListener("hashchange", render);
render();

// Porchlight Budget data — the Okafor household's own illustrative figures.
// Two adults, two children. Monthly take-home pay: $6,850 (Ada $3,900 + Ben $2,950).
// November 2026 is the current month; June–October give the six-month history.

export const HOUSEHOLD = {
  name: "The Okafor household",
  month: "November 2026",
  income: 6850,
  incomeSources: [
    { source: "Ada — school administrator salary", amount: 3900 },
    { source: "Ben — delivery driver salary", amount: 2950 },
  ],
  plannedSavings: 1500,
};

export const CATEGORIES = [
  { id: "housing",    label: "Housing",     budget: 1850, actual: 1850, note: "Rent + renter's insurance" },
  { id: "groceries",  label: "Groceries",   budget: 720,  actual: 688,  note: "Weekly shop at Market Fresh" },
  { id: "transport",  label: "Transport",   budget: 430,  actual: 402,  note: "Fuel, bus passes, car upkeep" },
  { id: "utilities",  label: "Utilities",   budget: 310,  actual: 296,  note: "Electric, water, internet, phones" },
  { id: "dining",     label: "Dining out",  budget: 260,  actual: 284,  note: "Takeaway and weekend lunches" },
  { id: "fun",        label: "Fun & kids",  budget: 320,  actual: 351,  note: "Cinema, football kit, books" },
  { id: "health",     label: "Health",      budget: 240,  actual: 218,  note: "Pharmacy, dentist, gym" },
  { id: "clothing",   label: "Clothing",    budget: 140,  actual: 96,   note: "School clothes, winter coats" },
  { id: "misc",       label: "Everything else", budget: 180, actual: 174, note: "Gifts, haircuts, odds and ends" },
];

export const HISTORY = [
  { month: "Jun", income: 6850, spent: 4210, saved: 1500 },
  { month: "Jul", income: 6850, spent: 4388, saved: 1500 },
  { month: "Aug", income: 6850, spent: 4295, saved: 1500 },
  { month: "Sep", income: 6850, spent: 4471, saved: 1500 },
  { month: "Oct", income: 6850, spent: 4402, saved: 1500 },
  { month: "Nov", income: 6850, spent: 4359, saved: 1500 },
];

export const TRANSACTIONS = [
  { date: "2026-11-01", payee: "Landlord — November rent", category: "housing", amount: -1800 },
  { date: "2026-11-02", payee: "Market Fresh — weekly shop", category: "groceries", amount: -118 },
  { date: "2026-11-03", payee: "City Bus — monthly passes", category: "transport", amount: -96 },
  { date: "2026-11-04", payee: "Green Valley Pharmacy", category: "health", amount: -38 },
  { date: "2026-11-05", payee: "Streaming — annual family plan", category: "fun", amount: -64 },
  { date: "2026-11-06", payee: "Payday — Ada salary", category: "income", amount: 3900 },
  { date: "2026-11-07", payee: "Market Fresh — weekly shop", category: "groceries", amount: -128 },
  { date: "2026-11-08", payee: "Cinema — family matinee", category: "fun", amount: -54 },
  { date: "2026-11-09", payee: "Fuel — Shell station", category: "transport", amount: -58 },
  { date: "2026-11-10", payee: "Payday — Ben salary", category: "income", amount: 2950 },
  { date: "2026-11-11", payee: "Electric & water bill", category: "utilities", amount: -187 },
  { date: "2026-11-12", payee: "Kids' football boots", category: "fun", amount: -72 },
  { date: "2026-11-13", payee: "Market Fresh — weekly shop", category: "groceries", amount: -128 },
  { date: "2026-11-14", payee: "Noodle House — Saturday takeaway", category: "dining", amount: -39 },
  { date: "2026-11-15", payee: "Internet & phones", category: "utilities", amount: -109 },
  { date: "2026-11-16", payee: "Dentist check-up — Ben", category: "health", amount: -85 },
  { date: "2026-11-17", payee: "Savings transfer — emergency fund", category: "savings", amount: -1500 },
  { date: "2026-11-18", payee: "Market Fresh — weekly shop", category: "groceries", amount: -111 },
  { date: "2026-11-19", payee: "Winter coats — two children", category: "clothing", amount: -96 },
  { date: "2026-11-20", payee: "Fuel — Shell station", category: "transport", amount: -61 },
  { date: "2026-11-21", payee: "Library book sale", category: "fun", amount: -18 },
  { date: "2026-11-22", payee: "Renter's insurance", category: "housing", amount: -50 },
  { date: "2026-11-23", payee: "Market Fresh — top-up shop", category: "groceries", amount: -116 },
  { date: "2026-11-24", payee: "Haircuts — whole family", category: "misc", amount: -64 },
  { date: "2026-11-25", payee: "Gym — monthly membership", category: "health", amount: -42 },
  { date: "2026-11-26", payee: "Birthday gift — Grandma", category: "misc", amount: -45 },
  { date: "2026-11-05", payee: "Riverside Pizzeria", category: "dining", amount: -46 },
  { date: "2026-11-10", payee: "Kids' swimming lessons", category: "fun", amount: -95 },
  { date: "2026-11-15", payee: "Annual car service", category: "transport", amount: -187 },
  { date: "2026-11-16", payee: "Monday lunch — Riverside Cafe", category: "dining", amount: -68 },
  { date: "2026-11-19", payee: "Board game — birthday present", category: "fun", amount: -48 },
  { date: "2026-11-20", payee: "Prescription refill", category: "health", amount: -53 },
  { date: "2026-11-22", payee: "Pizza night", category: "dining", amount: -52 },
  { date: "2026-11-23", payee: "Gift for a teacher", category: "misc", amount: -35 },
  { date: "2026-11-25", payee: "Takeaway — Thai", category: "dining", amount: -79 },
  { date: "2026-11-26", payee: "Household bits", category: "misc", amount: -30 },
  { date: "2026-11-27", payee: "Friday roast ingredients", category: "groceries", amount: -87 },
];

export const GOALS = [
  { name: "Emergency fund", target: 12000, saved: 9000, note: "Three months of essential spending, kept in a separate savings account.", due: "Mar 2027" },
  { name: "Second-hand car", target: 8000, saved: 4200, note: "Replace the 2011 hatchback before next winter.", due: "Sep 2027" },
  { name: "Summer trip", target: 2200, saved: 1350, note: "A week by the coast for the four of us.", due: "Jul 2027" },
  { name: "Holiday gifts", target: 600, saved: 480, note: "Gifts for family and the children's teachers.", due: "Dec 2026" },
];

export const CATEGORY_LABELS = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c.label]),
);
CATEGORY_LABELS.income = "Income";
CATEGORY_LABELS.savings = "Savings";

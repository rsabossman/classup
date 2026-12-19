// "Online X under ₹N" pages (Sprint 1, 19 Dec 2026). Our universities are listed first; other government
// universities under the same budget follow (see gov-rivals.ts for the naming rule).
export type BudgetPage = { degree: string; max: number; label: string; wider?: { max: number; label: string } };
export const budgetPages: BudgetPage[] = [
  { degree: 'BCA', max: 50000, label: '₹50,000' },
  { degree: 'MCA', max: 70000, label: '₹70,000' },
  { degree: 'MBA', max: 75000, label: '₹75,000', wider: { max: 100000, label: '₹1 lakh' } },
];
export const budgetPath = (b: BudgetPage) => `/in/online-${b.degree.toLowerCase()}-under-${b.max}/`;

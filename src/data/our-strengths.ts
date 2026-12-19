// What each of our universities is best known for, in checkable facts from catalog.json, used for "best for"
// picks and one-line reasons on budget, government and state pages (Sprint 1, 19 Dec 2026).
import { universities, uni, type Program } from './catalog';
const grades = ['A++', 'A+', 'A', 'B++', 'B+', 'B'];
export const naacOf = (p: Program) => uni(p).approvals.find((a) => a.startsWith('NAAC'))?.replace('NAAC ', '') ?? '—';
export const specialisedRe = /data|analytics|cyber|AI\b|artificial|digital|cloud/i;
const facts: Record<string, { short: string; line: string }> = {
  vtu: { short: 'a Karnataka state government technological university', line: 'Karnataka’s state technological university; the fee includes admission, tuition and exams, and it offers analytics, data, AI and cyber security tracks.' },
  uom: { short: 'a Karnataka state government university founded in 1916 (NAAC A)', line: 'A Karnataka state university founded in 1916 (NAAC A), with remotely proctored exams you can take at your convenience and 13 online MBA programs to choose from.' },
  gndu: { short: 'a Punjab state government university with NAAC A++ (3.85)', line: 'A Punjab state university with NAAC A++ (3.85), the highest grade in our list.' },
  adbu: { short: 'a private university in Guwahati (NAAC A)', line: 'A private university in Guwahati (NAAC A) with scholarships of up to 60% for North-East residents.' },
};
export const strengths = {
  of: (id: string) => facts[id] ?? { short: universities[id]?.type_label ?? '', line: '' },
  gradeRank: (naac: string) => { const i = grades.indexOf(naac.split(' ')[0]); return i < 0 ? 99 : i; },
};

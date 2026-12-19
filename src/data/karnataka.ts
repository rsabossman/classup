// Karnataka state pages (Sprint 1, 19 Dec 2026): our Karnataka state universities and the degrees with a page.
import { programs } from './catalog';
export const karnatakaUnis = ['uom', 'vtu'];
export const karnatakaDegrees = ['MBA', 'MCA', 'BCA', 'BBA'].filter((d) => programs.some((p) => p.degree === d && karnatakaUnis.includes(p.university) && p.fee_inr));

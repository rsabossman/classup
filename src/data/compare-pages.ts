// Which degrees get a "government vs private" page and a "best affordable" page (India).
// Used by those pages' getStaticPaths, the degree hubs and llms.txt so links never point at missing pages.
import { byDegree, universities } from './catalog';
import { privateByDegree } from './private-online';
const priced = (d: string) => byDegree(d).filter((p) => p.fee_inr);
// MBA has hand-built pages; the dynamic routes cover the rest.
export const govVsPrivateDegrees = ['MBA', 'MCA', 'BCA', 'BBA', 'BCom', 'MCom', 'BA', 'MA'].filter(
  (d) => privateByDegree[d]?.length && priced(d).some((p) => universities[p.university].type === 'state'),
);
export const bestAffordableDegrees = ['MBA', 'MCA', 'BCA', 'BBA', 'BCom'].filter((d) => new Set(priced(d).map((p) => p.university)).size >= 2);
// Fees pages from the content calendar (/in/online-x-fees/), with the date each was published. MBA has its own page.
export const feePageDegrees: Record<string, string> = { MCA: '2026-12-02', BCA: '2026-12-09', BCom: '2026-12-16' };

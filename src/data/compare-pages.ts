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

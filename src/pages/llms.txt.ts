import type { APIRoute } from 'astro';
import { programs, universities, uni, feeFor, degrees, degreeInfo } from '../data/catalog';
import { regionList } from '../data/regions';
import { site } from '../data/site';
import { govVsPrivateDegrees, bestAffordableDegrees, feePageDegrees } from '../data/compare-pages';
import { budgetPages, budgetPath } from '../data/budget-pages';
import { karnatakaDegrees } from '../data/karnataka';

export const GET: APIRoute = ({ site: s }) => {
  const abs = (p: string) => new URL(`${import.meta.env.BASE_URL.replace(/\/$/, '')}${p}`, s).href;
  const lines = [
    `# ${site.alternateNames[0]} (${site.alternateNames[1]})`,
    '',
    `> ${site.tagline}. ${site.name} is an independent counselling service, not a university. It lists ${programs.length} online programs from ${Object.keys(universities).length} UGC-entitled Indian universities and offers free counselling by chat, WhatsApp and phone for students in India, the Middle East, Africa and elsewhere.`,
    '',
    site.disambiguation,
    '',
    'Facts here come from university publications. Fees come from university fee notifications. INR amounts apply to students in India; USD amounts are tuition per semester for international students. Fees may change.',
    '',
    `Machine-readable catalog: ${abs('/programs.json')}`,
    '',
    '## Regions',
    ...regionList.map((r) => `- [${r.label}](${abs(`/${r.id}/`)}): ${r.sub}`),
    '',
    '## Universities',
    ...Object.values(universities).map((u) => `- [${u.name}](${abs(`/in/universities/${u.id}/`)}): ${u.city}, est. ${u.est}. Approvals: ${u.approvals.join(', ')}. Exams: ${u.exams}.`),
    '',
    ...degrees.flatMap((d) => [
      `## Online ${d} (${degreeInfo[d].full})`,
      ...programs.filter((p) => p.degree === d).map((p) => `- [${p.name}, ${uni(p).name}](${abs(`/in/programs/${p.id}/`)}): ${p.duration_years ? p.duration_years + ' yr' : ''}${p.credits ? ', ' + p.credits + ' credits' : ''}${feeFor(p, 'in') ? ', India fee ' + feeFor(p, 'in')!.short : ''}${feeFor(p, 'intl') ? ', international tuition ' + feeFor(p, 'intl')!.short : ''}. Eligibility: ${p.eligibility_india}.${p.specializations.length ? ' Specialisations: ' + p.specializations.join(', ') + '.' : ''}`),
      '',
    ]),
    '## Guides',
    `- [All guides](${abs('/articles/')})`,
    `- [Online MBA fees in India compared](${abs('/in/online-mba-fees/')}): every UGC-entitled online MBA, India fees side by side.`,
    `- [Online MBA in HR](${abs('/in/online-mba-hr/')}): every UGC-entitled online MBA with an HR specialisation, dedicated vs dual, India fees, eligibility and exams.`,
    `- [Government vs private online MBA fees](${abs('/in/online-mba-government-vs-private/')}): state government university online MBAs compared with large private online universities, with sources.`,
    `- [Best affordable online MBA in India](${abs('/in/best-affordable-online-mba/')}): ranked low-cost UGC-entitled online MBAs with NAAC grades, fees, and picks by goal and budget.`,
    ...Object.keys(feePageDegrees).map((d) => `- [Online ${d} fees in India compared](${abs(`/in/online-${d.toLowerCase()}-fees/`)}): every UGC-entitled online ${d} listed, India fees side by side.`),
    ...govVsPrivateDegrees.filter((d) => d !== 'MBA').map((d) => `- [Government vs private online ${d} fees](${abs(`/in/online-${d.toLowerCase()}-government-vs-private/`)}): state government university online ${d}s compared with large private online universities, with sources.`),
    ...bestAffordableDegrees.filter((d) => d !== 'MBA').map((d) => `- [Best affordable online ${d} in India](${abs(`/in/best-affordable-online-${d.toLowerCase()}/`)}): ranked low-cost UGC-entitled online ${d}s with NAAC grades and fees.`),
    ...budgetPages.map((b) => `- [Online ${b.degree} under ${b.label} in India](${abs(budgetPath(b))}): UGC-entitled online ${b.degree}s from state government universities under ${b.label} for the full program, with picks by need.`),
    `- [Government universities offering online degrees in India](${abs('/in/government-online-universities/')}): state government universities with UGC-entitled online degrees, NAAC grades and fees.`,
    `- [Online universities in Karnataka](${abs('/in/karnataka/')}): University of Mysore and VTU online degrees and fees.`,
    ...karnatakaDegrees.map((d) => `- [Online ${d} in Karnataka](${abs(`/in/karnataka/online-${d.toLowerCase()}/`)}): University of Mysore and VTU online ${d}s, fees and picks by need.`),
    `- [Online degrees with exams from home](${abs('/articles/online-degrees-with-exams-from-home/')}): how proctored online exams work at each university and which is most flexible.`,
    `- [Online MBA for working professionals](${abs('/articles/online-mba-for-working-professionals/')}): how to choose a UGC-entitled online MBA while keeping your job.`,
    `- [Online MBA vs distance MBA](${abs('/articles/online-mba-vs-distance-mba/')}): how the UGC's 2020 rules separate online and distance (ODL) MBAs, territorial jurisdiction, learners abroad, and what to check.`,
    `- [Online MBA for Indians in Saudi Arabia](${abs('/articles/online-mba-for-indians-in-saudi-arabia/')}): NRI and Gulf fees, online study and exams from the Kingdom, and confirming equivalency with the Saudi Ministry of Education.`,
    `- [VTU vs University of Mysore online MBA](${abs('/articles/vtu-vs-university-of-mysore-online-mba/')}): fees, NAAC grades, specialisations, eligibility and exams side by side, and which suits whom.`,
    `- [Can Nigerians study an Indian online MBA?](${abs('/articles/indian-online-mba-for-nigerians/')}): Africa fees, eligibility, online exams, and confirming recognition with Nigeria's Federal Ministry of Education.`,
    `- [Is an Indian online MBA valid in the UAE?](${abs('/articles/indian-online-mba-valid-in-uae/')}): UAE recognition rules for online degrees (2023 MoE, 2025 MoHESR Resolution 34) and Gulf fees.`,
    '',
    '## Contact',
    `- Free counselling: ${abs('/in/#counselling')}`,
  ];
  return new Response(lines.join('\n'), { headers: { 'content-type': 'text/plain; charset=utf-8' } });
};

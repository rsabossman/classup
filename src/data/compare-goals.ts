// "Which should you choose for your goal?" rows for the comparison and best-affordable pages, per degree.
// cheapest = lowest-fee state university option (name, fee text). Keep claims general and checkable.
export type Goal = { goal: string; pick: string };
export const goalsFor = (degree: string, cheapest: string, specialised: string): Goal[] => {
  const gov = { goal: 'Government jobs and exams', pick: `UGC treats online degrees from entitled universities as equal to regular degrees. A state university ${degree} fits; check each recruitment notice for the exact qualification.` };
  const map: Record<string, Goal[]> = {
    MCA: [
      { goal: 'Moving into an IT or developer job', pick: `Employers test skills, so a state university MCA plus a project portfolio does the job. A university brand matters less in technical interviews than what you can build.` },
      { goal: 'Promotion or upskilling in your current IT role', pick: `Any UGC-entitled online MCA counts. ${cheapest} is the lowest-cost route listed here.` },
      gov,
      { goal: 'A specific specialisation such as AI, data science or cyber security', pick: `Pick the university that offers it first. ${specialised || 'Some state universities'} offer specialised online MCAs.` },
    ],
    BCA: [
      { goal: 'A first degree while working', pick: `The lowest fee keeps the 3-year commitment manageable: ${cheapest}.` },
      { goal: 'Going on to an MCA later', pick: 'Any UGC-entitled BCA meets the usual MCA eligibility; check the maths requirement of the MCA you want.' },
      gov,
      { goal: 'Data science or analytics from the start', pick: `${specialised || 'Some state universities'} offer data-focused online BCAs.` },
    ],
    BBA: [
      { goal: 'A first degree while working', pick: `The lowest fee keeps the 3-year commitment manageable: ${cheapest}.` },
      { goal: 'Going on to an MBA later', pick: 'Any UGC-entitled BBA meets MBA eligibility, so a low-cost BBA now leaves budget for the MBA.' },
      { goal: 'Running or joining a family business', pick: `The knowledge matters more than the brand: ${cheapest}.` },
      gov,
    ],
    BCom: [
      { goal: 'A first degree while working in accounts or finance', pick: `The lowest fee keeps the 3-year commitment manageable: ${cheapest}.` },
      { goal: 'Going on to an MCom, MBA or professional course', pick: 'Any UGC-entitled BCom meets the usual eligibility for an MCom or MBA.' },
      gov,
    ],
    MCom: [
      { goal: 'Promotion in accounts, banking or finance', pick: `Any UGC-entitled MCom counts with employers: ${cheapest}.` },
      { goal: 'Teaching commerce', pick: 'An MCom is the usual base for lecturer roles; check the qualifying exam (such as UGC NET) the role asks for.' },
      gov,
    ],
    BA: [
      { goal: 'Completing a degree while working', pick: `The lowest fee keeps the 3-year commitment manageable: ${cheapest}.` },
      { goal: 'Preparing for civil services or state exams', pick: 'Any UGC-entitled bachelor’s degree meets graduate eligibility for these exams.' },
      gov,
    ],
    MA: [
      { goal: 'Teaching or lecturer roles', pick: 'An MA is the usual base for teaching posts; check the qualifying exam (such as UGC NET or a state eligibility test) the role asks for.' },
      { goal: 'Promotion in a government or public-sector job', pick: `A UGC-entitled online MA from a state university counts: ${cheapest}.` },
      gov,
    ],
  };
  return map[degree] ?? [gov];
};

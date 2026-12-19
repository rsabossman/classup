// Other government universities' online programs, for budget and government pages (Sprint 1, 19 Dec 2026).
// RSA's rule (19 Dec 2026): a rival is named only on a page where one of our universities wins or sits in the
// top 3 to 5, and our universities are always listed first. Figures read from each university's own documents;
// re-check before reusing.
export type GovRival = {
  name: string; short: string; type: string; degree: string; program: string; fee: number;
  feeNote: string; src: string; srcLabel: string;
};
export const rivalsAsOf = '19 December 2026';
const MZU = { name: 'Mizoram University', short: 'Mizoram University', type: 'Central university, Government of India', src: 'https://mzuonline.in/pdf/mzu-brochure.pdf', srcLabel: 'Mizoram University online brochure' };
const GJU = { name: 'Guru Jambheshwar University of Science and Technology, Hisar', short: 'GJUST Hisar', type: 'State university, Government of Haryana', src: 'https://www.ddegjust.ac.in/Portal/Upload/Online%20Prospectus(CDOE)%20Jan.%202025%20(06.12.25)_07February2025_10-28-41-51.pdf', srcLabel: 'GJUST CDOE online prospectus (January 2025 session)' };
export const govRivals: GovRival[] = [
  { ...MZU, degree: 'MBA', program: 'Online MBA (finance, marketing, entrepreneurship)', fee: 54050, feeNote: 'Total stated in the brochure; ₹56,690 for logistics & supply chain or big data analytics' },
  { ...GJU, degree: 'MBA', program: 'Online MBA', fee: 60000, feeNote: 'Sum of four yearly instalments; includes the exam fee; re-appear exams ₹1,200 each' },
  { ...GJU, degree: 'MCA', program: 'Online MCA', fee: 60000, feeNote: 'Sum of four yearly instalments; includes the exam fee; re-appear exams ₹1,200 each' },
  { ...MZU, degree: 'BBA', program: 'Online BBA', fee: 55860, feeNote: 'Total stated in the brochure' },
  { ...MZU, degree: 'BCom', program: 'Online BCom', fee: 46230, feeNote: 'Total stated in the brochure' },
  { ...GJU, degree: 'BCom', program: 'Online BCom', fee: 45000, feeNote: 'Sum of six yearly instalments; includes the exam fee' },
];
export const rivalsFor = (degree: string, max: number) => govRivals.filter((r) => r.degree === degree && r.fee <= max).sort((a, b) => a.fee - b.fee);

// IGNOU's low headline fees are for distance (ODL) programs from an open university, not online degrees.
// IGNOU Common Prospectus July 2025 and MBA prospectus January 2026 (ignou.ac.in).
export const ignou = {
  name: 'IGNOU',
  type: 'Open university (Indira Gandhi National Open University, est. 1985) that teaches only through open, distance and online learning and runs no campus degree programs',
  odl: {
    MBA: { fee: 66000, note: 'distance (ODL) MBA: ₹16,000 for semesters 1, 2 and 4 and ₹18,000 for semester 3, plus ₹200 an exam paper' },
    MCA: { fee: 52000, note: 'distance (ODL) MCA: ₹13,000 a semester for four semesters, plus ₹200 an exam paper' },
  } as Record<string, { fee: number; note: string }>,
  src: 'https://www.ignou.ac.in/viewFile/services/common_prospectus/Common-Prospectus.pdf',
};

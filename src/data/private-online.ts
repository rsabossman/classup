// Published fees of large private online universities, for comparison pages. Read from each university's own
// website on the date given; update in place when re-checked. Totals are for Indian students, full program.
export type PrivateFee = { name: string; fee: number; feeMax?: number; note: string; src: string };
export const privateAsOf = '30 November 2026';
export const privateMba: PrivateFee[] = [
  { name: 'LPU Online', fee: 161600, note: '₹40,400 a semester × 4 (no total published); ₹1,000 registration extra', src: 'https://www.lpuonline.com/online-mba-course' },
  { name: 'JAIN Online', fee: 160000, feeMax: 298000, note: 'Varies by specialisation; ₹1,60,000 for Finance', src: 'https://onlinejain.com/online-mba' },
  { name: 'Online Manipal (Manipal University Jaipur)', fee: 175000, note: 'Full course fee, four semesters', src: 'https://www.onlinemanipal.com/online-mba-manipal-university-jaipur' },
  { name: 'DY Patil University Online', fee: 189400, note: 'Sum of four semester fees', src: 'https://www.dypatilonline.com/mba.aspx' },
  { name: 'NMIMS CDOE', fee: 196000, note: 'Full-payment option; admission and per-subject exam fees extra', src: 'https://online.nmims.edu/programs/hub/mba-online' },
  { name: 'Amity University Online', fee: 207000, note: 'Total stated in the FAQ; the same page lists ₹56,300 a semester', src: 'https://amityonline.com/master-of-business-administration-online' },
  { name: 'Chandigarh University Online', fee: 233500, note: 'List price; ₹1,75,125 after a 25% early-bird scholarship', src: 'https://www.onlinecu.in/online-mba/marketing.php' },
];
// NMIMS facts used in head-to-head tables (nmims.edu and online.nmims.edu, 30 Nov 2026).
export const nmims = { name: 'NMIMS (online MBA)', fee: 196000, naac: 'A++ (3.67, 2025, Mumbai campus)', type: 'Private deemed-to-be university, Mumbai', career: 'Career coaching, mock interviews, resume help and a job portal; no placement promised', src: 'https://online.nmims.edu/programs/hub/mba-online' };
// Online MCA (2 years) and BCA (3 years), Indian students. NMIMS CDOE offers neither online.
export const privateMca: PrivateFee[] = [
  { name: 'LPU Online', fee: 129600, note: '₹32,400 a semester × 4 (no total published); ₹1,000 registration extra', src: 'https://www.lpuonline.com/master-of-computer-application' },
  { name: 'JAIN Online', fee: 130000, feeMax: 160000, note: '₹1,30,000 for CS & IT; ₹1,60,000 for AI/ML, cyber security, data science and cloud', src: 'https://onlinejain.com/online-mca' },
  { name: 'Chandigarh University Online', fee: 131250, note: 'After a 25% early-bird scholarship; list price ₹1,75,000', src: 'https://www.onlinecu.in/online-mca.php' },
  { name: 'DY Patil University Online', fee: 140000, note: 'Sum of four semester fees (₹40,000 + ₹40,000 + ₹30,000 + ₹30,000)', src: 'https://www.dypatilonline.com/fee-structure.aspx' },
  { name: 'Online Manipal (Manipal University Jaipur)', fee: 158000, note: 'Full course fee, four semesters, including taxes; ₹500 application fee', src: 'https://www.onlinemanipal.com/online-mca-degree-muj' },
  { name: 'Amity University Online', fee: 183080, note: 'One-time payment price, shown in rupees only on an Amity city page; ₹1,99,000 if paid by semester', src: 'https://amityonline.com/jabalpur/mca' },
];
export const privateBca: PrivateFee[] = [
  { name: 'JAIN Online', fee: 120000, feeMax: 150000, note: '₹1,20,000 for CS & IT; ₹1,50,000 for other specialisations', src: 'https://onlinejain.com/all-programs' },
  { name: 'LPU Online', fee: 122400, note: '₹20,400 a semester × 6 (no total published); ₹1,000 registration extra', src: 'https://www.lpuonline.com/bachelor-of-computer-application-course-online' },
  { name: 'DY Patil University Online', fee: 125000, note: 'Sum of the semester fees listed (the sixth semester shows no fee)', src: 'https://www.dypatilonline.com/fee-structure.aspx' },
  { name: 'Online Manipal (Manipal University Jaipur)', fee: 139500, note: 'Full course fee, six semesters, including taxes', src: 'https://www.onlinemanipal.com/online-bca-degree-muj' },
  { name: 'Chandigarh University Online', fee: 139500, note: 'After a 25% early-bird scholarship; list price ₹1,86,000', src: 'https://www.onlinecu.in/online-bca.php' },
  { name: 'Amity University Online', fee: 154000, note: 'One-time payment price, shown in rupees only on an Amity city page; ₹1,75,000 if paid by semester', src: 'https://amityonline.com/delhi/bca' },
];
// BBA, BCom, MCom, BA, MA (read 30 Nov 2026). Amity shows these only in US dollars, so it is left out.
const MUJ_LIST = 'https://muj.onlinemanipal.com/';
export const privateBba: PrivateFee[] = [
  { name: 'LPU Online', fee: 122400, note: '₹20,400 a semester × 6 (no total published); ₹1,000 registration extra', src: 'https://www.lpuonline.com/under-graduate-admissions' },
  { name: 'JAIN Online', fee: 135000, feeMax: 150000, note: '₹1,35,000 for finance, marketing and HR; ₹1,50,000 for digital marketing and data science', src: 'https://onlinejain.com/all-programs' },
  { name: 'Online Manipal (Manipal University Jaipur)', fee: 135000, note: 'Figure from the Online Manipal program listing', src: MUJ_LIST },
  { name: 'Chandigarh University Online', fee: 138749, feeMax: 157500, note: 'The page shows several totals after a 25% early-bird scholarship (₹1,38,749, ₹1,40,000 and ₹1,57,500)', src: 'https://www.onlinecu.in/online-bba.php' },
  { name: 'NMIMS CDOE', fee: 141000, feeMax: 150000, note: '₹47,000 a year × 3, or ₹25,000 a semester × 6; admission and exam fees extra', src: 'https://online.nmims.edu/admission-process/bachelors-program' },
  { name: 'DY Patil University Online', fee: 145400, note: 'Sum of the semester fees listed (the sixth semester shows no fee)', src: 'https://www.dypatilonline.com/fee-structure.aspx' },
];
export const privateBcom: PrivateFee[] = [
  { name: 'DY Patil University Online', fee: 75000, note: '₹18,750 a semester × 4 (semesters 5 and 6 show no fee)', src: 'https://www.dypatilonline.com/fee-structure.aspx' },
  { name: 'NMIMS CDOE', fee: 94000, note: 'Full-payment price; ₹99,000 paid yearly; admission and exam fees extra', src: 'https://online.nmims.edu/admission-process/bachelors-program' },
  { name: 'Online Manipal (Manipal University Jaipur)', fee: 99000, note: 'Figure from the Online Manipal program listing', src: MUJ_LIST },
  { name: 'JAIN Online', fee: 120000, note: '₹1,20,000 for accounting & finance; ₹2,28,000 for the ACCA track', src: 'https://onlinejain.com/all-programs' },
];
export const privateMcom: PrivateFee[] = [
  { name: 'LPU Online', fee: 81600, note: '₹20,400 a semester × 4 (no total published); ₹1,000 registration extra', src: 'https://lpuonline.com/post-graduate-admissions.php' },
  { name: 'Chandigarh University Online', fee: 91000, note: 'After a 30% early-bird discount; list price ₹1,30,000', src: 'https://www.onlinecu.in/m-com.php' },
  { name: 'Online Manipal (Manipal University Jaipur)', fee: 108000, note: 'Figure from the Online Manipal program listing', src: MUJ_LIST },
  { name: 'JAIN Online', fee: 125000, note: '₹1,25,000 for accounting & finance (a professional accounting track is listed at ₹45,500)', src: 'https://onlinejain.com/all-programs' },
];
export const privateBa: PrivateFee[] = [
  { name: 'LPU Online', fee: 98400, note: '₹16,400 a semester × 6 (no total published); ₹1,000 registration extra', src: 'https://www.lpuonline.com/bachelor-of-arts-course-online' },
  { name: 'Chandigarh University Online', fee: 131250, note: 'BA in Journalism & Mass Communication, after a 25% scholarship; list price ₹1,75,000', src: 'https://www.onlinecu.in/online-ba.php' },
];
export const privateMa: PrivateFee[] = [
  { name: 'LPU Online', fee: 65600, note: 'MA English (also political science, history): ₹16,400 a semester × 4; ₹1,000 registration extra', src: 'https://lpuonline.com/post-graduate-admissions.php' },
  { name: 'Chandigarh University Online', fee: 78750, note: 'MA English, after a 25% scholarship; list price ₹1,05,000', src: 'https://www.onlinecu.in/ma-english.php' },
  { name: 'Online Manipal (Manipal University Jaipur)', fee: 80000, feeMax: 140000, note: '₹80,000 for economics; ₹1,40,000 for journalism & mass communication (listing figures)', src: MUJ_LIST },
];
export const privateByDegree: Record<string, PrivateFee[]> = { MBA: privateMba, MCA: privateMca, BCA: privateBca, BBA: privateBba, BCom: privateBcom, MCom: privateMcom, BA: privateBa, MA: privateMa };

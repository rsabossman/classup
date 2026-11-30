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

export interface PriceCategory {
  code: string;
  slug: string;
  title: string;
  description: string;
}

export const priceData: PriceCategory[] = [
  {
    code: "EB-1A",
    slug: "eb-1a",
    title: "Extraordinary Ability",
    description:
      "Expert opinion support addressing professional achievements, recognition, original contributions and the applicant's field of expertise.",
  },
  {
    code: "EB-1B",
    slug: "eb-1b",
    title: "Outstanding Researchers and Professors",
    description:
      "Professional opinion support addressing research contributions, academic standing and recognition within the relevant field.",
  },
  {
    code: "EB-1C",
    slug: "eb-1c",
    title: "Multinational Executives and Managers",
    description:
      "Documentation and research support concerning managerial and executive experience and relevant organisational roles.",
  },
  {
    code: "EB-2 NIW",
    slug: "eb-2-niw",
    title: "National Interest Waiver",
    description:
      "Expert opinion and research support addressing the proposed endeavor, professional qualifications and relevant considerations under the Dhanasar framework.",
  },
  {
    code: "O-1",
    slug: "o-1",
    title: "Individuals of Extraordinary Ability or Achievement",
    description:
      "Professional opinions and supporting documentation addressing an individual's record of achievement and recognition.",
  },
  {
    code: "H-1B",
    slug: "h-1b",
    title: "Specialty Occupation",
    description:
      "Position-related research and documentation support addressing occupational duties, qualifications and specialty occupation considerations.",
  },
];
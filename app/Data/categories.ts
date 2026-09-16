export interface Category {
  code: string;
  slug: string;
  title: string;
  serviceType: string;
  description: string; // short text for cards
  overview: string; // full intro for the detail page
  howWeHelp: string; // "How we help" section
  price: string;
}

export const categories: Category[] = [
  {
    code: "EB-1A",
    slug: "eb-1a",
    title: "Extraordinary Ability",
    serviceType: "Expert Opinion Letter",
    description:
      "Independent expert opinion letters examining professional accomplishments, industry contributions, recognition and broader impact in the applicant's field.",
    overview:
      "This visa is for individuals who have risen to the top of their professional fields and can demonstrate sustained national or international recognition. The EB-1A category is designed for exceptional professionals in science, technology, business, education, the arts and athletics. A strong petition must do more than list achievements; it should explain why those achievements distinguish the applicant within their field.",
    howWeHelp:
      "Our pool of experts at LexBridge prepare independent expert opinion letters examining the applicant's professional accomplishments, industry contributions, recognition and broader impact. We translate complex professional achievements into a clear, credible and evidence-based assessment that can support the petition. Our focus is on substance, independence and persuasive professional analysis.",
    price: "$625",
  },
  {
    code: "EB-2 NIW",
    slug: "eb-2-niw",
    title: "National Interest Waiver",
    serviceType: "Expert Opinion Letter",
    description:
      "Independent expert assessments examining the significance of the proposed endeavour, the applicant's background, record of achievement and capacity to advance the work.",
    overview:
      "Your work may have implications beyond your immediate employer or professional environment. The EB-2 National Interest Waiver pathway may be relevant to professionals whose proposed work has substantial merit and national importance to the United States. It is commonly explored by researchers, engineers, technology professionals, entrepreneurs, healthcare professionals and others pursuing work with wider significance.",
    howWeHelp:
      "We develop independent expert assessments examining the significance of the proposed endeavour, the applicant's professional background, record of achievement and capacity to advance the proposed work. Our letters are structured to provide a reasoned, evidence-supported perspective relevant to the NIW framework.",
    price: "$625",
  },
  {
    code: "O-1",
    slug: "o-1",
    title: "Individuals with Extraordinary Ability or Achievement",
    serviceType: "Expert Opinion Letter",
    description:
      "Independent expert opinion letters assessing professional standing, significant contributions, recognition and influence within the applicant's field.",
    overview:
      "The O-1 visa provides a temporary U.S. work pathway for individuals who demonstrate extraordinary ability or achievement in their field. It may be relevant to scientists, researchers, business professionals, educators, artists and individuals in the entertainment industry.",
    howWeHelp:
      "We prepare independent expert opinion letters assessing the applicant's professional standing, significant contributions, recognition and influence within their field. Our aim is to provide a specific, well-reasoned assessment rather than generic praise, explaining the significance of the applicant's achievements to the wider professional community.",
    price: "$625",
  },
  {
    code: "H-1B",
    slug: "h-1b",
    title: "Specialty Occupation",
    serviceType: "Specialist Opinion and Credential Assessment",
    description:
      "Specialist credential assessments and independent professional opinions explaining the relevance of academic qualifications, experience and specialised knowledge to the position.",
    overview:
      "The H-1B visa enables eligible U.S. employers to employ foreign professionals in specialty occupations that require highly specialised knowledge and relevant qualifications. Establishing the relationship between an applicant's education, professional expertise and the requirements of the proposed position can be an important part of preparing a case.",
    howWeHelp:
      "LexBridge provides specialist credential assessments and independent professional opinions, where appropriate, to explain the relevance of an applicant's academic qualifications, professional experience and specialised knowledge. We focus on clarity, technical accuracy and a well-supported assessment that assists immigration counsel in presenting the case.",
    price: "$625",
  },
  {
    code: "EB-1B",
    slug: "eb-1b",
    title: "Outstanding Professors and Researchers",
    serviceType: "Expert Opinion Letter",
    description:
      "Independent expert assessments examining research contributions, scholarly publications, citations, academic influence and recognition within the discipline.",
    overview:
      "The EB-1B category is intended for outstanding professors and researchers who have international recognition for their academic achievements and meet the applicable eligibility requirements. A compelling petition needs to demonstrate more than academic qualifications; it should explain the applicant's scholarly contributions, recognition and standing in the field.",
    howWeHelp:
      "We prepare independent expert assessments examining research contributions, scholarly publications, citations, academic influence and recognition within the relevant discipline. Our objective is to provide a credible professional perspective on the significance of the applicant's work and its contribution to the advancement of the field.",
    price: "$750",
  },
  {
    code: "EB-1C",
    slug: "eb-1c",
    title: "Multinational Executives and Managers",
    serviceType: "Executive Profile and Professional Assessment",
    description:
      "Structured professional assessments and supporting documentation articulating executive experience, leadership responsibilities and organisational influence.",
    overview:
      "The EB-1C category provides a permanent immigration pathway for qualifying multinational executives and managers transferring to a related U.S. business. The case involves specific requirements concerning the qualifying corporate relationship, the applicant's employment history and the executive or managerial nature of the role.",
    howWeHelp:
      "We provide structured professional assessments and supporting documentation services to help articulate the applicant's executive experience, leadership responsibilities, organisational influence and professional record. Our work is intended to help immigration counsel present a coherent, well-documented professional profile.",
    price: "$750",
  },
];
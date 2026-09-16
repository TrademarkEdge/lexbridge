export type Service = {
  slug: string;
  title: string;
  category: string;
  subtitle: string;
  price: string;
  description: string;
  howWeHelp: string;
  suitableFor?: string;
  features: string[];
  note?: string;
};

export const services: Service[] = [
  // EXPERT OPINION LETTERS

  {
    slug: "eb-1a",
    title: "EB-1A — Extraordinary Ability",
    category: "Expert Opinion Letters",
    subtitle: "Independent expert opinion letter",
    price: "$625",
    description:
      "The EB-1A category is designed for individuals who have risen to the top of their professional fields and can demonstrate sustained national or international recognition. It may apply to exceptional professionals in science, technology, business, education, the arts and athletics.",
    howWeHelp:
      "Our pool of experts prepares independent expert opinion letters examining the applicant's professional accomplishments, industry contributions, recognition and broader impact. We translate complex professional achievements into a clear, credible and evidence-based assessment that can support the petition.",
    features: [
      "Review of professional accomplishments",
      "Assessment of industry contributions",
      "Evaluation of professional recognition",
      "Analysis of broader impact within the field",
      "Evidence-based expert opinion",
    ],
  },

  {
    slug: "eb-2-niw",
    title: "EB-2 NIW — National Interest Waiver",
    category: "Expert Opinion Letters",
    subtitle: "Independent expert opinion letter",
    price: "$625",
    description:
      "The EB-2 National Interest Waiver pathway may be relevant to professionals whose proposed work has substantial merit and national importance to the United States. It is commonly explored by researchers, engineers, technology professionals, entrepreneurs and healthcare professionals.",
    howWeHelp:
      "We develop independent expert assessments examining the significance of the proposed endeavour, the applicant's professional background, record of achievement and capacity to advance the proposed work. Our letters provide a reasoned, evidence-supported perspective relevant to the NIW framework.",
    features: [
      "Assessment of the proposed endeavour",
      "Review of professional background",
      "Evaluation of achievements and experience",
      "Analysis of the proposed work's significance",
      "Evidence-supported professional opinion",
    ],
  },

  {
    slug: "o-1",
    title: "O-1 — Extraordinary Ability or Achievement",
    category: "Expert Opinion Letters",
    subtitle: "Independent expert opinion letter",
    price: "$625",
    description:
      "The O-1 visa provides a temporary U.S. work pathway for individuals who demonstrate extraordinary ability or achievement in their field. It may be relevant to scientists, researchers, business professionals, educators, artists and individuals in the entertainment industry.",
    howWeHelp:
      "We prepare independent expert opinion letters assessing the applicant's professional standing, significant contributions, recognition and influence within their field. Our aim is to provide a specific, well-reasoned assessment explaining the significance of the applicant's achievements to the wider professional community.",
    features: [
      "Assessment of professional standing",
      "Review of significant contributions",
      "Evaluation of recognition and influence",
      "Analysis of achievements within the field",
      "Independent professional assessment",
    ],
  },

  {
    slug: "h-1b",
    title: "H-1B — Specialty Occupation",
    category: "Expert Opinion Letters",
    subtitle: "Specialist opinion and credential assessment",
    price: "From $625",
    description:
      "The H-1B visa enables eligible U.S. employers to employ foreign professionals in specialty occupations that require highly specialised knowledge and relevant qualifications. Establishing the relationship between an applicant's education, professional expertise and the requirements of the proposed position can be important when preparing a case.",
    howWeHelp:
      "LexBridge provides specialist credential assessments and independent professional opinions, where appropriate, to explain the relevance of an applicant's academic qualifications, professional experience and specialised knowledge.",
    features: [
      "Review of academic qualifications",
      "Assessment of professional experience",
      "Analysis of specialised knowledge",
      "Evaluation of education and position requirements",
      "Technical and professional assessment",
    ],
  },

  {
    slug: "eb-1b",
    title: "EB-1B — Outstanding Professors and Researchers",
    category: "Expert Opinion Letters",
    subtitle: "Independent expert opinion letter",
    price: "$750",
    description:
      "The EB-1B category is intended for outstanding professors and researchers who have international recognition for their academic achievements and meet the applicable eligibility requirements. A compelling petition needs to explain the applicant's scholarly contributions, recognition and standing in the field.",
    howWeHelp:
      "We prepare independent expert assessments examining research contributions, scholarly publications, citations, academic influence and recognition within the relevant discipline. Our objective is to provide a credible professional perspective on the significance of the applicant's work.",
    features: [
      "Assessment of research contributions",
      "Review of scholarly publications",
      "Evaluation of citations",
      "Analysis of academic influence",
      "Professional recognition assessment",
    ],
  },

  {
    slug: "eb-1c",
    title: "EB-1C — Multinational Executives and Managers",
    category: "Expert Opinion Letters",
    subtitle: "Executive profile and professional assessment",
    price: "From $750",
    description:
      "The EB-1C category provides a permanent immigration pathway for qualifying multinational executives and managers transferring to a related U.S. business. The case involves specific requirements concerning the qualifying corporate relationship, the applicant's employment history and the executive or managerial nature of the role.",
    howWeHelp:
      "We provide structured professional assessments and supporting documentation services to help articulate the applicant's executive experience, leadership responsibilities, organisational influence and professional record.",
    features: [
      "Assessment of executive experience",
      "Review of leadership responsibilities",
      "Evaluation of organisational influence",
      "Analysis of professional background",
      "Supporting professional documentation",
    ],
  },

  // ADDITIONAL SERVICES

  {
    slug: "rfe-noid",
    title: "RFE/NOID Expert Opinion Letters",
    category: "Additional Services",
    subtitle: "Focused expert opinion letter",
    price: "$775 per letter",
    description:
      "A Request for Evidence (RFE) or Notice of Intent to Deny (NOID) may raise specific concerns or evidentiary gaps in an immigration case. Where questions concern an applicant's professional standing, original contributions or specialised expertise, an independent expert opinion may help clarify the record.",
    howWeHelp:
      "LexBridge prepares focused expert opinion letters tailored to the issues identified in the RFE or NOID. We review the relevant questions and supporting materials, identify the professional or technical matters requiring independent explanation, and develop a reasoned assessment grounded in the evidence provided.",
    suitableFor:
      "Employment-based immigration matters, including EB-1A, EB-1B, EB-2 NIW, O-1 and other cases where an independent expert assessment is relevant.",
    features: [
      "Review of the RFE or NOID notice",
      "Review of relevant petition materials",
      "Identification of issues requiring expert explanation",
      "Evidence-based professional analysis",
      "Focused independent expert opinion",
    ],
    note:
      "To get started, the RFE/NOID notice, relevant petition materials, supporting evidence and instructions or deadlines from retained immigration counsel will be required.",
  },

  {
    slug: "recommendation-letters",
    title: "Recommendation Letters",
    category: "Additional Services",
    subtitle: "Professional recommendation-letter drafting support",
    price: "$525 per letter",
    description:
      "A persuasive recommendation letter should do more than describe an applicant as talented or accomplished. It should explain, through specific examples and informed professional judgment, why the applicant's work matters and how their contributions are recognised by others in the field.",
    howWeHelp:
      "LexBridge provides tailored recommendation-letter drafting support for employment-based immigration petitions. We work from the applicant's documented achievements, the recommender's actual knowledge of the applicant or their work, and the recommender's own professional background and perspective.",
    suitableFor:
      "EB-1A, EB-1B, EB-2 NIW, O-1 and other employment-based immigration matters where recommendation or testimonial letters form part of the supporting evidence.",
    features: [
      "Review of documented achievements",
      "Use of the recommender's actual professional perspective",
      "Structured and substantive letter drafting",
      "Evidence-led presentation of contributions",
      "Individualised letter content",
    ],
    note:
      "The recommender must have a genuine basis for the opinions expressed, independently review the draft, make necessary changes and personally approve and sign the final letter. LexBridge does not fabricate professional relationships, credentials or endorsements.",
  },

  // PROFESSIONAL SUPPORT

  {
    slug: "comprehensive-petition-support",
    title: "Comprehensive Petition Support",
    category: "Professional Support",
    subtitle: "Attorney collaboration and full petition support",
    price: "From $1,750",
    description:
      "Some immigration cases require more than an individual expert opinion letter. They call for coordinated evidence development, professional assessments and careful preparation of supporting documentation. This service is designed for applicants and immigration law firms seeking a more integrated approach to employment-based immigration petitions.",
    howWeHelp:
      "Depending on the agreed scope, LexBridge can assist with professional profile assessment, evidence organisation, expert opinion coordination, supporting documentation and collaboration with retained immigration counsel.",
    features: [
      "Initial review of the applicant's professional profile",
      "Identification of evidence and documentation gaps",
      "Coordination of independent expert opinion letters",
      "Preparation and organisation of supporting documentation",
      "Research and development of evidence-based supporting arguments",
      "Collaboration with retained immigration counsel",
      "Review and refinement of supporting materials",
    ],
    note:
      "Legal advice, legal strategy and legal representation remain the responsibility of retained authorised immigration counsel.",
  },

  {
    slug: "law-firm-collaboration",
    title: "Immigration Law Firm Collaboration",
    category: "Professional Support",
    subtitle: "Dedicated attorney and law firm support",
    price: "Custom Pricing",
    description:
      "Immigration law firms need dependable research and documentation support without compromising the quality of their legal work. LexBridge offers tailored collaboration arrangements for attorneys and firms handling employment-based petitions.",
    howWeHelp:
      "We aim to provide a reliable extension of your case-preparation capacity through professional assessments, documentation support and collaboration tailored to your firm's requirements.",
    features: [
      "Expert opinion letters",
      "Professional credential assessments",
      "Evidence organisation",
      "Legal research assistance",
      "Petition-support documentation",
      "Tailored collaboration arrangements",
    ],
    note:
      "Pricing is customised according to the firm's requirements and the agreed scope of work.",
  },

  // EVALUATIONS

  {
    slug: "academic-credential-evaluation",
    title: "Academic Credential Evaluation",
    category: "Evaluations",
    subtitle: "Understand the value of your international qualifications",
    price: "$450",
    description:
      "Academic qualifications earned outside the United States are not always immediately understood within the U.S. education system. A credential evaluation provides a structured assessment of foreign academic qualifications and explains their comparable level within the American educational framework.",
    howWeHelp:
      "LexBridge coordinates detailed academic credential assessments examining the institution attended, qualification awarded, duration of study, academic records and relevant educational standards.",
    features: [
      "U.S. equivalency of foreign academic qualifications",
      "Comparability of bachelor's, master's and doctoral degrees",
      "Academic level and duration of study",
      "Course content and academic progression, where applicable",
      "Relevance of qualifications to employment-based immigration requirements",
    ],
    note:
      "Evaluations are prepared or coordinated through appropriately qualified credential evaluators. Final fees may vary depending on the qualifications and supporting documentation.",
  },

  {
    slug: "position-evaluation",
    title: "Position Evaluation",
    category: "Evaluations",
    subtitle: "Establish the professional and academic requirements behind a position",
    price: "$775",
    description:
      "In employment-based immigration cases, the nature of a job goes beyond its title. The actual responsibilities, specialised knowledge and educational requirements can be critical in demonstrating the professional character of a position.",
    howWeHelp:
      "LexBridge coordinates independent position evaluations examining the duties, responsibilities, technical demands and specialised knowledge associated with a particular occupation.",
    features: [
      "Actual duties and responsibilities of the position",
      "Specialised knowledge required to perform the role",
      "Relationship between job duties and relevant academic disciplines",
      "Industry standards and occupational requirements",
      "Educational qualifications ordinarily associated with the position",
      "Technical and professional complexity of the role",
    ],
    note:
      "Position evaluations should be prepared or reviewed by an expert with relevant occupational knowledge. Final fees may vary depending on the position and supporting documentation.",
  },
];

export const serviceCategories = [
  "Expert Opinion Letters",
  "Additional Services",
  "Professional Support",
  "Evaluations",
];
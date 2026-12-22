import Link from "next/link";
import "./page.css";

type Faq = {
  number: string;
  question: string;
  blocks: (string | string[])[];
};

const faqs: Faq[] = [
  {
    "number": "01",
    "question": "What services does LexBridge Evaluations provide?",
    "blocks": [
      "LexBridge Evaluations provides specialised professional evaluation and expert opinion services supporting U.S. employment-based immigration petitions. Our services include expert opinion letters for H-1B, EB-2 National Interest Waiver (NIW) and EB-1A Extraordinary Ability petitions, alongside attorney collaboration and broader petition-support services.",
      "We work to provide clear, well-reasoned and professionally prepared assessments that help explain an applicant’s qualifications, professional achievements and contributions in the context of their immigration petition."
    ]
  },
  {
    "number": "02",
    "question": "What is an expert opinion letter, and why might my petition need one?",
    "blocks": [
      "An expert opinion letter is an independent, professionally reasoned assessment prepared by a suitably qualified expert. It examines relevant academic qualifications, professional experience, achievements, proposed work or other evidence in the context of the applicable immigration requirements.",
      "Depending on the petition, an expert opinion letter can help clarify specialised information, establish the significance of professional accomplishments and provide additional context to assist USCIS in evaluating the evidence presented."
    ]
  },
  {
    "number": "03",
    "question": "Do you provide expert opinion letters for H-1B petitions?",
    "blocks": [
      "Yes. We support H-1B cases through expert assessments addressing matters such as the relationship between an individual’s academic qualifications and the proposed position, the specialised nature of the occupation, and other relevant professional or educational considerations.",
      "Each engagement is assessed according to the particular circumstances of the case to ensure that the resulting assessment addresses the relevant questions."
    ]
  },
  {
    "number": "04",
    "question": "Can LexBridge assist with EB-2 NIW petitions?",
    "blocks": [
      "Absolutely. We provide expert opinion support for EB-2 National Interest Waiver petitions.",
      "Depending on the case, our work may address the applicant’s qualifications, proposed endeavour, professional contributions and the broader significance of the proposed work. We aim to develop a clear, evidence-based assessment that assists the adjudicator in understanding the applicant’s professional profile and the merits of the proposed endeavour."
    ]
  },
  {
    "number": "05",
    "question": "Do you prepare EB-1A Extraordinary Ability expert opinion letters?",
    "blocks": [
      "Yes. We support EB-1A petitions with expert assessments that help contextualise an applicant’s professional achievements, recognition, contributions and standing within their field.",
      "Our approach is tailored to the individual’s evidence and the particular issues the petition needs to address. The objective is to provide a substantive, credible and well-supported professional assessment."
    ]
  },
  {
    "number": "06",
    "question": "What documents do I need to provide to get started?",
    "blocks": [
      "The documents required depend on the type of petition and the scope of the engagement. Typically, we may request:",
      [
        "A current CV or résumé.",
        "Academic transcripts and certificates.",
        "Professional licences, where relevant.",
        "A description of the proposed position or endeavour.",
        "Publications, awards and evidence of professional achievements.",
        "Other supporting documentation relevant to the petition."
      ],
      "We will provide a tailored document checklist after reviewing your requirements. You do not need to have every document ready before making an initial enquiry."
    ]
  },
  {
    "number": "07",
    "question": "How long does it take to prepare an expert opinion letter?",
    "blocks": [
      "Turnaround time depends on the complexity of the case, the availability of supporting documents and the nature of the requested assessment. Ordinarily, you task shall be complete within 3-5 days.",
      "We establish the expected delivery timeline at the beginning of the engagement. Where a petition is subject to a filing deadline, please let us know at the outset so that we can assess whether the requested timeline is feasible."
    ]
  },
  {
    "number": "08",
    "question": "Do you work directly with immigration attorneys and law firms?",
    "blocks": [
      "Yes. We welcome collaboration with U.S. immigration attorneys, law firms and legal teams.",
      "We understand the importance of aligning expert assessments with the legal strategy, evidentiary record and specific issues raised in a petition. We can work within an attorney-led workflow, communicate with designated legal representatives and tailor our deliverables to the agreed scope of work.",
      "Our goal is to make the collaboration professional, efficient and straightforward."
    ]
  },
  {
    "number": "09",
    "question": "Can you assist with an entire employment-based immigration petition rather than just an expert opinion letter?",
    "blocks": [
      "Yes. In addition to individual expert opinion engagements, we offer broader attorney collaboration and petition-support services.",
      "Depending on the engagement, this may include structured evidence review, drafting support, document organisation and coordination with the attorney handling the matter.",
      "The scope and responsibilities are agreed upon before work begins, allowing attorneys to obtain support that complements their existing case preparation process."
    ]
  },
  {
    "number": "10",
    "question": "Does obtaining an expert opinion letter guarantee approval of an immigration petition?",
    "blocks": [
      "No. An expert opinion letter is a supporting evidentiary document, not a guarantee of an immigration outcome. USCIS independently reviews the entire petition and determines whether the applicable legal and evidentiary requirements have been met.",
      "Our responsibility is to provide a carefully reasoned, relevant and professionally prepared assessment based on the information supplied. We believe in transparency and do not promise visa or petition approval."
    ]
  },
  {
    "number": "11",
    "question": "How do I engage LexBridge Evaluations or request a quotation?",
    "blocks": [
      "Getting started is straightforward. Contact our team through the website enquiry form or our designated business email. Tell us the petition category, the nature of the assistance required and any relevant filing deadlines.",
      "We will review your enquiry, clarify the scope of work, provide the applicable quotation and explain the next steps. Once the engagement is confirmed, we will guide you through document submission and commencement of the assignment."
    ]
  }
];

export default function FaqPage() {
  return (
    <main>
      <header className="site-header">
        <div className="container navbar">
          <Link href="/" className="brand">
            LEXBRIDGE
            <span>EVALUATIONS</span>
          </Link>

          <nav className="nav-links">
            <Link href="/">Home</Link>
            <Link href="/services">Services</Link>
            <Link href="/pricing">Pricing</Link>
            {/* <Link href="/payment">Make a Payment</Link> */}
            <Link href="/#practice">Practice Areas</Link>
            <Link href="/#attorneys">For Attorneys</Link>
            <Link href="/about">About</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/faq">FAQ</Link>
          </nav>

          <Link href="/#contact" className="nav-cta">
            Contact Us
          </Link>
        </div>
      </header>

      <div className="faq-page">
      <header className="faq-hero">
        <p className="faq-kicker">FREQUENTLY ASKED QUESTIONS</p>
        <h1>Questions? We’re here to help.</h1>
        <p className="faq-intro">
          A helpful guide to our expert opinion letters, credential-related
          assessments and immigration petition support services.
        </p>
      </header>

      {faqs.map((faq) => (
        <section key={faq.number} className="faq-item">
          <div className="faq-question">
            <span className="faq-number">{faq.number}</span>
            <h2>{faq.question}</h2>
          </div>
          <div className="faq-answer">
            {faq.blocks.map((block, i) =>
              Array.isArray(block) ? (
                <ul key={i}>
                  {block.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : (
                <p key={i}>{block}</p>
              )
            )}
          </div>
        </section>
      ))}

      <section className="faq-cta">
        <p className="faq-cta-kicker">STILL HAVE QUESTIONS?</p>
        <h2>Your case deserves careful consideration.</h2>
        <p>
          Our team would be delighted to discuss your requirements and help
          identify the right support for your case.
        </p>
        <a href="mailto:info@lexbridgeevaluations.com">
          EMAIL: INFO@LEXBRIDGEEVALUATIONS.COM
        </a>
      </section>
      </div>

      <footer className="site-footer">
        <div className="container">
          <Link href="/" className="brand" style={{ color: "white" }}>
            LEXBRIDGE
            <span>EVALUATIONS</span>
          </Link>

          <p>
            Immigration Research & Professional Support
          </p>

          <p>
            © {new Date().getFullYear()} LexBridge Evaluations.
            All rights reserved.
          </p>

          <small>
            LexBridge Evaluations is an independent immigration
            documentation and professional support provider, not a
            US law firm. We do not guarantee immigration outcomes.
          </small>
        </div>
      </footer>
    </main>
  );
}
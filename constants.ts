export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string[];
}

export interface Education {
  degree: string;
  institution: string;
  year: string;
  grade?: string;
}

export interface Certification {
  name: string;
  date: string;
}

export const EXPERIENCES: Experience[] = [
  {
    company: "Accenture SPA",
    role: "Information security and Data protection analyst - Senior",
    period: "06/2024 - Present",
    description: [
      "Managed 36 multinational accounts monthly across financial, tech, and services sectors.",
      "Conducting 18,000+ compliance assessments for GDPR, AI Act, NIS 2.0, and ISO 27001.",
      "Implemented international frameworks by evaluating technical measures (MFA, encryption) and organizational controls (DPIA, LIA, TIA, ROPAs).",
      "Provided consultancy on drafting Data Processing Agreements (DPAs) including clauses for data breach management."
    ]
  },
  {
    company: "DPWAY Srl - Rome (Italy)",
    role: "Data Protection Officer and Head of Compliance",
    period: "01/2024 - 06/2024",
    description: [
      "Led end-to-end compliance programs for 30+ clients including public institutions and private enterprises.",
      "Managed plans for implementation of privacy by design and by default.",
      "Drafted TIA, LIA, DPIA, and Data processing agreements.",
      "Managed ROPAs, access requests, and exercise of data subjects' rights.",
      "Acted as primary liaison for data subjects and authorities, managing breach responses."
    ]
  },
  {
    company: "Mottola Law Firm - Naples (Italy)",
    role: "Lawyer & DPO Consultant",
    period: "01/2024 - 06/2024",
    description: [
      "Appointed as DPO at DPWAY as a freelancer.",
      "Issued privacy consulting to individuals and companies.",
      "Managed ROPAs, assessments (TIA, LIA, DPIA) and risk assessments."
    ]
  },
  {
    company: "Mottola Law Firm - Naples (Italy)",
    role: "Trainee Lawyer",
    period: "05/2021 - 11/2023",
    description: [
      "Provided comprehensive privacy law consultancy and litigation support to 20+ B2B clients.",
      "Specialized in ROPAs, GDPR-compliant DPAs, and DPIAs.",
      "Handled privacy-related criminal cases under the Italian Privacy Code.",
      "Drafted pharmaceutical agreements, NDAs with privacy safeguards, and real estate contracts."
    ]
  }
];

export const EDUCATIONS: Education[] = [
  {
    degree: "Master's Degree in Law",
    institution: "Federico II University of Naples",
    year: "2020",
    grade: "102/110"
  },
  {
    degree: "Master of Laws (LL.M.) School of specialization in Legal professions",
    institution: "Naples - Italy",
    year: "2022"
  },
  {
    degree: "Intensive Lawyer Training Course",
    institution: "Guida Law firm (Naples - Italy)",
    year: "2023"
  },
  {
    degree: "\"Maestro\" Course in personal data protection",
    institution: "Istituto Italiano Privacy",
    year: "2024"
  }
];

export const EXPERTISE = [
  { 
    name: "GDPR & Privacy", 
    value: 95,
    description: "In-depth knowledge of European data protection regulations, managing complex compliance frameworks for multinational corporations and public institutions."
  },
  { 
    name: "AI Act", 
    value: 85,
    description: "Specialized in the emerging European AI regulatory framework, conducting risk-based assessments for AI systems and ensuring algorithmic transparency."
  },
  { 
    name: "Cyber Security", 
    value: 80,
    description: "Evaluating technical and organizational security measures, including encryption, MFA, and incident response protocols to mitigate data breach risks."
  },
  { 
    name: "Contract Law", 
    value: 90,
    description: "Expertise in drafting and negotiating Data Processing Agreements (DPAs), NDAs, and complex service level agreements with robust privacy safeguards."
  },
  { 
    name: "DPIA/PIA", 
    value: 95,
    description: "Conducting comprehensive Data Protection Impact Assessments to identify and minimize risks associated with high-risk processing activities."
  },
  { 
    name: "Risk Assessment", 
    value: 88,
    description: "Systematic evaluation of organizational risks using international frameworks (ISO 27001, NIST) to ensure continuous compliance and data integrity."
  }
];

export const CERTIFICATIONS: Certification[] = [
  { name: "Admitted to practice Law in Italy", date: "10/2023" },
  { name: "Admitted to Bar Association of Naples", date: "01/2024" },
  { name: "PIA & DPIA Automation Expert (One Trust)", date: "2024" },
  { name: "IELTS Certification", date: "11/2024" },
  { name: "Maestro Privacy and Data Protection", date: "11/2025" }
];

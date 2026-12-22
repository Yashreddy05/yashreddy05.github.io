export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  status: 'active' | 'past';
  logo: string;
  logoText: string;
  bullets: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  location: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
}

export const profile = {
  name: 'Jakka Yeshwanth Reddy',
  shortName: 'Yeshwanth Reddy',
  role: 'GenAI & Agentic AI Engineer',
  handle: '@Yashreddy05',
  location: 'Hyderabad, India',
  timezone: 'Asia/Kolkata',
  email: 'yashwanthreddyjakka05@gmail.com',
  github: 'https://github.com/Yashreddy05',
  linkedin: 'https://www.linkedin.com/in/yashwanth-reddyy05/',
  avatar: '/images/profile/avatar.png',
  resumeUrl: '/resume.pdf',
  summary:
    'GenAI Engineer specializing in Agentic AI and RAG systems, with hands-on production experience across LangChain, LangGraph, and LLM-integrated backends (FastAPI + Gemini).',
  bioBullets: [
    {
      prefix: '',
      highlight: 'GenAI & Agentic AI Engineer',
      suffix: ' building production LLM applications, intelligent backends (FastAPI + Gemini), and scalable AI workflows.',
    },
    {
      prefix: 'Hands-on with ',
      highlight: 'RAG pipelines, tool-calling agents',
      suffix: ', and multi-step orchestration using LangChain, LangGraph, and Gemini Vision.',
    },
    {
      prefix: 'Dedicated to ',
      highlight: 'end-to-end AI engineering',
      suffix: ' — owning problems from architecture and retrieval design to reliable deployment.',
    },
  ],
};

export const experiences: ExperienceItem[] = [
  {
    id: 'quantumit',
    company: 'QuantumIT Innovation',
    role: 'GenAI Developer Intern',
    period: '05/2026 – Present',
    location: 'Hyderabad, India (Remote)',
    status: 'active',
    logo: '/images/experience/qit.png',
    logoText: 'QI',
    bullets: [
      'Built RAG Based Estimates service: cost-estimation engine combining rule-based pricing with Gemini reasoning for cost ranges, material/labor breakdowns, and timelines.',
      'Built PhotoTag AI Agent using Gemini Vision to detect and classify site conditions from photos, generating structured metadata.',
      'Built SEO Content Rewrite pipeline: prompt-engineered Gemini workflow generating meta titles, descriptions, and FAQs per page with quality validation.',
      'Built web scraping pipelines (Playwright, BeautifulSoup) extracting supplier product/pricing data (Tekled, Brompton Carpets) into structured datasets.',
      'Contributing to Meinhaus Chatbot: customer-facing conversational agent using LangChain and RAG.',
      'Built Professional Support chatbot with agentic RAG + tool-calling, letting professionals query job status, payments, history, and missing documents.',
    ],
  },
  {
    id: 'innomatics',
    company: 'Innomatics Research Labs',
    role: 'GenAI & Agentic AI Research Intern',
    period: '11/2025 – 02/2026',
    location: 'Hyderabad, India',
    status: 'past',
    logo: '/images/experience/innomatics.png',
    logoText: 'IR',
    bullets: [
      'Built AI agent workflows with LangGraph using cyclic graphs for multi-step reasoning and basic self-correction.',
      'Implemented RAG systems with LangChain and ChromaDB to ground LLM answers in retrieved context.',
      'Built n8n automation pipelines integrating LLMs with Gmail and databases to automate repetitive tasks.',
    ],
  },
];

export const education: EducationItem[] = [
  {
    institution: 'Vidya Jyothi Institute of Technology',
    degree: 'Bachelor of Technology in Computer Science',
    period: '2021 – 2025',
    location: 'Hyderabad, India',
  },
];

export const certifications: CertificationItem[] = [
  {
    title: 'Data Science With Python',
    issuer: 'FSP Assessment',
  },
  {
    title: 'GenAI With Agentic AI Internship',
    issuer: 'Innomatics Research Labs',
  },
];

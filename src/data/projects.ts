export interface ProjectItem {
  id: string;
  title: string;
  shortDesc: string;
  highlights: string[];
  banner: string;
  badge: string;
  tech: string[];
  githubUrl: string;
  featured: boolean;
}

export const projects: ProjectItem[] = [
  {
    id: 'clinic-nl2sql',
    title: 'Clinic NL2SQL',
    shortDesc:
      'AI-powered Natural Language to SQL system letting users query a clinic database (200 patients, 15 doctors, 500 appointments, 300 invoices) in plain English with auto-generated Plotly visualizations.',
    highlights: [
      'Designed FastAPI /chat endpoint powered by Vanna AI 2.0 and Gemini 2.5 Flash returning SQL, structured data, and Plotly charts.',
      'Implemented a strict SQL safety layer restricting execution to SELECT-only queries and blocking destructive keywords and system tables.',
      'Seeded agent memory with 15 example Q→SQL pairs and validated accuracy against 20 test questions.',
    ],
    banner: '/images/projects/nl2sql.jpg?v=2',
    badge: 'NL2SQL · Agentic',
    tech: ['Vanna AI 2.0', 'FastAPI', 'Gemini', 'SQLite', 'Plotly', 'Python'],
    githubUrl: 'https://github.com/Yashreddy05/NL2SQL',
    featured: true,
  },
  {
    id: 'resume-to-csv',
    title: 'Resume-to-CSV Extractor',
    shortDesc:
      'Bulk AI-powered resume-parsing web app built with Streamlit and Google Gemini that extracts structured candidate records from ZIP archives of mixed PDF/DOCX files into clean CSV exports.',
    highlights: [
      'Integrated Google Gemini via LangChain with schema-based structured output for Name, Email, Phone, Skills, Experience, and Links.',
      'Built document ingestion pipeline using PyMuPDF and python-docx, normalizing extracted text into Pandas DataFrames.',
      'Supports batch ZIP uploads with instant downloadable CSV output through a clean Streamlit interface.',
    ],
    banner: '/images/projects/resume-to-csv.jpg?v=2',
    badge: 'GenAI · Pipeline',
    tech: ['Streamlit', 'LangChain', 'Gemini', 'PyMuPDF', 'python-docx', 'Pandas'],
    githubUrl: 'https://github.com/Yashreddy05/resume-to-csv-extractor',
    featured: true,
  },
];

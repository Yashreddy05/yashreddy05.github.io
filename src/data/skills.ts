export interface SkillGroup {
  category: string;
  items: string[];
}

export const skillMarqueeRow1: string[] = [
  'Python',
  'LangChain',
  'LangGraph',
  'Gemini',
  'OpenAI',
  'Claude',
  'RAG Systems',
  'AI Agents',
  'FastAPI',
  'ChromaDB',
  'Pinecone',
  'Qdrant',
];

export const skillMarqueeRow2: string[] = [
  'FAISS',
  'PyTorch',
  'Scikit-learn',
  'Streamlit',
  'n8n Automation',
  'OpenCV',
  'SQL / MySQL',
  'Playwright',
  'AWS Lambda',
  'Azure',
  'GCP',
  'Git & GitHub',
];

export const skillGroups: SkillGroup[] = [
  {
    category: 'Programming & Data',
    items: ['Python', 'NumPy', 'Pandas', 'SQL (MySQL)', 'Git', 'GitHub'],
  },
  {
    category: 'Generative AI & Agentic Systems',
    items: ['Gemini', 'OpenAI', 'Claude', 'AI Agents', 'LangChain', 'LangGraph', 'RAG', 'Prompt Engineering', 'ClaudeCode'],
  },
  {
    category: 'Vector Databases & Retrieval',
    items: ['ChromaDB', 'Pinecone', 'Qdrant', 'FAISS'],
  },
  {
    category: 'Backend & Automation',
    items: ['FastAPI', 'Streamlit', 'n8n', 'Playwright', 'BeautifulSoup'],
  },
  {
    category: 'ML, CV & Deep Learning',
    items: ['Scikit-learn', 'PyTorch', 'Neural Networks', 'OpenCV', 'Gemini Vision', 'NLP'],
  },
  {
    category: 'Cloud',
    items: ['AWS (Lambda, QuickSight)', 'Azure', 'GCP'],
  },
];

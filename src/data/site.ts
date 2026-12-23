export const site = {
  name: 'Galang Rakha Ahnanta',
  title: 'AI Engineer | Informatics Graduate',
  location: 'Yogyakarta, Indonesia',
  email: 'galangrakha1@gmail.com',
  linkedin: 'https://www.linkedin.com/in/galang-rakha',
  github: 'https://github.com/AutoReXz',
  cv: '/assets/cv/CV-Galang-Rakha-Ahnanta.pdf',
  description:
    'Portfolio of Galang Rakha Ahnanta, an AI Engineer and Informatics graduate working on LLM applications, retrieval-grounded AI systems, machine learning, and Python development.',
};

const sparePartsAssetPath = '/assets/projects/spareparts-ai';

export const sparePartsScreenshots = {
  overview: {
    src: `${sparePartsAssetPath}/chat-overview.png`,
    alt: 'Streamlit chat showing the HTR 855 hydraulic filter with its catalog code, demo price, and dated stock',
  },
  context: {
    src: `${sparePartsAssetPath}/contextual-conversation.png`,
    alt: 'Two-turn chat where a stock follow-up reuses the hydraulic filter from the previous question',
  },
  tickets: {
    src: `${sparePartsAssetPath}/order-ticket.png`,
    alt: 'Streamlit ticket table showing a two-unit order request and staff handoff awaiting review',
  },
  evaluation: {
    src: `${sparePartsAssetPath}/evaluation.png`,
    alt: 'Streamlit evaluation tab showing 83 of 83 offline scenarios passed and a table of fixture results',
  },
  routing: {
    src: `${sparePartsAssetPath}/routing-trace.png`,
    alt: 'Expanded trace showing offline intent selection and successful catalog retrieval by part name',
  },
};

export const projectCardImageOverrides: Record<
  string,
  { src: string; alt: string; width: number; height: number }
> = {
  'spareparts-ai': { ...sparePartsScreenshots.overview, width: 1440, height: 900 },
  'ta-guide-ai': {
    src: '/assets/projects/ta-guide-ai/n8n-workflow.png',
    alt: 'TA-Guide AI n8n WhatsApp workflow',
    width: 1863,
    height: 1033,
  },
  hoptima: {
    src: '/assets/projects/hoptima/home.png',
    alt: 'HOPTIMA home, AI-assisted search, and property detail application screens',
    width: 1448,
    height: 1086,
  },
  'bike-rental': {
    src: '/assets/projects/bike-rental/hourly-patterns.webp',
    alt: 'Dashboard chart comparing hourly bike rentals on working days and weekends or holidays',
    width: 1120,
    height: 700,
  },
};

export const sparePartsProject = {
  slug: 'spareparts-ai',
  title: 'SpareParts AI',
  subtitle: 'Retrieval-Grounded Customer Support Assistant for Equipment Spare Parts',
  type: 'Independent AI Engineering Project',
  status: 'Functional portfolio prototype',
  summary:
    'An Indonesian-language assistant for spare parts, maintenance, and order requests, built with lexical retrieval, structured LLM routing, and offline evaluation.',
  image: sparePartsScreenshots.overview.src,
  alt: sparePartsScreenshots.overview.alt,
  tags: ['Python', 'LLM Applications', 'BM25', 'Pydantic', 'Streamlit'],
  repositoryUrl: 'https://github.com/AutoReXz/Demo-RAG',
};

const bikeRentalRepository = 'https://github.com/AutoReXz/Analisis-data-dengan-python';

export const bikeRentalProject = {
  slug: 'bike-rental',
  title: 'Bike Rental Analysis Dashboard',
  subtitle: 'An interactive analysis of when people rented bikes in Washington, DC, and how those patterns varied by season and weather.',
  type: 'Data Analysis Coursework',
  status: 'Live dashboard',
  summary:
    'Analyzed Capital Bikeshare records with Python and built a dashboard for comparing rentals by hour, day type, season, and weather.',
  image: projectCardImageOverrides['bike-rental'].src,
  alt: projectCardImageOverrides['bike-rental'].alt,
  tags: ['Python', 'pandas', 'Plotly', 'Streamlit'],
  repositoryUrl: bikeRentalRepository,
  notebookUrl: `${bikeRentalRepository}/blob/main/Proyek_Analisis_Data.ipynb`,
  dashboardUrl: 'https://bike-sharing-dataset-galang-rakha.streamlit.app/',
  datasetUrl: 'https://archive.ics.uci.edu/dataset/275/bike+sharing+dataset',
  screenshot: {
    src: '/assets/projects/bike-rental/dashboard.webp',
    alt: 'Capital Bikeshare dashboard with year and season filters, four rental metrics, and an hourly comparison chart',
    width: 1184,
    height: 1247,
  },
};

export const projects = [
  {
    slug: 'ta-guide-ai',
    title: 'TA-Guide AI',
    subtitle: 'Document-Grounded Question Answering for Thesis Guides',
    type: 'Independent Personal Project',
    status: 'Functional Prototype',
    summary:
      'A thesis-guide assistant that combines semantic and BM25 search over a supplied PDF and returns Indonesian answers with page references.',
    image: projectCardImageOverrides['ta-guide-ai'].src,
    alt: projectCardImageOverrides['ta-guide-ai'].alt,
    tags: ['Python', 'FastAPI', 'RAG', 'ChromaDB', 'n8n'],
  },
  {
    slug: 'hoptima',
    title: 'HOPTIMA',
    subtitle: 'Machine Learning-Based Property Recommendation System',
    type: 'Bangkit Academy Capstone Project',
    status: '2024 · Team of 7',
    summary:
      'A Bangkit Academy capstone that recommends Yogyakarta properties based on location, budget, and housing preferences.',
    image: projectCardImageOverrides.hoptima.src,
    alt: projectCardImageOverrides.hoptima.alt,
    tags: ['Python', 'TensorFlow', 'Data preprocessing', 'Recommendation systems'],
  },
];

export const skills = [
  {
    title: 'AI & Generative AI',
    items: ['LLM Applications', 'Retrieval-Augmented Generation', 'Structured Outputs', 'BM25 Retrieval', 'Embeddings', 'Hybrid Retrieval', 'Conversational Context'],
  },
  {
    title: 'Machine Learning & Data',
    items: ['Machine Learning', 'TensorFlow', 'Data Preprocessing', 'Exploratory Data Analysis', 'Recommendation Systems', 'Model Evaluation', 'SQL'],
  },
  {
    title: 'Software Engineering & Integration',
    items: ['Python', 'FastAPI', 'REST APIs', 'Pydantic', 'Streamlit', 'pytest', 'Webhooks', 'n8n'],
  },
  {
    title: 'Development Tools & Infrastructure',
    items: ['Git', 'GitHub', 'Docker', 'ChromaDB', 'Gemini API', 'Ollama'],
  },
];

export const experience = [
  {
    period: '2024',
    organization: 'Bangkit Academy led by Google, Tokopedia, Gojek, & Traveloka',
    role: 'Machine Learning Cohort',
    detail:
      'Completed the Machine Learning cohort and contributed to data preparation, model development, and evaluation for HOPTIMA, a seven-member capstone.',
  },
  {
    period: 'Training',
    organization: 'Yayasan Sagasitas Indonesia',
    role: 'AI Program Participant',
    detail: 'Participated in AI training and completed practical coursework.',
  },
  {
    period: 'Aug 2022 – Jul 2026',
    organization: 'Universitas Pembangunan Nasional "Veteran" Yogyakarta',
    role: 'Bachelor’s Degree in Informatics',
    detail: 'Graduated in 2026 with a bachelor’s degree in Informatics.',
  },
];

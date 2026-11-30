export const site = {
  name: 'Galang Rakha Ahnanta',
  title: 'Informatics Graduate',
  location: 'Yogyakarta, Indonesia',
  email: 'galangrakha1@gmail.com',
  linkedin: 'https://www.linkedin.com/in/galang-rakha',
  github: 'https://github.com/AutoReXz',
  cv: '/assets/cv/CV-Galang-Rakha-Ahnanta.pdf',
  description:
    'Informatics graduate portfolio of Galang Rakha Ahnanta, with work in AI, data, machine learning, and software integration.',
};

export const projectCardImageOverrides: Record<
  string,
  { src: string; alt: string; width: number; height: number }
> = {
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
    subtitle: 'WhatsApp-Integrated Retrieval-Augmented Generation Assistant',
    type: 'Independent Personal Project',
    status: 'Functional Prototype',
    summary:
      'A document-grounded assistant that retrieves relevant passages from a thesis guidance PDF and provides Indonesian answers with page references.',
    image: '/assets/projects/ta-guide-ai/n8n-workflow.png',
    alt: 'TA-Guide AI n8n WhatsApp workflow',
    tags: ['Python', 'FastAPI', 'RAG', 'ChromaDB', 'n8n'],
  },
  {
    slug: 'hoptima',
    title: 'HOPTIMA',
    subtitle: 'Machine Learning-Based Property Recommendation System',
    type: 'Bangkit Academy Capstone Project',
    status: '2024 · Team of 7',
    summary:
      'A property recommendation application for Yogyakarta that uses preferences and property attributes to surface relevant property options.',
    image: projectCardImageOverrides.hoptima.src,
    alt: projectCardImageOverrides.hoptima.alt,
    tags: ['Python', 'TensorFlow', 'Data preprocessing', 'Recommendation systems'],
  },
];

export const skills = [
  {
    title: 'Programming & Data',
    items: ['Python', 'SQL', 'Data preprocessing', 'Data analysis'],
  },
  {
    title: 'AI & Machine Learning',
    items: ['TensorFlow', 'Machine Learning', 'Retrieval-Augmented Generation', 'Embeddings', 'Hybrid retrieval', 'LangChain'],
  },
  {
    title: 'Backend & Integration',
    items: ['FastAPI', 'REST APIs', 'Webhooks', 'n8n', 'WhatsApp Cloud API'],
  },
  {
    title: 'Tools & Infrastructure',
    items: ['Git', 'GitHub', 'Docker', 'ChromaDB', 'Streamlit', 'Caddy', 'Cloudflare Tunnel'],
  },
];

export const experience = [
  {
    period: '2024',
    organization: 'Bangkit Academy led by Google, Tokopedia, Gojek, & Traveloka',
    role: 'Machine Learning Cohort',
    detail:
      'Completed machine learning training and worked on the HOPTIMA capstone project as part of a seven-member cross-functional team.',
  },
  {
    period: 'Training',
    organization: 'Yayasan Sagasitas Indonesia',
    role: 'AI Program Participant',
    detail: 'Participated in AI-focused training and practical coursework.',
  },
  {
    period: 'Aug 2022 – Jul 2026',
    organization: 'Universitas Pembangunan Nasional "Veteran" Yogyakarta',
    role: 'Bachelor’s Degree in Informatics',
    detail: 'Undergraduate study in Informatics with interests in AI, data, software development, and system integration.',
  },
];

export type TechnologyColor =
  | 'pink'
  | 'orange'
  | 'purple'
  | 'green';

export interface TechnologyStage {
  id: string;
  title: string;
  color: TechnologyColor;
  technologies: string[];
}

export interface TechnologyLayer {
  id: string;
  title: string;
  technologies: string[];
}

export const technologyStages: TechnologyStage[] = [
  {
    id: 'extract',
    title: 'Extract',
    color: 'orange',
    technologies: [
      'SAP HANA',
      'REST APIs',
      'CSV / Excel'
    ]
  },
  {
    id: 'process',
    title: 'Process',
    color: 'purple',
    technologies: [
      'Python',
      'Pandas',
      'NumPy',
      'ETL'
    ]
  },
  {
    id: 'store',
    title: 'Store',
    color: 'green',
    technologies: [
      'PostgreSQL',
      'BigQuery',
      'Cloud Storage',
      'SQL'
    ]
  },
  {
    id: 'serve',
    title: 'Serve',
    color: 'purple',
    technologies: [
      'FastAPI',
      'Flask',
      'Django',
      'LangGraph',
      'LangChain',
      'LlamaIndex',
      'OpenAI SDK',
      'RAG'
    ]
  },
  {
    id: 'present',
    title: 'Present',
    color: 'pink',
    technologies: [
      'Astro',
      'Streamlit',
      'HTML',
      'CSS',
      'JavaScript',
      'TypeScript'
    ]
  }
];

export const infrastructure: TechnologyLayer = {
  id: 'infrastructure',
  title: 'Cloud & Infrastructure',
  technologies: [
    'Google Cloud Platform',
    'Cloud Run',
    'Cloud SQL',
    'Cloud Tasks',
    'Docker',
    'Linux'
  ]
};

export const developmentTools: TechnologyLayer = {
  id: 'development-tools',
  title: 'Development & Quality',
  technologies: [
    'Git',
    'GitHub',
    'VS Code',
    'Pytest',
    'SQLAlchemy'
  ]
};

export const aiAssistants: TechnologyLayer = {
  id: 'ai-assistants',
  title: 'AI-Assisted Development',
  technologies: [
    'ChatGPT',
    'Claude',
    'Devin'
  ]
};
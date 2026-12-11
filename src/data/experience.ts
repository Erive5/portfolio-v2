export interface Experience {
  id: string;
  company: string;
  role: string;
  team?: string;
  startDate: string;
  endDate?: string;
  description: string;
  responsibilities: string[];
  technologies: string[];
}

export const experiences: Experience[] = [
  {
    id: 'seidor-backend',
    company: 'SEIDOR Chile',
    role: 'Backend Developer',
    team: 'Applied AI',
    startDate: '2025-04',
    endDate: '2026-10',
    description:
      'Desarrollo backend, integración de sistemas, automatización de procesos y soluciones de inteligencia artificial aplicada.',
    responsibilities: [
      'Desarrollo y mantenimiento de microservicios con Python, FastAPI y Flask.',
      'Despliegue y mantenimiento de servicios en Google Cloud Run.',
      'Automatización de pipelines de datos desde SAP HANA hacia Google Cloud Storage y BigQuery.',
      'Desarrollo y mantenimiento de agentes de inteligencia artificial con LangGraph.',
      'Diagnóstico de incidencias en servicios backend e integraciones.',
      'Gestión de permisos y roles en bases de datos PostgreSQL.'
    ],
    technologies: [
      'Python',
      'FastAPI',
      'Flask',
      'GCP',
      'BigQuery',
      'PostgreSQL',
      'LangGraph',
      'Docker',
      'Linux',
      'Git'
    ]
  },
  {
    id: 'seidor-customer-success',
    company: 'SEIDOR Chile',
    role: 'Customer Success Executive',
    startDate: '2024-11',
    endDate: '2025-03',
    description:
      'Monitoreo operativo de plataformas e integraciones tecnológicas.',
    responsibilities: [
      'Monitoreo de flujos de integración y plataformas CRM.',
      'Identificación y seguimiento de incidencias.',
      'Elaboración de reportes operativos.'
    ],
    technologies: []
  }
];
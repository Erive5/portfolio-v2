export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  accent: 'blue' | 'green' | 'pink' | 'orange' | 'purple';
}

export const services: Service[] = [
  {
    id: 'automation',
    title: '¿Dedicas horas a tareas repetitivas?',
    description:
      'Automatización de tareas manuales y procesos administrativos mediante scripts en Python.',
    icon: 'repeat',
    accent: 'blue'
  },
  {
    id: 'data-processing',
    title: '¿Trabajas con demasiadas planillas?',
    description:
      'Limpieza, validación, transformación y consolidación de datos en archivos Excel y CSV.',
    icon: 'spreadsheet',
    accent: 'green'
  },
  {
    id: 'report-generation',
    title: '¿Generas los mismos informes cada semana?',
    description:
      'Generación automática de reportes y documentos a partir de tus datos.',
    icon: 'file-text',
    accent: 'orange'
  },
  {
    id: 'api-integration',
    title: '¿Necesitas conectar distintos sistemas?',
    description:
      'Desarrollo de APIs e integración de aplicaciones y servicios externos.',
    icon: 'network',
    accent: 'pink'
  },
  {
    id: 'data-pipelines',
    title: '¿Tienes información dispersa?',
    description:
      'Extracción, procesamiento y almacenamiento de datos mediante pipelines automatizados.',
    icon: 'database',
    accent: 'purple'
  },
  {
    id: 'applied-ai',
    title: '¿Quieres incorporar IA a algún proceso?',
    description:
      'Integración de modelos de lenguaje y desarrollo de soluciones de IA adaptadas a necesidades específicas.',
    icon: 'brain-circuit',
    accent: 'blue'
  }
];
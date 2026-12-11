export interface Project {
    id: string;
    title: string;
    category: string;
    description: string;
    technologies: string[];
    status: 'completed' | 'in-progress' | 'planned';
    featured: boolean;
    image?: string;
    repositoryUrl?: string;
    demoUrl?: string;
    caseStudyUrl?: string;
}


export const projects: Project[] = [
    {
        id: 'pygrade-report',
        title: 'PyGrade Report',
        category: 'Automatización',
        description:
            'Generación automática de informes académicos en PDF a partir de archivos CSV, con validación de datos, cálculo de promedios y estados académicos.',
        technologies: ['Python', 'Pytest', 'CSV', 'PDF'],
        status: 'completed',
        featured: true,
        demoUrl: 'https://youtu.be/OS-5QaNsFds'
    },
    {
        id: 'ticket-system',
        title: 'Sistema de tickets',
        category: 'Full Stack',
        description:
            'Aplicación web para la gestión, derivación y seguimiento de solicitudes, con autenticación y control de acceso por roles.',
        technologies: ['Python', 'PostgreSQL', 'Neon'],
        status: 'in-progress',
        featured: true
    },
    {
        id: 'document-automation',
        title: 'Document Automation',
        category: 'Automatización',
        description:
            'Aplicación configurable para transformar datos estructurados en documentos y reportes, reduciendo el trabajo manual.',
        technologies: ['Python'],
        status: 'planned',
        featured: false
    }
];
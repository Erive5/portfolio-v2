import type { ImageMetadata } from 'astro';
import harvardCS50P from '../assets/certificates/harvard-cs50p.webp';
import ibmRag from '../assets/certificates/ibm-rag-get-started.webp';
import ibmGenerativeAI from '../assets/certificates/ibm-generative-ai-get-started.webp';
import hackerRank from '../assets/certificates/hackerrank-software-engineer.webp';
import googleCloud from '../assets/certificates/google-cloud-fundamentals.webp';
import inacapDatabase from '../assets/certificates/inacap-bases-de-datos.webp';
import inacapAgile from '../assets/certificates/inacap-diseno-agil.webp';
import inacapFullStack from '../assets/certificates/inacap-full-stack.webp';
import cambridge from '../assets/certificates/cambridge-c1-advanced.webp';


export interface Certification {
    id: string;
    title: string;
    issuer: string;
    issueDate?: string;
    expirationDate?: string;
    category: string;
    image: ImageMetadata;
    credentialUrl?: string;
    skills: string[];
    featured: boolean;
}

export const certifications: Certification[] = [
    {
        id: 'harvard-cs50p',
        title: "CS50's Introduction to Programming with Python",
        issuer: 'Harvard University',
        issueDate: '2026-12',
        category: 'Programación',
        image: harvardCS50P,
        credentialUrl:
            'https://cs50.harvard.edu/certificates/f4bd1726-ac72-40e7-bf0e-3bdb1480a02e',
        skills: ['Python', 'Pytest', 'OOP'],
        featured: true
    },
    {
        id: 'ibm-rag',
        title: 'Build RAG Applications: Get Started',
        issuer: 'IBM · Coursera',
        issueDate: '2026-12-10',
        category: 'Inteligencia artificial',
        image: ibmRag,
        credentialUrl:
            'https://coursera.org/verify/YI9OIO27UC7R',
        skills: ['RAG', 'LangChain', 'LlamaIndex'],
        featured: true
    },
    {
        id: 'ibm-generative-ai',
        title: 'Develop Generative AI Applications: Get Started',
        issuer: 'IBM · Coursera',
        issueDate: '2026-12-08',
        category: 'Inteligencia artificial',
        image: ibmGenerativeAI,
        credentialUrl:
            'https://coursera.org/verify/Q5OHMH4AA07V',
        skills: ['Generative AI', 'LLM', 'Python'],
        featured: true
    },
    {
        id: 'hackerrank-software-engineer',
        title: 'Software Engineer',
        issuer: 'HackerRank',
        issueDate: '2026-06-24',
        category: 'Programación',
        image: hackerRank,
        skills: ['Software Engineering'],
        featured: true
    },
    {
        id: 'google-cloud-fundamentals',
        title: 'Google Cloud Fundamentals: Core Infrastructure',
        issuer: 'Google Cloud',
        issueDate: '2025',
        category: 'Cloud Computing',
        image: googleCloud,
        skills: ['GCP', 'Cloud Computing'],
        featured: true
    },
    {
        id: 'inacap-database',
        title: 'Diseño y gestión de base de datos',
        issuer: 'CFT INACAP',
        issueDate: '2024-09-30',
        category: 'Bases de datos',
        image: inacapDatabase,
        skills: ['SQL', 'Database Design'],
        featured: false
    },
    {
        id: 'inacap-agile',
        title: 'Diseño ágil de sistemas',
        issuer: 'CFT INACAP',
        issueDate: '2024-09-30',
        category: 'Programación',
        image: inacapAgile,
        skills: ['Agile', 'Software Design'],
        featured: false
    },
    {
        id: 'inacap-full-stack',
        title: 'Desarrollador Full Stack',
        issuer: 'CFT INACAP',
        issueDate: '2024-09-30',
        category: 'Programación',
        image: inacapFullStack,
        skills: ['Full Stack Development'],
        featured: false
    },
    {
        id: 'cambridge-c1',
        title: 'Cambridge English: Advanced (C1)',
        issuer: 'Cambridge Assessment English',
        issueDate: '2019-07',
        category: 'Idiomas',
        image: cambridge,
        skills: ['English C1'],
        featured: true
    }
];
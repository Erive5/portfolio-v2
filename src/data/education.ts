export interface Education {
  id: string;
  institution: string;
  degree: string;
  startYear: number;
  endYear: number;
  distinction?: string;
  languageCertification?: string;
}

export const education: Education[] = [
  {
    id: 'inacap',
    institution: 'CFT INACAP',
    degree: 'Técnico de Nivel Superior Analista Programador',
    startYear: 2022,
    endYear: 2024
  },
  {
    id: 'unab',
    institution: 'Universidad Andrés Bello',
    degree: 'Profesora de Inglés para la Enseñanza Básica y Media',
    startYear: 2013,
    endYear: 2020,
    distinction: 'Cum Laude',
    languageCertification: 'Cambridge English · C1 (Advanced)'
  }
];
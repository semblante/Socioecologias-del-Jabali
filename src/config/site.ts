export const siteConfig = {
  // ponytail: nombre provisional alineado al sello del manual; Tironi confirma o corrige.
  name: 'Socioecologías del jabalí',
  nameShort: {
    es: 'Socioecologías del jabalí',
    en: 'Wild Boar Socioecologies',
  },
  tagline: {
    es: 'Andes del sur',
    en: 'Southern Andes',
  },
  namePlain: 'socioecologias del jabali',
  url: 'https://ecologiasdeljabali.cl',
  projectTitle:
    'Wild boar socioecologies: invasive species as contact zones in the Peweñantu, Southern Chile',
  fondecyt: 'Fondecyt Regular 1260739',
  fondecytYear: '2026',
  sections: {
    proyecto: true,
    territorio: true,
    equipo: true,
    bitacora: true,
    archivo: true,
    publicaciones: true,
    productos: true,
    contacto: true,
  },
  institutions: [
    {
      name: 'Instituto para el Desarrollo Sustentable, Pontificia Universidad Católica de Chile',
      url: 'https://desarrollosustentable.uc.cl/',
    },
    { name: 'Asociación Indígena Winkulmapu', url: 'https://www.instagram.com/winkulmapu/' },
    {
      name: 'Instituto de Sociología, Pontificia Universidad Católica de Chile',
      url: 'https://sociologia.uc.cl/',
    },
    {
      name: 'Centro UC de Desarrollo Local, Campus Villarrica, Pontificia Universidad Católica de Chile',
      url: 'https://centrodesarrollolocal.uc.cl',
    },
  ],
  contact: {
    email: 'manuel.tironi@uc.cl',
  },
} as const;

export type Locale = 'es' | 'en';

export const defaultLocale: Locale = 'es';
export const locales: Locale[] = ['es', 'en'];

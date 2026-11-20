// Fonte: cv_base.json (variantes mobile e web). Kotlin, SQL e Git ficam com o nível indicado no CV.
export const skills = [
  {
    id: 'frontend',
    pt: 'Front-end',
    en: 'Front-end',
    items: [
      { name: 'React' },
      { name: 'Vite' },
      { name: 'TypeScript' },
      { name: 'Tailwind CSS' },
      { name: 'HeroUI' },
      { name: 'shadcn/ui' },
      { name: 'HTML' },
    ],
  },
  {
    id: 'backend',
    pt: 'Back-end',
    en: 'Back-end',
    items: [
      { name: 'Node.js' },
      { name: 'Express' },
      { name: { pt: 'APIs REST', en: 'REST APIs' } },
      { name: { pt: 'Autenticação JWT', en: 'JWT authentication' } },
    ],
  },
  {
    id: 'mobile',
    pt: 'Mobile',
    en: 'Mobile',
    items: [
      { name: 'Flutter (Dart)' },
      { name: 'Kotlin (Android)', level: { pt: 'académico', en: 'academic' } },
      { name: { pt: 'Arquitetura de apps', en: 'App architecture' } },
      { name: { pt: 'Gestão de estado', en: 'State management' } },
    ],
  },
  {
    id: 'data',
    pt: 'Dados',
    en: 'Data',
    items: [
      { name: 'PostgreSQL' },
      { name: 'SQL', level: { pt: 'básico', en: 'basic' } },
      { name: 'Firebase Realtime Database' },
    ],
  },
  {
    id: 'ai-cloud',
    pt: 'IA e Cloud',
    en: 'AI & Cloud',
    items: [
      { name: { pt: 'Integração RAG (Grok API / xAI)', en: 'RAG integration (Grok API / xAI)' } },
      { name: 'Cloudflare' },
      { name: 'Oracle Cloud' },
      { name: 'Resend' },
    ],
  },
  {
    id: 'tools',
    pt: 'Ferramentas',
    en: 'Tools',
    items: [
      { name: 'Git', level: { pt: 'básico', en: 'basic' } },
      { name: 'Playwright' },
      { name: 'Figma' },
    ],
  },
];

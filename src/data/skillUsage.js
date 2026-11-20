// Onde cada competência (nome em skills.js, versão PT) foi usada.
// Ids: os de projects.js, mais 'internship' (estágio na 360), 'portfolio' (este site) e 'ctesp' (projetos académicos do curso).
// Só ligações verdadeiras, tiradas de cv_base.json, perfil.md, projects.js e do código deste site.
export const skillUsage = {
  React: ['petcare', 'internship', 'portfolio'],
  Vite: ['petcare', 'internship', 'portfolio'],
  TypeScript: ['petcare'],
  'Tailwind CSS': ['petcare', 'internship', 'portfolio'],
  HeroUI: ['internship', 'portfolio'],
  'shadcn/ui': ['petcare'],
  HTML: ['petcare', 'internship', 'portfolio'],
  'Node.js': ['eventos', 'aluguer', 'internship'],
  Express: ['eventos', 'internship'],
  'APIs REST': ['eventos', 'aluguer', 'internship'],
  'Autenticação JWT': ['internship'],
  'Flutter (Dart)': ['eventos', 'aluguer'],
  'Kotlin (Android)': ['ctesp'],
  'Arquitetura de apps': ['eventos', 'aluguer'],
  'Gestão de estado': ['aluguer'],
  PostgreSQL: ['internship'],
  SQL: ['eventos'],
  'Firebase Realtime Database': ['petcare'],
  'Integração RAG (Grok API / xAI)': ['internship'],
  Cloudflare: ['internship'],
  'Oracle Cloud': ['internship'],
  Resend: ['internship'],
  Git: ['eventos', 'loja-animais-3d', 'portfolio'],
  Playwright: ['internship'],
  Figma: ['petcare'],
};

// Nomes das entradas que não são projetos de projects.js.
export const extraUsageNames = {
  internship: { pt: 'Estágio na 360 Comunicação Integrada', en: 'Internship at 360 Comunicação Integrada' },
  portfolio: { pt: 'Este portfólio', en: 'This portfolio' },
  ctesp: { pt: 'Projetos académicos do CTeSP', en: 'CTeSP academic projects' },
};

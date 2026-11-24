// Onde cada competência (nome em skills.js, versão PT) foi usada.
// Ids: os de projects.js, mais '360-knowledge' (estágio na 360), 'portfolio' (este site) e 'ctesp' (projetos académicos do curso).
// Só ligações verdadeiras, tiradas de cv_base.json, perfil.md, projects.js e do código deste site.
export const skillUsage = {
  React: ['petcare', '360-knowledge', 'portfolio'],
  Vite: ['petcare', '360-knowledge', 'portfolio'],
  TypeScript: ['petcare'],
  'Tailwind CSS': ['petcare', '360-knowledge', 'portfolio'],
  HeroUI: ['360-knowledge', 'portfolio'],
  'shadcn/ui': ['petcare'],
  HTML: ['petcare', '360-knowledge', 'portfolio'],
  'Node.js': ['eventos', 'aluguer', '360-knowledge'],
  Express: ['eventos', '360-knowledge'],
  'APIs REST': ['eventos', 'aluguer', '360-knowledge'],
  'Autenticação JWT': ['360-knowledge'],
  'Flutter (Dart)': ['eventos', 'aluguer'],
  'Kotlin (Android)': ['ctesp'],
  'Arquitetura de apps': ['eventos', 'aluguer'],
  'Gestão de estado': ['aluguer'],
  PostgreSQL: ['360-knowledge'],
  SQL: ['eventos'],
  'Firebase Realtime Database': ['petcare'],
  'Integração RAG (Grok API / xAI)': ['360-knowledge'],
  Cloudflare: ['360-knowledge'],
  'Oracle Cloud': ['360-knowledge'],
  Resend: ['360-knowledge'],
  Git: ['eventos', 'loja-animais-3d', 'portfolio'],
  Playwright: ['360-knowledge'],
  Figma: ['petcare'],
};

// Nomes das entradas que não são projetos de projects.js.
export const extraUsageNames = {
  portfolio: { pt: 'Este portfólio', en: 'This portfolio' },
  ctesp: { pt: 'Projetos académicos do CTeSP', en: 'CTeSP academic projects' },
};

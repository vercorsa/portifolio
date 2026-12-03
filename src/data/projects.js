// Fonte: cv_base.json, perfil.md e o código dos repositórios públicos no GitHub
// (Projeto.2Sem e Processing-Neo4j-AnimalGallery). Não acrescentar nada que não esteja lá.
// image: caminho opcional para uma captura em public/, ex.: '/projetos/eventos.png'.
// details: lista opcional com o "sobre" mais detalhado (aparece em "Ver detalhes").
// Sem links de repositório: quem quiser o código pede-o por email (botão em cada cartão).
// video: { pt, en } opcional — vídeo de apresentação na língua do site.
// url: opcional — link para o site publicado (botão "Ver site").
export const projects = [
  {
    // Estágio na 360: sem link, sem estado do produto e sem pormenores internos (regras 18 e 20 do perfil.md).
    // O vídeo de apresentação foi fornecido pelo João (PT e EN).
    id: '360-knowledge',
    tech: ['React', 'Vite', 'HeroUI', 'Tailwind CSS', 'Node.js', 'Express', 'PostgreSQL', 'JWT', 'RAG (xAI)', 'Playwright'],
    image: null,
    video: { pt: '/videos/360-knowledge-pt.mp4', en: '/videos/360-knowledge-en.mp4' },
    pt: {
      name: '360 Knowledge Assistant',
      context: 'Estágio na 360 Comunicação Integrada',
      description: 'Assistente de conhecimento com IA que responde com base nos documentos da empresa, desenvolvido durante o estágio curricular na 360 Comunicação Integrada.',
    },
    en: {
      name: '360 Knowledge Assistant',
      context: 'Internship at 360 Comunicação Integrada',
      description: 'AI knowledge assistant that answers from the company’s own documents, built during my curricular internship at 360 Comunicação Integrada.',
    },
  },
  {
    // É o mesmo projeto que o "Projeto do 2.º semestre" (confirmado no README do repositório).
    id: 'eventos',
    tech: ['Flutter', 'Dart', 'Node.js', 'Express', 'SQL Server (Azure)', 'API REST'],
    // TODO: captura de ecrã.
    image: null,
    pt: {
      name: 'Sistema de Gestão de Eventos',
      context: 'Projeto do 2.º semestre do CTeSP',
      description: 'App Flutter para ver, criar e editar eventos, ligada a uma API REST própria em Node.js com base de dados SQL Server.',
      details: [
        'Cada evento tem sala, um ou mais oradores, categorias e recursos; os utilizadores podem inscrever-se, ter bilhete, avaliar e comentar.',
        'API REST em Node.js com Express, organizada em controllers e models, com operações CRUD para 16 entidades (utilizadores, eventos, salas, oradores, inscrições, bilhetes, notificações…).',
        'Base de dados SQL Server no Azure, com 17 tabelas, acedida pelo driver mssql; login com verificação da palavra-passe através de bcrypt.',
        'App Flutter com splash screen e tutorial inicial, login e registo, lista de eventos e formulário de criação (data, local, tipo gratuito ou pago, oradores), a consumir a API com o pacote http.',
      ],
    },
    en: {
      name: 'Event Management System',
      context: 'CTeSP 2nd semester project',
      description: 'Flutter app to browse, create and edit events, backed by my own Node.js REST API and a SQL Server database.',
      details: [
        'Each event has a room, one or more speakers, categories and resources; users can register, get a ticket, rate and comment.',
        'Node.js REST API with Express, organised in controllers and models, with CRUD operations for 16 entities (users, events, rooms, speakers, registrations, tickets, notifications…).',
        'SQL Server database on Azure with 17 tables, accessed through the mssql driver; login with password checking through bcrypt.',
        'Flutter app with a splash screen and onboarding tutorial, login and sign-up, an event list and an event creation form (date, place, free or paid, speakers), consuming the API with the http package.',
      ],
    },
  },
  {
    id: 'aluguer',
    tech: ['Flutter', 'Node.js', 'API REST'],
    // TODO: captura de ecrã. Detalhes só quando houver código para consultar.
    image: null,
    pt: {
      name: 'Gestão de Aluguer de Automóveis',
      description: 'Listagem de veículos, disponibilidade e alugueres, com integração REST e gestão de estado.',
    },
    en: {
      name: 'Car Rental Management System',
      description: 'Vehicle listing, availability and rentals, with REST integration and state management.',
    },
  },
  {
    id: 'petcare',
    tech: ['React', 'TypeScript', 'Firebase', 'Vite', 'Tailwind CSS', 'shadcn/ui', 'Figma'],
    // TODO: captura de ecrã. Detalhes só quando houver código para consultar.
    image: null,
    // Site de demonstração na Cloudflare Pages (o próprio site avisa que não é um serviço real).
    url: 'https://petcare-4q1.pages.dev',
    // Vídeo de apresentação (720p, sem som). TODO: versão em inglês (`en`) quando o João a enviar;
    // até lá, o site em inglês mostra a versão portuguesa.
    video: { pt: '/videos/petcare-pt.mp4' },
    pt: {
      name: 'PetCare — adoção de animais',
      status: 'Em desenvolvimento',
      description: 'Listagem e páginas de detalhe de animais para adoção, a partir de um design profissional em Figma.',
    },
    en: {
      name: 'PetCare — animal adoption',
      status: 'In development',
      description: 'Adoption listings and animal detail pages, built from a professional Figma design.',
    },
  },
  {
    id: 'loja-animais-3d',
    tech: ['Processing (P3D)', 'Java', 'Neo4j', 'Cypher'],
    // TODO: captura de ecrã.
    image: null,
    pt: {
      name: 'Loja de Animais 3D',
      context: 'Projeto académico',
      description: 'Loja de animais virtual em 3D, feita em Processing, com os animais carregados de uma base de dados Neo4j.',
      details: [
        'Ambiente 3D navegável na primeira pessoa: W/A/S/D para andar, rato para olhar, Shift para correr e colisão com as paredes.',
        'Os animais vêm do Neo4j por HTTP (consultas Cypher com respostas em JSON) e aparecem em quadros com imagem e legenda, incluindo uma parede central de destaque.',
        'Filtros pelo teclado (espécie, sexo, cor, pelagem, raça, com dono ou para adoção) e um painel com a informação do animal em foco.',
      ],
    },
    en: {
      name: '3D Pet Shop',
      context: 'Academic project',
      description: 'Virtual 3D pet shop built in Processing, with the animals loaded from a Neo4j database.',
      details: [
        'First-person 3D environment: W/A/S/D to move, mouse to look around, Shift to run and collision with the walls.',
        'Animals come from Neo4j over HTTP (Cypher queries with JSON responses) and are shown in frames with a picture and caption, including a central feature wall.',
        'Keyboard filters (species, sex, colour, coat, breed, owned or up for adoption) and a panel with the details of the animal in focus.',
      ],
    },
  },
];

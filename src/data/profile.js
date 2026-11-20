// Fonte: cv_base.json e perfil.md (secção "Quem sou"). Não acrescentar nada que não esteja lá.
export const profile = {
  name: 'João Ferreira',
  location: 'Braga, Portugal',
  email: 'jgvercosa1547@gmail.com',
  linkedin: 'https://www.linkedin.com/in/joao-vercosa-dev',
  linkedinLabel: 'linkedin.com/in/joao-vercosa-dev',
  github: 'https://github.com/vercorsa',
  githubLabel: 'github.com/vercorsa',
  // Retrato do "Sobre mim" (foto enviada pelo João a 20/11, recortada em 4:5, 900×1125).
  portrait: '/joao-retrato.jpg',
  pt: {
    title: 'Programador Júnior · Mobile & Full-Stack',
    // As partes com highlight: true aparecem a vermelho no Hero.
    tagline: [
      { text: 'Desenvolvo apps mobile com ' },
      { text: 'Flutter e Kotlin', highlight: true },
      { text: ' e aplicações web full-stack com ' },
      { text: 'React e Node.js', highlight: true },
      { text: '.' },
    ],
    // "Sobre mim" do site (não é o texto do LinkedIn). Fonte: cv_base.json + perfil.md.
    // Regras: estágio da 360 no passado e em 1–2 frases, sem estado do projeto; mobile = Flutter e Kotlin.
    about: [
      { title: 'Quem sou', text: 'Sou o João, programador júnior em Braga. Gosto de construir as duas pontas de um produto: a app que as pessoas usam e a API que a alimenta. É por isso que me divido entre o mobile, com Flutter e Kotlin, e a web full-stack, com React e Node.js.' },
      { title: 'Formação', text: 'Estou a concluir o CTeSP em Desenvolvimento de Aplicações Móveis na UPCA (antigo IPCA), um curso muito prático, com Flutter, Kotlin (Android), tecnologias web e integração de APIs REST. Foi aí que desenvolvi apps como o Sistema de Gestão de Eventos e a Gestão de Aluguer de Automóveis, sempre ligadas a APIs REST próprias em Node.js, com a base de dados e a autenticação do meu lado.' },
      { title: 'Estágio', text: 'Num estágio curricular na 360 Comunicação Integrada trabalhei com React, Node.js e PostgreSQL, incluindo um chat com RAG sobre uma API de IA (xAI), APIs REST com autenticação JWT e testes automáticos com Playwright.' },
      { title: 'Para além do código', text: 'Antes da programação fiz o curso profissional de Multimédia no Colégio ALFACOOP, de onde trouxe o olho para o design: ainda hoje gosto de pegar num design do Figma e transformá-lo numa interface a sério, como no PetCare. Neste momento estou também a fazer o curso de Data Analyst no CESAE Digital, para aprofundar a parte dos dados.' },
      { title: 'O que procuro', text: 'Falo português (nativo) e inglês (C1). Procuro a primeira função em mobile (Flutter e Kotlin) ou em web full-stack (React e Node.js), em Braga, no Porto ou em remoto.' },
    ],
  },
  en: {
    title: 'Junior Developer · Mobile & Full-Stack',
    tagline: [
      { text: 'I build mobile apps with ' },
      { text: 'Flutter and Kotlin', highlight: true },
      { text: ' and full-stack web applications with ' },
      { text: 'React and Node.js', highlight: true },
      { text: '.' },
    ],
    about: [
      { title: 'Who I am', text: 'I’m João, a junior developer based in Braga. I like building both ends of a product: the app people use and the API behind it. That’s why I split my time between mobile, with Flutter and Kotlin, and full-stack web, with React and Node.js.' },
      { title: 'Education', text: 'I’m finishing a CTeSP in Mobile Application Development at UPCA (formerly IPCA), a very hands-on programme covering Flutter, Kotlin (Android), web technologies and REST API integration. There I built apps such as the Event Management System and the Car Rental Management System, always backed by my own Node.js REST APIs, with the database and authentication on my side.' },
      { title: 'Internship', text: 'During a curricular internship at 360 Comunicação Integrada I worked with React, Node.js and PostgreSQL, including a RAG chat on top of an AI API (xAI), REST APIs with JWT authentication and automated tests with Playwright.' },
      { title: 'Beyond code', text: 'Before programming I took a vocational course in Multimedia at Colégio ALFACOOP, which gave me an eye for design: I still enjoy taking a Figma design and turning it into a real interface, as in PetCare. I’m also attending the Data Analyst programme at CESAE Digital to go deeper into data.' },
      { title: 'What I’m looking for', text: 'I speak Portuguese (native) and English (C1). I’m looking for my first role in mobile (Flutter and Kotlin) or full-stack web (React and Node.js), in Braga, Porto or remote.' },
    ],
  },
};

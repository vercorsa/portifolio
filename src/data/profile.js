// Fonte: cv_base.json e perfil.md (secção "Quem sou"). Não acrescentar nada que não esteja lá.
export const profile = {
  name: 'João Ferreira',
  location: 'Braga, Portugal',
  email: 'jgvercosa1547@gmail.com',
  linkedin: 'https://www.linkedin.com/in/joao-vercosa-dev',
  linkedinLabel: 'linkedin.com/in/joao-vercosa-dev',
  github: 'https://github.com/vercorsa',
  githubLabel: 'github.com/vercorsa',
  // Recorte da foto do LinkedIn (150 px, só o rosto).
  // TODO: trocar por um retrato próprio com mais resolução (≥ 300 px) quando houver.
  photo: '/joao.jpg',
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
    about: [
      'Sou programador júnior em Braga e procuro a primeira função em mobile (Flutter e Kotlin) ou em web full-stack (React e Node.js), em Braga, no Porto ou em remoto.',
      'Tenho formação em Desenvolvimento de Aplicações Móveis (CTeSP na UPCA, antigo IPCA), com forte componente prática: desenvolvi várias apps Flutter ligadas a APIs REST próprias em Node.js. Num estágio curricular na 360 Comunicação Integrada, trabalhei com React, Node.js e PostgreSQL.',
      'Antes da programação fiz o curso profissional de Multimédia no Colégio ALFACOOP, onde ganhei bases de design e audiovisuais. Estou a frequentar o curso de Data Analyst no CESAE Digital. Falo português (nativo) e inglês (C1).',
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
      'I am a junior developer based in Braga, looking for my first role in mobile (Flutter and Kotlin) or full-stack web (React and Node.js), in Braga, Porto or remote.',
      'I studied Mobile Application Development (CTeSP at UPCA, formerly IPCA), with a strong hands-on focus: I built several Flutter apps backed by my own Node.js REST APIs. During a curricular internship at 360 Comunicação Integrada, I worked with React, Node.js and PostgreSQL.',
      'Before programming, I took a vocational course in Multimedia at Colégio ALFACOOP, where I picked up design and audiovisual skills. I am currently attending the Data Analyst programme at CESAE Digital. I speak Portuguese (native) and English (C1).',
    ],
  },
};

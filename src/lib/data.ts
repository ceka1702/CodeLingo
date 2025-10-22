
export const languages = [
  {
    id: 'python',
    name: 'Python',
    description: 'Domine a linguagem da ciência de dados e desenvolvimento web.',
    icon: 'python',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    description: 'Construa sites interativos e aplicações web poderosas.',
    icon: 'javascript',
  },
  {
    id: 'csharp',
    name: 'C#',
    description:
      'Desenvolva jogos e aplicações corporativas com esta linguagem versátil.',
    icon: 'csharp',
  },
];

export const lessons = [
  {
    id: 1,
    language: 'python',
    title: 'Básico de Python',
    challenges: ['1', '2'],
    completed: true,
  },
  {
    id: 2,
    language: 'python',
    title: 'Fluxo de Controle',
    challenges: ['3'],
    completed: false,
  },
  {
    id: 3,
    language: 'javascript',
    title: 'Fundamentos de JavaScript',
    challenges: ['4'],
    completed: false,
  },
];

export const challenges = [
  {
    id: '1',
    lessonId: 1,
    language: 'python',
    title: 'Olá, Mundo!',
    description:
      "O clássico primeiro passo. Imprima a string 'Olá, Mundo!' no console.",
    starterCode: "print('Olá, ...')",
  },
  {
    id: '2',
    lessonId: 1,
    language: 'python',
    title: 'Variáveis',
    description:
      "Crie uma variável chamada 'mensagem' e atribua a ela o valor 'Python é divertido'. Depois, imprima a variável.",
    starterCode: "mensagem = ...\nprint(mensagem)",
  },
  {
    id: '3',
    lessonId: 2,
    language: 'python',
    title: 'Estruturas If-Else',
    description:
      'Dada uma variável `x = 10`, escreva uma estrutura if-else para imprimir "Maior que 5" se x for maior que 5, e "Menor ou igual a 5" caso contrário.',
    starterCode: 'x = 10\n# Seu código aqui',
  },
  {
    id: '4',
    lessonId: 3,
    language: 'javascript',
    title: 'Variáveis com const',
    description:
      'Declare uma variável constante `saudacao` e atribua a ela o valor `"Olá do JavaScript!"`. Em seguida, exiba-a no console.',
    starterCode: 'const saudacao = ...\nconsole.log(saudacao);',
  },
];

export const userProgress = {
  name: 'Alex',
  xp: 1250,
  level: 8,
  xpForNextLevel: 1500,
  streak: 5,
  completedChallenges: ['1'],
  lives: 5,
  isPremium: false,
};

export const achievements = [
  {
    id: 'badge-pythonista',
    title: 'Pythonista',
    unlocked: true,
  },
  {
    id: 'badge-js-wizard',
    title: 'Mago do JS',
    unlocked: false,
  },
  {
    id: 'badge-csharp-champ',
    title: 'Campeão de C#',
    unlocked: false,
  },
  {
    id: 'badge-streak-5',
    title: 'Sequência de 5 Dias',
    unlocked: true,
  },
];

export const leaderboard = [
  {
    rank: 1,
    name: 'Graça H.',
    xp: 9001,
    avatar: 'https://picsum.photos/seed/leader1/40/40',
  },
  {
    rank: 2,
    name: 'Alan T.',
    xp: 8500,
    avatar: 'https://picsum.photos/seed/leader2/40/40',
  },
  {
    rank: 3,
    name: 'Ada L.',
    xp: 8200,
    avatar: 'https://picsum.photos/seed/leader3/40/40',
  },
  {
    rank: 4,
    name: 'Você (Alex)',
    xp: userProgress.xp,
    avatar: 'https://picsum.photos/seed/user1/40/40',
    isCurrentUser: true,
  },
  {
    rank: 5,
    name: 'John C.',
    xp: 6800,
    avatar: 'https://picsum.photos/seed/leader4/40/40',
  },
  {
    rank: 6,
    name: 'Margaret H.',
    xp: 6500,
    avatar: 'https://picsum.photos/seed/leader5/40/40',
  },
];

export function getLanguageById(id: string) {
  return languages.find((lang) => lang.id === id);
}

export function getLessonsForLanguage(languageId: string) {
  return lessons.filter((lesson) => lesson.language === languageId);
}

export function getChallenge(challengeId: string) {
  return challenges.find((c) => c.id === challengeId);
}

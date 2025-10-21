export const languages = [
  {
    id: 'python',
    name: 'Python',
    description: 'Master the language of data science and web development.',
    icon: 'python',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    description: 'Build interactive websites and powerful web applications.',
    icon: 'javascript',
  },
  {
    id: 'csharp',
    name: 'C#',
    description:
      'Develop games and enterprise applications with this versatile language.',
    icon: 'csharp',
  },
];

export const lessons = [
  {
    id: 1,
    language: 'python',
    title: 'Python Basics',
    challenges: ['1', '2'],
    completed: true,
  },
  {
    id: 2,
    language: 'python',
    title: 'Control Flow',
    challenges: ['3'],
    completed: false,
  },
  {
    id: 3,
    language: 'javascript',
    title: 'JavaScript Fundamentals',
    challenges: ['4'],
    completed: false,
  },
];

export const challenges = [
  {
    id: '1',
    lessonId: 1,
    language: 'python',
    title: 'Hello, World!',
    description:
      "The classic first step. Print the string 'Hello, World!' to the console.",
    starterCode: "print('Hello, ...')",
  },
  {
    id: '2',
    lessonId: 1,
    language: 'python',
    title: 'Variables',
    description:
      "Create a variable named 'message' and assign it the value 'Python is fun'. Then print the variable.",
    starterCode: "message = ...\nprint(message)",
  },
  {
    id: '3',
    lessonId: 2,
    language: 'python',
    title: 'If-Else Statements',
    description:
      'Given a variable `x = 10`, write an if-else statement to print "Greater than 5" if x is greater than 5, and "Less than or equal to 5" otherwise.',
    starterCode: 'x = 10\n# Your code here',
  },
  {
    id: '4',
    lessonId: 3,
    language: 'javascript',
    title: 'Variables with const',
    description:
      'Declare a constant variable `greeting` and assign it the value `"Hello from JavaScript!"`. Then, log it to the console.',
    starterCode: 'const greeting = ...\nconsole.log(greeting);',
  },
];

export const userProgress = {
  name: 'Alex',
  xp: 1250,
  level: 8,
  xpForNextLevel: 1500,
  streak: 5,
  completedChallenges: ['1'],
};

export const achievements = [
  {
    id: 'badge-pythonista',
    title: 'Pythonista',
    unlocked: true,
  },
  {
    id: 'badge-js-wizard',
    title: 'JS Wizard',
    unlocked: false,
  },
  {
    id: 'badge-csharp-champ',
    title: 'C# Champion',
    unlocked: false,
  },
  {
    id: 'badge-streak-5',
    title: '5-Day Streak',
    unlocked: true,
  },
];

export const leaderboard = [
  {
    rank: 1,
    name: 'Grace H.',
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
    name: 'You (Alex)',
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

// MBTI Models dan Interfaces

export interface MBTIQuestion {
  id: number;
  question: string;
  dimension: MBTIDimension;
  answerA: string;
  answerB: string;
}

export type MBTIAnswerScale = 1 | 2 | 3 | 4 | 5;

export type MBTIDimension = 'EI' | 'SN' | 'TF' | 'JP';

export interface MBTIScores {
  EI: {
    E: number;  // Extroversion
    I: number;  // Introversion
  };
  SN: {
    S: number;  // Sensing
    N: number;  // Intuition
  };
  TF: {
    T: number;  // Thinking
    F: number;  // Feeling
  };
  JP: {
    J: number;  // Judging
    P: number;  // Perceiving
  };
}

export interface UserAnswer {
  questionId: number;
  selectedAnswer: MBTIAnswerScale;
}

export interface MBTIResult {
  type: string; // e.g., "INTJ", "ENTP", etc.
  title: string;
  description: string;
  strengths: string[];
  weaknesses: string[];
  careers: string[];
  famousPersonalities: string[];
}

export interface SavedMBTIResult {
  id: string;
  createdAt: string;
  result: MBTIResult;
}

export interface QuizState {
  currentQuestion: number;
  answers: UserAnswer[];
  scores: MBTIScores;
  isCompleted: boolean;
  result?: MBTIResult;
}

export const MBTI_DESCRIPTIONS: Record<string, MBTIResult> = {
  INTJ: {
    type: 'INTJ',
    title: 'The Architect',
    description: 'INTJs are innovative, independent, and highly analytical individuals. They are natural strategists who excel at long-term planning and complex problem-solving.',
    strengths: ['Strategic thinking', 'Independent', 'Open-minded', 'Problem-solver', 'Determined'],
    weaknesses: ['Can be overly critical', 'Socially awkward', 'Tendency to perfectionism', 'May dismiss others ideas'],
    careers: ['Engineer', 'Scientist', 'Strategic planner', 'Software developer', 'Professor'],
    famousPersonalities: ['Elon Musk', 'Bill Gates', 'Nikola Tesla']
  },
  INTP: {
    type: 'INTP',
    title: 'The Logician',
    description: 'INTPs are highly analytical and love exploring ideas and theories. They are creative problem-solvers who enjoy intellectual challenges and independent work.',
    strengths: ['Analytical', 'Creative', 'Objective', 'Logical', 'Innovative'],
    weaknesses: ['Can be socially withdrawn', 'Perfectionist', 'Easily bored', 'Poor time management'],
    careers: ['Mathematician', 'Programmer', 'Physicist', 'Philosopher', 'Researcher'],
    famousPersonalities: ['Albert Einstein', 'Mark Zuckerberg', 'Rene Descartes']
  },
  ENTJ: {
    type: 'ENTJ',
    title: 'The Commander',
    description: 'ENTJs are natural leaders with a strategic mindset. They are decisive, goal-oriented, and excel at organizing people and resources to achieve objectives.',
    strengths: ['Leadership', 'Decisive', 'Strategic', 'Confident', 'Inspiring'],
    weaknesses: ['Can be domineering', 'Impatient', 'May dismiss others emotions', 'Too focused on goals'],
    careers: ['CEO', 'Manager', 'Lawyer', 'Project manager', 'Entrepreneur'],
    famousPersonalities: ['Steve Jobs', 'Margaret Thatcher', 'Richard Branson']
  },
  ENTP: {
    type: 'ENTP',
    title: 'The Debater',
    description: 'ENTPs are intellectually curious and enjoy debate and discussion. They are quick-witted, innovative, and love challenging conventions.',
    strengths: ['Innovative', 'Quick thinking', 'Great debater', 'Versatile', 'Charming'],
    weaknesses: ['Can be argumentative', 'Uncommitted', 'Insensitive', 'Scattered focus'],
    careers: ['Entrepreneur', 'Lawyer', 'Journalist', 'Consultant', 'Actor'],
    famousPersonalities: ['Steve Wozniak', 'Walt Disney', 'Robin Williams']
  },
  INFJ: {
    type: 'INFJ',
    title: 'The Advocate',
    description: 'INFJs are compassionate and idealistic individuals. They have a strong sense of purpose and are motivated by helping others and making a positive impact.',
    strengths: ['Compassionate', 'Idealistic', 'Intuitive', 'Determined', 'Inspiring'],
    weaknesses: ['Too idealistic', 'Too altruistic', 'Sensitive to criticism', 'Perfectionist'],
    careers: ['Counselor', 'Teacher', 'Social worker', 'Writer', 'Therapist'],
    famousPersonalities: ['Oprah Winfrey', 'Mahatma Gandhi', 'Mother Teresa']
  },
  INFP: {
    type: 'INFP',
    title: 'The Mediator',
    description: 'INFPs are creative and idealistic individuals with strong values. They are often introspective, compassionate, and driven by personal authenticity.',
    strengths: ['Creative', 'Compassionate', 'Idealistic', 'Authentic', 'Loyal'],
    weaknesses: ['Too idealistic', 'Too altruistic', 'Overlooking details', 'Emotionally vulnerable'],
    careers: ['Writer', 'Counselor', 'Teacher', 'Artist', 'Designer'],
    famousPersonalities: ['J.R.R. Tolkien', 'Johnny Depp', 'Björk']
  },
  ENFJ: {
    type: 'ENFJ',
    title: 'The Protagonist',
    description: 'ENFJs are natural leaders who are charismatic and inspiring. They are people-oriented, empathetic, and motivated by helping others reach their potential.',
    strengths: ['Charismatic', 'Inspiring', 'Empathetic', 'Effective leader', 'Organized'],
    weaknesses: ['Overly sensitive', 'Can be manipulative', 'Poor at handling criticism', 'Too idealistic'],
    careers: ['Teacher', 'Counselor', 'Manager', 'Public speaker', 'Politician'],
    famousPersonalities: ['Oprah Winfrey', 'Barack Obama', 'The Pope']
  },
  ENFP: {
    type: 'ENFP',
    title: 'The Campaigner',
    description: 'ENFPs are enthusiastic and creative individuals who are full of ideas. They are spontaneous, people-oriented, and love helping others discover their potential.',
    strengths: ['Enthusiastic', 'Creative', 'Sociable', 'Spontaneous', 'Optimistic'],
    weaknesses: ['Easily distracted', 'Impatient', 'Overly optimistic', 'Fear of being alone'],
    careers: ['Teacher', 'Counselor', 'Salesperson', 'Entertainer', 'Journalist'],
    famousPersonalities: ['Ellen DeGeneres', 'Russell Brand', 'Bill Clinton']
  },
  ISTJ: {
    type: 'ISTJ',
    title: 'The Logistician',
    description: 'ISTJs are practical, fact-oriented individuals who are reliable and responsible. They are organized, loyal, and committed to their duties.',
    strengths: ['Practical', 'Responsible', 'Reliable', 'Honest', 'Loyal'],
    weaknesses: ['Too rigid', 'Judgmental', 'Poor flexibility', 'Overly cautious'],
    careers: ['Accountant', 'Manager', 'Lawyer', 'Auditor', 'Military officer'],
    famousPersonalities: ['Warren Buffett', 'George Washington', 'Queen Elizabeth II']
  },
  ISFJ: {
    type: 'ISFJ',
    title: 'The Defender',
    description: 'ISFJs are compassionate and responsible individuals who are dedicated to helping others. They are loyal, practical, and committed to their relationships.',
    strengths: ['Compassionate', 'Responsible', 'Loyal', 'Practical', 'Organized'],
    weaknesses: ['Too altruistic', 'Poor at self-care', 'Accepting blame', 'Too shy'],
    careers: ['Nurse', 'Teacher', 'Administrator', 'Counselor', 'Social worker'],
    famousPersonalities: ['Kate Middleton', 'Rosa Parks', 'Florence Nightingale']
  },
  ESTJ: {
    type: 'ESTJ',
    title: 'The Executive',
    description: 'ESTJs are natural leaders who are practical and organized. They are decisive, loyal, and committed to tradition and responsibility.',
    strengths: ['Practical', 'Strong leader', 'Responsible', 'Organized', 'Loyal'],
    weaknesses: ['Stubborn', 'Insensitive', 'Poor at delegation', 'Too rigid'],
    careers: ['Manager', 'Military officer', 'Judge', 'Administrator', 'Police officer'],
    famousPersonalities: ['Lyndon B. Johnson', 'Martha Stewart', 'Judge Judy']
  },
  ESFJ: {
    type: 'ESFJ',
    title: 'The Consul',
    description: 'ESFJs are social, caring individuals who are committed to their relationships and community. They are practical, loyal, and driven by helping others.',
    strengths: ['Responsible', 'Caring', 'Social', 'Loyal', 'Practical'],
    weaknesses: ['Too sensitive', 'Too selfless', 'Overly needy', 'Poor at handling emotions'],
    careers: ['Teacher', 'Nurse', 'Counselor', 'Manager', 'HR specialist'],
    famousPersonalities: ['Martha Stewart', 'Jennifer Aniston', 'Taylor Swift']
  },
  ISTP: {
    type: 'ISTP',
    title: 'The Virtuoso',
    description: 'ISTPs are practical and logical individuals who are independent and adaptable. They are skilled at problem-solving and hands-on activities.',
    strengths: ['Practical', 'Independent', 'Logical', 'Adaptable', 'Skilled'],
    weaknesses: ['Insensitive', 'Impatient', 'Risky', 'Poor communication'],
    careers: ['Engineer', 'Mechanic', 'Technician', 'Programmer', 'Craftsman'],
    famousPersonalities: ['Tom Hanks', 'Clint Eastwood', 'Bear Grylls']
  },
  ISFP: {
    type: 'ISFP',
    title: 'The Adventurer',
    description: 'ISFPs are sensitive and caring individuals who are artistic and independent. They are adaptable and value harmony in their environment.',
    strengths: ['Sensitive', 'Artistic', 'Adaptable', 'Loyal', 'Humble'],
    weaknesses: ['Too sensitive', 'Averse to criticism', 'Difficulty expressing feelings', 'Poor planning'],
    careers: ['Artist', 'Designer', 'Teacher', 'Photographer', 'Craftsperson'],
    famousPersonalities: ['Michael Jackson', 'Frida Kahlo', 'Marilyn Monroe']
  },
  ESTP: {
    type: 'ESTP',
    title: 'The Entrepreneur',
    description: 'ESTPs are energetic and pragmatic individuals who are great at taking action. They are adaptable, spontaneous, and enjoy taking risks.',
    strengths: ['Energetic', 'Pragmatic', 'Spontaneous', 'Adaptable', 'Action-oriented'],
    weaknesses: ['Impatient', 'Insensitive', 'Risky', 'Poor planning'],
    careers: ['Entrepreneur', 'Salesperson', 'Military officer', 'Athlete', 'Emergency responder'],
    famousPersonalities: ['Donald Trump', 'Frank Sinatra', 'Madonna']
  },
  ESFP: {
    type: 'ESFP',
    title: 'The Entertainer',
    description: 'ESFPs are energetic and enthusiastic individuals who love being the center of attention. They are spontaneous, fun-loving, and people-oriented.',
    strengths: ['Energetic', 'Fun-loving', 'Enthusiastic', 'Spontaneous', 'Social'],
    weaknesses: ['Irresponsible', 'Impatient', 'Poor planner', 'Easily bored'],
    careers: ['Entertainer', 'Teacher', 'Salesperson', 'Event planner', 'Athlete'],
    famousPersonalities: ['Marilyn Monroe', 'Judy Garland', 'Leonardo DiCaprio']
  }
};


export interface LogicQuestion {
  question: string;
  options: string[];
  correctIndex: number;
}

export interface Vocabulary {
  word: string;
  meaning: string;
  sentence: string;
}

export interface Task {
  id: string;
  text: string;
  emotion: string;
  completed: boolean;
}

export interface DailyData {
  logic: LogicQuestion[];
  vocab: Vocabulary;
  reflection: string;
}

export enum AppScreen {
  HOME = 'HOME',
  LOGIC = 'LOGIC',
  VOCAB = 'VOCAB',
  REFLECTION = 'REFLECTION',
  RESULT = 'RESULT',
  ABOUT = 'ABOUT',
  PRIVACY = 'PRIVACY',
  SETTINGS = 'SETTINGS',
  TASKS = 'TASKS'
}

export type AppTheme = 'lavender' | 'strawberry' | 'mint' | 'peach';

export interface UserStats {
  streak: number;
  lastCompletedDate: string | null; // ISO Date String
  theme?: AppTheme;
  userName?: string;
  tasks?: Task[];
}

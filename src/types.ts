export interface WeeklyGoal {
  weekNumber: number;
  goal: string;
  completed: boolean;
}

export interface SubjectFocus {
  Math: string;
  PythonAndDsa: string;
  AiMlLg: string;
  AptitudeAndGate: string;
}

export interface MonthPlan {
  id: number;
  name: string;
  focus: string;
  subjectFocus: SubjectFocus;
  weeklyGoals: WeeklyGoal[];
  milestone: string;
  completed: boolean;
  notes?: string;
}

export interface StudyBlock {
  id: string;
  name: string;
  durationMinutes: number;
  description: string;
  icon: string;
  subject: "math" | "python_dsa" | "ai_ml" | "aptitude_gate" | "revision" | "break";
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface MentorMessage {
  id: string;
  role: "user" | "model";
  text: string;
  timestamp: string;
  isQuiz?: boolean;
  quizQuestions?: QuizQuestion[];
  quizAnswers?: Record<number, number>; // questionIndex -> selectedIndex
  quizSubmitted?: boolean;
}

export interface CourseResource {
  id: string;
  title: string;
  category: "Math" | "Python" | "DSA" | "AI/ML" | "Aptitude" | "GATE Prep" | "Web Dev";
  provider: string;
  url: string;
  description: string;
  isFree: boolean;
}

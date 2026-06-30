export type ViewState = 'HOME' | 'EXAM_SELECTION' | 'PRETEST' | 'EXAM' | 'REVIEW' | 'ADMIN_PORTAL';

export type Role = 'STUDENT' | 'ADMIN' | null;

export type ExamType = 'NEET' | 'JEE Main' | 'CUET';

export type QuestionStatus = 'NOT_VISITED' | 'NOT_ANSWERED' | 'ANSWERED' | 'MARKED' | 'ANSWERED_AND_MARKED';

export interface Question {
  id: string;
  number: number;
  exam: ExamType;
  section: string;
  topic?: string;
  text: string;
  options: string[];
  correctOptionIndex: number;
}

export interface TestSubmission {
  answers: Record<string, number>;
  statuses: Record<string, QuestionStatus>;
  timeTaken: number;
}


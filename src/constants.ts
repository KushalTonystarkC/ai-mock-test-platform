import { ExamType } from './types';

export const PREDEFINED_EXAMS: ExamType[] = ['NEET', 'JEE Main', 'CUET'];

export const EXAM_SECTIONS: Record<ExamType, string[]> = {
  'NEET': ['Physics', 'Chemistry', 'Biology'],
  'JEE Main': ['Physics', 'Chemistry', 'Mathematics'],
  'CUET': ['Physics', 'Chemistry', 'Biology', 'Mathematics', 'General Test']
};

export const PREDEFINED_TOPICS: Record<string, string[]> = {
  Physics: ['Kinematics', 'Thermodynamics', 'Electromagnetism', 'Optics', 'Modern Physics'],
  Chemistry: ['Organic Chemistry', 'Inorganic Chemistry', 'Physical Chemistry'],
  Biology: ['Genetics', 'Ecology', 'Cell Biology', 'Human Physiology', 'Plant Physiology'],
  Mathematics: ['Algebra', 'Calculus', 'Coordinate Geometry', 'Trigonometry', 'Vectors'],
  'General Test': ['Quantitative Aptitude', 'Logical Reasoning', 'General Knowledge']
};

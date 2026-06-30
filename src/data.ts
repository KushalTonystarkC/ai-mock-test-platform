import { Question } from './types';
import { PREDEFINED_TOPICS, PREDEFINED_EXAMS, EXAM_SECTIONS } from './constants';

export const mockQuestions: Question[] = [];

PREDEFINED_EXAMS.forEach(exam => {
  const sections = EXAM_SECTIONS[exam] || [];
  
  sections.forEach(section => {
    const numQuestions = exam === 'NEET' ? 45 : exam === 'JEE Main' ? 30 : 25;
    
    for (let i = 1; i <= numQuestions; i++) {
      const sectionTopics = PREDEFINED_TOPICS[section] || PREDEFINED_TOPICS['Physics'];
      const topic = sectionTopics[i % sectionTopics.length];
      
      mockQuestions.push({
        id: `q-${exam}-${section}-${i}`.replace(/\s+/g, '-').toLowerCase(),
        number: i,
        exam: exam,
        section: section,
        topic: topic,
        text: i === 1 
          ? `Sample question for ${exam} in ${section}. What is the correct concept here?`
          : `${section} Question ${i} for ${exam}\nChoose the correct option from the following.`,
        options: ["Option A", "Option B", "Option C", "Option D"],
        correctOptionIndex: 1,
      });
    }
  });
});


import React from 'react';
import { useNavigate, useParams, Navigate } from 'react-router-dom';
import { ExamType } from '../types';
import { mockQuestions } from '../data';
import { useApp } from '../context/AppContext';
import ReviewView from '../components/ReviewView';

const SLUG_TO_EXAM: Record<string, ExamType> = {
  neet: 'NEET',
  'jee-main': 'JEE Main',
  cuet: 'CUET',
};

export default function ReviewPage() {
  const navigate = useNavigate();
  const { examSlug } = useParams<{ examSlug: string }>();
  const { role, exam, submission } = useApp();

  const resolvedExam = examSlug ? SLUG_TO_EXAM[examSlug] : null;

  if (!resolvedExam || !role || !submission) {
    return <Navigate to={examSlug ? `/mock/${examSlug}/pretest` : '/test-series'} replace />;
  }

  const activeExam = exam ?? resolvedExam;
  const studentQuestions = mockQuestions.filter((q) => q.exam === activeExam);

  return (
    <ReviewView
      questions={studentQuestions}
      submission={submission}
      examName={activeExam}
      onGoHome={() => navigate('/test-series')}
    />
  );
}

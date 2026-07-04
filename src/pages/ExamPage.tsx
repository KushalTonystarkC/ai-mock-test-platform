import React, { useEffect } from 'react';
import { useNavigate, useParams, Navigate } from 'react-router-dom';
import { ExamType } from '../types';
import { mockQuestions } from '../data';
import { useApp } from '../context/AppContext';
import ExamView from '../components/ExamView';

const SLUG_TO_EXAM: Record<string, ExamType> = {
  neet: 'NEET',
  'jee-main': 'JEE Main',
  cuet: 'CUET',
};

export default function ExamPage() {
  const navigate = useNavigate();
  const { examSlug } = useParams<{ examSlug: string }>();
  const { role, exam, setSubmission, openAuthModal } = useApp();

  const resolvedExam = examSlug ? SLUG_TO_EXAM[examSlug] : null;

  useEffect(() => {
    if (resolvedExam && !role && examSlug) {
      openAuthModal(`/mock/${examSlug}/pretest`);
    }
  }, [resolvedExam, role, examSlug, openAuthModal]);

  if (!resolvedExam) {
    return <Navigate to="/test-series" replace />;
  }

  if (!role) {
    return <Navigate to={`/mock/${examSlug}/pretest`} replace />;
  }

  const activeExam = exam ?? resolvedExam;
  const studentQuestions = mockQuestions.filter((q) => q.exam === activeExam);

  return (
    <ExamView
      questions={studentQuestions}
      examName={activeExam}
      onSubmit={(sub) => {
        setSubmission(sub);
        navigate(`/mock/${examSlug}/review`);
      }}
    />
  );
}

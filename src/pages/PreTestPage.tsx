import React, { useEffect, useRef } from 'react';
import { useNavigate, useParams, Navigate } from 'react-router-dom';
import { ExamType } from '../types';
import { useApp } from '../context/AppContext';
import PreTestView from '../components/PreTestView';

const SLUG_TO_EXAM: Record<string, ExamType> = {
  neet: 'NEET',
  'jee-main': 'JEE Main',
  cuet: 'CUET',
};

export default function PreTestPage() {
  const navigate = useNavigate();
  const { examSlug } = useParams<{ examSlug: string }>();
  const { role, setExam, openAuthModal, authModalOpen } = useApp();
  const authPrompted = useRef(false);

  const resolvedExam = examSlug ? SLUG_TO_EXAM[examSlug] : null;
  const pretestPath = examSlug ? `/mock/${examSlug}/pretest` : null;

  useEffect(() => {
    if (resolvedExam) setExam(resolvedExam);
  }, [resolvedExam, setExam]);

  useEffect(() => {
    if (resolvedExam && !role && pretestPath && !authPrompted.current) {
      authPrompted.current = true;
      openAuthModal(pretestPath);
    }
  }, [resolvedExam, role, pretestPath, openAuthModal]);

  useEffect(() => {
    if (authPrompted.current && !role && !authModalOpen) {
      navigate('/test-series', { replace: true });
    }
  }, [role, authModalOpen, navigate]);

  if (!resolvedExam) {
    return <Navigate to="/test-series" replace />;
  }

  if (!role) {
    return (
      <div className="min-h-screen bg-canvas flex items-center justify-center">
        <p className="text-sm text-ink-muted">Sign in to continue to your mock test</p>
      </div>
    );
  }

  return (
    <PreTestView
      exam={resolvedExam}
      onStart={() => navigate(`/mock/${examSlug}/exam`)}
      onCancel={() => navigate('/test-series')}
    />
  );
}

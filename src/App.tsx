import React, { useState } from 'react';
import { ViewState, TestSubmission, Role, ExamType } from './types';
import { mockQuestions } from './data';
import HomeView from './components/HomeView';
import ExamSelectionView from './components/ExamSelectionView';
import PreTestView from './components/PreTestView';
import ExamView from './components/ExamView';
import ReviewView from './components/ReviewView';
import AdminView from './components/AdminView';

export default function App() {
  const [view, setView] = useState<ViewState>('HOME');
  const [role, setRole] = useState<Role>(null);
  const [exam, setExam] = useState<ExamType | null>(null);
  const [submission, setSubmission] = useState<TestSubmission | null>(null);

  const handleSelectRole = (selectedRole: Role) => {
    setRole(selectedRole);
    if (selectedRole === 'STUDENT') {
      setView('EXAM_SELECTION');
    } else if (selectedRole === 'ADMIN') {
      setView('ADMIN_PORTAL');
    }
  };

  const handleSelectExam = (selectedExam: ExamType) => {
    setExam(selectedExam);
    setView('PRETEST');
  };

  const handleLogout = () => {
    setRole(null);
    setExam(null);
    setView('HOME');
    setSubmission(null);
  };

  const handleGoHome = () => {
    setView(role === 'STUDENT' ? 'EXAM_SELECTION' : 'HOME');
  };

  const studentQuestions = mockQuestions.filter((q) => q.exam === exam);

  return (
    <>
      {view === 'HOME' && <HomeView onSelectRole={handleSelectRole} />}
      {view === 'EXAM_SELECTION' && (
        <ExamSelectionView onSelectExam={handleSelectExam} onLogout={handleLogout} />
      )}
      {view === 'PRETEST' && exam && (
        <PreTestView
          exam={exam}
          onStart={() => setView('EXAM')}
          onCancel={handleGoHome}
        />
      )}
      {view === 'EXAM' && (
        <ExamView
          questions={studentQuestions}
          examName={exam ?? undefined}
          onSubmit={(sub) => {
            setSubmission(sub);
            setView('REVIEW');
          }}
        />
      )}
      {view === 'REVIEW' && submission && (
        <ReviewView
          questions={studentQuestions}
          submission={submission}
          examName={exam ?? undefined}
          onGoHome={handleGoHome}
        />
      )}
      {view === 'ADMIN_PORTAL' && <AdminView onLogout={handleLogout} />}
    </>
  );
}

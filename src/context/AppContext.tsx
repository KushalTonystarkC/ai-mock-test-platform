import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { Role, TestSubmission, ExamType } from '../types';

interface AppContextValue {
  role: Role;
  userName: string | null;
  exam: ExamType | null;
  submission: TestSubmission | null;
  authModalOpen: boolean;
  adminAuthModalOpen: boolean;
  pendingRedirect: string | null;
  setRole: (role: Role) => void;
  setExam: (exam: ExamType | null) => void;
  setSubmission: (submission: TestSubmission | null) => void;
  login: (name?: string) => void;
  loginAsAdmin: (name?: string) => void;
  logout: () => void;
  openAuthModal: (redirectPath?: string) => void;
  closeAuthModal: () => void;
  openAdminAuthModal: () => void;
  closeAdminAuthModal: () => void;
  clearPendingRedirect: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<Role>(null);
  const [userName, setUserName] = useState<string | null>(null);
  const [exam, setExam] = useState<ExamType | null>(null);
  const [submission, setSubmission] = useState<TestSubmission | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [adminAuthModalOpen, setAdminAuthModalOpen] = useState(false);
  const [pendingRedirect, setPendingRedirect] = useState<string | null>(null);

  const login = useCallback((name?: string) => {
    setRole('STUDENT');
    if (name) setUserName(name);
    setAuthModalOpen(false);
  }, []);

  const loginAsAdmin = useCallback((name?: string) => {
    setRole('ADMIN');
    if (name) setUserName(name);
    setAdminAuthModalOpen(false);
  }, []);

  const logout = useCallback(() => {
    setRole(null);
    setUserName(null);
    setExam(null);
    setSubmission(null);
    setPendingRedirect(null);
  }, []);

  const openAuthModal = useCallback((redirectPath?: string) => {
    if (redirectPath) setPendingRedirect(redirectPath);
    setAuthModalOpen(true);
  }, []);

  const closeAuthModal = useCallback(() => {
    setAuthModalOpen(false);
    setPendingRedirect(null);
  }, []);

  const openAdminAuthModal = useCallback(() => {
    setAdminAuthModalOpen(true);
  }, []);

  const closeAdminAuthModal = useCallback(() => {
    setAdminAuthModalOpen(false);
  }, []);

  const clearPendingRedirect = useCallback(() => {
    setPendingRedirect(null);
  }, []);

  return (
    <AppContext.Provider
      value={{
        role,
        userName,
        exam,
        submission,
        authModalOpen,
        adminAuthModalOpen,
        pendingRedirect,
        setRole,
        setExam,
        setSubmission,
        login,
        loginAsAdmin,
        logout,
        openAuthModal,
        closeAuthModal,
        openAdminAuthModal,
        closeAdminAuthModal,
        clearPendingRedirect,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}

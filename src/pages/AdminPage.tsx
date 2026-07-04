import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield } from 'lucide-react';
import { useApp } from '../context/AppContext';
import AdminView from '../components/AdminView';

export default function AdminPage() {
  const navigate = useNavigate();
  const { role, openAdminAuthModal, adminAuthModalOpen } = useApp();
  const authPrompted = useRef(false);

  useEffect(() => {
    if (role !== 'ADMIN' && !authPrompted.current) {
      authPrompted.current = true;
      openAdminAuthModal();
    }
  }, [role, openAdminAuthModal]);

  useEffect(() => {
    if (authPrompted.current && role !== 'ADMIN' && !adminAuthModalOpen) {
      navigate('/', { replace: true });
    }
  }, [role, adminAuthModalOpen, navigate]);

  if (role !== 'ADMIN') {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] px-6 text-center">
        <div className="w-14 h-14 rounded-2xl bg-ink flex items-center justify-center mb-4">
          <Shield size={24} className="text-lime" />
        </div>
        <h1 className="text-xl font-extrabold text-ink mb-2">Admin Portal</h1>
        <p className="text-sm text-ink-muted max-w-sm">
          Sign in with your admin credentials to manage question banks and generate content.
        </p>
      </div>
    );
  }

  return <AdminView />;
}

import React from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import AdminHeader from './AdminHeader';

export default function AdminLayout() {
  const navigate = useNavigate();
  const { role, logout } = useApp();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-canvas flex flex-col">
      <AdminHeader onLogout={role === 'ADMIN' ? handleLogout : undefined} />
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  );
}

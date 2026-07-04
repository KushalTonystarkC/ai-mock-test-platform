import React from 'react';
import { Outlet, Navigate, useLocation } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';

interface SiteLayoutProps {
  hideFooter?: boolean;
}

export default function SiteLayout({ hideFooter }: SiteLayoutProps) {
  const { role } = useApp();
  const location = useLocation();

  if (role === 'ADMIN') {
    return <Navigate to="/admin" replace state={{ from: location.pathname }} />;
  }

  return (
    <div className="min-h-screen bg-canvas flex flex-col">
      <SiteHeader />
      <main className="flex-1">
        <Outlet />
      </main>
      {!hideFooter && <SiteFooter />}
    </div>
  );
}

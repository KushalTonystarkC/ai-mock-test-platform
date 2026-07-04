import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';

export default function AuthRedirect() {
  const navigate = useNavigate();
  const { role, pendingRedirect, clearPendingRedirect } = useApp();

  useEffect(() => {
    if (role === 'STUDENT' && pendingRedirect) {
      navigate(pendingRedirect);
      clearPendingRedirect();
    }
  }, [role, pendingRedirect, navigate, clearPendingRedirect]);

  return null;
}

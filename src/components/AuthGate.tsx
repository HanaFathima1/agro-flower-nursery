import { useState } from 'react';
import { isProtectionEnabled, isAuthenticated } from '../lib/auth';
import { LoginGate } from './LoginGate';

interface AuthGateProps {
  children: React.ReactNode;
}

export function AuthGate({ children }: AuthGateProps) {
  const [authed, setAuthed] = useState(isAuthenticated);

  if (!isProtectionEnabled()) {
    return <>{children}</>;
  }

  if (!authed) {
    return <LoginGate onSuccess={() => setAuthed(true)} />;
  }

  return <>{children}</>;
}

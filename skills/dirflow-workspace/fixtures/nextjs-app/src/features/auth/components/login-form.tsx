'use client';

import { useState } from 'react';
import { signIn } from '../api/sign-in';

export function LoginForm() {
  const [email, setEmail] = useState('');
  return (
    <form onSubmit={(e) => { e.preventDefault(); void signIn(email, ''); }}>
      <input value={email} onChange={(e) => setEmail(e.target.value)} />
      <button type="submit">Sign in</button>
    </form>
  );
}

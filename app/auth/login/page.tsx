'use client';
import { useState } from 'react';
import { api } from '@/lib/api';
import { useRouter } from 'next/navigation';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const r = useRouter();

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const data = await api('/auth/login', { method: 'POST', body: JSON.stringify({ email, password })});
    localStorage.setItem('token', data.access_token);
    r.push('/projects');
  }

  return (
    <main>
      <h2>Login</h2>
      <form onSubmit={onSubmit} style={{ display: 'grid', gap: 8, maxWidth: 320 }}>
        <input placeholder="email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input placeholder="password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button type="submit">Login</button>
      </form>
      <p><a href="/auth/signup">Create account</a></p>
    </main>
  );
}

'use client';
import { useState } from 'react';
import { api } from '@/lib/api';
import { useRouter } from 'next/navigation';

export default function Signup() {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const r = useRouter();

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    await api('/auth/signup', { method: 'POST', body: JSON.stringify({ email, name, password }) });
    const tok = await api('/auth/login', { method: 'POST', body: JSON.stringify({ email, password })});
    localStorage.setItem('token', tok.access_token);
    r.push('/projects');
  }

  return (
    <main>
      <h2>Sign up</h2>
      <form onSubmit={onSubmit} style={{ display: 'grid', gap: 8, maxWidth: 320 }}>
        <input placeholder="email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input placeholder="name" value={name} onChange={e=>setName(e.target.value)} />
        <input placeholder="password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button type="submit">Create</button>
      </form>
    </main>
  );
}

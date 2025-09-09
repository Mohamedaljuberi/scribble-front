'use client';
import { useEffect, useState } from 'react';
import { api } from '@/lib/api';

type Project = { id:number; name:string; description:string };

export default function Projects() {
  const [rows, setRows] = useState<Project[]>([]);
  const [name, setName] = useState('');
  const [desc, setDesc] = useState('');

  async function load() {
    try { setRows(await api('/projects/')); } catch (e) { console.error(e); }
  }

  useEffect(() => { load(); }, []);

  async function create() {
    await api('/projects/', { method: 'POST', body: JSON.stringify({ name, description: desc })});
    setName(''); setDesc(''); load();
  }

  return (
    <main>
      <h2>Projects</h2>
      <div style={{ display: 'grid', gap: 8, maxWidth: 420 }}>
        <input placeholder="new project name" value={name} onChange={e=>setName(e.target.value)} />
        <input placeholder="description" value={desc} onChange={e=>setDesc(e.target.value)} />
        <button onClick={create}>Add</button>
      </div>
      <ul>
        {rows.map(p => (
          <li key={p.id}>
            <a href={`/projects/${p.id}`}>{p.name}</a> — {p.description}
          </li>
        ))}
      </ul>
    </main>
  );
}

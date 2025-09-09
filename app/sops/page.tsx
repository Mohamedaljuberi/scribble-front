'use client';
import { useState } from 'react';
import { api } from '@/lib/api';

type SOP = { id:number; title:string; content_md:string };

export default function Sops() {
  const [rid, setRid] = useState('');
  const [title, setTitle] = useState('');

  async function fromRecording() {
    const s = await api(`/sops/from_recording/${encodeURIComponent(rid)}?title=${encodeURIComponent(title||'New SOP')}`, { method: 'POST' });
    alert(`Created SOP #${s.id}`);
  }

  return (
    <main>
      <h2>SOPs</h2>
      <section>
        <h3>Create from Recording</h3>
        <input placeholder="recording id" value={rid} onChange={e=>setRid(e.target.value)} />
        <input placeholder="sop title" value={title} onChange={e=>setTitle(e.target.value)} />
        <button onClick={fromRecording}>Generate</button>
      </section>
      <p>Note: List endpoints not wired; read individual SOP via backend for now.</p>
    </main>
  );
}

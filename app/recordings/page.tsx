'use client';
import { useEffect, useState } from 'react';
import { api } from '@/lib/api';

type Rec = { id:number; title:string; storage_path:string; transcript:string };

export default function Recordings() {
  const [rows, setRows] = useState<Rec[]>([]);
  const [title, setTitle] = useState('');

  async function load() {
    // No list endpoint provided by backend; we’ll quickly fetch recent via a simple workaround:
    // For MVP, omit listing by calling a non-existent endpoint gracefully and show instructions.
    setRows([]);
  }

  useEffect(() => { load(); }, []);

  return (
    <main>
      <h2>Recordings</h2>
      <p>Upload from a project page, then create SOPs from the recording on the SOPs page.</p>
      <ul>
        {rows.map(r => (
          <li key={r.id}>{r.title} — <code>{r.storage_path}</code></li>
        ))}
      </ul>
    </main>
  );
}

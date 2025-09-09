'use client';
import { useEffect, useState } from 'react';
import { upload, api } from '@/lib/api';

export default function Project({ params }: { params: { id: string }}) {
  const pid = Number(params.id);
  const [title, setTitle] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [recs, setRecs] = useState<any[]>([]);
  const [sops, setSops] = useState<any[]>([]);

  async function load() {
    // Simple fetches: reuse recordings and sops pages endpoints when added; here we rely on project page to upload and then navigate to lists.
  }

  async function doUpload() {
    if (!file) return;
    await upload(`/recordings/${pid}/upload?title=${encodeURIComponent(title||'Recording')}`, file, {});
    setTitle(''); setFile(null);
    alert('Uploaded. Go to Recordings.');
  }

  return (
    <main>
      <h2>Project #{pid}</h2>
      <section>
        <h3>Upload Recording</h3>
        <input placeholder="title" value={title} onChange={e=>setTitle(e.target.value)} />
        <input type="file" accept="audio/*,video/*" onChange={e=>setFile(e.target.files?.[0] || null)} />
        <button onClick={doUpload}>Upload</button>
      </section>
      <p><a href="/recordings">View Recordings</a> | <a href="/sops">View SOPs</a></p>
    </main>
  );
}

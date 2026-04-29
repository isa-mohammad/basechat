'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

export function NewChatButton({ className }: { className?: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleClick() {
    setLoading(true);
    try {
      const res = await fetch('/api/conversations', { method: 'POST' });
      const json = await res.json();
      if (!res.ok || !json.id) {
        console.error('Failed to create conversation:', json);
        alert('Failed to create conversation: ' + (json.error ?? 'unknown error'));
        return;
      }
      router.push(`/chat/${json.id}`);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      onClick={handleClick}
      disabled={loading}
      className={className}
    >
      {loading ? 'Creating…' : '+ New Chat'}
    </button>
  );
}

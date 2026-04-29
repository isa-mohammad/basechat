import { notFound } from 'next/navigation';
import Link from 'next/link';
import { supabaseAdmin } from '@/lib/supabase';
import { ChatInterface } from '@/components/chat-interface';
import type { Message } from 'ai/react';

export default async function ChatPage(props: PageProps<'/chat/[id]'>) {
  const { id } = await props.params;

  const { data: conversation } = await supabaseAdmin
    .from('conversations')
    .select('*')
    .eq('id', id)
    .single();

  if (!conversation) notFound();

  const { data: dbMessages } = await supabaseAdmin
    .from('messages')
    .select('*')
    .eq('conversation_id', id)
    .order('created_at', { ascending: true });

  const initialMessages: Message[] = (dbMessages ?? []).map((msg) => ({
    id: msg.id,
    role: msg.role as 'user' | 'assistant',
    content: msg.content,
  }));

  return (
    <div className="flex flex-col h-screen bg-slate-900 text-white">
      <header className="flex items-center gap-4 px-6 py-4 border-b border-slate-700/50 bg-slate-900 shrink-0">
        <Link
          href="/"
          className="text-slate-400 hover:text-white transition-colors text-sm"
        >
          ← Back
        </Link>
        <div className="w-px h-4 bg-slate-700" />
        <div className="flex items-center gap-2">
          <span className="text-blue-400 text-sm">🏥</span>
          <h1 className="font-medium text-white truncate">{conversation.title}</h1>
        </div>
      </header>
      <ChatInterface conversationId={id} initialMessages={initialMessages} />
    </div>
  );
}

import { notFound } from 'next/navigation';
import Link from 'next/link';
import { supabaseAdmin } from '@/lib/supabase';
import { ChatInterface } from '@/components/chat-interface';
import type { UIMessage } from 'ai';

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

  const initialMessages: UIMessage[] = (dbMessages ?? []).map((msg) => ({
    id: msg.id,
    role: msg.role as 'user' | 'assistant',
    parts: [{ type: 'text' as const, text: msg.content }],
  }));

  return (
    <div className="flex flex-col h-screen bg-slate-900 text-white">
      <header className="flex items-center gap-4 px-6 py-4 border-b border-slate-700/50 bg-slate-900 shrink-0">
        <Link href="/" className="text-slate-400 hover:text-white transition-colors text-sm">
          ← Back
        </Link>
        <div className="w-px h-4 bg-slate-700" />
        <div className="flex items-center gap-2 min-w-0 flex-1">
          <span className="text-blue-400 text-sm shrink-0">🏥</span>
          <h1 className="font-medium text-white truncate">{conversation.title}</h1>
        </div>
        <Link
          href="/dashboard"
          className="text-xs text-slate-500 hover:text-slate-300 transition-colors px-2 py-1 rounded-lg hover:bg-slate-800 shrink-0"
        >
          Schema
        </Link>
      </header>
      <ChatInterface conversationId={id} initialMessages={initialMessages} />
    </div>
  );
}

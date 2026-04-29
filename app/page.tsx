import { redirect } from 'next/navigation';
import Link from 'next/link';
import { supabaseAdmin } from '@/lib/supabase';

async function createConversation() {
  'use server';
  const { data } = await supabaseAdmin
    .from('conversations')
    .insert({ title: 'New Chat' })
    .select()
    .single();

  if (data) redirect(`/chat/${data.id}`);
}

export default async function HomePage() {
  const { data: conversations } = await supabaseAdmin
    .from('conversations')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(30);

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col">
      {/* Header */}
      <header className="px-6 py-5 border-b border-slate-700/50">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🏥</span>
            <div>
              <h1 className="text-xl font-bold text-white">BaseChat</h1>
              <p className="text-xs text-slate-400">HealthCare Database Assistant</p>
            </div>
          </div>
          <form action={createConversation}>
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-500 transition-colors px-4 py-2 rounded-xl text-sm font-medium"
            >
              + New Chat
            </button>
          </form>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 max-w-2xl mx-auto w-full px-6 py-8">
        {!conversations || conversations.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 gap-6 text-center">
            <div className="text-6xl">💬</div>
            <div>
              <p className="text-lg font-medium text-slate-300">No conversations yet</p>
              <p className="text-sm text-slate-500 mt-1">
                Start a new chat to query the healthcare database
              </p>
            </div>
            <form action={createConversation}>
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-500 transition-colors px-6 py-3 rounded-xl font-medium"
              >
                Start your first chat
              </button>
            </form>
          </div>
        ) : (
          <div className="space-y-2">
            <p className="text-xs text-slate-500 uppercase tracking-wider mb-4">
              Recent Conversations
            </p>
            {conversations.map((conv) => (
              <Link
                key={conv.id}
                href={`/chat/${conv.id}`}
                className="flex items-center justify-between px-4 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700/50 hover:border-slate-600 transition-all group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="text-slate-400 group-hover:text-blue-400 transition-colors">
                    💬
                  </span>
                  <span className="text-slate-200 truncate text-sm">{conv.title}</span>
                </div>
                <span className="text-slate-600 text-xs shrink-0 ml-4">
                  {new Date(conv.created_at).toLocaleDateString()}
                </span>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

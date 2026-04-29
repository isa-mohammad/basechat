'use client';

import { useChat } from '@ai-sdk/react';
import { DefaultChatTransport, UIMessage, isTextUIPart, isToolUIPart } from 'ai';
import { useState, useRef, useEffect, useMemo } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { SQLOutput } from '@/components/ai/sql-output';

interface ChatInterfaceProps {
  conversationId: string;
  initialMessages?: UIMessage[];
}

export function ChatInterface({ conversationId, initialMessages = [] }: ChatInterfaceProps) {
  const transport = useMemo(
    () => new DefaultChatTransport({ body: { conversationId } }),
    [conversationId],
  );

  const { messages, sendMessage, status } = useChat({
    transport,
    messages: initialMessages,
  });

  const [input, setInput] = useState('');
  const isLoading = status === 'streaming' || status === 'submitted';
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  function handleSubmit(e: { preventDefault(): void }) {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    sendMessage({ text: input });
    setInput('');
  }

  const suggestions = [
    'Show all doctors and their specialties',
    'How many appointments are there by status?',
    'List patients with upcoming appointments',
    'What are the most common vault item categories?',
  ];

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center gap-4 mt-16">
            <div className="text-5xl">🏥</div>
            <p className="text-lg font-medium text-slate-400">
              Ask anything about the HealthCare database
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm max-w-xl w-full mt-2">
              {suggestions.map((s) => (
                <button
                  key={s}
                  onClick={() => setInput(s)}
                  className="text-left px-3 py-2 rounded-lg border border-slate-700 bg-slate-800/50 hover:bg-slate-700 transition-colors text-slate-400 hover:text-slate-200"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {message.role === 'assistant' && (
              <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-sm shrink-0 mt-1">
                AI
              </div>
            )}

            <div
              className={`max-w-3xl rounded-2xl px-5 py-3 ${
                message.role === 'user'
                  ? 'bg-blue-600 text-white rounded-br-sm'
                  : 'bg-slate-800 text-slate-200 rounded-bl-sm'
              }`}
            >
              {message.parts.map((part, i) => {
                if (isTextUIPart(part)) {
                  if (!part.text) return null;
                  if (message.role === 'user') {
                    return (
                      <p key={i} className="text-sm leading-relaxed whitespace-pre-wrap">
                        {part.text}
                      </p>
                    );
                  }
                  return (
                    <div key={i} className="prose prose-sm prose-invert max-w-none
                      prose-p:leading-relaxed prose-p:my-1
                      prose-headings:text-slate-100 prose-headings:font-semibold prose-headings:my-2
                      prose-strong:text-slate-100 prose-strong:font-semibold
                      prose-code:text-blue-300 prose-code:bg-slate-900/60 prose-code:px-1 prose-code:py-0.5 prose-code:rounded prose-code:text-xs prose-code:before:content-none prose-code:after:content-none
                      prose-pre:bg-slate-900/60 prose-pre:rounded-lg prose-pre:text-xs
                      prose-ul:my-1 prose-ol:my-1 prose-li:my-0.5
                      prose-table:text-xs prose-thead:border-slate-600 prose-tbody:border-slate-700
                      prose-th:text-slate-300 prose-th:font-semibold prose-th:px-3 prose-th:py-1.5
                      prose-td:text-slate-300 prose-td:px-3 prose-td:py-1.5
                      prose-a:text-blue-400 prose-blockquote:border-slate-600 prose-blockquote:text-slate-400
                      prose-hr:border-slate-700">
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>
                        {part.text}
                      </ReactMarkdown>
                    </div>
                  );
                }

                if (isToolUIPart(part)) {
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  const p = part as any;
                  if (!p.type?.startsWith('tool-executeQuery')) return null;

                  return (
                    <div key={i} className="mt-3">
                      <div className="text-xs text-slate-400 bg-slate-900/60 rounded-lg px-3 py-2 font-mono break-all">
                        <span className="text-blue-400 font-semibold">SQL:</span>{' '}
                        {p.input?.sql}
                      </div>

                      {p.state === 'output-available' ? (
                        p.output?.error ? (
                          <p className="mt-2 text-red-400 text-sm">Error: {p.output.error}</p>
                        ) : (
                          <SQLOutput data={p.output?.rows ?? []} />
                        )
                      ) : p.state === 'output-error' ? (
                        <p className="mt-2 text-red-400 text-sm">{p.errorText}</p>
                      ) : (
                        <p className="mt-2 text-slate-400 text-xs animate-pulse">
                          Executing query…
                        </p>
                      )}
                    </div>
                  );
                }

                return null;
              })}
            </div>

            {message.role === 'user' && (
              <div className="w-8 h-8 rounded-full bg-slate-600 flex items-center justify-center text-sm shrink-0 mt-1">
                U
              </div>
            )}
          </div>
        ))}

        {isLoading && messages[messages.length - 1]?.role === 'user' && (
          <div className="flex gap-3 justify-start">
            <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-sm shrink-0">
              AI
            </div>
            <div className="bg-slate-800 rounded-2xl rounded-bl-sm px-5 py-4">
              <div className="flex gap-1.5">
                {[0, 150, 300].map((d) => (
                  <span
                    key={d}
                    className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"
                    style={{ animationDelay: `${d}ms` }}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="px-6 py-4 border-t border-slate-700/50 bg-slate-900/50">
        <form onSubmit={handleSubmit} className="flex gap-3">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about patients, appointments, doctors…"
            className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="bg-blue-600 hover:bg-blue-500 disabled:opacity-40 disabled:cursor-not-allowed px-5 py-3 rounded-xl text-white text-sm font-medium transition-colors"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
}

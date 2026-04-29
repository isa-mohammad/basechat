'use client';

import { useChat, Message } from 'ai/react';
import { useRef, useEffect } from 'react';
import { SQLOutput } from '@/components/ai/sql-output';

interface ChatInterfaceProps {
  conversationId: string;
  initialMessages?: Message[];
}

type QueryResult = { rows: Record<string, unknown>[]; error?: string };

export function ChatInterface({ conversationId, initialMessages = [] }: ChatInterfaceProps) {
  const { messages, input, handleInputChange, handleSubmit, status } = useChat({
    api: '/api/chat',
    body: { conversationId },
    initialMessages,
  });

  const isLoading = status === 'streaming' || status === 'submitted';
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center gap-4 text-slate-500 mt-16">
            <div className="text-5xl">🏥</div>
            <p className="text-lg font-medium text-slate-400">
              Ask anything about the HealthCare database
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm max-w-xl w-full mt-2">
              {[
                'Show all doctors and their specialties',
                'How many appointments were completed?',
                'List patients with upcoming appointments',
                'What are the most common vault item categories?',
              ].map((suggestion) => (
                <button
                  key={suggestion}
                  onClick={() => {
                    const event = {
                      target: { value: suggestion },
                    } as React.ChangeEvent<HTMLInputElement>;
                    handleInputChange(event);
                  }}
                  className="text-left px-3 py-2 rounded-lg border border-slate-700 bg-slate-800/50 hover:bg-slate-700 transition-colors text-slate-400 hover:text-slate-200"
                >
                  {suggestion}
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
              <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-sm flex-shrink-0 mt-1">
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
              {message.content && (
                <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
              )}

              {message.toolInvocations?.map((invocation) => {
                if (invocation.toolName !== 'executeQuery') return null;

                return (
                  <div key={invocation.toolCallId} className="mt-3">
                    <div className="text-xs text-slate-400 bg-slate-900/60 rounded-lg px-3 py-2 font-mono break-all">
                      <span className="text-blue-400 font-semibold">SQL:</span>{' '}
                      {invocation.args.sql}
                    </div>

                    {invocation.state === 'result' ? (
                      'error' in (invocation.result as QueryResult) &&
                      (invocation.result as QueryResult).error ? (
                        <p className="mt-2 text-red-400 text-sm">
                          Error: {(invocation.result as QueryResult).error}
                        </p>
                      ) : (
                        <SQLOutput data={(invocation.result as QueryResult).rows} />
                      )
                    ) : (
                      <p className="mt-2 text-slate-400 text-xs animate-pulse">
                        Executing query…
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            {message.role === 'user' && (
              <div className="w-8 h-8 rounded-full bg-slate-600 flex items-center justify-center text-sm flex-shrink-0 mt-1">
                U
              </div>
            )}
          </div>
        ))}

        {isLoading && messages[messages.length - 1]?.role === 'user' && (
          <div className="flex gap-3 justify-start">
            <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-sm flex-shrink-0">
              AI
            </div>
            <div className="bg-slate-800 rounded-2xl rounded-bl-sm px-5 py-4">
              <div className="flex gap-1.5 items-center">
                <span
                  className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"
                  style={{ animationDelay: '0ms' }}
                />
                <span
                  className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"
                  style={{ animationDelay: '150ms' }}
                />
                <span
                  className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"
                  style={{ animationDelay: '300ms' }}
                />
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
            onChange={handleInputChange}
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

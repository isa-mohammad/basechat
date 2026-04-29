import { streamText, convertToModelMessages, UIMessage } from 'ai';
import { google } from '@ai-sdk/google';
import { z } from 'zod';
import { supabaseAdmin } from '@/lib/supabase';
import { buildSystemPrompt } from '@/lib/prompts';

export async function POST(req: Request) {
  const body = await req.json();
  const messages: UIMessage[] = body.messages ?? [];
  const conversationId: string | undefined = body.conversationId;

  const lastMsg = messages[messages.length - 1];
  if (lastMsg?.role === 'user' && conversationId) {
    const textPart = lastMsg.parts?.find((p) => p.type === 'text') as
      | { type: 'text'; text: string }
      | undefined;
    const content = textPart?.text ?? '';

    if (content) {
      const isFirst = messages.length === 1;
      const saves: Promise<unknown>[] = [
        supabaseAdmin.from('messages').insert({
          conversation_id: conversationId,
          role: 'user',
          content,
        }),
      ];
      if (isFirst) {
        saves.push(
          supabaseAdmin
            .from('conversations')
            .update({ title: content.slice(0, 60) })
            .eq('id', conversationId),
        );
      }
      await Promise.all(saves);
    }
  }

  const modelMessages = await convertToModelMessages(messages);

  const result = streamText({
    model: google('gemini-3.0-flash'),
    system: buildSystemPrompt(),
    messages: modelMessages,
    tools: {
      executeQuery: {
        description:
          'Execute a read-only SQL SELECT query on the healthcare database to answer the user question.',
        parameters: z.object({
          sql: z.string().describe('A valid PostgreSQL SELECT query'),
          explanation: z.string().describe('What this query retrieves'),
        }),
        execute: async ({ sql }) => {
          const { data, error } = await supabaseAdmin.rpc('read_only_query', { query: sql });
          if (error) return { error: error.message, rows: [] };
          return { rows: Array.isArray(data) ? data : [] };
        },
      },
    },
    maxSteps: 5,
    onFinish: async ({ text }) => {
      if (conversationId && text) {
        await supabaseAdmin.from('messages').insert({
          conversation_id: conversationId,
          role: 'assistant',
          content: text,
        });
      }
    },
  });

  return result.toUIMessageStreamResponse();
}

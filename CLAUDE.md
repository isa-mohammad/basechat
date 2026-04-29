BaseChat: Technical Implementation Guide
1. Project Overview
BaseChat is a micro-SaaS that allows users to interact with their Supabase (PostgreSQL) databases using natural language. It leverages Generative UI to render tables, charts, and SQL explanations directly in the chat interface.

Core Tech Stack
Framework: Next.js (App Router).

Backend/Auth/DB: Supabase (PostgreSQL).

Styling: Tailwind CSS.

AI Orchestration: Vercel AI SDK or LangChain.

Manifest Context: claude.md for agentic development.

2. Initial Setup
Supabase Schema
Initialize your PostgreSQL database with the necessary tables for conversation history and database metadata.

SQL
-- Store chat sessions
create table conversations (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references auth.users not null,
  title text,
  created_at timestamp with time zone default now()
);

-- Store message history with AI-generated SQL
create table messages (
  id uuid primary key default uuid_generate_v4(),
  conversation_id uuid references conversations on delete cascade,
  role text check (role in ('user', 'assistant')),
  content text,
  generated_sql text, -- Store SQL for transparency
  created_at timestamp with time zone default now()
);
Next.js Directory Structure
Follow a modular approach to separate AI logic from UI components.

Plaintext
/app
  /api
    /chat
      route.ts      # Main AI streaming endpoint
  /chat
    [id]
      page.tsx      # Individual chat sessions
/components
  /ai
    sql-output.tsx  # Generative UI for SQL tables
    chart-gen.tsx   # Dynamic Recharts integration
/lib
  supabase.ts       # Supabase client initialization
  prompts.ts        # System prompts for SQL generation
3. The AI Implementation (api/chat/route.ts)
To make BaseChat work, the AI needs to understand the database schema. You must pass the schema as context in the system prompt.

TypeScript
import { createResource } from 'ai';
import { supabaseAdmin } from '@/lib/supabase';

export async function POST(req: Request) {
  const { messages, databaseId } = await req.json();

  // 1. Fetch schema metadata from Supabase
  const { data: schema } = await supabaseAdmin
    .rpc('get_schema_metadata', { db_id: databaseId });

  // 2. Initialize AI Stream with System Prompt
  const response = await streamText({
    model: openai('gpt-4o'),
    system: `You are a SQL expert for Supabase. 
             Use the following schema: ${JSON.stringify(schema)}.
             Always return valid PostgreSQL.`,
    messages,
    // Generative UI Tool Calling
    tools: {
      executeQuery: {
        description: 'Run generated SQL on the user database',
        parameters: z.object({ sql: z.string() }),
        execute: async ({ sql }) => {
          const { data } = await supabaseAdmin.rpc('read_only_query', { query: sql });
          return data;
        }
      }
    }
  });

  return response.toAIStreamResponse();
}
4. UI/UX: Generative Components
The "magic" of BaseChat happens when the AI doesn't just send text, but renders a dynamic component.

Dynamic Table Component
Use a generic table component that can handle any JSON array returned by the SQL query.

TypeScript
export function SQLOutput({ data }: { data: any[] }) {
  if (!data || data.length === 0) return <p>No results found.</p>;

  const headers = Object.keys(data[0]);

  return (
    <div className="overflow-x-auto rounded-lg border border-slate-700">
      <table className="min-w-full divide-y divide-slate-700 bg-slate-900">
        <thead>
          <tr>
            {headers.map(h => <th key={h} className="px-4 py-2 text-left text-xs font-medium uppercase text-slate-400">{h}</th>)}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-700">
          {data.map((row, i) => (
            <tr key={i}>
              {headers.map(h => <td key={h} className="px-4 py-2 text-sm text-slate-300">{row[h]}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
5. Deployment & Security
Read-Only Access: Ensure the rpc function used by the AI uses a restricted PostgreSQL role that cannot drop tables or access sensitive auth data.

Environment Variables: Store your SUPABASE_SERVICE_ROLE_KEY securely in Vercel.

Edge Runtime: Use Next.js Edge Runtime for the chat API to reduce latency for global users.

Pro-Tip for 2026 Development
As a senior dev, always keep your claude.md file updated in the root directory. This file should contain:

Project Rules: e.g., "Always use TypeScript types, never any."

Tech Manifest: Detailed descriptions of your Supabase Edge Functions and Tailwind configuration.

State Management: Explicit instructions on how you handle React.memo for chat message performance.
import { supabaseAdmin } from '@/lib/supabase';

export async function POST() {
  const { data, error } = await supabaseAdmin
    .from('conversations')
    .insert({ title: 'New Chat' })
    .select()
    .single();

  if (error || !data) {
    return Response.json({ error: error?.message ?? 'Failed to create conversation' }, { status: 500 });
  }

  return Response.json({ id: data.id });
}

import { supabaseAdmin } from '@/lib/supabase';
import { createSupabaseServerClient } from '@/lib/supabase-server';

export async function POST() {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { data, error } = await supabaseAdmin
    .from('conversations')
    .insert({ title: 'New Chat', user_id: user.id })
    .select()
    .single();

  if (error || !data) {
    return Response.json({ error: error?.message ?? 'Failed to create conversation' }, { status: 500 });
  }

  return Response.json({ id: data.id });
}

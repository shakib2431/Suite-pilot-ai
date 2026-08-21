import ChatInterface from '@/components/chat/ChatInterface';
import { createClient } from '@/lib/supabase/server';
import { notFound } from 'next/navigation';

export default async function ConversationPage({ params }: { params: { id: string } }) {
  const supabase = await createClient();
  const { id } = params;

  const { data: conv, error: convError } = await supabase
    .from('conversations')
    .select('mode')
    .eq('id', id)
    .single();

  if (convError || !conv) return notFound();

  const { data: messages, error: msgError } = await supabase
    .from('messages')
    .select('role, content')
    .eq('conversation_id', id)
    .order('created_at', { ascending: true });

  if (msgError) return notFound();

  return (
    <div className="flex-1 h-full relative">
      <ChatInterface 
        initialConversationId={id} 
        initialMode={conv.mode as any} 
        initialMessages={messages} 
      />
    </div>
  );
}
import ChatInterface from '@/components/chat/ChatInterface';

export default function DashboardPage() {
  // Empty state, new conversation
  return (
    <div className="flex-1 h-full relative">
      <ChatInterface />
    </div>
  );
}
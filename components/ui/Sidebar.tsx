"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { PlusCircle, MessageSquare, Crown, Zap } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Sidebar() {
  const pathname = usePathname();
  const [conversations, setConversations] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/conversations')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) setConversations(data);
      })
      .catch(() => {});
  }, [pathname]); // Refresh when path changes

  return (
    <aside className="w-72 bg-[#0a0a0a] border-r border-gray-800 flex flex-col h-full">
      <div className="p-6 border-b border-gray-800 flex items-center gap-3">
        <div className="bg-blue-600 text-white p-1.5 rounded-lg"><Zap size={20} /></div>
        <span className="text-lg font-bold text-white tracking-tight">SuitePilot AI</span>
      </div>
      
      <div className="p-4">
        <Link href="/dashboard" className="flex items-center gap-2 w-full px-4 py-3 bg-white/5 hover:bg-white/10 border border-gray-700 rounded-lg text-sm font-medium text-white transition-colors">
          <PlusCircle size={16} /> New Chat
        </Link>
      </div>

      <nav className="flex-1 overflow-y-auto p-4 space-y-1">
        <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 px-2">Recent History</div>
        {conversations.length === 0 ? (
          <p className="text-xs text-gray-600 px-2 italic">No conversations yet.</p>
        ) : (
          conversations.map(conv => (
            <Link 
              key={conv.id} 
              href={`/dashboard/c/${conv.id}`}
              className={`flex items-center gap-3 w-full text-left px-3 py-2.5 text-sm rounded-lg transition-colors truncate ${pathname === `/dashboard/c/${conv.id}` ? 'bg-blue-600/10 text-blue-400 font-medium' : 'text-gray-400 hover:bg-gray-800 hover:text-gray-200'}`}
            >
              <MessageSquare size={14} className="shrink-0" />
              <span className="truncate">{conv.title}</span>
            </Link>
          ))
        )}
      </nav>
      
      <div className="p-4 border-t border-gray-800 bg-[#111111]">
        <Link href="/upgrade" className="flex items-center justify-between w-full p-3 bg-gradient-to-r from-blue-900/30 to-purple-900/30 hover:from-blue-900/50 hover:to-purple-900/50 border border-blue-800/30 rounded-xl transition-colors group">
          <div className="flex items-center gap-2">
            <Crown size={16} className="text-yellow-500" />
            <div className="text-left">
              <div className="text-sm font-semibold text-white">Upgrade to Pro</div>
              <div className="text-xs text-gray-400">Unlimited Expert Access</div>
            </div>
          </div>
        </Link>
      </div>
    </aside>
  );
}
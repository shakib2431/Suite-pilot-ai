"use client";
import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import MarkdownRenderer from "./MarkdownRenderer";
import { Loader2, Send } from "lucide-react";

type Mode = "general" | "suitescript" | "workflow" | "saved_search" | "troubleshoot" | "integration" | "pdf";

interface Message {
  role: string;
  content: string;
}

export default function ChatInterface({ 
  initialConversationId, 
  initialMode = "general",
  initialMessages = []
}: { 
  initialConversationId?: string, 
  initialMode?: Mode,
  initialMessages?: Message[] 
}) {
  const router = useRouter();
  const [input, setInput] = useState("");
  const [mode, setMode] = useState<Mode>(initialMode);
  const [conversationId, setConversationId] = useState<string | undefined>(initialConversationId);
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [isLoading, setIsLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || isLoading) return;
    
    const userMsg = input;
    setInput("");
    setMessages(prev => [...prev, { role: "user", content: userMsg }]);
    setIsLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMsg, mode, conversationId })
      });

      if (!res.ok) {
         const data = await res.json();
         throw new Error(data.error || "Failed to send message");
      }

      // Update URL if this is a new conversation
      const newConvId = res.headers.get('x-conversation-id');
      if (newConvId && !conversationId) {
        setConversationId(newConvId);
        window.history.replaceState(null, '', `/dashboard/c/${newConvId}`);
        router.refresh(); // Refresh sidebar
      }

      const reader = res.body?.getReader();
      const decoder = new TextDecoder();
      let aiContent = "";

      setMessages(prev => [...prev, { role: "assistant", content: "" }]);

      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          const chunk = decoder.decode(value, { stream: true });
          aiContent += chunk;
          
          setMessages(prev => {
            const newMsgs = [...prev];
            newMsgs[newMsgs.length - 1].content = aiContent;
            return newMsgs;
          });
        }
      }
    } catch (error: any) {
      alert(error.message);
      setMessages(prev => prev.slice(0, -1)); // Revert optimistic message on error
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#0a0a0a]">
      <div className="border-b border-gray-800 p-4 bg-[#111111] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3 w-full max-w-md">
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Expert Mode:</label>
          <select 
            value={mode} 
            onChange={(e) => setMode(e.target.value as Mode)}
            disabled={!!conversationId && messages.length > 0} // Lock mode after first message
            className="flex-1 bg-[#1a1a1a] border border-gray-700 rounded-md p-2 text-sm text-white focus:outline-none focus:border-blue-500 disabled:opacity-50"
          >
            <option value="general">Functional Consultant</option>
            <option value="suitescript">SuiteScript 2.1 Expert</option>
            <option value="workflow">Workflow Builder</option>
            <option value="saved_search">Saved Search / Formula</option>
            <option value="troubleshoot">Error Analyzer</option>
            <option value="integration">Integration Architect</option>
            <option value="pdf">Advanced PDF Template</option>
          </select>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 sm:p-8 space-y-8 scroll-smooth">
        {messages.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-center max-w-2xl mx-auto space-y-4">
                <div className="w-16 h-16 bg-blue-600/10 rounded-2xl flex items-center justify-center mb-4">
                  <span className="text-3xl text-blue-500">⚡</span>
                </div>
                <h2 className="text-2xl font-bold text-white">How can I help with NetSuite today?</h2>
                <p className="text-gray-400">Select an expert mode above and describe your requirement, paste a script, or drop an error log.</p>
            </div>
        )}
        {messages.map((msg, i) => (
          <div key={i} className={`flex flex-col max-w-4xl mx-auto ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
            <span className={`text-xs font-bold uppercase mb-2 ${msg.role === 'user' ? 'text-gray-500 mr-2' : 'text-blue-500 ml-2'}`}>
              {msg.role === 'user' ? 'You' : 'SuitePilot'}
            </span>
            <div className={`p-5 rounded-2xl ${msg.role === 'user' ? 'bg-[#1e1e1e] border border-gray-700 text-gray-200' : 'bg-transparent w-full'}`}>
              {msg.role === 'user' ? (
                <div className="whitespace-pre-wrap">{msg.content}</div>
              ) : (
                <MarkdownRenderer content={msg.content} />
              )}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="max-w-4xl mx-auto flex items-center gap-3 text-blue-500 ml-2 mt-4">
            <Loader2 size={16} className="animate-spin" />
            <span className="text-sm font-medium">Analyzing NetSuite architecture...</span>
          </div>
        )}
        <div ref={bottomRef} className="h-4" />
      </div>
      
      <div className="p-4 bg-[#111111] border-t border-gray-800">
        <div className="max-w-4xl mx-auto relative flex items-end gap-2 bg-[#1a1a1a] border border-gray-700 rounded-xl focus-within:border-blue-500 transition-colors p-2">
          <textarea 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendMessage();
              }
            }}
            placeholder="E.g., Write a Map/Reduce script to update inventory..."
            className="flex-1 bg-transparent border-none outline-none text-white resize-none max-h-48 min-h-[44px] p-2 overflow-y-auto"
            rows={1}
            style={{ fieldSizing: 'content' } as any} // modern css feature
          />
          <button 
            onClick={sendMessage}
            disabled={isLoading || !input.trim()}
            className="p-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg disabled:opacity-50 transition-colors shrink-0 mb-0.5 mr-0.5"
          >
            <Send size={18} />
          </button>
        </div>
        <p className="text-center text-xs text-gray-600 mt-3">SuitePilot can make mistakes. Always verify scripts in a Sandbox environment.</p>
      </div>
    </div>
  );
}
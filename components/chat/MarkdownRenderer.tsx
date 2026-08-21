"use client";
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/cjs/styles/prism';
import { Check, Copy } from 'lucide-react';
import { useState } from 'react';

export default function MarkdownRenderer({ content }: { content: string }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        code({ node, inline, className, children, ...props }: any) {
          const match = /language-(\w+)/.exec(className || '');
          const codeString = String(children).replace(/\n$/, '');
          
          if (!inline && match) {
            return (
              <div className="relative group my-4 rounded-md overflow-hidden bg-[#1e1e1e] border border-gray-700">
                <div className="flex items-center justify-between px-4 py-2 bg-[#2d2d2d] text-xs text-gray-400">
                  <span>{match[1]}</span>
                  <CopyButton text={codeString} />
                </div>
                <SyntaxHighlighter
                  style={vscDarkPlus as any}
                  language={match[1]}
                  PreTag="div"
                  customStyle={{ margin: 0, padding: '1rem', background: 'transparent' }}
                  {...props}
                >
                  {codeString}
                </SyntaxHighlighter>
              </div>
            );
          }
          return (
            <code className="bg-gray-800 px-1.5 py-0.5 rounded text-sm text-blue-300" {...props}>
              {children}
            </code>
          );
        },
        h1: ({children}) => <h1 className="text-2xl font-bold mt-6 mb-4 text-white border-b border-gray-700 pb-2">{children}</h1>,
        h2: ({children}) => <h2 className="text-xl font-bold mt-5 mb-3 text-white">{children}</h2>,
        h3: ({children}) => <h3 className="text-lg font-semibold mt-4 mb-2 text-gray-200">{children}</h3>,
        p: ({children}) => <p className="mb-4 leading-relaxed text-gray-300">{children}</p>,
        ul: ({children}) => <ul className="list-disc pl-6 mb-4 space-y-1 text-gray-300">{children}</ul>,
        ol: ({children}) => <ol className="list-decimal pl-6 mb-4 space-y-1 text-gray-300">{children}</ol>,
        li: ({children}) => <li>{children}</li>,
        blockquote: ({children}) => <blockquote className="border-l-4 border-blue-500 pl-4 py-1 my-4 bg-gray-800/50 italic text-gray-400">{children}</blockquote>,
        table: ({children}) => <div className="overflow-x-auto mb-4"><table className="min-w-full divide-y divide-gray-700">{children}</table></div>,
        th: ({children}) => <th className="px-4 py-2 bg-gray-800 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">{children}</th>,
        td: ({children}) => <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-400 border-t border-gray-800">{children}</td>,
      }}
    >
      {content}
    </ReactMarkdown>
  );
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button onClick={handleCopy} className="hover:text-white transition-colors" title="Copy code">
      {copied ? <Check size={14} className="text-green-500" /> : <Copy size={14} />}
    </button>
  );
}
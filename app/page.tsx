import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';

export default async function LandingPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8 bg-[#0a0a0a] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-[#0a0a0a] to-[#0a0a0a]">
      <div className="absolute top-6 right-8">
        {user ? (
          <Link href="/dashboard" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Go to Dashboard &rarr;</Link>
        ) : (
          <Link href="/dashboard" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Sign In</Link>
        )}
      </div>
      <div className="max-w-5xl text-center space-y-8 z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-sm font-medium border border-blue-500/20 mb-4">
          <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
          NetSuite Copilot is Live
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white leading-tight">
          Your AI NetSuite <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Expert.</span>
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
          Stop digging through SuiteAnswers. Get instant, production-ready help with SuiteScript 2.1, Workflows, Saved Searches, Integrations, and complex architectural troubleshooting.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
          <Link href="/dashboard" className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl transition-all shadow-lg shadow-blue-900/50 flex items-center justify-center gap-2">
            Start Solving for Free
          </Link>
          <Link href="#features" className="px-8 py-4 bg-[#1a1a1a] hover:bg-[#252525] border border-gray-800 text-white font-semibold rounded-xl transition-all flex items-center justify-center">
            View Features
          </Link>
        </div>
      </div>
      <p className="fixed bottom-6 text-xs text-gray-600 text-center w-full">
        SuitePilot AI is an independent product and is not affiliated with or endorsed by Oracle or NetSuite.
      </p>
    </main>
  );
}
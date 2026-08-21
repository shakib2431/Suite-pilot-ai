import Link from 'next/link';
import { Check } from 'lucide-react';

export default function UpgradePage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center p-8">
      <div className="max-w-3xl w-full">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">Upgrade to SuitePilot Pro</h1>
          <p className="text-gray-400">Unlock the full power of your AI NetSuite Architect.</p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {/* Free Tier */}
          <div className="bg-[#111] border border-gray-800 rounded-2xl p-8 flex flex-col">
            <h3 className="text-xl font-semibold text-white mb-2">Free Plan</h3>
            <div className="text-3xl font-bold text-white mb-6">$0<span className="text-lg text-gray-500 font-normal">/mo</span></div>
            <ul className="space-y-4 mb-8 flex-1">
              <li className="flex items-center gap-3 text-gray-300"><Check size={18} className="text-gray-600" /> 15 AI Requests / Day</li>
              <li className="flex items-center gap-3 text-gray-300"><Check size={18} className="text-gray-600" /> All Expert Modes</li>
              <li className="flex items-center gap-3 text-gray-300"><Check size={18} className="text-gray-600" /> Basic Chat History</li>
            </ul>
            <Link href="/dashboard" className="w-full py-3 text-center rounded-lg border border-gray-700 text-white hover:bg-gray-800 transition-colors">
              Current Plan
            </Link>
          </div>

          {/* Pro Tier */}
          <div className="bg-gradient-to-b from-[#1a1a2e] to-[#111] border border-blue-500/30 rounded-2xl p-8 flex flex-col relative overflow-hidden">
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-blue-500 to-cyan-400"></div>
            <h3 className="text-xl font-semibold text-blue-400 mb-2">Pro</h3>
            <div className="text-3xl font-bold text-white mb-6">$5<span className="text-lg text-gray-500 font-normal">/mo</span></div>
            <ul className="space-y-4 mb-8 flex-1">
              <li className="flex items-center gap-3 text-gray-200"><Check size={18} className="text-blue-500" /> Unlimited AI Requests</li>
              <li className="flex items-center gap-3 text-gray-200"><Check size={18} className="text-blue-500" /> Advanced File Upload Analysis</li>
              <li className="flex items-center gap-3 text-gray-200"><Check size={18} className="text-blue-500" /> Unlimited Project Workspaces</li>
              <li className="flex items-center gap-3 text-gray-200"><Check size={18} className="text-blue-500" /> Priority Model Routing</li>
            </ul>
            {/* Stripe Integration Placeholder - In production, this hits an API route to create a Stripe Checkout Session */}
            <button className="w-full py-3 text-center rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium transition-colors shadow-lg shadow-blue-900/50">
              Upgrade Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
import React from 'react';
import { CreditCard, Bell, Shield, Key, Sparkles } from 'lucide-react';

export default function Settings() {
  return (
    <div className="space-y-6">
      <div className="bg-black/40 border border-white/10 rounded-3xl p-6 md:p-8">
        <h3 className="text-sm font-bold uppercase tracking-widest text-white mb-6 flex items-center gap-2">
          <Shield className="w-5 h-5 text-purple-400" />
          Account Security
        </h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-2xl">
            <div>
              <p className="font-bold text-sm text-white">Password</p>
              <p className="text-xs text-gray-500 font-medium">Last changed 3 months ago</p>
            </div>
            <button className="px-4 py-2 bg-white/10 hover:bg-white/20 transition-colors rounded-full text-xs font-bold uppercase tracking-widest text-white">
              Update
            </button>
          </div>
          <div className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-2xl">
            <div>
              <p className="font-bold text-sm text-white">Two-Factor Authentication</p>
              <p className="text-xs text-gray-500 font-medium">Add an extra layer of security</p>
            </div>
            <button className="px-4 py-2 bg-purple-500/20 text-purple-400 border border-purple-500/30 hover:bg-purple-500/30 transition-colors rounded-full text-xs font-bold uppercase tracking-widest">
              Enable
            </button>
          </div>
        </div>
      </div>

      <div className="bg-black/40 border border-white/10 rounded-3xl p-6 md:p-8">
        <h3 className="text-sm font-bold uppercase tracking-widest text-white mb-6 flex items-center gap-2">
          <CreditCard className="w-5 h-5 text-blue-400" />
          Billing & Subscription
        </h3>
        <div className="p-6 bg-gradient-to-br from-purple-900/40 to-blue-900/40 border border-purple-500/30 rounded-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-6 opacity-20 pointer-events-none">
            <Sparkles className="w-24 h-24 text-white" />
          </div>
          <span className="px-3 py-1 bg-white/10 rounded-full text-[10px] font-bold uppercase tracking-widest text-white mb-4 inline-block">Current Plan</span>
          <h4 className="text-2xl font-black uppercase tracking-tighter mb-2">Pro Tier</h4>
          <p className="text-sm text-gray-300 font-medium max-w-sm mb-6">You have access to all premium features, custom themes, and advanced analytics.</p>
          <div className="flex gap-4">
            <button className="px-6 py-2 bg-white text-black rounded-full text-xs font-bold uppercase tracking-widest hover:shadow-[0_0_20px_white] transition-all">
              Manage Plan
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

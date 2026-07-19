import React from 'react';
import { Eye, Users, MousePointerClick, TrendingUp } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

const data = [
  { name: 'Mon', views: 400, visitors: 240 },
  { name: 'Tue', views: 300, visitors: 139 },
  { name: 'Wed', views: 550, visitors: 380 },
  { name: 'Thu', views: 450, visitors: 300 },
  { name: 'Fri', views: 700, visitors: 480 },
  { name: 'Sat', views: 850, visitors: 600 },
  { name: 'Sun', views: 900, visitors: 650 },
];

export default function Analytics() {
  const stats = [
    { label: 'Total Views', value: '4,150', icon: Eye, change: '+12.5%' },
    { label: 'Unique Visitors', value: '2,789', icon: Users, change: '+8.2%' },
    { label: 'Link Clicks', value: '842', icon: MousePointerClick, change: '+24.1%' },
    { label: 'Click Rate', value: '20.2%', icon: TrendingUp, change: '+4.3%' },
  ];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {stats.map((stat, i) => (
          <div key={i} className="bg-black/40 border border-white/10 rounded-3xl p-6 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-full blur-[40px] group-hover:bg-purple-500/10 transition-colors" />
            <div className="flex justify-between items-start mb-4 relative z-10">
              <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                <stat.icon className="w-5 h-5 text-purple-400" />
              </div>
              <span className="text-xs font-bold text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded-full border border-emerald-400/20">
                {stat.change}
              </span>
            </div>
            <div className="relative z-10">
              <p className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-1">{stat.label}</p>
              <h3 className="text-3xl font-black tracking-tighter">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-black/40 border border-white/10 rounded-3xl p-6 md:p-8">
        <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-8">Traffic Overview</h3>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#a855f7" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#a855f7" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorVisitors" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
              <XAxis dataKey="name" stroke="#ffffff40" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#ffffff40" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#050505', borderRadius: '16px', border: '1px solid #ffffff20', fontWeight: 'bold' }}
                itemStyle={{ fontSize: '14px' }}
              />
              <Area type="monotone" dataKey="views" stroke="#a855f7" strokeWidth={3} fillOpacity={1} fill="url(#colorViews)" />
              <Area type="monotone" dataKey="visitors" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorVisitors)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

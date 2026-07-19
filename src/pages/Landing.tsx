import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Gamepad2, Layout, Link as LinkIcon, Music, Settings, Sparkles, User, Zap } from 'lucide-react';
import { cn } from '../lib/utils';

function FeatureCard({ icon: Icon, title, description, delay }: { icon: any, title: string, description: string, delay: number }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      className="p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800 backdrop-blur-sm hover:border-purple-500/50 transition-colors group"
    >
      <div className="h-12 w-12 rounded-full bg-purple-500/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
        <Icon className="w-6 h-6 text-purple-400" />
      </div>
      <h3 className="text-xl font-bold mb-2 text-zinc-100">{title}</h3>
      <p className="text-zinc-400">{description}</p>
    </motion.div>
  );
}

export default function Landing() {
  return (
    <div className="min-h-screen relative overflow-hidden flex flex-col bg-[#050505] text-white">
      {/* Animated Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-900/30 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-blue-900/20 rounded-full blur-[140px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-pink-900/10 rounded-full blur-[160px] rotate-12" />
      </div>

      <nav className="relative z-10 flex items-center justify-between px-6 py-8 md:px-12">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-purple-500 via-pink-500 to-blue-500 rounded-lg flex items-center justify-center shadow-[0_0_20px_rgba(168,85,247,0.5)]">
            <span className="text-2xl font-black italic">P</span>
          </div>
          <span className="text-2xl font-black tracking-tighter uppercase hidden sm:block">Profile<span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">XP</span></span>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/login" className="px-6 py-2 text-sm font-bold uppercase tracking-tighter text-white hover:text-purple-400 transition-colors">Login</Link>
          <Link to="/login" className="px-6 py-2 bg-white text-black text-sm font-bold uppercase tracking-tighter rounded-full hover:shadow-[0_0_25px_white] transition-all">
            Get Started
          </Link>
        </div>
      </nav>

      <main className="relative z-10 flex-1 flex flex-col items-center pt-24 px-6 text-center md:px-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, type: 'spring' }}
          className="max-w-4xl"
        >
          <div className="inline-block px-4 py-1 rounded-full border border-purple-500/30 bg-purple-500/10 text-xs font-bold text-purple-400 uppercase tracking-widest mb-6">Level up your link-in-bio</div>
          <h1 className="text-5xl md:text-7xl font-black leading-[0.9] tracking-tighter mb-6 uppercase text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.8)]">
            THE ULTIMATE<br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-blue-400 drop-shadow-[0_0_20px_rgba(236,72,153,0.8)]">GAMING HUB.</span>
          </h1>
          <p className="text-lg text-gray-400 max-w-md mx-auto leading-relaxed mb-10">
            Share everything with one beautiful link. Custom themes, music player, detailed analytics, and full AI support.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/login" className="px-8 py-4 rounded-full bg-white text-black font-bold uppercase tracking-tighter hover:bg-zinc-200 transition-all flex items-center gap-2 hover:shadow-[0_0_25px_white]">
              Claim your Profile <Zap className="w-5 h-5" />
            </Link>
          </div>
        </motion.div>

        <div className="mt-32 w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-24">
          <FeatureCard 
            icon={User} 
            title="Gaming Profile" 
            description="Customize your own profile exactly how you want. Add banners, animated avatars, and more."
            delay={0.2}
          />
          <FeatureCard 
            icon={Music} 
            title="Music" 
            description="Play Spotify, SoundCloud, YouTube Music or uploaded MP3 automatically on your profile."
            delay={0.3}
          />
          <FeatureCard 
            icon={Layout} 
            title="Themes" 
            description="100+ color themes, custom gradients, glow effects, and animated backgrounds."
            delay={0.4}
          />
          <FeatureCard 
            icon={Gamepad2} 
            title="Stats" 
            description="Display live stats from Discord, Steam, Valorant, Fortnite, Minecraft, Twitch, and more."
            delay={0.5}
          />
          <FeatureCard 
            icon={LinkIcon} 
            title="Links" 
            description="Unlimited social links. Drag and drop ordering, verified icons, and custom styling."
            delay={0.6}
          />
          <FeatureCard 
            icon={Sparkles} 
            title="AI Assistant" 
            description="Generate professional bios, clan descriptions, and username ideas with our built-in AI."
            delay={0.7}
          />
        </div>
      </main>
    </div>
  );
}

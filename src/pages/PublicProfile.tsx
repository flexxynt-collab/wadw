import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { db } from '../lib/firebase';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { ProfileData } from '../store/useStore';
import { motion } from 'framer-motion';
import MusicPlayer from '../components/MusicPlayer';

export default function PublicProfile() {
  const { username } = useParams<{ username: string }>();
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProfile() {
      try {
        const q = query(collection(db, 'users'), where('username', '==', username));
        const querySnapshot = await getDocs(q);
        if (!querySnapshot.empty) {
          setProfile(querySnapshot.docs[0].data() as ProfileData);
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    if (username) loadProfile();
  }, [username]);

  if (loading) {
    return <div className="h-screen w-screen flex items-center justify-center bg-[#050505] text-white">Loading...</div>;
  }

  if (!profile) {
    return (
      <div className="h-screen w-screen flex flex-col items-center justify-center bg-[#050505] text-white gap-4">
        <h1 className="text-4xl font-black">404</h1>
        <p className="text-zinc-400">Profile not found.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center py-20 px-6 relative overflow-hidden bg-[#050505] text-white"
         style={{
           backgroundImage: profile.backgroundUrl ? `url(${profile.backgroundUrl})` : undefined,
           backgroundSize: 'cover',
           backgroundPosition: 'center',
         }}
    >
      {/* Dynamic Background based on Theme/Glow */}
      <div className={`absolute inset-0 z-0 pointer-events-none ${profile.backgroundUrl ? 'bg-black/60 backdrop-blur-xl' : ''}`}>
        {!profile.backgroundUrl && <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-purple-900/20 rounded-full blur-[150px]" />}
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-[360px] relative z-10 flex flex-col items-center bg-white/5 backdrop-blur-2xl rounded-[40px] border border-white/10 shadow-2xl overflow-hidden pb-10"
      >
        <div className="h-32 w-full bg-zinc-800 relative mb-16">
          {profile.bannerUrl ? (
            <img src={profile.bannerUrl} alt="Banner" className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-indigo-900 to-purple-900" />
          )}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2">
            <div className="w-24 h-24 rounded-full border-[6px] border-[#1a1a1a] bg-gray-800 overflow-hidden relative group shadow-[0_0_20px_rgba(168,85,247,0.3)]">
              {profile.avatarUrl ? (
                <img src={profile.avatarUrl} alt={profile.displayName} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full bg-zinc-800" />
              )}
            </div>
          </div>
        </div>

        <h1 className="text-2xl font-bold tracking-tight text-center px-6">{profile.displayName || profile.username}</h1>
        <p className="text-sm text-purple-400 font-medium mb-4 text-center px-6">@{profile.username}</p>
        
        {profile.bio && (
          <p className="text-zinc-400 text-center mb-6 px-6 text-sm max-w-sm">{profile.bio}</p>
        )}

        {profile.socials && profile.socials.length > 0 && (
          <div className="flex justify-center flex-wrap gap-4 mb-8 px-6">
            {profile.socials.map((social) => (
              <a 
                key={social.platform} 
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-white/5 rounded-lg border border-white/10 w-12 h-12 flex items-center justify-center hover:bg-white/10 transition-colors text-xl"
                title={social.platform}
              >
                {social.platform === 'Discord' && '🎮'}
                {social.platform === 'Twitch' && '📺'}
                {social.platform === 'Twitter' && '🐦'}
                {social.platform === 'Instagram' && '📸'}
                {social.platform === 'YouTube' && '▶️'}
                {!['Discord', 'Twitch', 'Twitter', 'Instagram', 'YouTube'].includes(social.platform) && '🔗'}
              </a>
            ))}
          </div>
        )}

        <div className="w-full space-y-3 px-6">
          {(profile.musicUrl || (profile.playlist && profile.playlist.length > 0)) && (
            <div className="mb-6">
              <MusicPlayer url={profile.musicUrl} playlist={profile.playlist} loopMusic={profile.loopMusic} />
            </div>
          )}
          {profile.links && profile.links.length > 0 ? (
            profile.links.map((link, i) => (
              <motion.a 
                key={link.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full py-3 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center px-5 text-sm font-medium hover:bg-white/10 hover:border-purple-500/50 hover:shadow-[0_0_20px_rgba(147,51,234,0.2)] transition-all transform hover:scale-[1.02]"
              >
                {link.title}
              </motion.a>
            ))
          ) : (
            <div className="text-center text-zinc-500 text-sm py-4">No links added yet.</div>
          )}
        </div>
      </motion.div>
    </div>
  );
}

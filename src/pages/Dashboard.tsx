import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LogOut, Settings as SettingsIcon, Layout, Link as LinkIcon, Music, BarChart2, Sparkles, User, Save, Plus, Trash2, GripVertical, ExternalLink } from 'lucide-react';
import { useStore, ProfileData, ProfileLink, SocialLink } from '../store/useStore';
import { auth, db, logout } from '../lib/firebase';
import { doc, setDoc } from 'firebase/firestore';

const TABS = [
  { id: 'appearance', label: 'Appearance', icon: Layout },
  { id: 'links', label: 'Links', icon: LinkIcon },
  { id: 'socials', label: 'Socials', icon: User },
  { id: 'music', label: 'Music', icon: Music },
  { id: 'analytics', label: 'Analytics', icon: BarChart2 },
  { id: 'ai', label: 'AI Assistant', icon: Sparkles },
  { id: 'settings', label: 'Settings', icon: SettingsIcon },
];

const AVAILABLE_SOCIALS = ['Discord', 'Steam', 'GitHub', 'Twitter', 'Instagram', 'Twitch', 'YouTube', 'TikTok'];

import AIAssistant from '../components/AIAssistant';
import Analytics from '../components/Analytics';
import Settings from '../components/Settings';
import MusicPlayer from '../components/MusicPlayer';
import ImageUpload from '../components/ImageUpload';

export default function Dashboard() {
  const { user, profile, setProfile } = useStore();
  const [activeTab, setActiveTab] = useState('appearance');
  const [isSaving, setIsSaving] = useState(false);
  
  const [formData, setFormData] = useState<Partial<ProfileData>>({
    username: profile?.username || '',
    displayName: profile?.displayName || '',
    bio: profile?.bio || '',
    theme: profile?.theme || 'dark',
    links: profile?.links || [],
    socials: profile?.socials || [],
    musicUrl: profile?.musicUrl || '',
  });

  useEffect(() => {
    if (profile) {
      setFormData(profile);
    } else if (user) {
      setFormData(prev => ({
        ...prev,
        username: user.email?.split('@')[0] || 'user' + Math.floor(Math.random()*1000)
      }));
    }
  }, [profile, user]);

  const handleSave = async () => {
    if (!user) return;
    setIsSaving(true);
    try {
      const docRef = doc(db, 'users', user.uid);
      const newProfile = { ...profile, ...formData } as ProfileData;
      await setDoc(docRef, newProfile, { merge: true });
      setProfile(newProfile);
    } catch (e) {
      console.error(e);
      alert('Failed to save');
    } finally {
      setIsSaving(false);
    }
  };

  const addLink = () => {
    const newLink: ProfileLink = {
      id: Math.random().toString(36).substr(2, 9),
      title: '',
      url: '',
      isActive: true,
    };
    setFormData(prev => ({ ...prev, links: [...(prev.links || []), newLink] }));
  };

  const updateLink = (id: string, updates: Partial<ProfileLink>) => {
    setFormData(prev => ({
      ...prev,
      links: prev.links?.map(link => link.id === id ? { ...link, ...updates } : link)
    }));
  };

  const removeLink = (id: string) => {
    setFormData(prev => ({ ...prev, links: prev.links?.filter(link => link.id !== id) }));
  };

  const addSocial = (platform: string) => {
    if (formData.socials?.find(s => s.platform === platform)) return;
    setFormData(prev => ({
      ...prev,
      socials: [...(prev.socials || []), { platform, url: '' }]
    }));
  };

  const updateSocial = (platform: string, url: string) => {
    setFormData(prev => ({
      ...prev,
      socials: prev.socials?.map(s => s.platform === platform ? { ...s, url } : s)
    }));
  };

  const removeSocial = (platform: string) => {
    setFormData(prev => ({
      ...prev,
      socials: prev.socials?.filter(s => s.platform !== platform)
    }));
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white flex overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/10 bg-[#050505] p-6 flex flex-col z-20 relative">
        <div className="flex items-center gap-2 mb-10">
          <div className="w-8 h-8 bg-gradient-to-br from-purple-500 via-pink-500 to-blue-500 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(168,85,247,0.5)]">
            <span className="text-xl font-black italic">P</span>
          </div>
          <span className="text-xl font-black tracking-tighter uppercase">Profile<span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">XP</span></span>
        </div>
        
        <nav className="flex-1 space-y-1">
          {TABS.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors font-bold uppercase tracking-widest text-xs ${
                activeTab === tab.id 
                  ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20' 
                  : 'text-gray-500 hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </nav>

        <div className="pt-6 border-t border-white/10 mt-auto">
          <div className="flex items-center gap-3 mb-4 px-2">
            <div className="w-10 h-10 rounded-full bg-gray-800 border-2 border-[#1a1a1a] overflow-hidden">
              {user?.photoURL && <img src={user.photoURL} alt="Avatar" className="w-full h-full object-cover" />}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-white truncate">{user?.displayName}</p>
              <p className="text-xs text-gray-500 truncate">{user?.email}</p>
            </div>
          </div>
          <button 
            onClick={logout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-500 hover:text-red-400 hover:bg-red-500/10 transition-colors font-bold uppercase tracking-widest text-xs"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-10 overflow-y-auto relative z-10">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-900/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-blue-900/10 rounded-full blur-[140px]" />
        </div>
        
        <div className="max-w-4xl mx-auto relative z-10">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-black text-white uppercase tracking-tighter">{activeTab}</h1>
            <div className="flex items-center gap-4">
              <a 
                href={`/${formData.username}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-transparent border border-white/20 hover:bg-white/5 text-white font-bold uppercase tracking-tighter transition-all"
              >
                <ExternalLink className="w-4 h-4" />
                Preview Profile
              </a>
              <button 
                onClick={handleSave}
                disabled={isSaving}
                className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-white hover:bg-gray-200 disabled:bg-gray-600 disabled:text-gray-400 text-black font-bold uppercase tracking-tighter transition-all hover:shadow-[0_0_20px_white]"
              >
                <Save className="w-4 h-4" />
                {isSaving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-[40px] p-8 backdrop-blur-2xl shadow-2xl min-h-[500px]">
            {activeTab === 'appearance' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <ImageUpload
                    label="Avatar (1:1)"
                    value={formData.avatarUrl || ''}
                    onChange={(url) => setFormData({...formData, avatarUrl: url})}
                    maxWidth={512}
                    maxHeight={512}
                    aspectRatio={1}
                  />
                  <ImageUpload
                    label="Profile Banner (3:1)"
                    value={formData.bannerUrl || ''}
                    onChange={(url) => setFormData({...formData, bannerUrl: url})}
                    maxWidth={1200}
                    maxHeight={400}
                    aspectRatio={3}
                  />
                </div>
                <ImageUpload
                  label="Background Theme (16:9)"
                  value={formData.backgroundUrl || ''}
                  onChange={(url) => setFormData({...formData, backgroundUrl: url})}
                  maxWidth={1920}
                  maxHeight={1080}
                  aspectRatio={16/9}
                />
                <div>
                  <label className="block text-sm font-bold uppercase tracking-widest text-gray-500 mb-2">Username</label>
                  <input 
                    type="text" 
                    value={formData.username}
                    onChange={(e) => setFormData({...formData, username: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none transition-all font-medium"
                  />
                  <p className="text-xs text-gray-500 mt-2 font-medium">profilexp.com/{formData.username}</p>
                </div>
                <div>
                  <label className="block text-sm font-bold uppercase tracking-widest text-gray-500 mb-2">Display Name</label>
                  <input 
                    type="text" 
                    value={formData.displayName}
                    onChange={(e) => setFormData({...formData, displayName: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none transition-all font-medium"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold uppercase tracking-widest text-gray-500 mb-2">Bio</label>
                  <textarea 
                    value={formData.bio}
                    onChange={(e) => setFormData({...formData, bio: e.target.value})}
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none transition-all resize-none font-medium"
                    placeholder="Tell the world about yourself..."
                  />
                </div>
              </div>
            )}

            {activeTab === 'links' && (
              <div className="space-y-6">
                <button 
                  onClick={addLink}
                  className="w-full py-4 rounded-xl border border-dashed border-white/20 text-gray-400 hover:text-white hover:border-purple-500 hover:bg-purple-500/10 transition-colors flex items-center justify-center gap-2 font-bold uppercase tracking-widest text-xs"
                >
                  <Plus className="w-5 h-5" />
                  Add New Link
                </button>

                <div className="space-y-4">
                  <AnimatePresence>
                    {formData.links?.map((link, index) => (
                      <motion.div 
                        key={link.id}
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="p-4 bg-black/40 rounded-xl border border-white/10 flex gap-4 items-start group"
                      >
                        <button className="mt-2 text-gray-600 hover:text-white cursor-grab">
                          <GripVertical className="w-5 h-5" />
                        </button>
                        <div className="flex-1 space-y-3">
                          <input 
                            type="text" 
                            placeholder="Title" 
                            value={link.title}
                            onChange={(e) => updateLink(link.id, { title: e.target.value })}
                            className="w-full bg-transparent border-b border-white/10 pb-1 text-white placeholder:text-gray-600 focus:border-purple-500 focus:outline-none transition-colors font-bold"
                          />
                          <input 
                            type="url" 
                            placeholder="URL" 
                            value={link.url}
                            onChange={(e) => updateLink(link.id, { url: e.target.value })}
                            className="w-full bg-transparent border-b border-white/10 pb-1 text-purple-400 placeholder:text-gray-600 focus:border-purple-500 focus:outline-none transition-colors text-sm font-medium"
                          />
                        </div>
                        <button 
                          onClick={() => removeLink(link.id)}
                          className="p-2 text-gray-600 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </div>
            )}

            {activeTab === 'socials' && (
              <div className="space-y-8">
                <div className="flex flex-wrap gap-2">
                  {AVAILABLE_SOCIALS.map(platform => {
                    const isActive = formData.socials?.some(s => s.platform === platform);
                    return (
                      <button
                        key={platform}
                        onClick={() => isActive ? removeSocial(platform) : addSocial(platform)}
                        className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-colors border ${
                          isActive 
                            ? 'bg-purple-500/20 border-purple-500 text-purple-300'
                            : 'bg-black/40 border-white/10 text-gray-500 hover:bg-white/5 hover:text-white'
                        }`}
                      >
                        {isActive ? '✓ ' : '+ '}{platform}
                      </button>
                    );
                  })}
                </div>

                <div className="space-y-4">
                  <AnimatePresence>
                    {formData.socials?.map(social => (
                      <motion.div
                        key={social.platform}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="flex items-center gap-4 bg-black/40 p-4 rounded-xl border border-white/10">
                          <div className="w-24 font-bold text-white text-sm uppercase tracking-widest">{social.platform}</div>
                          <input 
                            type="url"
                            placeholder={`https://${social.platform.toLowerCase()}.com/username`}
                            value={social.url}
                            onChange={(e) => updateSocial(social.platform, e.target.value)}
                            className="flex-1 bg-transparent border-none focus:outline-none text-purple-400 placeholder:text-gray-600 text-sm font-medium"
                          />
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </div>
            )}

            {activeTab === 'music' && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-bold uppercase tracking-widest text-gray-500 mb-2">Smart Music Search</label>
                  <div className="flex gap-4 mb-8">
                    <input 
                      type="text" 
                      id="musicSearchQuery"
                      placeholder="e.g. Blinding Lights The Weeknd"
                      className="flex-1 px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none transition-all font-medium"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          const el = document.getElementById('searchMusicBtn');
                          if (el) el.click();
                        }
                      }}
                    />
                    <button 
                      id="searchMusicBtn"
                      onClick={async () => {
                        const input = document.getElementById('musicSearchQuery') as HTMLInputElement;
                        const query = input.value;
                        if (!query) return;
                        
                        try {
                          const res = await fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(query)}&limit=1&entity=song`);
                          const data = await res.json();
                          if (data.results && data.results.length > 0) {
                            const track = data.results[0];
                            const previewUrl = track.previewUrl;
                            const title = `${track.trackName} - ${track.artistName}`;
                            
                            const newPlaylist = [...(formData.playlist || []), {
                              id: Date.now().toString(),
                              title,
                              url: previewUrl
                            }];
                            
                            setFormData({
                              ...formData, 
                              playlist: newPlaylist,
                              musicUrl: formData.musicUrl || '' // keep for legacy support if needed
                            });
                          } else {
                            alert('No song found for that query.');
                          }
                        } catch (err) {
                          console.error(err);
                          alert('Error searching for song.');
                        }
                      }}
                      className="px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold uppercase tracking-widest text-xs transition-colors"
                    >
                      Add to Playlist
                    </button>
                  </div>
                  
                  {/* Playlist Render */}
                  {formData.playlist && formData.playlist.length > 0 && (
                    <div className="mb-6 space-y-2">
                      <label className="block text-sm font-bold uppercase tracking-widest text-gray-500 mb-2">Current Playlist</label>
                      {formData.playlist.map((track, i) => (
                        <div key={track.id} className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10">
                          <div className="flex items-center gap-3 truncate">
                            <span className="text-xs text-zinc-500">{i + 1}</span>
                            <span className="text-sm text-white font-medium truncate">{track.title}</span>
                          </div>
                          <button 
                            onClick={() => {
                              const newP = formData.playlist?.filter(t => t.id !== track.id);
                              setFormData({...formData, playlist: newP});
                            }}
                            className="p-2 text-zinc-500 hover:text-red-400 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                      
                      <div className="flex items-center justify-between pt-4 mt-4 border-t border-white/10">
                        <label className="text-sm font-bold uppercase tracking-widest text-gray-300">Loop Playlist / Track</label>
                        <button
                          onClick={() => setFormData({...formData, loopMusic: !formData.loopMusic})}
                          className={`w-12 h-6 rounded-full transition-colors relative ${formData.loopMusic ? 'bg-purple-500' : 'bg-zinc-700'}`}
                        >
                          <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${formData.loopMusic ? 'left-7' : 'left-1'}`} />
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="relative flex items-center py-4 mb-4">
                    <div className="flex-grow border-t border-zinc-800"></div>
                    <span className="flex-shrink-0 mx-4 text-zinc-500 text-sm font-medium uppercase tracking-widest text-xs">Or manually enter Legacy URL</span>
                    <div className="flex-grow border-t border-zinc-800"></div>
                  </div>

                  <label className="block text-sm font-bold uppercase tracking-widest text-gray-500 mb-2">Legacy Player URL (Spotify, SoundCloud, YouTube, Apple Music)</label>
                  <input 
                    type="url" 
                    placeholder="https://open.spotify.com/track/..."
                    value={formData.musicUrl}
                    onChange={(e) => setFormData({...formData, musicUrl: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none transition-all font-medium"
                  />
                  <p className="text-xs text-zinc-500 mt-2 font-medium">Clear the playlist above to use the legacy URL embed.</p>
                </div>
              </div>
            )}
            
            {activeTab === 'analytics' && <Analytics />}
            {activeTab === 'ai' && <AIAssistant />}
            {activeTab === 'settings' && <Settings />}
          </div>
        </div>
      </main>
      
      {/* Live Preview Pane */}
      <aside className="w-[400px] border-l border-white/10 bg-[#050505] p-6 flex flex-col items-center justify-center hidden lg:flex relative overflow-hidden z-20">
         <div className="absolute inset-0 bg-gradient-to-b from-purple-500/5 to-transparent pointer-events-none" />
         <div className="w-[320px] h-[650px] bg-[#050505] border border-white/10 rounded-[40px] shadow-2xl relative overflow-hidden flex flex-col items-center pt-0 pb-6 overflow-y-auto no-scrollbar"
              style={{
                backgroundImage: formData.backgroundUrl ? `url(${formData.backgroundUrl})` : undefined,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
         >
            <div className={`absolute inset-0 z-[-1] ${formData.backgroundUrl ? 'bg-black/60 backdrop-blur-xl' : 'bg-white/5 backdrop-blur-3xl'}`} />
            {!formData.backgroundUrl && <div className="absolute top-[-50px] left-1/2 -translate-x-1/2 w-48 h-48 bg-purple-900/30 blur-[50px] rounded-full z-[-1]" />}
            
            {/* Phone Notch */}
            <div className="absolute top-0 inset-x-0 h-6 flex justify-center sticky z-50">
              <div className="w-24 h-full bg-black rounded-b-3xl"></div>
            </div>
            
            {/* Banner */}
            <div className="w-full h-32 bg-zinc-800 shrink-0 relative">
              {formData.bannerUrl ? (
                <img src={formData.bannerUrl} alt="Banner" className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full bg-gradient-to-r from-purple-900/50 to-blue-900/50" />
              )}
            </div>

            {/* Profile Content */}
            <div className="w-24 h-24 rounded-full border-[4px] border-[#1a1a1a] bg-gray-800 shadow-[0_0_15px_rgba(168,85,247,0.3)] overflow-hidden shrink-0 -mt-12 relative z-10">
              {(formData.avatarUrl || user?.photoURL) ? (
                <img src={formData.avatarUrl || user?.photoURL || ''} alt="Avatar" className="w-full h-full object-cover" />
              ) : null}
            </div>
            <h2 className="text-xl font-bold text-white text-center mt-4 mb-1 w-full truncate px-4">{formData.displayName || 'Display Name'}</h2>
            <p className="text-sm text-purple-400 font-medium text-center mb-4 w-full truncate px-4">@{formData.username || 'username'}</p>
            <p className="text-xs text-gray-400 text-center mb-6 w-full break-words px-6">{formData.bio || 'Your bio will appear here...'}</p>
            
            {formData.socials && formData.socials.length > 0 && (
              <div className="flex flex-wrap justify-center gap-2 mb-6 px-4">
                {formData.socials.map((social, i) => (
                  <div key={i} className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-[10px] text-gray-400">
                    {social.platform[0]}
                  </div>
                ))}
              </div>
            )}

            <div className="w-full space-y-3 shrink-0 px-6">
              {(formData.musicUrl || (formData.playlist && formData.playlist.length > 0)) && (
                <div className="mb-4">
                  <MusicPlayer url={formData.musicUrl} playlist={formData.playlist} loopMusic={formData.loopMusic} />
                </div>
              )}
              {formData.links && formData.links.length > 0 ? (
                formData.links.map(link => (
                  <div key={link.id} className="w-full py-2 bg-white/5 border border-white/10 rounded-2xl text-center text-xs font-medium text-white truncate px-3">
                    {link.title || 'Link Title'}
                  </div>
                ))
              ) : (
                <>
                  <div className="w-full h-10 rounded-2xl bg-white/5 border border-white/10 animate-pulse"></div>
                  <div className="w-full h-10 rounded-2xl bg-white/5 border border-white/10 animate-pulse"></div>
                </>
              )}
            </div>
         </div>
      </aside>
    </div>
  );
}

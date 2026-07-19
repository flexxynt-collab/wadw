import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, Square, Repeat, SkipForward, SkipBack, Music } from 'lucide-react';
import { PlaylistItem } from '../store/useStore';

export default function MusicPlayer({ 
  url, 
  playlist = [], 
  loopMusic = false 
}: { 
  url?: string; 
  playlist?: PlaylistItem[]; 
  loopMusic?: boolean; 
}) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLooping, setIsLooping] = useState(loopMusic);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // If we only have legacy musicUrl and no playlist
  const legacyMode = playlist.length === 0 && !!url;
  
  // Create audio element if using playlist or itunes preview
  useEffect(() => {
    if (legacyMode && (url?.includes('spotify.com') || url?.includes('youtube.com') || url?.includes('youtu.be') || url?.includes('soundcloud.com') || url?.includes('music.apple.com'))) {
      // Legacy iframe embeds
      return;
    }
    
    if (!audioRef.current) {
      audioRef.current = new Audio();
    }
    
    const audio = audioRef.current;
    
    const handleEnded = () => {
      if (isLooping) {
        audio.play();
      } else if (playlist.length > 0) {
        if (currentIndex < playlist.length - 1) {
          setCurrentIndex(prev => prev + 1);
        } else {
          setIsPlaying(false);
        }
      } else {
        setIsPlaying(false);
      }
    };
    
    audio.addEventListener('ended', handleEnded);
    return () => {
      audio.removeEventListener('ended', handleEnded);
    };
  }, [currentIndex, isLooping, playlist, legacyMode, url]);

  useEffect(() => {
    if (!audioRef.current || legacyMode) return;
    
    const trackUrl = playlist.length > 0 ? playlist[currentIndex].url : url;
    if (trackUrl && audioRef.current.src !== trackUrl) {
      audioRef.current.src = trackUrl;
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Audio play failed:", e));
      }
    }
  }, [currentIndex, playlist, url, isPlaying, legacyMode]);

  useEffect(() => {
    if (!audioRef.current) return;
    audioRef.current.loop = playlist.length <= 1 && isLooping;
  }, [isLooping, playlist.length]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(e => console.error("Audio play failed:", e));
    }
    setIsPlaying(!isPlaying);
  };

  const stop = () => {
    if (!audioRef.current) return;
    audioRef.current.pause();
    audioRef.current.currentTime = 0;
    setIsPlaying(false);
  };

  const nextTrack = () => {
    if (playlist.length === 0) return;
    setCurrentIndex((prev) => (prev + 1) % playlist.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    if (playlist.length === 0) return;
    setCurrentIndex((prev) => (prev - 1 + playlist.length) % playlist.length);
    setIsPlaying(true);
  };

  const toggleLoop = () => {
    setIsLooping(!isLooping);
  };

  if (legacyMode && (url?.includes('spotify.com') || url?.includes('youtube.com') || url?.includes('youtu.be') || url?.includes('soundcloud.com') || (url?.includes('music.apple.com') && !url?.includes('audio-ssl.itunes.apple.com')))) {
    // Legacy iframe handling
    if (url.includes('spotify.com')) {
      return <iframe style={{ borderRadius: '12px' }} src={url.replace('spotify.com/', 'spotify.com/embed/')} width="100%" height="152" frameBorder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>;
    }
    if (url.includes('music.apple.com')) {
      return <iframe style={{ borderRadius: '12px' }} src={url.replace('music.apple.com', 'embed.music.apple.com')} width="100%" height="152" frameBorder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>;
    }
    if (url.includes('soundcloud.com')) {
      return <iframe style={{ borderRadius: '12px' }} width="100%" height="152" scrolling="no" frameBorder="no" allow="autoplay" src={`https://w.soundcloud.com/player/?url=${encodeURIComponent(url)}&auto_play=false&visual=true`}></iframe>;
    }
    if (url.includes('youtube.com') || url.includes('youtu.be')) {
      let videoId = '';
      if (url.includes('youtu.be/')) videoId = url.split('youtu.be/')[1].split('?')[0];
      else if (url.includes('watch?v=')) videoId = url.split('watch?v=')[1].split('&')[0];
      return <iframe style={{ borderRadius: '12px' }} width="100%" height="152" src={`https://www.youtube.com/embed/${videoId}?rel=0`} frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>;
    }
    return null;
  }

  const currentTrackName = playlist.length > 0 ? playlist[currentIndex].title : 'Audio Track';

  if (!url && playlist.length === 0) return null;

  return (
    <div className="w-full bg-black/60 backdrop-blur-md border border-white/10 rounded-2xl p-4 flex flex-col items-center">
      <div className="flex items-center gap-3 w-full mb-4 px-2">
        <div className="w-10 h-10 rounded-full bg-purple-500/20 flex flex-shrink-0 items-center justify-center">
          <Music className="w-5 h-5 text-purple-400" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-bold text-white truncate">{currentTrackName}</p>
          <p className="text-xs text-zinc-400">
            {playlist.length > 1 ? `Track ${currentIndex + 1} of ${playlist.length}` : 'Now Playing'}
          </p>
        </div>
      </div>
      
      <div className="flex items-center justify-center gap-4 w-full">
        <button onClick={toggleLoop} className={`p-2 rounded-full transition-colors ${isLooping ? 'text-purple-400 bg-purple-400/10' : 'text-zinc-500 hover:text-white'}`}>
          <Repeat className="w-5 h-5" />
        </button>
        
        {playlist.length > 1 && (
          <button onClick={prevTrack} className="p-2 text-zinc-300 hover:text-white transition-colors">
            <SkipBack className="w-5 h-5" />
          </button>
        )}
        
        <button onClick={togglePlay} className="w-12 h-12 flex items-center justify-center rounded-full bg-white text-black hover:scale-105 transition-transform">
          {isPlaying ? <Pause className="w-6 h-6 fill-black" /> : <Play className="w-6 h-6 fill-black translate-x-0.5" />}
        </button>
        
        <button onClick={stop} className="p-2 text-zinc-300 hover:text-white transition-colors">
          <Square className="w-5 h-5 fill-current" />
        </button>
        
        {playlist.length > 1 && (
          <button onClick={nextTrack} className="p-2 text-zinc-300 hover:text-white transition-colors">
            <SkipForward className="w-5 h-5" />
          </button>
        )}
      </div>
    </div>
  );
}

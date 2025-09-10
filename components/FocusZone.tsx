
import React, { useState, useRef, useEffect } from 'react';
import type { MusicTrack } from '../types';

const tracks: MusicTrack[] = [
    { id: 1, title: 'Alpha Waves', artist: 'Brain Beats', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
    { id: 2, title: 'Lo-fi Focus', artist: 'Chillhop', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' },
    { id: 3, title: 'Nature Ambience', artist: 'Earth Sounds', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' },
    { id: 4, title: 'Classical Study', artist: 'Bach', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3' },
];

const PlayIcon: React.FC<{className?:string}> = ({className}) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
);
const PauseIcon: React.FC<{className?:string}> = ({className}) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
);

const FocusZone: React.FC = () => {
    const [currentTrack, setCurrentTrack] = useState<MusicTrack | null>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const audioRef = useRef<HTMLAudioElement>(null);

    useEffect(() => {
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.play().catch(e => console.error("Audio play failed:", e));
            } else {
                audioRef.current.pause();
            }
        }
    }, [isPlaying]);
    
    useEffect(() => {
        if(audioRef.current && currentTrack) {
            audioRef.current.src = currentTrack.url;
            setIsPlaying(true);
        }
    }, [currentTrack]);

    const handlePlayPause = (track: MusicTrack) => {
        if (currentTrack?.id === track.id) {
            setIsPlaying(!isPlaying);
        } else {
            setCurrentTrack(track);
        }
    };

    return (
        <div>
            <h1 className="text-3xl font-bold text-dark-text-primary mb-2">Focus Zone</h1>
            <p className="text-md text-dark-text-secondary mb-8">Select a track to begin your focus session.</p>
            
            <audio ref={audioRef} onEnded={() => setIsPlaying(false)} />

            <div className="space-y-4 max-w-2xl mx-auto">
                {tracks.map(track => (
                    <div key={track.id} className="flex items-center justify-between bg-dark-card p-4 rounded-lg shadow-md">
                        <div>
                            <p className="text-lg font-semibold text-dark-text-primary">{track.title}</p>
                            <p className="text-sm text-dark-text-secondary">{track.artist}</p>
                        </div>
                        <button 
                            onClick={() => handlePlayPause(track)}
                            className="w-12 h-12 flex items-center justify-center rounded-full bg-brand-accent text-white hover:bg-pink-700 transition-colors"
                        >
                            {isPlaying && currentTrack?.id === track.id ? <PauseIcon className="w-6 h-6"/> : <PlayIcon className="w-6 h-6"/>}
                        </button>
                    </div>
                ))}
            </div>

            {currentTrack && (
                <div className="mt-8 p-6 bg-dark-card rounded-lg max-w-2xl mx-auto text-center">
                    <p className="text-dark-text-secondary">Now Playing</p>
                    <p className="text-xl font-bold text-brand-accent">{currentTrack.title}</p>
                </div>
            )}
        </div>
    );
};

export default FocusZone;

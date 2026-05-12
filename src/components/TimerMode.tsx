'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { getPostureIllustration } from './YogaIllustrations';
import { RoutinePosture } from '@/data/types';
import { 
  Play, Pause, SkipForward, SkipBack, X, Volume2, VolumeX, 
  ChevronLeft, ChevronRight, Clock, Flame 
} from 'lucide-react';

interface TimerModeProps {
  routine: {
    name: string;
    postures: RoutinePosture[];
  };
  onClose: () => void;
}

// Meditation bell / singing bowl sound generator
function playMeditationBell(ctx: AudioContext, isMuted: boolean, volume: number = 0.3) {
  if (isMuted) return;
  
  const now = ctx.currentTime;
  
  // Create a rich singing bowl / tingsha sound with harmonics
  // Fundamental frequency around 528 Hz (associated with healing)
  const fundamentalFreq = 528;
  
  // Create multiple oscillators for harmonic richness
  const harmonics = [1, 2, 3, 4.5, 6]; // Harmonic ratios
  const harmonicGains = [1, 0.5, 0.3, 0.2, 0.1]; // Decreasing amplitude
  
  const masterGain = ctx.createGain();
  masterGain.connect(ctx.destination);
  masterGain.gain.value = 0; // Start silent
  
  // Fade in quickly
  masterGain.gain.setValueAtTime(0, now);
  masterGain.gain.linearRampToValueAtTime(volume, now + 0.02);
  
  // Bell envelope - slow decay like a real singing bowl
  masterGain.gain.setValueAtTime(volume, now + 0.5);
  masterGain.gain.exponentialRampToValueAtTime(0.001, now + 4);
  
  // Create oscillators for each harmonic
  harmonics.forEach((harmonic, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.type = 'sine';
    osc.frequency.value = fundamentalFreq * harmonic;
    
    gain.gain.value = harmonicGains[i];
    
    osc.connect(gain);
    gain.connect(masterGain);
    
    osc.start(now);
    osc.stop(now + 4);
  });
  
  // Add a subtle high shimmer for tingsha-like quality
  const shimmerOsc = ctx.createOscillator();
  const shimmerGain = ctx.createGain();
  shimmerOsc.type = 'sine';
  shimmerOsc.frequency.value = 1056; // Octave above
  shimmerGain.gain.setValueAtTime(0.1, now);
  shimmerGain.gain.exponentialRampToValueAtTime(0.001, now + 2);
  shimmerOsc.connect(shimmerGain);
  shimmerGain.connect(masterGain);
  shimmerOsc.start(now);
  shimmerOsc.stop(now + 2);
}

// Gentle breath cue chime
function playBreathChime(ctx: AudioContext, isMuted: boolean) {
  if (isMuted) return;
  
  const now = ctx.currentTime;
  
  // Soft, high-pitched single chime
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  
  osc.type = 'sine';
  osc.frequency.value = 880; // A5 - clear and bright
  
  gain.gain.setValueAtTime(0, now);
  gain.gain.linearRampToValueAtTime(0.08, now + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 1.5);
  
  osc.connect(gain);
  gain.connect(ctx.destination);
  
  osc.start(now);
  osc.stop(now + 1.5);
}

export function TimerMode({ routine, onClose }: TimerModeProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [isPaused, setIsPaused] = useState(true); // Start paused, user presses play
  const [isMuted, setIsMuted] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [isStarted, setIsStarted] = useState(false);
  const audioContext = useRef<AudioContext | null>(null);
  const hasInitializedRef = useRef(false);

  const currentPosture = routine.postures[currentIndex];
  const totalDuration = routine.postures.reduce((acc, p) => acc + p.duration, 0);
  const elapsedTime = routine.postures
    .slice(0, currentIndex)
    .reduce((acc, p) => acc + p.duration, 0) + (currentPosture ? currentPosture.duration - timeRemaining : 0);

  // Initialize audio context
  useEffect(() => {
    audioContext.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    return () => {
      audioContext.current?.close();
    };
  }, []);

  // Initialize timer when component mounts or posture changes
  useEffect(() => {
    if (currentPosture && !hasInitializedRef.current) {
      setTimeRemaining(currentPosture.duration);
      hasInitializedRef.current = true;
    } else if (currentPosture && !isStarted) {
      setTimeRemaining(currentPosture.duration);
    }
  }, [currentIndex, currentPosture, isStarted]);

  // Play meditation bell
  const playBell = useCallback(() => {
    if (audioContext.current && !isMuted) {
      playMeditationBell(audioContext.current, isMuted, 0.25);
    }
  }, [isMuted]);

  // Play breath chime
  const playChime = useCallback(() => {
    if (audioContext.current && !isMuted) {
      playBreathChime(audioContext.current, isMuted);
    }
  }, [isMuted]);

  // Countdown timer
  useEffect(() => {
    // Don't start countdown until user presses play
    if (!isStarted || isPaused || !currentPosture || isComplete) return;

    const interval = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 1) {
          return 0;
        }
        
        // Play gentle chime at certain intervals (not beeps)
        if (prev === 10 || prev === 5) {
          playChime();
        }
        
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isStarted, isPaused, currentPosture, isComplete, playChime]);

  // Auto-advance to next posture when timer hits 0
  useEffect(() => {
    // Only auto-advance if we've started, not paused, and timer just hit 0
    if (!isStarted || isPaused || !currentPosture || isComplete) return;
    if (timeRemaining !== 0) return;
    
    // Play completion bell
    playBell();
    
    if (currentIndex < routine.postures.length - 1) {
      // Move to next pose after a moment
      setTimeout(() => {
        setCurrentIndex(prev => prev + 1);
        hasInitializedRef.current = false; // Reset so timer initializes properly
      }, 2000); // Longer delay for the bell to ring
    } else {
      setTimeout(() => {
        setIsComplete(true);
      }, 2000);
    }
  }, [timeRemaining, isStarted, isPaused, currentIndex, currentPosture, isComplete, routine.postures.length, playBell]);

  // Handle starting the practice
  const handleStart = useCallback(() => {
    // Resume audio context if suspended (browser autoplay policy)
    if (audioContext.current?.state === 'suspended') {
      audioContext.current.resume();
    }
    
    // Play initial meditation bell to welcome
    if (audioContext.current) {
      playMeditationBell(audioContext.current, isMuted, 0.3);
    }
    
    setIsStarted(true);
    setIsPaused(false);
  }, [isMuted, playBell]);

  const handleSkipBack = () => {
    if (currentIndex > 0) {
      hasInitializedRef.current = false;
      setCurrentIndex(prev => prev - 1);
    }
  };

  const handleSkipForward = () => {
    if (currentIndex < routine.postures.length - 1) {
      hasInitializedRef.current = false;
      setCurrentIndex(prev => prev + 1);
    }
  };

  const handleRestart = () => {
    hasInitializedRef.current = false;
    setCurrentIndex(0);
    setIsComplete(false);
    setIsPaused(true);
    setIsStarted(false);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = currentPosture ? ((currentPosture.duration - timeRemaining) / currentPosture.duration) * 100 : 0;

  // Completion screen
  if (isComplete) {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-green-500 to-emerald-600 flex flex-col items-center justify-center text-white z-50">
        <div className="text-center px-8">
          <span className="text-8xl mb-6 block">🧘</span>
          <h2 className="text-3xl font-bold mb-2">Namaste!</h2>
          <p className="text-xl text-green-100 mb-8">You completed {routine.name}</p>
          <div className="flex items-center justify-center gap-2 text-green-100 mb-8">
            <Clock size={18} />
            <span>{Math.round(totalDuration / 60)} minutes</span>
            <span className="mx-2">•</span>
            <Flame size={18} />
            <span>{routine.postures.length} poses</span>
          </div>
          <div className="flex gap-4">
            <button
              onClick={handleRestart}
              className="px-6 py-3 bg-white/20 hover:bg-white/30 rounded-full font-medium transition-colors"
            >
              Practice Again
            </button>
            <button
              onClick={onClose}
              className="px-6 py-3 bg-white text-green-600 hover:bg-green-50 rounded-full font-medium transition-colors"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Pre-start screen
  if (!isStarted) {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-orange-500 to-amber-500 flex flex-col z-50">
        {/* Header */}
        <div className="flex items-center justify-between p-4 text-white/80">
          <div />
          <div className="text-center">
            <p className="text-sm font-medium">{routine.name}</p>
            <p className="text-xs opacity-70">{routine.postures.length} poses</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-white">
          {/* Large meditation illustration */}
          <svg 
            viewBox="0 0 100 100" 
            className="w-32 h-32 mb-6"
            style={{ filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.2))' }}
            dangerouslySetInnerHTML={{ __html: getPostureIllustration(routine.postures[0]?.id || 'mountain') }}
          />
          <h2 className="text-2xl font-bold text-center mb-2">{routine.name}</h2>
          <p className="text-white/80 text-center mb-8">
            {routine.postures.length} poses • {Math.round(totalDuration / 60)} minutes
          </p>
          
          {/* Pose preview */}
          <div className="flex gap-2 mb-8 overflow-x-auto max-w-full px-4">
            {routine.postures.slice(0, 6).map((posture, i) => (
              <div
                key={i}
                className="shrink-0 w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center"
              >
                <svg 
                  viewBox="0 0 100 100" 
                  className="w-10 h-10"
                  dangerouslySetInnerHTML={{ __html: getPostureIllustration(posture.id) }}
                />
              </div>
            ))}
            {routine.postures.length > 6 && (
              <div className="shrink-0 w-14 h-14 bg-white/10 rounded-xl flex items-center justify-center text-sm text-white/60">
                +{routine.postures.length - 6}
              </div>
            )}
          </div>

          <button
            onClick={handleStart}
            className="px-8 py-4 bg-white text-orange-500 rounded-full text-lg font-semibold hover:bg-green-50 transition-colors flex items-center gap-3"
          >
            <Play size={24} />
            Begin Practice
          </button>
          
          <p className="text-white/60 text-sm mt-4">
            Tap to start with a meditation bell
          </p>
        </div>
      </div>
    );
  }

  if (!currentPosture) return null;

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-orange-500 to-amber-500 flex flex-col z-50">
      {/* Header */}
      <div className="flex items-center justify-between p-4 text-white/80">
        <button
          onClick={onClose}
          className="p-2 hover:bg-white/10 rounded-full transition-colors"
        >
          <X size={24} />
        </button>
        <div className="text-center">
          <p className="text-sm font-medium">{routine.name}</p>
          <p className="text-xs opacity-70">Pose {currentIndex + 1} of {routine.postures.length}</p>
        </div>
        <button
          onClick={() => setIsMuted(!isMuted)}
          className="p-2 hover:bg-white/10 rounded-full transition-colors"
        >
          {isMuted ? <VolumeX size={24} /> : <Volume2 size={24} />}
        </button>
      </div>

      {/* Progress bar */}
      <div className="h-1 bg-white/20">
        <div 
          className="h-full bg-white transition-all duration-300"
          style={{ width: `${(elapsedTime / totalDuration) * 100}%` }}
        />
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 text-white">
        {/* Posture illustration */}
        <div className={`w-44 h-44 rounded-full bg-white/20 flex items-center justify-center mb-6 transition-all duration-300 ${timeRemaining <= 5 && !isPaused ? 'animate-pulse' : ''}`}>
          <svg 
            viewBox="0 0 100 100" 
            className="w-36 h-36 text-white"
            dangerouslySetInnerHTML={{ __html: getPostureIllustration(currentPosture.id) }}
          />
        </div>
        
        <h2 className="text-3xl font-bold text-center mb-2">{currentPosture.name}</h2>
        <p className="text-xl text-white/80 italic mb-2">{currentPosture.sanskrit}</p>
        
        {/* Timer */}
        <div className="relative w-32 h-32 mt-6 mb-6">
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="64"
              cy="64"
              r="58"
              fill="none"
              stroke="rgba(255,255,255,0.2)"
              strokeWidth="6"
            />
            <circle
              cx="64"
              cy="64"
              r="58"
              fill="none"
              stroke="white"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 58}`}
              strokeDashoffset={`${2 * Math.PI * 58 * (1 - progress / 100)}`}
              className="transition-all duration-1000"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-4xl font-bold">{formatTime(timeRemaining)}</span>
          </div>
        </div>

        {/* Breath cue */}
        {currentPosture.details?.breath && (
          <p className="text-center text-white/80 text-sm max-w-xs mb-4">
            {currentPosture.details.breath}
          </p>
        )}

        {/* Focus points */}
        {showDetails && currentPosture.details && (
          <div className="bg-white/10 rounded-2xl p-4 max-w-xs mb-4">
            <h4 className="font-medium mb-2">Focus Points:</h4>
            <ul className="text-sm text-white/80 space-y-1">
              {currentPosture.details.focusPoints.map((point, i) => (
                <li key={i} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-white rounded-full" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        )}

        <button
          onClick={() => setShowDetails(!showDetails)}
          className="text-white/60 text-sm hover:text-white transition-colors"
        >
          {showDetails ? 'Hide details' : 'Show details'}
        </button>
      </div>

      {/* Navigation */}
      <div className="p-6 flex items-center justify-center gap-8">
        <button
          onClick={handleSkipBack}
          disabled={currentIndex === 0}
          className="p-4 bg-white/10 hover:bg-white/20 rounded-full transition-colors disabled:opacity-30"
        >
          <SkipBack size={24} />
        </button>
        
        <button
          onClick={() => setIsPaused(!isPaused)}
          className="p-6 bg-white text-orange-500 hover:bg-green-50 rounded-full transition-colors"
        >
          {isPaused ? <Play size={32} /> : <Pause size={32} />}
        </button>
        
        <button
          onClick={handleSkipForward}
          disabled={currentIndex === routine.postures.length - 1}
          className="p-4 bg-white/10 hover:bg-white/20 rounded-full transition-colors disabled:opacity-30"
        >
          <SkipForward size={24} />
        </button>
      </div>

      {/* Pose thumbnails */}
      <div className="h-20 bg-white/10 px-4 pb-4 flex gap-2 overflow-x-auto">
        {routine.postures.map((posture, index) => (
          <button
            key={posture.id + index}
            onClick={() => {
              hasInitializedRef.current = false;
              setCurrentIndex(index);
            }}
            className={`shrink-0 w-14 h-14 rounded-xl flex items-center justify-center transition-all ${
              index === currentIndex 
                ? 'bg-white ring-2 ring-white scale-110' 
                : index < currentIndex
                ? 'opacity-50'
                : 'opacity-70 hover:opacity-100'
            }`}
          >
            <svg 
              viewBox="0 0 100 100" 
              className="w-10 h-10"
              style={{ color: index === currentIndex ? '#f97316' : 'white' }}
              dangerouslySetInnerHTML={{ __html: getPostureIllustration(posture.id) }}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

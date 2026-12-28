import { appStorage } from '../lib/appStorage';
import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Flag, Volume2, VolumeX, Timer, Shield, Award, Clock, CheckCircle, ChevronDown, ChevronUp } from 'lucide-react';

interface LapTime {
  id: string;
  lapNumber: number;
  timeMs: number;
  formatted: string;
  diffFormatted: string;
}

interface MissionClockProps {
  mapName?: string;
  mapId?: string;
  onSaveRunTime?: (timeMs: number, formatted: string) => void;
  className?: string;
}

export const MissionClock: React.FC<MissionClockProps> = ({
  mapName,
  mapId,
  onSaveRunTime,
  className = ''
}) => {
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [elapsedTime, setElapsedTime] = useState<number>(0);
  const [laps, setLaps] = useState<LapTime[]>([]);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [isCollapsed, setIsCollapsed] = useState<boolean>(false);
  const [targetTimeMinutes, setTargetTimeMinutes] = useState<number>(3); // default 3 min target
  const [mode, setMode] = useState<'stopwatch' | 'target'>('stopwatch');
  const [isSaved, setIsSaved] = useState<boolean>(false);

  const timerRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);
  const audioCtxRef = useRef<AudioContext | null>(null);

  // Play audio beep using Web Audio API
  const playBeep = (freq = 800, duration = 0.1, type: OscillatorType = 'sine') => {
    if (!soundEnabled) return;
    try {
      if (!audioCtxRef.current) {
        const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
        if (AudioContextClass) {
          audioCtxRef.current = new AudioContextClass();
        }
      }
      if (audioCtxRef.current && audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume();
      }
      if (audioCtxRef.current) {
        const osc = audioCtxRef.current.createOscillator();
        const gain = audioCtxRef.current.createGain();
        osc.type = type;
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.08, audioCtxRef.current.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtxRef.current.currentTime + duration);
        osc.connect(gain);
        gain.connect(audioCtxRef.current.destination);
        osc.start();
        osc.stop(audioCtxRef.current.currentTime + duration);
      }
    } catch (e) {
      // Ignore audio errors
    }
  };

  // Load clock state from localStorage if available
  useEffect(() => {
    try {
      const saved = appStorage.getItem('INTACTICS_MISSION_CLOCK_STATE');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.elapsedTime) setElapsedTime(parsed.elapsedTime);
        if (parsed.laps) setLaps(parsed.laps);
        if (parsed.soundEnabled !== undefined) setSoundEnabled(parsed.soundEnabled);
        if (parsed.mode) setMode(parsed.mode);
        if (parsed.targetTimeMinutes) setTargetTimeMinutes(parsed.targetTimeMinutes);
      }
    } catch (e) {
      console.error('Error loading clock state', e);
    }
  }, []);

  // Save state on change
  useEffect(() => {
    try {
      appStorage.setItem('INTACTICS_MISSION_CLOCK_STATE', JSON.stringify({
        elapsedTime,
        laps,
        soundEnabled,
        mode,
        targetTimeMinutes
      }));
    } catch (e) {
      // Ignore
    }
  }, [elapsedTime, laps, soundEnabled, mode, targetTimeMinutes]);

  // Timer loop
  useEffect(() => {
    if (isRunning) {
      startTimeRef.current = Date.now() - elapsedTime;
      timerRef.current = window.setInterval(() => {
        setElapsedTime(Date.now() - startTimeRef.current);
      }, 10);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRunning]);

  const toggleTimer = () => {
    if (!isRunning) {
      playBeep(880, 0.15, 'square');
      setIsRunning(true);
      setIsSaved(false);
    } else {
      playBeep(440, 0.15, 'sine');
      setIsRunning(false);
    }
  };

  const resetTimer = () => {
    playBeep(300, 0.2, 'sawtooth');
    setIsRunning(false);
    setElapsedTime(0);
    setLaps([]);
    setIsSaved(false);
  };

  const recordLap = () => {
    if (elapsedTime === 0) return;
    playBeep(1200, 0.08, 'sine');
    const lastLapTime = laps.length > 0 ? laps[0].timeMs : 0;
    const diff = elapsedTime - lastLapTime;
    
    const newLap: LapTime = {
      id: `lap-${Date.now()}`,
      lapNumber: laps.length + 1,
      timeMs: elapsedTime,
      formatted: formatMs(elapsedTime),
      formattedDiff: `+${formatMs(diff)}`
    } as any;

    setLaps([newLap, ...laps]);
  };

  const formatMs = (ms: number) => {
    const totalSec = Math.floor(ms / 1000);
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    const hundredths = Math.floor((ms % 1000) / 10);

    const mStr = mins < 10 ? `0${mins}` : `${mins}`;
    const sStr = secs < 10 ? `0${secs}` : `${secs}`;
    const hStr = hundredths < 10 ? `0${hundredths}` : `${hundredths}`;

    return `${mStr}:${sStr}.${hStr}`;
  };

  const handleSaveRun = () => {
    if (elapsedTime <= 0) return;
    const formatted = formatMs(elapsedTime);
    if (onSaveRunTime) {
      onSaveRunTime(elapsedTime, formatted);
    }
    setIsSaved(true);
    playBeep(1500, 0.25, 'triangle');
    setTimeout(() => setIsSaved(false), 3000);
  };

  const targetMs = targetTimeMinutes * 60 * 1000;
  const isTargetExceeded = mode === 'target' && elapsedTime > targetMs;
  const remainingMs = Math.max(0, targetMs - elapsedTime);

  return (
    <div className={`bg-[#0a0e17] border border-blue-500/30 rounded-2xl shadow-[0_0_30px_rgba(0,0,0,0.8)] overflow-hidden transition-all text-left font-mono ${className}`}>
      {/* HEADER BAR */}
      <div className="bg-white/[0.03] border-b border-white/10 p-3.5 flex items-center justify-between select-none">
        <div className="flex items-center gap-2.5">
          <div className={`w-8 h-8 rounded-xl flex items-center justify-center border transition-all ${isRunning ? 'bg-green-500/20 border-green-500/50 text-green-400 animate-pulse' : 'bg-blue-500/10 border-blue-500/30 text-blue-400'}`}>
            <Clock size={16} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-black uppercase tracking-wider text-white italic">Mission Clock</span>
              {mapName && (
                <span className="text-[9px] bg-red-600/20 border border-red-500/30 text-red-400 px-1.5 py-0.2 rounded uppercase font-mono font-bold truncate max-w-[120px]">
                  {mapName}
                </span>
              )}
            </div>
            <p className="text-[9px] text-white/40 uppercase font-mono mt-0.5">Deployment Time & Tactical Stopwatch</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setSoundEnabled(!soundEnabled)}
            className={`p-1.5 rounded-lg border transition-all ${soundEnabled ? 'bg-blue-500/20 border-blue-500/40 text-blue-300' : 'bg-white/5 border-white/10 text-white/30 hover:text-white'}`}
            title={soundEnabled ? 'Audio Cues Enabled' : 'Audio Cues Muted'}
          >
            {soundEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
          </button>

          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-white transition-all"
            title={isCollapsed ? 'Expand' : 'Collapse'}
          >
            {isCollapsed ? <ChevronDown size={14} /> : <ChevronUp size={14} />}
          </button>
        </div>
      </div>

      {!isCollapsed && (
        <div className="p-4 space-y-4">
          {/* TIMER MODE TOGGLE & TARGET TIME SELECTOR */}
          <div className="flex items-center justify-between gap-2 text-[10px]">
            <div className="flex items-center bg-black/40 p-0.5 border border-white/10 rounded-xl">
              <button
                onClick={() => setMode('stopwatch')}
                className={`px-2.5 py-1 rounded-lg font-bold uppercase transition-all ${mode === 'stopwatch' ? 'bg-blue-600 text-white shadow' : 'text-white/50 hover:text-white'}`}
              >
                Stopwatch
              </button>
              <button
                onClick={() => setMode('target')}
                className={`px-2.5 py-1 rounded-lg font-bold uppercase transition-all ${mode === 'target' ? 'bg-blue-600 text-white shadow' : 'text-white/50 hover:text-white'}`}
              >
                Target Time
              </button>
            </div>

            {mode === 'target' && (
              <div className="flex items-center gap-1.5 bg-black/40 border border-white/10 px-2 py-1 rounded-xl">
                <span className="text-white/40 uppercase font-mono text-[9px]">Target:</span>
                <select
                  value={targetTimeMinutes}
                  onChange={(e) => setTargetTimeMinutes(Number(e.target.value))}
                  className="bg-transparent text-blue-400 font-bold outline-none cursor-pointer"
                >
                  <option value={1} className="bg-[#111]">1 Min</option>
                  <option value={2} className="bg-[#111]">2 Min</option>
                  <option value={3} className="bg-[#111]">3 Min</option>
                  <option value={5} className="bg-[#111]">5 Min</option>
                  <option value={10} className="bg-[#111]">10 Min</option>
                  <option value={15} className="bg-[#111]">15 Min</option>
                </select>
              </div>
            )}
          </div>

          {/* MAIN DIGITAL TIMER DISPLAY */}
          <div className={`p-4 rounded-2xl border flex flex-col items-center justify-center relative overflow-hidden transition-all ${
            isTargetExceeded
              ? 'bg-red-950/40 border-red-500/50 shadow-[0_0_20px_rgba(239,68,68,0.2)]'
              : isRunning
              ? 'bg-blue-950/20 border-blue-500/40 shadow-[0_0_20px_rgba(59,130,246,0.15)]'
              : 'bg-black/50 border-white/10'
          }`}>
            <div className="text-xs uppercase font-bold tracking-[0.2em] text-white/40 mb-1 flex items-center gap-1.5">
              <Timer size={12} className={isRunning ? 'text-green-400 animate-spin' : 'text-white/40'} />
              <span>{mode === 'target' ? (isTargetExceeded ? 'TARGET TIME EXCEEDED' : 'REMAINING TIME TO TARGET') : 'ELAPSED TRAINING TIME'}</span>
            </div>

            <div className="text-3xl md:text-4xl font-black italic tracking-tight font-mono text-white text-center drop-shadow-md">
              {mode === 'target' ? formatMs(remainingMs) : formatMs(elapsedTime)}
            </div>

            {mode === 'target' && (
              <div className="mt-1 text-[10px] text-white/50">
                Total Elapsed: <span className="text-blue-300 font-bold">{formatMs(elapsedTime)}</span> / <span className="text-white/70">{formatMs(targetMs)}</span>
              </div>
            )}
          </div>

          {/* TIMER CONTROL BUTTONS */}
          <div className="grid grid-cols-4 gap-2">
            <button
              onClick={toggleTimer}
              className={`col-span-2 py-2.5 px-3 rounded-xl font-bold uppercase text-xs transition-all flex items-center justify-center gap-2 shadow-md ${
                isRunning
                  ? 'bg-amber-600 hover:bg-amber-500 border border-amber-400/50 text-white'
                  : 'bg-green-600 hover:bg-green-500 border border-green-400/50 text-white'
              }`}
            >
              {isRunning ? <Pause size={14} /> : <Play size={14} />}
              <span>{isRunning ? 'Pause' : 'Start'}</span>
            </button>

            <button
              onClick={recordLap}
              disabled={elapsedTime === 0}
              className="py-2.5 px-2 bg-white/5 hover:bg-white/15 disabled:opacity-30 border border-white/10 text-white rounded-xl text-xs font-bold uppercase transition-all flex items-center justify-center gap-1.5"
              title="Record split time"
            >
              <Flag size={13} />
              <span className="hidden sm:inline">Split</span>
            </button>

            <button
              onClick={resetTimer}
              className="py-2.5 px-2 bg-white/5 hover:bg-red-500/20 border border-white/10 hover:border-red-500/40 text-white/70 hover:text-red-400 rounded-xl text-xs font-bold uppercase transition-all flex items-center justify-center gap-1.5"
              title="Reset timer"
            >
              <RotateCcw size={13} />
              <span className="hidden sm:inline">Reset</span>
            </button>
          </div>

          {/* SAVE TIME TO MISSION RUN */}
          {elapsedTime > 0 && (
            <button
              onClick={handleSaveRun}
              className={`w-full py-2 px-3 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 border ${
                isSaved
                  ? 'bg-green-600 border-green-500 text-white'
                  : 'bg-blue-600/20 hover:bg-blue-600 border-blue-500/30 hover:border-blue-500 text-blue-300 hover:text-white'
              }`}
            >
              <Award size={12} />
              <span>{isSaved ? 'Time Logged in Mission Protocol!' : 'Save Training Time as Run'}</span>
            </button>
          )}

          {/* LAP / SPLIT HISTORY LIST */}
          {laps.length > 0 && (
            <div className="space-y-1.5 border-t border-white/10 pt-3">
              <div className="flex items-center justify-between text-[9px] uppercase font-bold text-white/40">
                <span>Lap / Split</span>
                <span>Total Time</span>
              </div>
              <div className="max-h-28 overflow-y-auto space-y-1 pr-1 font-mono">
                {laps.map((lap) => (
                  <div
                    key={lap.id}
                    className="flex items-center justify-between bg-white/[0.02] border border-white/5 px-2.5 py-1 rounded-lg text-[10px]"
                  >
                    <span className="text-blue-400 font-bold">#{lap.lapNumber}</span>
                    <span className="text-white font-bold">{lap.formatted}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

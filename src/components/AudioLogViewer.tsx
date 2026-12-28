import React, { useState } from 'react';
import { splitCardLayout } from '../lib/cardLayout';
import { motion, AnimatePresence } from 'motion/react';
import { AlertTriangle, ExternalLink, Info, Radio, FileText, Plus, Trash2, Edit2, Check, X, Upload, Volume2, HelpCircle } from 'lucide-react';
import { useLanguage } from '../lib/i18n';
import { showTacticalToast, requestTacticalConfirm } from './TacticalGlobalToast';

interface GlassProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

const GlassCard: React.FC<GlassProps> = ({ children, className = '', ...props }) => (
  <div
    className={`relative group bg-[#0a0a0a]/60 backdrop-blur-md border-t border-l border-white/10 border-b-transparent border-r-transparent shadow-[0_8px_32px_rgba(0,0,0,0.7)] rounded-[1.5rem] md:rounded-[2rem] transition-all duration-300 overflow-hidden ${splitCardLayout(className).outer}`}
    {...props}
  >
    <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-20 pointer-events-none" />
    <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none opacity-30" />
    <div className={`relative z-10 h-full ${splitCardLayout(className).inner}`}>{children}</div>
  </div>
);

const formatTranscriptText = (text: string) => {
  if (!text) return '';
  const regex = /(\*\*.*?\*\*|__.*?__)/g;
  const matches = text.split(regex);
  return matches.map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={index} className="font-extrabold text-white bg-white/5 px-1 rounded border border-white/10 mx-0.5">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('__') && part.endsWith('__')) {
      return (
        <span key={index} className="underline decoration-indigo-400 decoration-2 underline-offset-2 mx-0.5">
          {part.slice(2, -2)}
        </span>
      );
    }
    return part;
  });
};

interface AudioLogViewerProps {
  logs?: any[];
  isSuperadmin?: boolean;
  onUpdateLogs?: (logs: any[]) => void;
  /** Page that holds the word-for-word transcripts of this mission. */
  transcriptSource?: string;
}

export const AudioLogViewer = ({ logs = [], isSuperadmin = false, onUpdateLogs, transcriptSource }: AudioLogViewerProps) => {
  const { language } = useLanguage();
  const de = language === 'de';
  const [activeTranscript, setActiveTranscript] = useState<number | null>(null);
  
  // Editing State
  const [editingIdx, setEditingIdx] = useState<number | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editUrl, setEditUrl] = useState('');
  const [editType, setEditType] = useState<'911' | 'radio' | 'dispatch' | 'briefing'>('dispatch');
  const [editTranscript, setEditTranscript] = useState('');

  // Creation state
  const [newTitle, setNewTitle] = useState('');
  const [newUrl, setNewUrl] = useState('');
  const [newType, setNewType] = useState<'911' | 'radio' | 'dispatch' | 'briefing'>('dispatch');
  const [newTranscript, setNewTranscript] = useState('');

  if ((!logs || logs.length === 0) && !isSuperadmin) return null;

  const handleAddLog = () => {
    if (!newTitle) {
      showTacticalToast('Please provide a title for the audio log.', 'warning');
      return;
    }
    const newLog = {
      title: newTitle,
      url: newUrl || 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', 
      type: newType,
      transcript: newTranscript || (language === 'de' ? 'Kein Transkript vorhanden.' : 'No transcript recorded.')
    };
    const updated = [...logs, newLog];
    if (onUpdateLogs) {
      onUpdateLogs(updated);
    }
    setNewTitle('');
    setNewUrl('');
    setNewTranscript('');
    showTacticalToast('Audio log added successfully!', 'success');
  };

  const handleSaveEdit = (idxToSave: number) => {
    if (!editTitle) {
      showTacticalToast('Title cannot be empty.', 'warning');
      return;
    }
    const updated = [...logs];
    const previous = logs[idxToSave] as any;
    const edited = { ...previous, title: editTitle, url: editUrl, type: editType, transcript: editTranscript };
    // German texts and the second source belong to the old content, so drop them when it changes.
    if (editTitle !== previous.title) delete edited.title_de;
    if (editUrl !== previous.url) delete edited.urlFallback;
    if (editTranscript !== previous.transcript) {
      delete edited.transcript_de;
      delete edited.summary;
    }
    updated[idxToSave] = edited;
    if (onUpdateLogs) {
      onUpdateLogs(updated);
    }
    setEditingIdx(null);
    showTacticalToast('Audio log updated successfully!', 'success');
  };

  const handleDeleteLog = async (idxToDelete: number) => {
    const confirmed = await requestTacticalConfirm({
      title: 'Delete Audio Log',
      message: 'Are you sure you want to delete this audio log?',
      confirmLabel: 'Delete',
      variant: 'danger',
    });
    if (confirmed) {
      const updated = logs.filter((_, idx) => idx !== idxToDelete);
      if (onUpdateLogs) {
        onUpdateLogs(updated);
      }
      showTacticalToast('Audio log deleted.', 'success');
    }
  };

  const triggerEdit = (idx: number, log: any) => {
    setEditingIdx(idx);
    setEditTitle(log.title || '');
    setEditUrl(log.url || '');
    setEditType(log.type || 'dispatch');
    setEditTranscript(log.transcript || '');
  };

  // Map logs with their original index
  const filteredLogs = logs.map((log, idx) => ({ ...log, originalIndex: idx }));

  // Separate briefings (full-width) from active communications (2-column grid)
  const briefingLogs = filteredLogs.filter(log => log.type === 'briefing' || log.type === 'dispatch' || log.title.toLowerCase().includes('brief'));
  const commsLogs = filteredLogs.filter(log => !(log.type === 'briefing' || log.type === 'dispatch' || log.title.toLowerCase().includes('brief')));

  const renderLogItem = (log: any) => {
    const idx = log.originalIndex;
    const isEditing = editingIdx === idx;
    const isBriefing = log.type === 'briefing' || log.type === 'dispatch' || log.title.toLowerCase().includes('brief');
    const isAlwaysOpenTranscript = isBriefing; // Always display transcripts of Briefings directly as requested.
    const text: string = (de && log.transcript_de) || log.transcript || '';
    const fullTranscriptLink = log.summary && transcriptSource && (
      <a href={transcriptSource} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-[11px] text-white/60 hover:text-white underline underline-offset-4">
        <ExternalLink size={12} /> {de ? 'Vollständiges Transkript im Wiki (Englisch)' : 'Full transcript on the wiki'}
      </a>
    );
    const showTranscriptSection = isAlwaysOpenTranscript || activeTranscript === idx;

    if (isEditing) {
      return (
        <GlassCard key={idx} className="p-5 border-2 border-indigo-500 bg-black/80 space-y-4">
          <div className="flex justify-between items-center border-b border-white/5 pb-2">
            <span className="text-[10px] font-mono font-bold text-indigo-400 uppercase">EDIT RECORDING (ADMIN)</span>
            <button 
              onClick={() => setEditingIdx(null)}
              className="text-white/40 hover:text-white"
            >
              <X size={16} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-[9px] text-white/50 uppercase font-mono">Recording Title</label>
              <input 
                type="text" 
                value={editTitle} 
                onChange={e => setEditTitle(e.target.value)}
                className="w-full bg-[#181818] border border-white/10 rounded-xl px-3 py-1.5 text-xs text-white" 
              />
            </div>
            <div className="space-y-1">
              <label className="text-[9px] text-white/50 uppercase font-mono">Typ</label>
              <select 
                value={editType} 
                onChange={e => setEditType(e.target.value as any)}
                className="w-full bg-[#181818] border border-white/10 rounded-xl px-3 py-1.5 text-xs text-white cursor-pointer"
              >
                <option value="briefing">DISPATCH / BRIEFING (Blue)</option>
                <option value="911">911 EMERGENCY (Orange)</option>
                <option value="radio">RADIO / RECORDING (Orange)</option>
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[9px] text-white/50 uppercase font-mono">Audio URL / Upload</label>
            <div className="flex gap-2">
              <input 
                type="text" 
                value={editUrl} 
                onChange={e => setEditUrl(e.target.value)}
                className="flex-1 bg-[#181818] border border-white/10 rounded-xl px-3 py-1.5 text-xs text-white" 
              />
              <label className="px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs text-white font-mono uppercase cursor-pointer flex items-center justify-center shrink-0">
                <Upload size={13} className="mr-1" /> File
                <input 
                  type="file" accept="audio/*" className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) {
                      const r = new FileReader();
                      r.onload = (ev) => {
                        if (ev.target?.result) setEditUrl(ev.target.result as string);
                      };
                      r.readAsDataURL(f);
                    }
                  }}
                />
              </label>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[9px] text-white/50 uppercase font-mono flex justify-between items-center">
              <span>Transcript ("SPEAKER: Message")</span>
              <span className="text-indigo-400 font-bold lowercase tracking-normal">💡 **bold** / __underline__</span>
            </label>
            <textarea 
              value={editTranscript} 
              onChange={e => setEditTranscript(e.target.value)}
              className="w-full h-32 bg-[#181818] border border-white/10 rounded-xl px-3 py-2 text-xs text-white resize-none font-mono" 
            />
            <div className="flex gap-2 text-[9px] font-mono text-white/40 mt-1 uppercase items-center">
              <span>Insert quick style:</span>
              <button 
                type="button"
                onClick={() => setEditTranscript(prev => prev + ' **critical**')}
                className="px-1.5 py-0.5 bg-white/5 hover:bg-white/10 rounded border border-white/10 text-white/80 font-bold"
              >
                **Bold**
              </button>
              <button 
                type="button"
                onClick={() => setEditTranscript(prev => prev + ' __critical__')}
                className="px-1.5 py-0.5 bg-white/5 hover:bg-white/10 rounded border border-white/10 text-white/80 underline"
              >
                __Underline__
              </button>
            </div>
          </div>

          <div className="flex justify-end gap-2 border-t border-white/5 pt-3">
            <button 
              onClick={() => setEditingIdx(null)}
              className="px-3 py-1.5 bg-white/5 hover:bg-white/10 text-white rounded-xl text-xs font-mono uppercase"
            >
              Cancel
            </button>
            <button 
              onClick={() => handleSaveEdit(idx)}
              className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-mono uppercase font-bold flex items-center gap-1"
            >
              <Check size={13} /> Save
            </button>
          </div>
        </GlassCard>
      );
    }

    return (
      <GlassCard 
        key={idx} 
        className={`p-5 transition-all relative ${
          isBriefing 
            ? 'border-l-4 border-l-blue-500 border-t border-white/10 bg-blue-900/5' 
            : 'border-l-4 border-l-orange-500 border-t border-white/10 bg-orange-950/5'
        }`}
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            {!isBriefing ? (
              <span className="p-1.5 bg-orange-500/10 border border-orange-500/30 rounded-lg text-orange-400">
                {log.type === '911' ? <AlertTriangle size={16} /> : <Radio size={16} />}
              </span>
            ) : (
              <span className="p-1.5 bg-blue-500/10 border border-blue-500/30 rounded-lg text-blue-400">
                <Volume2 size={16} />
              </span>
            )}
            <div>
              <h4 className="font-bold text-white uppercase text-xs tracking-wider">{(de && log.title_de) || log.title}</h4>
              <span className="text-[8px] font-mono uppercase text-white/40 block">
                {log.type === '911' ? (de ? '🚨 Notruf 911' : '🚨 911 Call') : log.type === 'radio' ? (de ? '📻 Funk / Aufnahme' : '📻 Radio / Recording') : (de ? '📢 Einsatzplanung' : '📢 Mission Planning / Comms')}
              </span>
            </div>
          </div>
          
          {isSuperadmin && (
            <div className="flex items-center gap-1 shrink-0">
              <button 
                onClick={() => triggerEdit(idx, log)}
                className="text-indigo-400 hover:text-indigo-300 p-1.5 hover:bg-white/5 rounded-lg transition-colors"
                title="Edit audio log"
              >
                <Edit2 size={14} />
              </button>
              <button 
                onClick={() => handleDeleteLog(idx)}
                className="text-red-500 hover:text-red-400 p-1.5 hover:bg-white/5 rounded-lg transition-colors"
                title="Delete audio log"
              >
                <Trash2 size={14} />
              </button>
            </div>
          )}
        </div>

        {/* Audio Player */}
        <div className="bg-black/30 border border-white/5 p-2 rounded-xl mb-4 flex items-center gap-2">
          <audio key={log.url} controls className="w-full h-8 rounded outline-none" preload="none">
            <source src={log.url} />
            {log.urlFallback && <source src={log.urlFallback} />}
          </audio>
        </div>

        {/* Transcript Display */}
        {isAlwaysOpenTranscript ? (
          // Overlooked/Clean format for Mission Brief (always shown directly)
          <div className="space-y-2 mt-4 pt-4 border-t border-white/5">
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-mono uppercase text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 font-bold tracking-wider">
                📝 {log.summary ? (de ? 'Inhalt der Einsatzbesprechung' : 'Briefing content') : (de ? 'Transkript der Einsatzbesprechung' : 'Mission Briefing Transcript')}
              </span>
            </div>
            <div className="p-4 bg-black/40 border border-[#222] rounded-xl text-xs font-mono space-y-3 shadow-inner text-white/95 relative overflow-hidden">
              <div className="absolute right-2 top-2 text-[9px] text-white/10 font-bold uppercase tracking-widest pointer-events-none select-none">SWAT BRIEF</div>
              {text.split('\n').map((line, i) => {
                const colonIndex = line.indexOf(':');
                if (colonIndex !== -1) {
                  const speaker = line.substring(0, colonIndex);
                  const message = line.substring(colonIndex + 1).trim();
                  return (
                    <div key={i} className="flex flex-col md:flex-row md:gap-3 items-start py-1 px-1 rounded hover:bg-white/[0.02] transition-all">
                      <span className="font-bold text-blue-400 uppercase tracking-widest text-[9px] md:w-28 shrink-0 md:text-right mt-0.5 border-r border-white/10 pr-2">{speaker}:</span>
                      <span className="text-gray-200 text-xs md:text-sm leading-relaxed pl-1 md:pl-0">{formatTranscriptText(message)}</span>
                    </div>
                  );
                }
                return <div key={i} className="text-gray-300 text-xs md:text-sm italic pl-2 border-l-2 border-blue-500/40 py-0.5">{formatTranscriptText(line)}</div>;
              })}
            </div>
            {fullTranscriptLink}
          </div>
        ) : (
          // 911 calls and radio collapsible by default, nothing to open without text
          text && <div className="space-y-2">
            <button 
              onClick={() => setActiveTranscript(activeTranscript === idx ? null : idx)} 
              className="text-[9px] uppercase font-black tracking-widest text-orange-400 hover:text-orange-300 flex items-center gap-1.5 transition-colors bg-orange-500/10 px-2.5 py-1 rounded border border-orange-500/20"
            >
              <FileText size={11} /> {activeTranscript === idx ? (de ? 'Inhalt ausblenden' : 'Hide content') : (de ? 'Inhalt anzeigen' : 'Show content')}
            </button>

            <AnimatePresence>
              {showTranscriptSection && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }} 
                  animate={{ height: 'auto', opacity: 1 }} 
                  exit={{ height: 0, opacity: 0 }} 
                  className="overflow-hidden animate-none"
                >
                  <div className="p-4 bg-black/40 border border-[#222] rounded-xl text-xs font-mono space-y-3 mt-2">
                    {text.split('\n').map((line, i) => {
                      const colonIndex = line.indexOf(':');
                      if (colonIndex !== -1) {
                        const speaker = line.substring(0, colonIndex);
                        const message = line.substring(colonIndex + 1).trim();
                        return (
                          <div key={i} className="flex flex-col md:flex-row md:gap-3 items-start py-1 px-1 rounded hover:bg-white/[0.02] transition-all">
                            <span className="font-bold text-orange-400 uppercase tracking-widest text-[9px] md:w-28 shrink-0 md:text-right mt-0.5 border-r border-white/10 pr-2">{speaker}:</span>
                            <span className="text-gray-300 text-xs md:text-sm leading-relaxed pl-1 md:pl-0">{formatTranscriptText(message)}</span>
                          </div>
                        );
                      }
                      return <div key={i} className="text-gray-400 text-xs md:text-sm italic pl-2">{formatTranscriptText(line)}</div>;
                    })}
                  </div>
                  {fullTranscriptLink && <div className="mt-3">{fullTranscriptLink}</div>}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </GlassCard>
    );
  };

  return (
    <div id="audio-logs-section" className="space-y-6 text-left">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/10 pb-4">
        <div>
          <h3 className="text-xl md:text-2xl font-black uppercase italic tracking-tighter border-l-4 border-blue-500 pl-4 text-white">
            {de ? 'Einsatzbesprechung, Notrufe & Funk' : 'Tactical Briefings & Dispatch Audio'}
          </h3>
          <p className="text-[10px] text-white/50 font-mono mt-1 pl-4 uppercase">{de ? 'Tonaufnahmen aus dem Spiel mit Inhaltsangabe' : 'Recordings from the game with a summary of each'}</p>
        </div>
      </div>
      
      {filteredLogs.length === 0 && (
        <div className="p-8 text-center border border-dashed border-white/10 rounded-2xl bg-black/20">
          <p className="text-xs text-white/40 uppercase font-mono">No audio recordings available.</p>
        </div>
      )}

      {/* 1. Category: Briefings (Full-width items spanning across the entire layout) */}
      {briefingLogs.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center gap-2 border-b border-white/5 pb-2">
            <h4 className="text-xs font-black uppercase tracking-widest text-blue-400 font-mono border-l-2 border-blue-500 pl-2">
              {de ? 'Einsatzbesprechung' : 'Mission Briefings & Deployment Dispatch'}
            </h4>
          </div>
          <div className="grid grid-cols-1 gap-4">
            {briefingLogs.map(renderLogItem)}
          </div>
        </div>
      )}

      {/* 2. Category: Communications & 911 Calls (2-column layout grid) */}
      {commsLogs.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center gap-2 border-b border-white/5 pb-2">
            <h4 className="text-xs font-black uppercase tracking-widest text-orange-400 font-mono border-l-2 border-orange-500 pl-2">
              {de ? 'Notrufe & Funksprüche' : 'Radio Communications & 911 Calls'}
            </h4>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {commsLogs.map(renderLogItem)}
          </div>
        </div>
      )}

      {isSuperadmin && (
        <div className="p-5 border border-dashed border-blue-500/30 rounded-2xl bg-blue-950/10 space-y-4 text-left mt-6">
          <p className="bg-blue-500/15 border border-blue-500/30 text-blue-400 font-mono text-[9px] px-3 py-1.5 rounded uppercase font-bold w-fit">
            CREATE NEW AUDIO LOG (ADMIN)
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-[9px] text-white/50 uppercase font-mono">Log Title</label>
              <input 
                type="text" 
                value={newTitle} 
                onChange={e => setNewTitle(e.target.value)}
                placeholder="e.g. Dispatch Briefing"
                className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-white" 
              />
            </div>
            <div className="space-y-1">
              <label className="text-[9px] text-white/50 uppercase font-mono">Typ</label>
              <select 
                value={newType} 
                onChange={e => setNewType(e.target.value as any)}
                className="w-full bg-[#111] border border-white/10 rounded-xl px-3 py-2 text-xs text-white cursor-pointer"
              >
                <option value="dispatch">DISPATCH / BRIEFING (Blue)</option>
                <option value="briefing">MISSION BRIEFING (Direct View)</option>
                <option value="911">911 EMERGENCY (Orange)</option>
                <option value="radio">RADIO / RECORDING (Orange)</option>
              </select>
            </div>
          </div>
          <div className="space-y-1">
            <label className="text-[9px] text-white/50 uppercase font-mono">Audio URL or locally uploaded audio file</label>
            <div className="flex gap-2">
              <input 
                type="text" 
                value={newUrl} 
                onChange={e => setNewUrl(e.target.value)}
                placeholder="Audio URL or uploaded file..."
                className="flex-1 bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-white" 
              />
              <div className="relative">
                <input 
                  type="file" 
                  accept="audio/*" 
                  id="log-audio-upload" 
                  className="hidden" 
                  onChange={(e) => {
                    const files = e.target.files;
                    if (files && files[0]) {
                      const reader = new FileReader();
                      reader.onload = (event) => {
                        if (event.target?.result) {
                          setNewUrl(event.target.result as string);
                        }
                      };
                      reader.readAsDataURL(files[0]);
                    }
                  }}
                />
                <button 
                  onClick={() => document.getElementById('log-audio-upload')?.click()}
                  className="px-3 py-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-xl text-xs font-mono uppercase shrink-0 transition-all flex items-center gap-1"
                >
                  <Upload size={12} /> File
                </button>
              </div>
            </div>
          </div>
          <div className="space-y-1">
            <label className="text-[9px] text-white/50 uppercase font-mono flex justify-between items-center">
              <span>Transcript (Format: "SPEAKER: Message")</span>
              <span className="text-indigo-400 font-bold lowercase tracking-normal">💡 **bold** / __underline__</span>
            </label>
            <textarea 
              value={newTranscript} 
              onChange={e => setNewTranscript(e.target.value)}
              placeholder={`DISPATCH: All units move in.\nTOC: Copy that.`}
              className="w-full h-24 bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-white resize-none font-mono" 
            />
            <div className="flex gap-2 text-[9px] font-mono text-white/40 mt-1 uppercase items-center">
              <span>Insert quick style:</span>
              <button 
                type="button"
                onClick={() => setNewTranscript(prev => prev + ' **critical**')}
                className="px-1.5 py-0.5 bg-white/5 hover:bg-white/10 rounded border border-white/10 text-white/80 font-bold"
              >
                **Bold**
              </button>
              <button 
                type="button"
                onClick={() => setNewTranscript(prev => prev + ' __critical__')}
                className="px-1.5 py-0.5 bg-white/5 hover:bg-white/10 rounded border border-white/10 text-white/80 underline"
              >
                __Underline__
              </button>
            </div>
          </div>
          <button 
            onClick={handleAddLog}
            className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl text-[10px] uppercase tracking-widest transition-all text-center flex items-center justify-center gap-1.5"
          >
            <Plus size={14} /> Add Audio Log
          </button>
        </div>
      )}
    </div>
  );
};

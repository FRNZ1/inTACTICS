import React, { useState, useEffect } from 'react';
import {
  FileText, Search, Trash2, X, RefreshCw, Activity,
  Shield, AlertTriangle, User, Database, MapPin, CheckCircle
} from 'lucide-react';
import { getActivityLogs, clearActivityLogs, ActivityLogEntry } from '../lib/activityLog';

interface SuperadminActivityLogModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SuperadminActivityLogModal: React.FC<SuperadminActivityLogModalProps> = ({
  isOpen,
  onClose
}) => {
  const [logs, setLogs] = useState<ActivityLogEntry[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [confirmClear, setConfirmClear] = useState(false);

  const reloadLogs = () => {
    setLogs(getActivityLogs());
  };

  useEffect(() => {
    if (isOpen) {
      reloadLogs();
      setConfirmClear(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleClear = () => {
    if (!confirmClear) {
      setConfirmClear(true);
      return;
    }
    clearActivityLogs();
    reloadLogs();
    setConfirmClear(false);
  };

  const filteredLogs = logs.filter(log => {
    if (selectedCategory !== 'all' && log.category !== selectedCategory) {
      return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      return (
        log.action?.toLowerCase().includes(q) ||
        log.target?.toLowerCase().includes(q) ||
        log.details?.toLowerCase().includes(q) ||
        log.performer?.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const getCategoryBadge = (category: ActivityLogEntry['category']) => {
    switch (category) {
      case 'user_management':
        return <span className="text-[8px] bg-red-500/20 text-red-400 border border-red-500/30 px-1.5 py-0.5 rounded font-mono uppercase">User-Mgmt</span>;
      case 'poi_management':
        return <span className="text-[8px] bg-purple-500/20 text-purple-300 border border-purple-500/30 px-1.5 py-0.5 rounded font-mono uppercase">POI-Cleanup</span>;
      case 'database_edit':
        return <span className="text-[8px] bg-amber-500/20 text-amber-300 border border-amber-500/30 px-1.5 py-0.5 rounded font-mono uppercase">DB-Edit</span>;
      case 'map_management':
        return <span className="text-[8px] bg-blue-500/20 text-blue-300 border border-blue-500/30 px-1.5 py-0.5 rounded font-mono uppercase">Map-Edit</span>;
      default:
        return <span className="text-[8px] bg-gray-500/20 text-gray-300 border border-gray-500/30 px-1.5 py-0.5 rounded font-mono uppercase">System</span>;
    }
  };

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center p-3 md:p-6 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div className="bg-[#0b0f19] border border-red-500/30 rounded-3xl w-full max-w-4xl max-h-[85vh] flex flex-col shadow-[0_0_60px_rgba(0,0,0,0.9)] overflow-hidden text-left relative">
        {/* HEADER BAR */}
        <div className="flex items-center justify-between p-5 border-b border-white/10 bg-white/[0.02]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-600/10 border border-red-500/30 rounded-2xl flex items-center justify-center text-red-400 font-black">
              <Activity size={20} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-black uppercase italic tracking-wider text-white">
                  Superadmin Activity Log
                </h2>
                <span className="text-[9px] bg-red-500/10 border border-red-500/30 text-red-400 font-mono font-bold px-2 py-0.5 rounded uppercase">
                  Audit Log
                </span>
              </div>
              <p className="text-[10px] text-white/50 font-mono uppercase mt-0.5">
                Audit trail of administrative deletions, DB changes, and user operations
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={reloadLogs}
              className="p-2 bg-white/5 hover:bg-white/10 text-white/70 hover:text-white rounded-xl transition-colors"
              title="Refresh activity logs"
            >
              <RefreshCw size={16} />
            </button>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/10 text-white/60 hover:text-white rounded-xl transition-colors"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* CONTROLS */}
        <div className="p-4 bg-black/40 border-b border-white/5 flex flex-col md:flex-row gap-3 items-center justify-between">
          <div className="relative flex-1 w-full">
            <input
              type="text"
              placeholder="Search action, target, or details..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/5 border border-white/15 hover:border-white/25 focus:border-red-500 rounded-xl py-2 pl-9 pr-4 text-xs text-white outline-none font-mono transition-all"
            />
            <Search size={14} className="absolute left-3 top-2.5 text-white/40" />
          </div>

          <div className="flex items-center gap-2 w-full md:w-auto justify-between">
            {/* Category Filter */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-[#111] border border-white/15 rounded-xl px-3 py-1.5 text-[10px] font-mono uppercase text-white outline-none cursor-pointer focus:border-red-500"
            >
              <option value="all">All Categories</option>
              <option value="user_management">User Management</option>
              <option value="poi_management">POI Cleanup</option>
              <option value="database_edit">DB Edits</option>
              <option value="map_management">Map Edits</option>
              <option value="system">System</option>
            </select>

            {/* Clear Log Button */}
            {logs.length > 0 && (
              <button
                onClick={handleClear}
                className={`px-3 py-1.5 rounded-xl text-[10px] font-mono font-bold uppercase transition-all flex items-center gap-1.5 ${
                  confirmClear
                    ? 'bg-red-600 text-white animate-pulse'
                    : 'bg-white/5 hover:bg-red-500/20 text-white/60 hover:text-red-400 border border-white/10'
                }`}
              >
                <Trash2 size={12} />
                <span>{confirmClear ? 'Confirm Clear?' : 'Clear Log'}</span>
              </button>
            )}
          </div>
        </div>

        {/* LOG LIST */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2 font-mono">
          {filteredLogs.length > 0 ? (
            <div className="space-y-2">
              {filteredLogs.map((log) => (
                <div
                  key={log.id}
                  className="bg-white/[0.02] border border-white/5 hover:border-white/15 rounded-2xl p-3.5 flex flex-col md:flex-row justify-between items-start md:items-center gap-2 transition-all"
                >
                  <div className="space-y-1 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      {getCategoryBadge(log.category)}
                      <span className="text-xs font-bold text-white uppercase tracking-wide">
                        {log.action}
                      </span>
                      <span className="text-[10px] text-blue-400 bg-blue-500/10 border border-blue-500/20 px-2 py-0.5 rounded">
                        Target: {log.target}
                      </span>
                    </div>

                    {log.details && (
                      <p className="text-[11px] text-white/60 leading-relaxed pt-0.5">
                        {log.details}
                      </p>
                    )}
                  </div>

                  <div className="text-right shrink-0 text-[9px] text-white/40 space-y-0.5">
                    <div>{log.formattedTime}</div>
                    <div className="text-red-400 font-bold uppercase">By: {log.performer}</div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-12 text-center text-white/30 font-mono space-y-2 bg-black/20 border border-white/5 rounded-2xl">
              <FileText size={28} className="mx-auto text-white/20" />
              <p className="text-xs uppercase font-bold">No activity log entries found</p>
              <p className="text-[10px]">Administrative actions are listed here chronologically.</p>
            </div>
          )}
        </div>

        {/* FOOTER */}
        <div className="p-4 bg-white/[0.02] border-t border-white/10 flex items-center justify-between">
          <span className="text-[10px] text-white/40 font-mono">
            Entries in memory: <strong className="text-white">{logs.length}</strong>
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs font-mono uppercase font-bold transition-all"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

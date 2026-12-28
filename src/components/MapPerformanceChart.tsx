import React, { useState, useMemo } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, CartesianGrid, Legend, RadialBarChart, RadialBar
} from 'recharts';
import { BarChart3, Trophy, CheckCircle2, AlertTriangle, Shield, Crosshair, Filter, TrendingUp, Award, Layers } from 'lucide-react';

interface MapPerformanceChartProps {
  ronMaps?: any[];
  pubgMaps?: any[];
  mapProgress?: Record<string, { rank?: string; difficulty?: string }>;
}

export const MapPerformanceChart: React.FC<MapPerformanceChartProps> = ({
  ronMaps = [],
  pubgMaps = [],
  mapProgress = {}
}) => {
  const [selectedGame, setSelectedGame] = useState<'all' | 'ron' | 'pubg'>('all');
  const [sortBy, setSortBy] = useState<'name' | 'rank' | 'status'>('rank');

  // Convert letter grade to numerical score for recharts
  const getRankScore = (rankStr?: string): number => {
    if (!rankStr) return 0;
    const r = rankStr.trim().toUpperCase();
    if (r.startsWith('S')) return 100;
    if (r.startsWith('A')) return 85;
    if (r.startsWith('B')) return 70;
    if (r.startsWith('C')) return 55;
    if (r.startsWith('D')) return 40;
    if (r.startsWith('F')) return 20;
    if (r === 'CLEARED' || r === 'PASSED' || r === 'ERFOLGREICH') return 80;
    return 50;
  };

  const getRankColor = (rankStr?: string): string => {
    if (!rankStr) return '#4b5563';
    const r = rankStr.trim().toUpperCase();
    if (r.startsWith('S')) return '#38bdf8'; // Sky Blue
    if (r.startsWith('A')) return '#4ade80'; // Green
    if (r.startsWith('B')) return '#facc15'; // Yellow
    if (r.startsWith('C')) return '#fb923c'; // Orange
    if (r.startsWith('D')) return '#f87171'; // Red
    if (r.startsWith('F')) return '#ef4444'; // Bright Red
    return '#a855f7'; // Purple for Cleared
  };

  // Prepare combined map dataset
  const combinedData = useMemo(() => {
    const list: any[] = [];

    // Add RoN maps
    ronMaps.forEach(m => {
      const prog = mapProgress[m.id] || {};
      const rank = prog.rank || null;
      const completed = Boolean(rank);
      const score = getRankScore(rank || undefined);
      list.push({
        id: m.id,
        name: m.name,
        codename: m.codename || m.name,
        game: 'ron',
        gameLabel: 'Ready or Not',
        rank: rank || 'Offen',
        score,
        completed,
        difficulty: prog.difficulty || 'Standard',
        color: getRankColor(rank || undefined)
      });
    });

    // Add PUBG maps
    pubgMaps.forEach(m => {
      const prog = mapProgress[m.id] || {};
      const rank = prog.rank || null;
      const completed = Boolean(rank);
      const score = getRankScore(rank || undefined);
      list.push({
        id: m.id,
        name: m.name,
        codename: m.name,
        game: 'pubg',
        gameLabel: 'PUBG',
        rank: rank || 'Offen',
        score,
        completed,
        difficulty: prog.difficulty || 'Battle Royale',
        color: getRankColor(rank || undefined)
      });
    });

    return list;
  }, [ronMaps, pubgMaps, mapProgress]);

  // Filtered dataset
  const filteredMaps = useMemo(() => {
    let result = combinedData;
    if (selectedGame !== 'all') {
      result = result.filter(m => m.game === selectedGame);
    }
    return result.sort((a, b) => {
      if (sortBy === 'rank') return b.score - a.score;
      if (sortBy === 'status') return (b.completed ? 1 : 0) - (a.completed ? 1 : 0);
      return a.name.localeCompare(b.name);
    });
  }, [combinedData, selectedGame, sortBy]);

  // Overall Statistics Metrics
  const stats = useMemo(() => {
    const totalCount = filteredMaps.length;
    const completedCount = filteredMaps.filter(m => m.completed).length;
    const completionRate = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

    const completedScores = filteredMaps.filter(m => m.completed).map(m => m.score);
    const avgScore = completedScores.length > 0
      ? Math.round(completedScores.reduce((a, b) => a + b, 0) / completedScores.length)
      : 0;

    // Approximate grade label from avg score
    let avgGrade = 'N/A';
    if (avgScore >= 90) avgGrade = 'S (Exzellent)';
    else if (avgScore >= 80) avgGrade = 'A (Sehr Gut)';
    else if (avgScore >= 68) avgGrade = 'B (Gut)';
    else if (avgScore >= 50) avgGrade = 'C (Befriedigend)';
    else if (avgScore > 0) avgGrade = 'D/F (Mangelhaft)';

    return { totalCount, completedCount, completionRate, avgScore, avgGrade };
  }, [filteredMaps]);

  // Grade Breakdown Data for Pie Chart
  const gradeDistribution = useMemo(() => {
    const dist: Record<string, number> = { S: 0, A: 0, B: 0, C: 0, D: 0, Offen: 0 };
    filteredMaps.forEach(m => {
      if (!m.completed) {
        dist.Offen += 1;
      } else {
        const r = (m.rank || '').toUpperCase();
        if (r.startsWith('S')) dist.S += 1;
        else if (r.startsWith('A')) dist.A += 1;
        else if (r.startsWith('B')) dist.B += 1;
        else if (r.startsWith('C')) dist.C += 1;
        else dist.D += 1;
      }
    });

    return [
      { name: 'S Rank', value: dist.S, color: '#38bdf8' },
      { name: 'A Rank', value: dist.A, color: '#4ade80' },
      { name: 'B Rank', value: dist.B, color: '#facc15' },
      { name: 'C Rank', value: dist.C, color: '#fb923c' },
      { name: 'D/F Rank', value: dist.D, color: '#f87171' },
      { name: 'Uncompleted', value: dist.Offen, color: '#374151' }
    ].filter(item => item.value > 0);
  }, [filteredMaps]);

  // Game Comparison Breakdown (RoN vs PUBG)
  const gameComparison = useMemo(() => {
    const ronList = combinedData.filter(m => m.game === 'ron');
    const pubgList = combinedData.filter(m => m.game === 'pubg');

    const ronDone = ronList.filter(m => m.completed).length;
    const pubgDone = pubgList.filter(m => m.completed).length;

    const ronRate = ronList.length > 0 ? Math.round((ronDone / ronList.length) * 100) : 0;
    const pubgRate = pubgList.length > 0 ? Math.round((pubgDone / pubgList.length) * 100) : 0;

    return [
      { name: 'Ready or Not', rate: ronRate, total: ronList.length, completed: ronDone, fill: '#ef4444' },
      { name: 'PUBG', rate: pubgRate, total: pubgList.length, completed: pubgDone, fill: '#3b82f6' }
    ];
  }, [combinedData]);

  // Custom Tooltip for Recharts Bar Chart
  const CustomBarTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-[#0c101c] border border-blue-500/40 p-3 rounded-xl shadow-2xl font-mono text-left">
          <p className="text-xs font-black text-white uppercase italic">{data.name}</p>
          <p className="text-[10px] text-blue-400 font-bold uppercase">{data.gameLabel}</p>
          <div className="mt-2 pt-2 border-t border-white/10 space-y-1 text-[10px]">
            <div className="flex justify-between gap-4">
              <span className="text-white/50">Abschluss-Rang:</span>
              <span className="font-bold text-white uppercase" style={{ color: data.color }}>
                {data.rank}
              </span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-white/50">Performance Punkte:</span>
              <span className="font-bold text-white">{data.score} / 100</span>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-[#0a0e17] border border-blue-500/30 rounded-3xl p-5 md:p-8 space-y-6 text-left font-mono shadow-[0_0_50px_rgba(0,0,0,0.8)]">
      {/* HEADER BAR */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-blue-600/10 border border-blue-500/30 flex items-center justify-center text-blue-400 shadow-md">
            <TrendingUp size={24} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-black italic uppercase tracking-wider text-white">
                Map Performance & Mission Statistics
              </h2>
              <span className="text-[9px] bg-blue-500/10 border border-blue-500/30 text-blue-400 font-bold px-2 py-0.5 rounded uppercase">
                Recharts Analytics
              </span>
            </div>
            <p className="text-[10px] text-white/50 uppercase mt-0.5">
              Visualized completion rates, average ranks, and training progress
            </p>
          </div>
        </div>

        {/* CONTROLS & FILTERS */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Game Filter */}
          <div className="flex items-center bg-black/50 border border-white/15 rounded-xl p-1 text-[10px]">
            <button
              onClick={() => setSelectedGame('all')}
              className={`px-3 py-1.5 rounded-lg font-bold uppercase transition-all ${selectedGame === 'all' ? 'bg-blue-600 text-white' : 'text-white/60 hover:text-white'}`}
            >
              All ({combinedData.length})
            </button>
            <button
              onClick={() => setSelectedGame('ron')}
              className={`px-3 py-1.5 rounded-lg font-bold uppercase transition-all ${selectedGame === 'ron' ? 'bg-red-600 text-white' : 'text-white/60 hover:text-white'}`}
            >
              RoN ({ronMaps.length})
            </button>
            <button
              onClick={() => setSelectedGame('pubg')}
              className={`px-3 py-1.5 rounded-lg font-bold uppercase transition-all ${selectedGame === 'pubg' ? 'bg-blue-600 text-white' : 'text-white/60 hover:text-white'}`}
            >
              PUBG ({pubgMaps.length})
            </button>
          </div>

          {/* Sort Filter */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="bg-[#111] border border-white/15 rounded-xl px-3 py-1.5 text-[10px] uppercase font-bold text-white outline-none cursor-pointer focus:border-blue-500"
          >
            <option value="rank">Sort: Rank</option>
            <option value="status">Sort: Status</option>
            <option value="name">Sort: Name</option>
          </select>
        </div>
      </div>

      {/* TOP SUMMARY METRICS CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white/[0.02] border border-white/10 p-4 rounded-2xl relative overflow-hidden">
          <div className="flex items-center justify-between text-white/40 text-[10px] uppercase font-bold mb-1">
            <span>Completion Rate</span>
            <CheckCircle2 size={16} className="text-green-400" />
          </div>
          <div className="text-2xl md:text-3xl font-black text-white font-mono">
            {stats.completionRate}%
          </div>
          <p className="text-[9px] text-white/50 uppercase mt-1">
            {stats.completedCount} of {stats.totalCount} deployments completed
          </p>
        </div>

        <div className="bg-white/[0.02] border border-white/10 p-4 rounded-2xl relative overflow-hidden">
          <div className="flex items-center justify-between text-white/40 text-[10px] uppercase font-bold mb-1">
            <span>Average Rank</span>
            <Award size={16} className="text-blue-400" />
          </div>
          <div className="text-2xl md:text-3xl font-black text-blue-400 font-mono">
            {stats.avgGrade}
          </div>
          <p className="text-[9px] text-white/50 uppercase mt-1">
            Score: {stats.avgScore} / 100 Pts
          </p>
        </div>

        <div className="bg-white/[0.02] border border-white/10 p-4 rounded-2xl relative overflow-hidden">
          <div className="flex items-center justify-between text-white/40 text-[10px] uppercase font-bold mb-1">
            <span>RoN Operations</span>
            <Shield size={16} className="text-red-400" />
          </div>
          <div className="text-2xl md:text-3xl font-black text-red-400 font-mono">
            {gameComparison[0].completed} / {gameComparison[0].total}
          </div>
          <p className="text-[9px] text-white/50 uppercase mt-1">
            Rate: {gameComparison[0].rate}% Success
          </p>
        </div>

        <div className="bg-white/[0.02] border border-white/10 p-4 rounded-2xl relative overflow-hidden">
          <div className="flex items-center justify-between text-white/40 text-[10px] uppercase font-bold mb-1">
            <span>PUBG Battlegrounds</span>
            <Crosshair size={16} className="text-blue-400" />
          </div>
          <div className="text-2xl md:text-3xl font-black text-blue-400 font-mono">
            {gameComparison[1].completed} / {gameComparison[1].total}
          </div>
          <p className="text-[9px] text-white/50 uppercase mt-1">
            Rate: {gameComparison[1].rate}% Completed
          </p>
        </div>
      </div>

      {/* CHARTS GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* MAIN BAR CHART: PER MAP PERFORMANCE SCORE */}
        <div className="lg:col-span-2 bg-black/40 border border-white/10 p-5 rounded-2xl space-y-3">
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <h3 className="text-xs font-black uppercase tracking-wider text-white flex items-center gap-2">
              <BarChart3 size={14} className="text-blue-400" /> Performance Rating Per Map
            </h3>
            <span className="text-[9px] text-white/40 uppercase">Score (0 - 100)</span>
          </div>

          <div className="h-[280px] w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={filteredMaps} margin={{ top: 10, right: 10, left: -20, bottom: 25 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                <XAxis
                  dataKey="name"
                  stroke="#ffffff50"
                  fontSize={9}
                  tickLine={false}
                  interval={0}
                  angle={-35}
                  textAnchor="end"
                />
                <YAxis stroke="#ffffff50" fontSize={9} domain={[0, 100]} tickLine={false} />
                <Tooltip content={<CustomBarTooltip />} />
                <Bar dataKey="score" radius={[6, 6, 0, 0]}>
                  {filteredMaps.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.completed ? entry.color : '#262626'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* PIE CHART: RANK DISTRIBUTION */}
        <div className="bg-black/40 border border-white/10 p-5 rounded-2xl space-y-3 flex flex-col justify-between">
          <div className="border-b border-white/5 pb-2">
            <h3 className="text-xs font-black uppercase tracking-wider text-white flex items-center gap-2">
              <Trophy size={14} className="text-yellow-400" /> Rank Distribution
            </h3>
            <p className="text-[9px] text-white/40 uppercase mt-0.5">Count of achieved ranks</p>
          </div>

          <div className="h-[200px] w-full relative flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={gradeDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={75}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {gradeDistribution.map((entry, index) => (
                    <Cell key={`cell-pie-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload;
                      return (
                        <div className="bg-[#0c101c] border border-white/20 p-2 rounded-lg text-[10px] font-mono">
                          <span style={{ color: data.color }} className="font-bold uppercase">
                            {data.name}:
                          </span>{' '}
                          <span className="text-white font-bold">{data.value} Maps</span>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* LEGEND BADGES */}
          <div className="flex flex-wrap gap-1.5 justify-center pt-2">
            {gradeDistribution.map((item) => (
              <span
                key={item.name}
                className="text-[9px] font-bold px-2 py-0.5 rounded-md border flex items-center gap-1"
                style={{ backgroundColor: `${item.color}15`, borderColor: `${item.color}40`, color: item.color }}
              >
                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: item.color }} />
                {item.name}: {item.value}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

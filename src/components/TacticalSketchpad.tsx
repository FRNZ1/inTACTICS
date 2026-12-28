import { localImage } from '../lib/localImage';
import { Img } from './Img';
import React, { useState, useRef, useEffect } from 'react';
import {
  Pencil, MoveRight, MapPin, Eraser, RotateCcw, Save, Trash2, Download,
  Layers, Check, Shield, Crosshair, AlertTriangle, User, Skull, DoorClosed,
  Flag, Eye, Sparkles, Plus, ChevronDown, RefreshCw, X
} from 'lucide-react';
import {
  saveSquadSketch, getSquadSketches, deleteSquadSketch, TacticalSketch
} from '../lib/squadDb';

interface MarkerItem {
  id: string;
  x: number; // percentage (0-100)
  y: number; // percentage (0-100)
  label: string;
  type: string;
  color: string;
}

interface PathItem {
  points: Array<{ x: number; y: number }>;
  color: string;
  width: number;
  type?: 'freehand' | 'line' | 'arrow';
}

interface TacticalSketchpadProps {
  mapId: string;
  mapName: string;
  blueprintImage: string;
  squadId?: string | null;
  squadName?: string | null;
  authorUsername?: string;
  onClose?: () => void;
}

const TACTICAL_COLORS = [
  { id: 'red', name: 'Alpha Red', hex: '#ef4444' },
  { id: 'blue', name: 'Bravo Blue', hex: '#3b82f6' },
  { id: 'yellow', name: 'Charlie Yellow', hex: '#eab308' },
  { id: 'green', name: 'Safe Green', hex: '#22c55e' },
  { id: 'purple', name: 'Hazard Purple', hex: '#a855f7' },
  { id: 'white', name: 'Command White', hex: '#ffffff' }
];

const TACTICAL_MARKERS = [
  { type: 'poe', label: 'Access / Entry', icon: Flag, color: '#22c55e' },
  { type: 'suspect', label: 'Suspect / HVT', icon: Skull, color: '#ef4444' },
  { type: 'civilian', label: 'Civilian / Hostage', icon: User, color: '#3b82f6' },
  { type: 'sniper', label: 'Sniper', icon: Crosshair, color: '#eab308' },
  { type: 'breach', label: 'Breach Point / Entry', icon: Shield, color: '#a855f7' },
  { type: 'danger', label: 'Danger Zone / Trap', icon: AlertTriangle, color: '#f97316' },
  { type: 'door', label: 'Door Wedge / Secured', icon: DoorClosed, color: '#06b6d4' }
];

export const TacticalSketchpad: React.FC<TacticalSketchpadProps> = ({
  mapId,
  mapName,
  blueprintImage,
  squadId = null,
  squadName = null,
  authorUsername = 'Operator',
  onClose
}) => {
  const [tool, setTool] = useState<'freehand' | 'line' | 'arrow' | 'marker' | 'eraser'>('freehand');
  const [activeColor, setActiveColor] = useState<string>('#ef4444');
  const [activeStrokeWidth, setActiveStrokeWidth] = useState<number>(4);
  const [activeMarkerType, setActiveMarkerType] = useState<string>('poe');

  const [paths, setPaths] = useState<PathItem[]>([]);
  const [markers, setMarkers] = useState<MarkerItem[]>([]);
  const [isDrawing, setIsDrawing] = useState<boolean>(false);
  const [currentPathPoints, setCurrentPathPoints] = useState<Array<{ x: number; y: number }>>([]);
  const [lineStartPoint, setLineStartPoint] = useState<{ x: number; y: number } | null>(null);

  // Saved sketches state
  const [savedSketches, setSavedSketches] = useState<TacticalSketch[]>([]);
  const [sketchName, setSketchName] = useState<string>('');
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [selectedSketchId, setSelectedSketchId] = useState<string | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  // Load sketches on mount / map change
  const reloadSketches = () => {
    const list = getSquadSketches(squadId, mapId);
    setSavedSketches(list);
  };

  useEffect(() => {
    reloadSketches();
  }, [mapId, squadId]);

  // Redraw canvas whenever paths or current points change
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw all completed paths
    paths.forEach(p => {
      if (p.points.length < 2) return;
      ctx.beginPath();
      ctx.strokeStyle = p.color;
      ctx.lineWidth = p.width;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      if (p.type === 'line' || p.type === 'arrow') {
        const start = p.points[0];
        const end = p.points[p.points.length - 1];
        ctx.moveTo(start.x, start.y);
        ctx.lineTo(end.x, end.y);
        ctx.stroke();

        if (p.type === 'arrow') {
          drawArrowhead(ctx, start.x, start.y, end.x, end.y, p.color, p.width * 2.5);
        }
      } else {
        ctx.moveTo(p.points[0].x, p.points[0].y);
        for (let i = 1; i < p.points.length; i++) {
          ctx.lineTo(p.points[i].x, p.points[i].y);
        }
        ctx.stroke();
      }
    });

    // Draw active drawing path
    if (isDrawing && currentPathPoints.length > 0) {
      ctx.beginPath();
      ctx.strokeStyle = activeColor;
      ctx.lineWidth = activeStrokeWidth;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      if ((tool === 'line' || tool === 'arrow') && lineStartPoint && currentPathPoints.length > 0) {
        const end = currentPathPoints[currentPathPoints.length - 1];
        ctx.moveTo(lineStartPoint.x, lineStartPoint.y);
        ctx.lineTo(end.x, end.y);
        ctx.stroke();

        if (tool === 'arrow') {
          drawArrowhead(ctx, lineStartPoint.x, lineStartPoint.y, end.x, end.y, activeColor, activeStrokeWidth * 2.5);
        }
      } else {
        ctx.moveTo(currentPathPoints[0].x, currentPathPoints[0].y);
        for (let i = 1; i < currentPathPoints.length; i++) {
          ctx.lineTo(currentPathPoints[i].x, currentPathPoints[i].y);
        }
        ctx.stroke();
      }
    }
  }, [paths, currentPathPoints, isDrawing, activeColor, activeStrokeWidth, tool, lineStartPoint]);

  // Helper to draw arrowhead
  const drawArrowhead = (
    ctx: CanvasRenderingContext2D,
    fromX: number,
    fromY: number,
    toX: number,
    toY: number,
    color: string,
    size: number
  ) => {
    const angle = Math.atan2(toY - fromY, toX - fromX);
    ctx.save();
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.translate(toX, toY);
    ctx.rotate(angle);
    ctx.moveTo(0, 0);
    ctx.lineTo(-size, -size / 2);
    ctx.lineTo(-size, size / 2);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  };

  // Synchronize canvas dimensions with container
  useEffect(() => {
    const handleResize = () => {
      const container = containerRef.current;
      const canvas = canvasRef.current;
      if (container && canvas) {
        canvas.width = container.clientWidth;
        canvas.height = container.clientHeight;
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Get mouse or touch coordinates relative to canvas
  const getCoords = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0, pctX: 0, pctY: 0 };
    const rect = canvas.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : (e as React.MouseEvent).clientY;

    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const pctX = (x / rect.width) * 100;
    const pctY = (y / rect.height) * 100;

    return { x, y, pctX, pctY };
  };

  const handleMouseDown = (e: React.MouseEvent | React.TouchEvent) => {
    const { x, y, pctX, pctY } = getCoords(e);

    if (tool === 'marker') {
      const preset = TACTICAL_MARKERS.find(m => m.type === activeMarkerType) || TACTICAL_MARKERS[0];
      const newMarker: MarkerItem = {
        id: `m-${Date.now()}`,
        x: pctX,
        y: pctY,
        label: preset.label,
        type: activeMarkerType,
        color: preset.color
      };
      setMarkers([...markers, newMarker]);
      return;
    }

    if (tool === 'eraser') {
      // Find and remove marker near click
      const nextMarkers = markers.filter(m => Math.hypot(m.x - pctX, m.y - pctY) > 5);
      setMarkers(nextMarkers);
      return;
    }

    setIsDrawing(true);
    if (tool === 'line' || tool === 'arrow') {
      setLineStartPoint({ x, y });
      setCurrentPathPoints([{ x, y }]);
    } else {
      setCurrentPathPoints([{ x, y }]);
    }
  };

  const handleMouseMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing) return;
    const { x, y } = getCoords(e);

    if (tool === 'line' || tool === 'arrow') {
      if (lineStartPoint) {
        setCurrentPathPoints([lineStartPoint, { x, y }]);
      }
    } else if (tool === 'freehand') {
      setCurrentPathPoints(prev => [...prev, { x, y }]);
    }
  };

  const handleMouseUp = () => {
    if (!isDrawing) return;
    setIsDrawing(false);

    if (currentPathPoints.length >= 2) {
      setPaths([
        ...paths,
        {
          points: currentPathPoints,
          color: activeColor,
          width: activeStrokeWidth,
          type: tool
        }
      ]);
    }
    setCurrentPathPoints([]);
    setLineStartPoint(null);
  };

  const handleClear = () => {
    setPaths([]);
    setMarkers([]);
    setSelectedSketchId(null);
    showToast('Sketch cleared.');
  };

  const handleSaveSketch = () => {
    if (paths.length === 0 && markers.length === 0) {
      showToast('No drawings or markers available to save.');
      return;
    }
    setIsSaving(true);
    const saved = saveSquadSketch(
      squadId || 'personal',
      mapId,
      authorUsername,
      sketchName.trim() || `Tactical Plan ${new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}`,
      paths,
      markers
    );
    setIsSaving(false);
    setSketchName('');
    reloadSketches();
    setSelectedSketchId(saved.id);
    showToast(`Sketch "${saved.name}" saved successfully!`);
  };

  const handleLoadSketch = (sketch: TacticalSketch) => {
    setPaths(sketch.paths || []);
    setMarkers(sketch.markers || []);
    setSelectedSketchId(sketch.id);
    showToast(`Sketch "${sketch.name}" loaded.`);
  };

  const handleDeleteSketch = (sketchId: string, name: string) => {
    deleteSquadSketch(squadId, mapId, sketchId);
    if (selectedSketchId === sketchId) {
      setSelectedSketchId(null);
    }
    reloadSketches();
    showToast(`Sketch "${name}" deleted.`);
  };

  // Export Drawing as Image
  const handleExportPng = () => {
    const container = containerRef.current;
    if (!container) return;

    // Create offscreen canvas combining map blueprint + drawings + markers
    const canvas = document.createElement('canvas');
    canvas.width = container.clientWidth;
    canvas.height = container.clientHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      if (canvasRef.current) {
        ctx.drawImage(canvasRef.current, 0, 0);
      }

      // Render markers onto exported image
      markers.forEach(m => {
        const mx = (m.x / 100) * canvas.width;
        const my = (m.y / 100) * canvas.height;

        ctx.fillStyle = m.color;
        ctx.beginPath();
        ctx.arc(mx, my, 12, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 10px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(m.label.substring(0, 3).toUpperCase(), mx, my + 3);
      });

      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `Tactical_Sketch_${mapName.replace(/\s+/g, '_')}_${Date.now()}.png`;
      link.href = dataUrl;
      link.click();
      showToast('Tactical sketch exported as PNG.');
    };
    img.src = localImage(blueprintImage) ?? '';
  };

  return (
    <div className="bg-[#080b13] border border-red-500/30 rounded-3xl overflow-hidden flex flex-col max-h-[88vh] text-left font-mono relative shadow-[0_0_60px_rgba(0,0,0,0.9)]">
      {/* TOAST NOTIFICATION */}
      {toastMsg && (
        <div className="absolute top-16 left-1/2 -translate-x-1/2 z-[2500] bg-red-600 text-white font-bold text-xs uppercase px-4 py-2 rounded-xl border border-red-400 shadow-2xl animate-bounce">
          {toastMsg}
        </div>
      )}

      {/* HEADER BAR */}
      <div className="bg-white/[0.02] border-b border-white/10 p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-red-600/10 border border-red-500/30 rounded-2xl flex items-center justify-center text-red-400 font-bold">
            <Pencil size={20} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-black italic uppercase tracking-wider text-white">
                Tactical Sketchpad
              </h2>
              <span className="text-[9px] bg-red-500/20 text-red-400 border border-red-500/30 font-bold px-2 py-0.5 rounded uppercase">
                {squadName ? `Squad: ${squadName}` : 'Mission Planning'}
              </span>
            </div>
            <p className="text-[10px] text-white/50 uppercase mt-0.5">
              Sketch routes, markers & breach vectors on floorplan ({mapName})
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
          <button
            onClick={handleExportPng}
            className="px-3 py-1.5 bg-white/5 hover:bg-white/15 text-white/80 hover:text-white border border-white/10 rounded-xl text-[10px] font-bold uppercase transition-all flex items-center gap-1.5"
            title="Download as PNG"
          >
            <Download size={13} />
            <span className="hidden md:inline">PNG Export</span>
          </button>

          <button
            onClick={handleClear}
            className="px-3 py-1.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 rounded-xl text-[10px] font-bold uppercase transition-all flex items-center gap-1.5"
            title="Reset drawing"
          >
            <RotateCcw size={13} />
            <span className="hidden md:inline">Reset</span>
          </button>

          {onClose && (
            <button
              onClick={onClose}
              className="p-1.5 hover:bg-white/10 text-white/60 hover:text-white rounded-xl transition-colors"
            >
              <X size={20} />
            </button>
          )}
        </div>
      </div>

      {/* TOOLBAR */}
      <div className="bg-black/60 border-b border-white/10 p-2.5 sm:p-3 flex items-center justify-between gap-3 text-xs overflow-x-auto touch-pan-x select-none no-scrollbar">
        {/* DRAWING TOOLS */}
        <div className="flex items-center gap-1 bg-white/[0.02] border border-white/10 p-1 rounded-2xl">
          <button
            onClick={() => setTool('freehand')}
            className={`px-3 py-1.5 rounded-xl font-bold uppercase text-[10px] transition-all flex items-center gap-1.5 ${
              tool === 'freehand' ? 'bg-red-600 text-white shadow-lg' : 'text-white/60 hover:text-white'
            }`}
          >
            <Pencil size={13} />
            <span>Freehand</span>
          </button>

          <button
            onClick={() => setTool('arrow')}
            className={`px-3 py-1.5 rounded-xl font-bold uppercase text-[10px] transition-all flex items-center gap-1.5 ${
              tool === 'arrow' ? 'bg-red-600 text-white shadow-lg' : 'text-white/60 hover:text-white'
            }`}
          >
            <MoveRight size={13} />
            <span>Arrow / Route</span>
          </button>

          <button
            onClick={() => setTool('marker')}
            className={`px-3 py-1.5 rounded-xl font-bold uppercase text-[10px] transition-all flex items-center gap-1.5 ${
              tool === 'marker' ? 'bg-red-600 text-white shadow-lg' : 'text-white/60 hover:text-white'
            }`}
          >
            <MapPin size={13} />
            <span>Marker</span>
          </button>

          <button
            onClick={() => setTool('eraser')}
            className={`px-3 py-1.5 rounded-xl font-bold uppercase text-[10px] transition-all flex items-center gap-1.5 ${
              tool === 'eraser' ? 'bg-amber-600 text-white shadow-lg' : 'text-white/60 hover:text-white'
            }`}
          >
            <Eraser size={13} />
            <span>Eraser</span>
          </button>
        </div>

        {/* COLOR PALETTE */}
        {tool !== 'eraser' && (
          <div className="flex items-center gap-1.5 bg-black/40 border border-white/10 px-2 py-1 rounded-2xl">
            <span className="text-[9px] text-white/40 uppercase font-mono mr-1">Color:</span>
            {TACTICAL_COLORS.map(c => (
              <button
                key={c.id}
                onClick={() => setActiveColor(c.hex)}
                className={`w-5 h-5 rounded-full border transition-all ${
                  activeColor === c.hex ? 'scale-125 border-white ring-2 ring-white/50' : 'border-transparent hover:scale-110'
                }`}
                style={{ backgroundColor: c.hex }}
                title={c.name}
              />
            ))}
          </div>
        )}

        {/* STROKE WIDTH OR MARKER TYPE SELECTION */}
        {tool === 'marker' ? (
          <div className="flex items-center gap-1 overflow-x-auto max-w-full">
            {TACTICAL_MARKERS.map(m => {
              const IconComp = m.icon;
              return (
                <button
                  key={m.type}
                  onClick={() => setActiveMarkerType(m.type)}
                  className={`px-2 py-1 rounded-xl text-[9px] font-bold uppercase border transition-all flex items-center gap-1 ${
                    activeMarkerType === m.type
                      ? 'bg-red-600/30 border-red-500 text-white'
                      : 'bg-white/5 border-white/10 text-white/60 hover:text-white'
                  }`}
                >
                  <IconComp size={11} style={{ color: m.color }} />
                  <span>{m.label.split('/')[0]}</span>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="flex items-center gap-2 bg-black/40 border border-white/10 px-3 py-1 rounded-2xl text-[10px]">
            <span className="text-white/40 uppercase">Width:</span>
            {[2, 4, 8].map(w => (
              <button
                key={w}
                onClick={() => setActiveStrokeWidth(w)}
                className={`px-2 py-0.5 rounded font-bold ${
                  activeStrokeWidth === w ? 'bg-white/20 text-white' : 'text-white/40 hover:text-white'
                }`}
              >
                {w === 2 ? 'Thin' : w === 4 ? 'Medium' : 'Thick'}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* MAIN CANVAS AREA & MAP BLUEPRINT */}
      <div className="flex-1 min-h-[380px] max-h-[55vh] relative bg-black flex items-center justify-center overflow-hidden">
        <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-[#05070f]">
          <Img
            src={blueprintImage}
            alt={mapName}
            className="w-full h-full object-contain pointer-events-none select-none opacity-85"
          />

          {/* DRAWING CANVAS */}
          <canvas
            ref={canvasRef}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onTouchStart={handleMouseDown}
            onTouchMove={handleMouseMove}
            onTouchEnd={handleMouseUp}
            className="absolute inset-0 w-full h-full cursor-crosshair z-10"
          />

          {/* RENDERED TACTICAL MARKERS */}
          {markers.map(m => {
            const preset = TACTICAL_MARKERS.find(p => p.type === m.type) || TACTICAL_MARKERS[0];
            const IconComp = preset.icon;
            return (
              <div
                key={m.id}
                style={{ left: `${m.x}%`, top: `${m.y}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none flex flex-col items-center group"
              >
                <div
                  className="p-1.5 rounded-full border shadow-2xl flex items-center justify-center text-white font-bold text-[10px] backdrop-blur-md"
                  style={{ backgroundColor: `${m.color}33`, borderColor: m.color }}
                >
                  <IconComp size={14} style={{ color: m.color }} />
                </div>
                <span className="text-[8px] font-black uppercase tracking-wider text-white bg-black/80 px-1.5 py-0.2 rounded border border-white/20 mt-0.5 whitespace-nowrap">
                  {m.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* FOOTER & SAVED SKETCHES SQUAD STORAGE */}
      <div className="p-4 bg-white/[0.02] border-t border-white/10 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        {/* SAVE FORM */}
        <div className="flex items-center gap-2 flex-1">
          <input
            type="text"
            placeholder="Sketch name e.g. 'Alpha Breach Route'..."
            value={sketchName}
            onChange={(e) => setSketchName(e.target.value)}
            className="flex-1 bg-black/50 border border-white/15 focus:border-red-500 rounded-xl px-3 py-2 text-xs text-white outline-none font-mono"
          />
          <button
            onClick={handleSaveSketch}
            disabled={isSaving}
            className="px-4 py-2 bg-red-600 hover:bg-red-500 border border-red-400 text-white font-bold text-xs uppercase rounded-xl transition-all shadow-md flex items-center gap-1.5 shrink-0"
          >
            <Save size={14} />
            <span>Save Plan</span>
          </button>
        </div>

        {/* SAVED SKETCHES LIST */}
        {savedSketches.length > 0 && (
          <div className="flex items-center gap-2 overflow-x-auto max-w-full pt-1 md:pt-0 border-t md:border-t-0 border-white/10">
            <span className="text-[9px] text-white/40 uppercase font-mono shrink-0 flex items-center gap-1">
              <Layers size={12} /> Plans ({savedSketches.length}):
            </span>
            {savedSketches.map(s => (
              <div
                key={s.id}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-[9px] font-bold uppercase border transition-all shrink-0 ${
                  selectedSketchId === s.id
                    ? 'bg-red-600/30 border-red-500 text-white'
                    : 'bg-white/5 border-white/10 text-white/70 hover:bg-white/10 hover:text-white'
                }`}
              >
                <button
                  onClick={() => handleLoadSketch(s)}
                  className="truncate max-w-[110px]"
                  title={s.name}
                >
                  {s.name}
                </button>
                <button
                  onClick={() => handleDeleteSketch(s.id, s.name)}
                  className="text-white/40 hover:text-red-400 transition-colors p-0.5"
                  title="Delete sketch"
                >
                  <X size={10} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

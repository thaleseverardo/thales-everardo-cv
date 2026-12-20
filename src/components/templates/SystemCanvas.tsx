import React, { useRef, useEffect, useState, useMemo } from 'react';
import {
  ArrowRight,
  Database,
  Radio,
  Cpu,
  Shield,
  Hexagon,
} from 'lucide-react';
import { SystemState, NodeVisualShape } from '../../types';
import { CURRICULUM_NODES } from '../../data/curriculumData';
import { isNodeActiveInFilter } from '../../utils/filterUtils';
import { t, getNodeContent } from '../../i18n/translations';

interface SystemCanvasProps {
  systemState: SystemState;
  updateState: (updates: Partial<SystemState>) => void;
  onSelectNode: (nodeId: string) => void;
}

export const SystemCanvas: React.FC<SystemCanvasProps> = ({
  systemState,
  updateState,
  onSelectNode,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [containerSize, setContainerSize] = useState({ width: 1200, height: 700 });
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);

  const {
    mode,
    isLatencyOptimized,
    isPurgeExecuted,
    isSyncActive,
    activeNodeId,
    language,
    theme,
    profileLens,
    searchTerm,
    selectedTag,
  } = systemState;

  const isPT = language === 'PT';

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateDimensions = () => {
      const clientWidth = el.clientWidth || 1000;
      const clientHeight = el.clientHeight || 650;
      setContainerSize({
        width: clientWidth,
        height: Math.max(clientHeight, 560),
      });
    };

    updateDimensions();

    const observer = new ResizeObserver(() => {
      updateDimensions();
    });
    observer.observe(el);

    window.addEventListener('resize', updateDimensions);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateDimensions);
    };
  }, []);

  const isSmallScreen = typeof window !== 'undefined' ? window.innerWidth < 768 : containerSize.width < 768;

  // Layout matemático garantidamente livre de sobreposição em Desktop (3x2), Tablet (2x3) e Mobile (1xN)
  const graphLayout = useMemo(() => {
    const NODE_ORDER = [
      'INGESTION_LAYER',
      'LATENCY_OPTIMIZER',
      'SYNC_GATEWAY',
      'DATA_PURGE_NODE',
      'PHYSICAL_OPTIMIZER_NODE',
      'PERSISTENCE_LAYER',
    ];

    const orderedNodes = [...CURRICULUM_NODES].sort((a, b) => {
      const idxA = NODE_ORDER.indexOf(a.id);
      const idxB = NODE_ORDER.indexOf(b.id);
      if (idxA !== -1 && idxB !== -1) return idxA - idxB;
      if (idxA !== -1) return -1;
      if (idxB !== -1) return 1;
      return a.number.localeCompare(b.number);
    });

    const coords: Record<string, { x: number; y: number }> = {};
    const CARD_EST_H = 198;

    if (isSmallScreen) {
      const padX = 16;
      const cardWidth = Math.max(260, Math.min(340, containerSize.width - padX * 2));
      const stepY = 235;
      const padTop = 36;
      const centerX = containerSize.width / 2;

      orderedNodes.forEach((node, idx) => {
        coords[node.id] = {
          x: centerX,
          y: padTop + CARD_EST_H / 2 + idx * stepY,
        };
      });

      const canvasHeight = Math.max(
        containerSize.height,
        padTop * 2 + orderedNodes.length * stepY
      );
      return { coords, cardWidth, canvasWidth: containerSize.width, canvasHeight };
    }

    const cols = containerSize.width >= 1060 ? 3 : 2;
    const rows = Math.ceil(orderedNodes.length / cols);
    const padX = cols === 3 ? 36 : 32;
    const gapX = cols === 3 ? 44 : 40;
    const gapY = 56;
    const padY = 40;

    const maxCardW = Math.floor((containerSize.width - padX * 2 - gapX * (cols - 1)) / cols);
    const cardWidth = Math.max(260, Math.min(340, maxCardW));

    const totalGridW = cols * cardWidth + (cols - 1) * gapX;
    const totalGridH = rows * CARD_EST_H + (rows - 1) * gapY;

    const canvasWidth = Math.max(containerSize.width, totalGridW + padX * 2);
    const canvasHeight = Math.max(containerSize.height, totalGridH + padY * 2);

    const startX = (canvasWidth - totalGridW) / 2 + cardWidth / 2;
    const startY = (canvasHeight - totalGridH) / 2 + CARD_EST_H / 2;

    orderedNodes.forEach((node, idx) => {
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      coords[node.id] = {
        x: startX + col * (cardWidth + gapX),
        y: startY + row * (CARD_EST_H + gapY),
      };
    });

    return { coords, cardWidth, canvasWidth, canvasHeight };
  }, [containerSize, isSmallScreen, mode]);

  const nodeCoordinates = graphLayout.coords;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    const edges = isSmallScreen
      ? [
          { from: 'INGESTION_LAYER', to: 'LATENCY_OPTIMIZER', colorDark: '#38bdf8', colorLight: '#2563eb', width: 2.5, isPrimary: true },
          { from: 'LATENCY_OPTIMIZER', to: 'DATA_PURGE_NODE', colorDark: '#38bdf8', colorLight: '#2563eb', width: 2.5, isPrimary: true },
          { from: 'DATA_PURGE_NODE', to: 'SYNC_GATEWAY', colorDark: '#2dd4bf', colorLight: '#0d9488', width: 2.5, isPrimary: true },
          { from: 'SYNC_GATEWAY', to: 'PHYSICAL_OPTIMIZER_NODE', colorDark: isSyncActive ? '#38bdf8' : '#71717a', colorLight: isSyncActive ? '#2563eb' : '#64748b', width: 2.5, isPrimary: true },
          { from: 'PHYSICAL_OPTIMIZER_NODE', to: 'PERSISTENCE_LAYER', colorDark: '#fbbf24', colorLight: '#d97706', width: 2.5, isPrimary: true },
        ]
      : [
          { from: 'INGESTION_LAYER', to: 'LATENCY_OPTIMIZER', colorDark: '#38bdf8', colorLight: '#2563eb', width: 2.5, isPrimary: true },
          { from: 'INGESTION_LAYER', to: 'DATA_PURGE_NODE', colorDark: isPurgeExecuted ? '#2dd4bf' : '#f43f5e', colorLight: isPurgeExecuted ? '#0d9488' : '#e11d48', width: 2, isPrimary: false },
          { from: 'LATENCY_OPTIMIZER', to: 'SYNC_GATEWAY', colorDark: '#38bdf8', colorLight: '#2563eb', width: 2.5, isPrimary: true },
          { from: 'DATA_PURGE_NODE', to: 'SYNC_GATEWAY', colorDark: '#2dd4bf', colorLight: '#0d9488', width: 2, isPrimary: false },
          { from: 'SYNC_GATEWAY', to: 'PERSISTENCE_LAYER', colorDark: isSyncActive ? '#38bdf8' : '#71717a', colorLight: isSyncActive ? '#2563eb' : '#64748b', width: 2.5, isPrimary: true },
          { from: 'PHYSICAL_OPTIMIZER_NODE', to: 'PERSISTENCE_LAYER', colorDark: '#fbbf24', colorLight: '#d97706', width: 2, isPrimary: false },
        ];

    let step = 0;

    const render = () => {
      ctx.clearRect(0, 0, graphLayout.canvasWidth, graphLayout.canvasHeight);
      step += 0.015;

      const gridSize = 40;
      ctx.lineWidth = 1;
      ctx.strokeStyle = theme === 'dark' ? 'rgba(39, 39, 42, 0.35)' : 'rgba(226, 232, 240, 0.8)';
      ctx.beginPath();
      for (let x = 0; x < graphLayout.canvasWidth; x += gridSize) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, graphLayout.canvasHeight);
      }
      for (let y = 0; y < graphLayout.canvasHeight; y += gridSize) {
        ctx.moveTo(0, y);
        ctx.lineTo(graphLayout.canvasWidth, y);
      }
      ctx.stroke();

      edges.forEach((edge) => {
        const fromPos = nodeCoordinates[edge.from];
        const toPos = nodeCoordinates[edge.to];
        if (!fromPos || !toPos) return;

        const isHovered = hoveredNodeId === edge.from || hoveredNodeId === edge.to;
        const color = theme === 'dark' ? edge.colorDark : edge.colorLight;

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(fromPos.x, fromPos.y);

        if (isSmallScreen) {
          ctx.lineTo(toPos.x, toPos.y);
        } else {
          const midX = (fromPos.x + toPos.x) / 2;
          ctx.bezierCurveTo(midX, fromPos.y, midX, toPos.y, toPos.x, toPos.y);
        }

        ctx.strokeStyle = isHovered ? color : `${color}75`;
        ctx.lineWidth = isHovered ? edge.width + 1.5 : edge.width;
        if (!edge.isPrimary && !isHovered && !isSmallScreen) {
          ctx.setLineDash([3, 4]);
        }
        ctx.stroke();

        if (edge.isPrimary) {
          const t = (step % 1);
          let px = 0;
          let py = 0;

          if (isSmallScreen) {
            px = fromPos.x;
            py = fromPos.y + t * (toPos.y - fromPos.y);
          } else {
            const midX = (fromPos.x + toPos.x) / 2;
            const invT = 1 - t;
            px = invT * invT * invT * fromPos.x + 3 * invT * invT * t * midX + 3 * invT * t * t * midX + t * t * t * toPos.x;
            py = invT * invT * invT * fromPos.y + 3 * invT * invT * t * fromPos.y + 3 * invT * t * t * toPos.y + t * t * t * toPos.y;
          }

          ctx.beginPath();
          ctx.arc(px, py, 2.5, 0, Math.PI * 2);
          ctx.fillStyle = color;
          ctx.fill();
        }

        ctx.restore();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animationFrameId);
  }, [graphLayout, nodeCoordinates, theme, isPurgeExecuted, isSyncActive, hoveredNodeId, isSmallScreen]);

  const renderShapeIcon = (shape: NodeVisualShape) => {
    switch (shape) {
      case 'STREAM_PULSE':
        return <Radio className="w-3.5 h-3.5" />;
      case 'PROCESSOR_CORE':
        return <Cpu className="w-3.5 h-3.5" />;
      case 'DATABASE_CYLINDER':
        return <Database className="w-3.5 h-3.5" />;
      case 'GATEWAY_SHIELD':
        return <Shield className="w-3.5 h-3.5" />;
      case 'HEX_OPTIMIZER':
        return <Hexagon className="w-3.5 h-3.5" />;
    }
  };

  const matchingNodesCount = CURRICULUM_NODES.filter((n) =>
    isNodeActiveInFilter(n, profileLens, searchTerm, selectedTag, language)
  ).length;

  return (
    <div
      ref={containerRef}
      className={`relative w-full flex-1 select-none transition-colors overflow-y-auto overflow-x-hidden ${
        isSmallScreen ? 'min-h-screen pb-16' : ''
      } ${theme === 'dark' ? 'bg-[#09090b]' : 'bg-slate-50'}`}
    >
      <canvas
        ref={canvasRef}
        width={graphLayout.canvasWidth}
        height={graphLayout.canvasHeight}
        style={{ width: `${graphLayout.canvasWidth}px`, height: `${graphLayout.canvasHeight}px` }}
        className="absolute inset-0 pointer-events-none z-0"
      />

      {matchingNodesCount === 0 && (
        <div className="absolute inset-0 z-30 flex flex-col items-center justify-center p-6 text-center">
          <div
            className={`p-6 rounded-xl border max-w-md ${
              theme === 'dark' ? 'bg-zinc-900/90 border-zinc-800 text-zinc-300' : 'bg-white border-slate-300 text-slate-800 shadow-lg'
            }`}
          >
            <p className="font-mono text-sm font-bold">
              {t(language, 'canvas.emptyTitle')}
            </p>
            <p className="text-xs opacity-75 mt-1 font-sans">
              {t(language, 'canvas.emptyDesc')}
            </p>
            <button
              onClick={() => updateState({ searchTerm: '', profileLens: 'ALL', selectedTag: null })}
              className="mt-4 px-3.5 py-1.5 rounded-md font-mono text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white transition-colors"
            >
              {t(language, 'canvas.resetFilters')}
            </button>
          </div>
        </div>
      )}

      <div
        className="relative z-10 pointer-events-none"
        style={{ width: `${graphLayout.canvasWidth}px`, height: `${graphLayout.canvasHeight}px` }}
      >
        <h2 className="sr-only">
          {t(language, 'canvas.mapSrOnly')}
        </h2>
        {CURRICULUM_NODES.map((node) => {
          const coords = nodeCoordinates[node.id];
          if (!coords) return null;

          const isMatching = isNodeActiveInFilter(node, profileLens, searchTerm, selectedTag, language);
          const isSelected = activeNodeId === node.id;
          const content = getNodeContent(node, language);
          const shortTitle = content.shortTitle;
          const role = content.role;
          const metricHighlight = content.metricHighlight;

          return (
            <div
              key={node.id}
              role="button"
              tabIndex={0}
              aria-haspopup="dialog"
              aria-label={`${shortTitle}, ${node.company}. ${metricHighlight}. ${t(language, "canvas.inspectPressEnter")}`}
              style={{
                left: `${coords.x}px`,
                top: `${coords.y}px`,
                width: `${graphLayout.cardWidth}px`,
                transform: 'translate(-50%, -50%)',
              }}
              onMouseEnter={() => setHoveredNodeId(node.id)}
              onMouseLeave={() => setHoveredNodeId(null)}
              onClick={() => {
                onSelectNode(node.id);
                              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectNode(node.id);
                                  }
              }}
              className={`absolute pointer-events-auto cursor-pointer rounded-xl border transition-all duration-200 group hover:z-30 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:outline-hidden ${
                !isMatching
                  ? 'opacity-25 grayscale scale-95 z-10'
                  : 'opacity-100 scale-100 z-20'
              } ${
                isSelected
                  ? 'ring-2 ring-blue-600 border-blue-600 shadow-2xl'
                  : theme === 'dark'
                  ? 'bg-zinc-950/95 border-zinc-800 hover:border-zinc-700 shadow-xl'
                  : 'bg-white border-slate-300 hover:border-blue-400 shadow-md'
              }`}
            >
              <div
                className={`px-4 py-2.5 border-b flex items-center justify-between rounded-t-xl ${
                  theme === 'dark' ? 'bg-zinc-900/80 border-zinc-800' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className="flex items-center gap-1.5 font-mono text-[11px] min-w-0 pr-2">
                  <span className="px-1.5 py-0.5 rounded bg-blue-600/10 text-blue-600 dark:text-cyan-400 dark:bg-cyan-500/10 font-bold">{node.number}</span>
                  <span className="font-bold truncate text-zinc-900 dark:text-zinc-100" title={node.company}>{node.company}</span>
                </div>
                <div className="opacity-70 shrink-0">{renderShapeIcon(node.visualShape)}</div>
              </div>

              <div className="p-3.5 space-y-2">
                <div>
                  <h3 className="font-sans font-bold text-xs sm:text-[13px] leading-snug line-clamp-1 group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">
                    {shortTitle}
                  </h3>
                  <p className="font-sans text-[11px] opacity-60 truncate mt-0.5">{role}</p>
                </div>

                <div
                  className={`px-2.5 py-1.5 rounded font-mono text-xs font-bold border leading-snug wrap-break-word ${
                    theme === 'dark'
                      ? 'bg-zinc-900 border-zinc-800 text-cyan-300'
                      : 'bg-blue-50 border-blue-200 text-blue-700'
                  }`}
                >
                  {metricHighlight}
                </div>

                <div className="pt-2 border-t dark:border-zinc-800/80 border-slate-100 flex items-center justify-between text-[11px] font-mono">
                  <span className="opacity-50 text-[10px] truncate max-w-42.5">
                    {node.technologies.slice(0, 2).join(' · ')}
                  </span>
                  <span className="font-bold flex items-center gap-1 text-blue-600 dark:text-cyan-400 shrink-0">
                    <span>{t(language, 'canvas.inspect')}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

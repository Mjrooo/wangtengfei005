import React from 'react';
import { 
  Maximize2, 
  Settings, 
  Play, 
  Pause, 
  Camera, 
  Scissors, 
  Volume2,
  Grid3X3,
  LayoutGrid,
  Square,
  Video
} from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

interface VideoCellProps {
  name: string;
  status: 'online' | 'offline';
}

const VideoCell: React.FC<VideoCellProps> = ({ name, status }) => (
  <div className="relative aspect-video bg-black rounded-xl overflow-hidden group border border-brand-border hover:border-brand-primary transition-all">
    {status === 'online' ? (
      <img 
        src={`https://picsum.photos/seed/${name}/800/450`} 
        alt={name}
        className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
        referrerPolicy="no-referrer"
      />
    ) : (
      <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-600">
        <Video size={48} className="mb-2 opacity-20" />
        <span className="text-sm">视频流已断开</span>
      </div>
    )}
    
    <div className="absolute top-0 left-0 right-0 p-3 bg-gradient-to-b from-black/80 to-transparent flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity">
      <div className="flex items-center gap-2">
        <div className={cn("w-2 h-2 rounded-full animate-pulse", status === 'online' ? "bg-brand-success" : "bg-brand-danger")}></div>
        <span className="text-xs font-medium text-white">{name}</span>
      </div>
      <div className="flex items-center gap-2">
        <button className="p-1 hover:bg-white/20 rounded"><Maximize2 size={14} /></button>
        <button className="p-1 hover:bg-white/20 rounded"><Settings size={14} /></button>
      </div>
    </div>

    <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity">
      <button className="p-2 bg-white/10 hover:bg-brand-primary rounded-full transition-colors"><Play size={16} /></button>
      <button className="p-2 bg-white/10 hover:bg-brand-primary rounded-full transition-colors"><Camera size={16} /></button>
      <button className="p-2 bg-white/10 hover:bg-brand-primary rounded-full transition-colors"><Scissors size={16} /></button>
    </div>
  </div>
);

export const VideoMonitor: React.FC = () => {
  const [layout, setLayout] = React.useState(4);

  return (
    <div className="space-y-6 h-full flex flex-col">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">视频流运维</h1>
          <p className="text-slate-400">实时监控、画面检测、录像管理</p>
        </div>
        <div className="flex items-center gap-2 bg-brand-card p-1 rounded-xl border border-brand-border">
          <button 
            onClick={() => setLayout(1)}
            className={cn("p-2 rounded-lg transition-all", layout === 1 ? "bg-brand-primary text-white" : "text-slate-500 hover:text-white")}
          >
            <Square size={20} />
          </button>
          <button 
            onClick={() => setLayout(4)}
            className={cn("p-2 rounded-lg transition-all", layout === 4 ? "bg-brand-primary text-white" : "text-slate-500 hover:text-white")}
          >
            <LayoutGrid size={20} />
          </button>
          <button 
            onClick={() => setLayout(9)}
            className={cn("p-2 rounded-lg transition-all", layout === 9 ? "bg-brand-primary text-white" : "text-slate-500 hover:text-white")}
          >
            <Grid3X3 size={20} />
          </button>
        </div>
      </header>

      <div className="flex-1 grid gap-4 overflow-y-auto" style={{ 
        gridTemplateColumns: `repeat(${Math.sqrt(layout)}, 1fr)`,
        gridAutoRows: 'min-content'
      }}>
        {Array.from({ length: layout }).map((_, i) => (
          <VideoCell 
            key={i} 
            name={`监控点-${i + 1}`} 
            status={i === 3 ? 'offline' : 'online'} 
          />
        ))}
      </div>

      <div className="glass-effect p-4 rounded-2xl flex items-center justify-between">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-brand-success rounded-full"></div>
            <span className="text-sm text-slate-300">正常: 124</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-brand-danger rounded-full"></div>
            <span className="text-sm text-slate-300">异常: 2</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-slate-600 rounded-full"></div>
            <span className="text-sm text-slate-300">离线: 5</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-slate-400">
            <Volume2 size={18} />
            <div className="w-24 h-1 bg-slate-800 rounded-full overflow-hidden">
              <div className="w-1/2 h-full bg-brand-primary"></div>
            </div>
          </div>
          <button className="px-4 py-2 bg-brand-card border border-brand-border rounded-lg text-sm hover:bg-white/5 transition-colors">
            AI 质量巡检
          </button>
        </div>
      </div>
    </div>
  );
};

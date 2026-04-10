import React from 'react';
import { 
  Search, 
  Plus, 
  Filter, 
  MoreVertical, 
  Video, 
  HardDrive, 
  Network, 
  Camera,
  Download,
  RefreshCw
} from 'lucide-react';
import { MOCK_DEVICES } from '../constants';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

export const DeviceManagement: React.FC = () => {
  const [filter, setFilter] = React.useState('all');

  const filteredDevices = MOCK_DEVICES.filter(d => 
    filter === 'all' ? true : d.status === filter
  );

  return (
    <div className="space-y-6">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">终端设备运维</h1>
          <p className="text-slate-400">全设备接入、全数据采集、全状态感知</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="px-4 py-2 bg-brand-primary text-white rounded-lg flex items-center gap-2 hover:bg-brand-primary/90 transition-colors">
            <Plus size={18} />
            <span>添加设备</span>
          </button>
          <button className="p-2 glass-effect rounded-lg hover:bg-white/5 transition-colors">
            <Download size={18} />
          </button>
          <button className="p-2 glass-effect rounded-lg hover:bg-white/5 transition-colors">
            <RefreshCw size={18} />
          </button>
        </div>
      </header>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
          <input 
            type="text" 
            placeholder="搜索设备名称、IP、品牌..." 
            className="w-full pl-10 pr-4 py-2 bg-brand-card border border-brand-border rounded-xl focus:outline-none focus:border-brand-primary transition-colors"
          />
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0">
          {[
            { id: 'all', label: '全部' },
            { id: 'online', label: '在线' },
            { id: 'offline', label: '离线' },
            { id: 'faulty', label: '故障' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setFilter(item.id)}
              className={cn(
                "px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all",
                filter === item.id 
                  ? "bg-brand-primary/20 text-brand-primary border border-brand-primary/30" 
                  : "bg-brand-card border border-brand-border text-slate-400 hover:text-white"
              )}
            >
              {item.label}
            </button>
          ))}
          <button className="p-2 glass-effect rounded-lg text-slate-400 hover:text-white">
            <Filter size={18} />
          </button>
        </div>
      </div>

      {/* Device Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredDevices.map((device, i) => (
          <motion.div
            key={device.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="glass-effect rounded-2xl overflow-hidden group hover:border-brand-primary/50 transition-all"
          >
            <div className="p-5 space-y-4">
              <div className="flex items-start justify-between">
                <div className={cn(
                  "p-3 rounded-xl",
                  device.type === 'camera' ? "bg-blue-500/10 text-blue-500" :
                  device.type === 'switch' ? "bg-purple-500/10 text-purple-500" :
                  "bg-orange-500/10 text-orange-500"
                )}>
                  {device.type === 'camera' ? <Camera size={24} /> :
                   device.type === 'switch' ? <Network size={24} /> :
                   <HardDrive size={24} />}
                </div>
                <div className="flex items-center gap-2">
                  <span className={cn(
                    "text-[10px] px-2 py-0.5 rounded-full font-bold uppercase",
                    device.status === 'online' ? "bg-brand-success/20 text-brand-success" :
                    device.status === 'offline' ? "bg-slate-500/20 text-slate-400" :
                    "bg-brand-danger/20 text-brand-danger"
                  )}>
                    {device.status === 'online' ? '在线' : device.status === 'offline' ? '离线' : '故障'}
                  </span>
                  <button className="p-1 text-slate-500 hover:text-white">
                    <MoreVertical size={16} />
                  </button>
                </div>
              </div>

              <div>
                <h3 className="font-bold text-white group-hover:text-brand-primary transition-colors">{device.name}</h3>
                <p className="text-xs text-slate-500 mt-1">{device.brand} • {device.ip}</p>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2 border-t border-brand-border">
                <div>
                  <p className="text-[10px] text-slate-500 uppercase">所属区域</p>
                  <p className="text-xs text-slate-300">{device.region}</p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 uppercase">最后活跃</p>
                  <p className="text-xs text-slate-300">{device.lastActive.split(' ')[1]}</p>
                </div>
              </div>
            </div>
            
            <div className="px-5 py-3 bg-white/5 flex items-center justify-between">
              <button className="text-xs font-medium text-brand-primary hover:underline">远程运维</button>
              <button className="text-xs font-medium text-slate-400 hover:text-white">查看详情</button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

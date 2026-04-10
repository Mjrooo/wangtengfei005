import React from 'react';
import { 
  Network, 
  Activity, 
  Zap, 
  Shield, 
  ArrowUpRight, 
  ArrowDownRight,
  RefreshCw,
  Settings,
  Search,
  Globe
} from 'lucide-react';
import { NETWORK_DEVICES } from '../constants';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

const TRAFFIC_DATA = [
  { time: '07:00', in: 450, out: 120 },
  { time: '07:05', in: 520, out: 150 },
  { time: '07:10', in: 480, out: 130 },
  { time: '07:15', in: 610, out: 180 },
  { time: '07:20', in: 550, out: 160 },
  { time: '07:25', in: 590, out: 170 },
];

export const NetworkManagement: React.FC = () => {
  return (
    <div className="space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">网络运维管理</h1>
          <p className="text-slate-400">保障视频传输链路畅通与带宽优化</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 bg-brand-card border border-brand-border rounded-lg text-sm flex items-center gap-2 hover:bg-white/5 transition-colors">
            <Settings size={16} />
            <span>拓扑自动发现</span>
          </button>
          <button className="px-4 py-2 bg-brand-primary text-white rounded-lg text-sm font-medium hover:bg-brand-primary/90 transition-colors">
            带宽负载均衡
          </button>
        </div>
      </header>

      {/* Network Stats Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Traffic Chart */}
        <div className="lg:col-span-2 glass-effect p-6 rounded-2xl">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-lg">实时网络流量 (Mbps)</h3>
            <div className="flex items-center gap-4 text-xs">
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 bg-brand-primary rounded-full"></div>
                <span>入向流量</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 bg-brand-success rounded-full"></div>
                <span>出向流量</span>
              </div>
            </div>
          </div>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={TRAFFIC_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2d3748" vertical={false} />
                <XAxis dataKey="time" stroke="#718096" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#718096" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#151b27', border: '1px solid #2d3748', borderRadius: '8px' }}
                />
                <Line type="monotone" dataKey="in" stroke="#3182ce" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="out" stroke="#48bb78" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Link Quality */}
        <div className="glass-effect p-6 rounded-2xl">
          <h3 className="font-bold text-lg mb-6">链路质量监测</h3>
          <div className="space-y-6">
            {[
              { label: '核心-汇聚链路', latency: '2ms', loss: '0%', status: 'excellent' },
              { label: '汇聚-接入链路', latency: '5ms', loss: '0.01%', status: 'good' },
              { label: '边缘节点链路', latency: '45ms', loss: '0.5%', status: 'fair' },
              { label: '互联网出口', latency: '12ms', loss: '0.05%', status: 'good' },
            ].map((link, i) => (
              <div key={i} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-300">{link.label}</span>
                  <span className={cn(
                    "text-[10px] px-2 py-0.5 rounded-full font-bold",
                    link.status === 'excellent' ? "bg-brand-success/20 text-brand-success" :
                    link.status === 'good' ? "bg-brand-primary/20 text-brand-primary" : "bg-brand-warning/20 text-brand-warning"
                  )}>
                    {link.status === 'excellent' ? '极佳' : link.status === 'good' ? '良好' : '一般'}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <div className="flex items-center gap-1">
                    <Activity size={12} />
                    <span>延迟: {link.latency}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Zap size={12} />
                    <span>丢包: {link.loss}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Network Device Table */}
      <div className="glass-effect rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-brand-border flex items-center justify-between">
          <h3 className="font-bold text-lg">网络设备列表</h3>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={14} />
              <input 
                type="text" 
                placeholder="搜索设备..." 
                className="pl-9 pr-4 py-1.5 bg-white/5 border border-brand-border rounded-lg text-sm focus:outline-none focus:border-brand-primary"
              />
            </div>
            <button className="p-2 hover:bg-white/5 rounded-lg transition-colors">
              <RefreshCw size={18} className="text-slate-400" />
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-white/5 text-slate-500 text-xs uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4 font-semibold">设备名称</th>
                <th className="px-6 py-4 font-semibold">类型</th>
                <th className="px-6 py-4 font-semibold">状态</th>
                <th className="px-6 py-4 font-semibold">CPU/内存</th>
                <th className="px-6 py-4 font-semibold">实时吞吐</th>
                <th className="px-6 py-4 font-semibold">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-border">
              {NETWORK_DEVICES.map((device) => (
                <tr key={device.id} className="hover:bg-white/5 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-brand-primary/10 text-brand-primary rounded-lg">
                        <Globe size={16} />
                      </div>
                      <span className="text-sm font-medium text-white">{device.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-400">{device.type}</td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "text-[10px] px-2 py-0.5 rounded-full font-bold",
                      device.status === 'online' ? "bg-brand-success/20 text-brand-success" : "bg-brand-danger/20 text-brand-danger"
                    )}>
                      {device.status === 'online' ? '在线' : '离线'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-4 text-xs text-slate-300">
                      <span>CPU: {device.cpu}%</span>
                      <span>MEM: {device.mem}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-xs">
                      <ArrowUpRight size={12} className="text-brand-success" />
                      <span className="text-slate-300">{device.throughput}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="text-xs text-brand-primary hover:underline">远程重启</button>
                      <button className="text-xs text-slate-500 hover:text-white">配置</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

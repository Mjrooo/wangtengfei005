import React from 'react';
import { 
  Activity, 
  AlertTriangle, 
  CheckCircle2, 
  Clock, 
  Database, 
  Globe, 
  Server, 
  TrendingUp 
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts';
import { SYSTEM_STATS, CHART_DATA, MOCK_ALARMS } from '../constants';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

const StatCard = ({ title, value, icon: Icon, color, trend }: any) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="glass-effect p-6 rounded-2xl flex items-start justify-between"
  >
    <div>
      <p className="text-slate-400 text-sm font-medium mb-1">{title}</p>
      <h3 className="text-3xl font-bold text-white">{value}</h3>
      {trend && (
        <div className="flex items-center mt-2 text-xs text-brand-success">
          <TrendingUp size={12} className="mr-1" />
          <span>较昨日 +12%</span>
        </div>
      )}
    </div>
    <div className={`p-3 rounded-xl bg-${color}/10 text-${color}`}>
      <Icon size={24} />
    </div>
  </motion.div>
);

export const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">系统总览</h1>
          <p className="text-slate-400">实时监控全链路运维状态</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="px-4 py-2 bg-brand-card border border-brand-border rounded-lg text-sm flex items-center gap-2">
            <Clock size={16} className="text-brand-primary" />
            <span>2026-04-10 07:03:41</span>
          </div>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="设备在线率" 
          value={`${((SYSTEM_STATS.onlineDevices / SYSTEM_STATS.totalDevices) * 100).toFixed(1)}%`} 
          icon={Activity} 
          color="brand-primary"
          trend={true}
        />
        <StatCard 
          title="待处理告警" 
          value={SYSTEM_STATS.pendingAlarms} 
          icon={AlertTriangle} 
          color="brand-danger"
        />
        <StatCard 
          title="存储占用" 
          value={`${SYSTEM_STATS.storageUsage}%`} 
          icon={Database} 
          color="brand-warning"
        />
        <StatCard 
          title="网络负载" 
          value={`${SYSTEM_STATS.networkLoad}%`} 
          icon={Globe} 
          color="brand-success"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="lg:col-span-2 glass-effect p-6 rounded-2xl"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-lg">设备在线趋势</h3>
            <div className="flex items-center gap-4 text-xs">
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 bg-brand-primary rounded-full"></div>
                <span>在线设备</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 bg-brand-danger rounded-full"></div>
                <span>告警数</span>
              </div>
            </div>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={CHART_DATA}>
                <defs>
                  <linearGradient id="colorOnline" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3182ce" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3182ce" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#2d3748" vertical={false} />
                <XAxis dataKey="time" stroke="#718096" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#718096" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#151b27', border: '1px solid #2d3748', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Area type="monotone" dataKey="online" stroke="#3182ce" fillOpacity={1} fill="url(#colorOnline)" />
                <Area type="monotone" dataKey="alarms" stroke="#f56565" fill="transparent" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Recent Alarms */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-effect p-6 rounded-2xl flex flex-col"
        >
          <h3 className="font-bold text-lg mb-4">实时告警</h3>
          <div className="flex-1 space-y-4 overflow-y-auto pr-2">
            {MOCK_ALARMS.map((alarm) => (
              <div key={alarm.id} className="p-3 rounded-xl bg-white/5 border border-white/5 hover:border-brand-border transition-colors group">
                <div className="flex items-center justify-between mb-2">
                  <span className={cn(
                    "text-[10px] px-2 py-0.5 rounded-full font-bold uppercase",
                    alarm.level === 'critical' ? "bg-brand-danger/20 text-brand-danger" :
                    alarm.level === 'important' ? "bg-brand-warning/20 text-brand-warning" :
                    "bg-brand-primary/20 text-brand-primary"
                  )}>
                    {alarm.level === 'critical' ? '紧急' : alarm.level === 'important' ? '重要' : '一般'}
                  </span>
                  <span className="text-[10px] text-slate-500">{alarm.time.split(' ')[1]}</span>
                </div>
                <p className="text-sm font-semibold text-white group-hover:text-brand-primary transition-colors">{alarm.deviceName}</p>
                <p className="text-xs text-slate-400 mt-1 line-clamp-1">{alarm.description}</p>
              </div>
            ))}
          </div>
          <button className="mt-4 w-full py-2 text-sm text-brand-primary hover:text-white transition-colors font-medium border-t border-brand-border pt-4">
            查看全部告警
          </button>
        </motion.div>
      </div>

      {/* Bottom Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1 glass-effect p-6 rounded-2xl">
          <h3 className="font-bold text-lg mb-6">边缘节点状态</h3>
          <div className="space-y-6">
            {[
              { name: '边缘节点-华北', status: 'online', load: 45 },
              { name: '边缘节点-华东', status: 'online', load: 78 },
              { name: '边缘节点-华南', status: 'faulty', load: 0 },
            ].map((node, i) => (
              <div key={i} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-300">{node.name}</span>
                  <span className={cn(
                    "text-xs",
                    node.status === 'online' ? "text-brand-success" : "text-brand-danger"
                  )}>
                    {node.status === 'online' ? '正常' : '离线'}
                  </span>
                </div>
                <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div 
                    className={cn(
                      "h-full rounded-full transition-all duration-1000",
                      node.load > 70 ? "bg-brand-warning" : "bg-brand-primary"
                    )}
                    style={{ width: `${node.load}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-3 glass-effect p-6 rounded-2xl overflow-hidden">
          <h3 className="font-bold text-lg mb-4">核心引擎算力分配</h3>
          <div className="h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={[
                { name: 'AI智能检测', value: 45, color: '#3182ce' },
                { name: '故障诊断', value: 25, color: '#48bb78' },
                { name: '自动化处置', value: 15, color: '#ed8936' },
                { name: '大数据分析', value: 15, color: '#9f7aea' },
              ]}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2d3748" vertical={false} />
                <XAxis dataKey="name" stroke="#718096" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#718096" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                  contentStyle={{ backgroundColor: '#151b27', border: '1px solid #2d3748', borderRadius: '8px' }}
                />
                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                  {
                    [0, 1, 2, 3].map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={['#3182ce', '#48bb78', '#ed8936', '#9f7aea'][index]} />
                    ))
                  }
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

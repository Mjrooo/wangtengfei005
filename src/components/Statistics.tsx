import React from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Download, 
  Calendar, 
  Filter, 
  PieChart as PieChartIcon,
  FileText,
  Share2
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Cell,
  PieChart,
  Pie,
  AreaChart,
  Area
} from 'recharts';
import { CHART_DATA } from '../constants';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

const FAULT_TYPE_DATA = [
  { name: '设备离线', value: 45, color: '#3182ce' },
  { name: '视频异常', value: 25, color: '#48bb78' },
  { name: '存储故障', value: 15, color: '#ed8936' },
  { name: '网络延迟', value: 15, color: '#f56565' },
];

export const Statistics: React.FC = () => {
  return (
    <div className="space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">数据统计分析</h1>
          <p className="text-slate-400">基于大数据的运维决策支持与精细化分析</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-brand-card border border-brand-border rounded-lg px-3 py-2">
            <Calendar size={16} className="text-slate-400" />
            <span className="text-sm">2026-04-01 ~ 2026-04-10</span>
          </div>
          <button className="p-2 glass-effect rounded-lg hover:bg-white/5 transition-colors">
            <Download size={18} />
          </button>
          <button className="px-4 py-2 bg-brand-primary text-white rounded-lg text-sm font-medium hover:bg-brand-primary/90 transition-colors flex items-center gap-2">
            <FileText size={16} />
            <span>生成月度报告</span>
          </button>
        </div>
      </header>

      {/* Top Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: '设备完好率', value: '98.2%', trend: '+0.5%', icon: BarChart3 },
          { label: '平均修复时间', value: '42min', trend: '-12%', icon: TrendingUp },
          { label: '巡检覆盖率', value: '100%', trend: '持平', icon: PieChartIcon },
          { label: '自动化处置率', value: '65%', trend: '+8%', icon: Share2 },
        ].map((m, i) => (
          <div key={i} className="glass-effect p-6 rounded-2xl">
            <div className="flex items-center justify-between mb-2">
              <m.icon size={20} className="text-brand-primary" />
              <span className={cn(
                "text-[10px] px-1.5 py-0.5 rounded font-bold",
                m.trend.includes('+') ? "bg-brand-success/10 text-brand-success" : 
                m.trend.includes('-') ? "bg-brand-danger/10 text-brand-danger" : "bg-slate-700 text-slate-400"
              )}>{m.trend}</span>
            </div>
            <p className="text-2xl font-bold text-white">{m.value}</p>
            <p className="text-xs text-slate-500 mt-1">{m.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Fault Distribution */}
        <div className="glass-effect p-6 rounded-2xl">
          <h3 className="font-bold text-lg mb-6">故障类型分布</h3>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={FAULT_TYPE_DATA}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {FAULT_TYPE_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#151b27', border: '1px solid #2d3748', borderRadius: '8px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-4">
            {FAULT_TYPE_DATA.map((item, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }}></div>
                <span className="text-xs text-slate-400">{item.name}</span>
                <span className="text-xs font-bold ml-auto">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Efficiency Trend */}
        <div className="lg:col-span-2 glass-effect p-6 rounded-2xl">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-lg">运维处置效率趋势</h3>
            <div className="flex items-center gap-2">
              <button className="text-xs px-2 py-1 bg-brand-primary/20 text-brand-primary rounded">按日</button>
              <button className="text-xs px-2 py-1 hover:bg-white/5 text-slate-500 rounded">按周</button>
            </div>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={CHART_DATA}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#48bb78" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#48bb78" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#2d3748" vertical={false} />
                <XAxis dataKey="time" stroke="#718096" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#718096" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#151b27', border: '1px solid #2d3748', borderRadius: '8px' }}
                />
                <Area type="monotone" dataKey="online" stroke="#48bb78" fillOpacity={1} fill="url(#colorValue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Regional Performance */}
      <div className="glass-effect p-6 rounded-2xl">
        <h3 className="font-bold text-lg mb-6">区域运维绩效排行</h3>
        <div className="space-y-6">
          {[
            { region: '行政办公区', score: 98, faultCount: 5, time: '12min' },
            { region: '地下停车场', score: 85, faultCount: 24, time: '45min' },
            { region: '周界围墙区', score: 92, faultCount: 12, time: '28min' },
            { region: '核心机房区', score: 99, faultCount: 2, time: '8min' },
          ].map((r, i) => (
            <div key={i} className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded bg-slate-800 flex items-center justify-center text-xs font-bold text-slate-400">{i + 1}</span>
                  <span className="font-medium">{r.region}</span>
                </div>
                <div className="flex items-center gap-6 text-xs text-slate-500">
                  <span>故障数: {r.faultCount}</span>
                  <span>平均耗时: {r.time}</span>
                  <span className="font-bold text-brand-primary">评分: {r.score}</span>
                </div>
              </div>
              <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                <div 
                  className={cn(
                    "h-full rounded-full",
                    r.score > 90 ? "bg-brand-success" : r.score > 80 ? "bg-brand-primary" : "bg-brand-warning"
                  )}
                  style={{ width: `${r.score}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

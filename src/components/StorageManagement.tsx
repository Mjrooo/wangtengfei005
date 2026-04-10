import React from 'react';
import { 
  HardDrive, 
  Database, 
  AlertCircle, 
  CheckCircle2, 
  Trash2, 
  Search,
  Download,
  ShieldCheck,
  PieChart
} from 'lucide-react';
import { STORAGE_DEVICES } from '../constants';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';
import { 
  ResponsiveContainer, 
  PieChart as RePieChart, 
  Pie, 
  Cell, 
  Tooltip 
} from 'recharts';

export const StorageManagement: React.FC = () => {
  return (
    <div className="space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">存储运维管理</h1>
          <p className="text-slate-400">保障视频数据安全存储与高效回放</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 bg-brand-card border border-brand-border rounded-lg text-sm flex items-center gap-2 hover:bg-white/5 transition-colors">
            <Trash2 size={16} className="text-brand-danger" />
            <span>自动清理配置</span>
          </button>
          <button className="px-4 py-2 bg-brand-primary text-white rounded-lg text-sm font-medium hover:bg-brand-primary/90 transition-colors">
            容量扩容申请
          </button>
        </div>
      </header>

      {/* Storage Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {STORAGE_DEVICES.map((storage, i) => (
          <motion.div
            key={storage.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-effect p-6 rounded-2xl space-y-4"
          >
            <div className="flex items-start justify-between">
              <div className="p-3 bg-brand-primary/10 text-brand-primary rounded-xl">
                <Database size={24} />
              </div>
              <div className="text-right">
                <span className={cn(
                  "text-[10px] px-2 py-0.5 rounded-full font-bold uppercase",
                  storage.status === 'online' ? "bg-brand-success/20 text-brand-success" : "bg-brand-danger/20 text-brand-danger"
                )}>
                  {storage.status === 'online' ? '运行中' : '异常'}
                </span>
                <p className="text-xs text-slate-500 mt-1">{storage.type}</p>
              </div>
            </div>

            <div>
              <h3 className="font-bold text-white text-lg">{storage.name}</h3>
              <div className="flex items-center justify-between mt-2 text-sm">
                <span className="text-slate-400">健康度</span>
                <span className={cn(
                  "font-bold",
                  storage.health > 90 ? "text-brand-success" : "text-brand-warning"
                )}>{storage.health}%</span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500">已用: {storage.used}TB</span>
                <span className="text-slate-500">总量: {storage.capacity}TB</span>
              </div>
              <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                <div 
                  className={cn(
                    "h-full rounded-full transition-all duration-1000",
                    (storage.used / storage.capacity) > 0.9 ? "bg-brand-danger" : 
                    (storage.used / storage.capacity) > 0.7 ? "bg-brand-warning" : "bg-brand-primary"
                  )}
                  style={{ width: `${(storage.used / storage.capacity) * 100}%` }}
                ></div>
              </div>
            </div>

            <div className="pt-4 border-t border-brand-border grid grid-cols-2 gap-4">
              <div className="flex items-center gap-2">
                <HardDrive size={14} className="text-slate-500" />
                <span className="text-xs text-slate-300">磁盘: {storage.disks}块</span>
              </div>
              <div className="flex items-center gap-2">
                <AlertCircle size={14} className={storage.faultyDisks > 0 ? "text-brand-danger" : "text-slate-500"} />
                <span className="text-xs text-slate-300">故障: {storage.faultyDisks}块</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recording Integrity */}
        <div className="glass-effect p-6 rounded-2xl">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-lg">录像完整性监测</h3>
            <button className="text-xs text-brand-primary hover:underline">查看分析报告</button>
          </div>
          <div className="space-y-4">
            {[
              { label: '行政区域', integrity: 99.9, status: 'normal' },
              { label: '停车场', integrity: 98.5, status: 'warning' },
              { label: '围墙周界', integrity: 100, status: 'normal' },
              { label: '核心机房', integrity: 99.9, status: 'normal' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4 p-3 bg-white/5 rounded-xl">
                <div className={cn(
                  "w-10 h-10 rounded-lg flex items-center justify-center",
                  item.status === 'normal' ? "bg-brand-success/10 text-brand-success" : "bg-brand-warning/10 text-brand-warning"
                )}>
                  <ShieldCheck size={20} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium">{item.label}</span>
                    <span className="text-xs font-bold">{item.integrity}%</span>
                  </div>
                  <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
                    <div 
                      className={cn("h-full rounded-full", item.status === 'normal' ? "bg-brand-success" : "bg-brand-warning")}
                      style={{ width: `${item.integrity}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Storage Fault Log */}
        <div className="glass-effect p-6 rounded-2xl">
          <h3 className="font-bold text-lg mb-6">存储故障与处置日志</h3>
          <div className="space-y-4">
            {[
              { title: '磁盘损坏告警', device: '分控中心存储-A', time: '2026-04-10 05:20', status: 'resolved', action: '已更换备件' },
              { title: '存储溢出预警', device: '核心存储阵列-01', time: '2026-04-10 06:45', status: 'processing', action: '自动清理中' },
              { title: '录像速率异常', device: '边缘节点存储-05', time: '2026-04-10 07:01', status: 'pending', action: '待远程诊断' },
            ].map((log, i) => (
              <div key={i} className="flex items-start gap-3 p-3 border-b border-brand-border last:border-0">
                <div className={cn(
                  "mt-1 w-2 h-2 rounded-full",
                  log.status === 'resolved' ? "bg-brand-success" : 
                  log.status === 'processing' ? "bg-brand-warning" : "bg-brand-danger"
                )}></div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold">{log.title}</p>
                    <span className="text-[10px] text-slate-500">{log.time}</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">{log.device} • {log.action}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

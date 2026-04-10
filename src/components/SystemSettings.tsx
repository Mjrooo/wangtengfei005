import React from 'react';
import { 
  Settings, 
  Database, 
  Cpu, 
  Shield, 
  Bell, 
  Globe, 
  RefreshCw, 
  Save,
  Cloud,
  HardDrive,
  Lock,
  Zap
} from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

export const SystemSettings: React.FC = () => {
  return (
    <div className="space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">系统管理</h1>
          <p className="text-slate-400">核心参数配置、算力分配与系统维护</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 bg-brand-card border border-brand-border rounded-lg text-sm flex items-center gap-2 hover:bg-white/5 transition-colors">
            <RefreshCw size={16} />
            <span>检查更新</span>
          </button>
          <button className="px-4 py-2 bg-brand-primary text-white rounded-lg text-sm font-medium hover:bg-brand-primary/90 transition-colors flex items-center gap-2">
            <Save size={16} />
            <span>保存配置</span>
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Core Config */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-effect p-6 rounded-2xl">
            <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
              <Database size={20} className="text-brand-primary" />
              数据采集与存储配置
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs text-slate-500 uppercase font-bold">设备巡检频率</label>
                <select className="w-full bg-white/5 border border-brand-border rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-brand-primary">
                  <option>每 5 分钟</option>
                  <option>每 15 分钟</option>
                  <option>每 1 小时</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs text-slate-500 uppercase font-bold">告警数据留存周期</label>
                <select className="w-full bg-white/5 border border-brand-border rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-brand-primary">
                  <option>3 个月</option>
                  <option>6 个月</option>
                  <option>12 个月</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs text-slate-500 uppercase font-bold">录像存储策略</label>
                <div className="flex items-center gap-4 mt-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" name="storage" className="accent-brand-primary" defaultChecked />
                    <span className="text-sm">循环覆盖</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" name="storage" className="accent-brand-primary" />
                    <span className="text-sm">满额告警</span>
                  </label>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-effect p-6 rounded-2xl">
            <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
              <Cpu size={20} className="text-brand-success" />
              AI 引擎算力分配
            </h3>
            <div className="space-y-6">
              {[
                { label: '画面质量检测 (GPU)', value: 45, icon: Zap },
                { label: '故障智能推理 (NPU)', value: 30, icon: Shield },
                { label: '大数据分析 (CPU)', value: 25, icon: Cloud },
              ].map((item, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <item.icon size={16} className="text-slate-400" />
                      <span className="text-slate-300">{item.label}</span>
                    </div>
                    <span className="font-bold text-brand-primary">{item.value}%</span>
                  </div>
                  <input 
                    type="range" 
                    className="w-full h-1.5 bg-slate-800 rounded-full accent-brand-primary cursor-pointer" 
                    defaultValue={item.value}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: System Info & Maintenance */}
        <div className="space-y-6">
          <div className="glass-effect p-6 rounded-2xl">
            <h3 className="font-bold text-lg mb-4">系统信息</h3>
            <div className="space-y-4">
              {[
                { label: '当前版本', value: 'v2.4.0-stable' },
                { label: '内核架构', value: 'Cloud-Edge-End v4' },
                { label: '运行时间', value: '128d 14h 22m' },
                { label: '数据库状态', value: '正常', status: 'success' },
              ].map((info, i) => (
                <div key={i} className="flex items-center justify-between py-2 border-b border-brand-border last:border-0">
                  <span className="text-xs text-slate-500">{info.label}</span>
                  <span className={cn(
                    "text-xs font-medium",
                    info.status === 'success' ? "text-brand-success" : "text-slate-300"
                  )}>{info.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-effect p-6 rounded-2xl">
            <h3 className="font-bold text-lg mb-4">安全维护</h3>
            <div className="space-y-3">
              <button className="w-full py-3 bg-white/5 border border-brand-border rounded-xl text-sm font-medium hover:bg-white/10 transition-all flex items-center gap-3 px-4">
                <Lock size={18} className="text-brand-warning" />
                <span>系统备份与恢复</span>
              </button>
              <button className="w-full py-3 bg-white/5 border border-brand-border rounded-xl text-sm font-medium hover:bg-white/10 transition-all flex items-center gap-3 px-4">
                <Shield size={18} className="text-brand-success" />
                <span>安全漏洞扫描</span>
              </button>
              <button className="w-full py-3 bg-white/5 border border-brand-border rounded-xl text-sm font-medium hover:bg-white/10 transition-all flex items-center gap-3 px-4">
                <RefreshCw size={18} className="text-brand-primary" />
                <span>一键系统自检</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

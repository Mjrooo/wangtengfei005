import React from 'react';
import { 
  Bell, 
  AlertTriangle, 
  CheckCircle2, 
  Clock, 
  Filter, 
  Search, 
  MoreVertical, 
  MessageSquare, 
  Phone, 
  Smartphone,
  ShieldAlert,
  ArrowRight
} from 'lucide-react';
import { MOCK_ALARMS } from '../constants';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

export const AlarmManagement: React.FC = () => {
  return (
    <div className="space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">智能告警中心</h1>
          <p className="text-slate-400">实时故障感知、多维通知与闭环处置</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex -space-x-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="w-8 h-8 rounded-full border-2 border-brand-bg bg-slate-700 flex items-center justify-center text-[10px] font-bold">
                U{i}
              </div>
            ))}
            <div className="w-8 h-8 rounded-full border-2 border-brand-bg bg-brand-primary flex items-center justify-center text-[10px] font-bold">
              +5
            </div>
          </div>
          <button className="px-4 py-2 bg-brand-primary text-white rounded-lg text-sm font-medium hover:bg-brand-primary/90 transition-colors">
            告警策略配置
          </button>
        </div>
      </header>

      {/* Alarm Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: '今日告警总数', value: '128', color: 'text-white' },
          { label: '紧急告警', value: '12', color: 'text-brand-danger' },
          { label: '待处理', value: '25', color: 'text-brand-warning' },
          { label: '平均处置时长', value: '14min', color: 'text-brand-success' },
        ].map((stat, i) => (
          <div key={i} className="glass-effect p-4 rounded-xl">
            <p className="text-xs text-slate-500 mb-1">{stat.label}</p>
            <p className={cn("text-2xl font-bold", stat.color)}>{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Alarm List */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between bg-brand-card p-2 rounded-xl border border-brand-border">
            <div className="flex items-center gap-2">
              <button className="px-3 py-1.5 bg-brand-primary/10 text-brand-primary rounded-lg text-xs font-bold">全部</button>
              <button className="px-3 py-1.5 hover:bg-white/5 text-slate-400 rounded-lg text-xs font-bold">待处理</button>
              <button className="px-3 py-1.5 hover:bg-white/5 text-slate-400 rounded-lg text-xs font-bold">处置中</button>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-2 top-1/2 -translate-y-1/2 text-slate-500" size={14} />
                <input type="text" placeholder="搜索告警..." className="pl-8 pr-3 py-1.5 bg-white/5 border border-brand-border rounded-lg text-xs focus:outline-none" />
              </div>
              <button className="p-1.5 hover:bg-white/5 rounded-lg text-slate-400"><Filter size={16} /></button>
            </div>
          </div>

          <div className="space-y-3">
            {MOCK_ALARMS.map((alarm, i) => (
              <motion.div 
                key={alarm.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="glass-effect p-4 rounded-2xl group hover:border-brand-primary/50 transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className={cn(
                    "p-3 rounded-xl shrink-0",
                    alarm.level === 'critical' ? "bg-brand-danger/10 text-brand-danger" :
                    alarm.level === 'important' ? "bg-brand-warning/10 text-brand-warning" : "bg-brand-primary/10 text-brand-primary"
                  )}>
                    <ShieldAlert size={24} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-white">{alarm.deviceName}</span>
                        <span className={cn(
                          "text-[10px] px-2 py-0.5 rounded-full font-bold",
                          alarm.level === 'critical' ? "bg-brand-danger/20 text-brand-danger" : "bg-brand-warning/20 text-brand-warning"
                        )}>
                          {alarm.level === 'critical' ? '紧急' : '重要'}
                        </span>
                      </div>
                      <span className="text-xs text-slate-500">{alarm.time}</span>
                    </div>
                    <p className="text-sm text-slate-300 mb-3">{alarm.description}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1 text-xs text-slate-500">
                          <Clock size={12} />
                          <span>响应超时: 2min</span>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-slate-500">
                          <AlertTriangle size={12} />
                          <span>关联工单: WO-20260410-001</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button className="px-3 py-1 bg-brand-primary/10 text-brand-primary hover:bg-brand-primary hover:text-white rounded-lg text-xs font-bold transition-all">立即处置</button>
                        <button className="p-1 text-slate-500 hover:text-white"><MoreVertical size={16} /></button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Notification & Policy */}
        <div className="space-y-6">
          <div className="glass-effect p-6 rounded-2xl">
            <h3 className="font-bold text-lg mb-4">告警通知渠道</h3>
            <div className="space-y-4">
              {[
                { label: '平台消息', icon: Bell, status: true },
                { label: '短信通知', icon: MessageSquare, status: true },
                { label: 'APP推送', icon: Smartphone, status: true },
                { label: '语音电话', icon: Phone, status: false },
              ].map((channel, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                  <div className="flex items-center gap-3">
                    <channel.icon size={18} className="text-slate-400" />
                    <span className="text-sm font-medium">{channel.label}</span>
                  </div>
                  <div className={cn(
                    "w-10 h-5 rounded-full relative transition-colors cursor-pointer",
                    channel.status ? "bg-brand-primary" : "bg-slate-700"
                  )}>
                    <div className={cn(
                      "absolute top-1 w-3 h-3 bg-white rounded-full transition-all",
                      channel.status ? "right-1" : "left-1"
                    )}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-effect p-6 rounded-2xl">
            <h3 className="font-bold text-lg mb-4">自动化处置建议</h3>
            <div className="p-4 bg-brand-primary/5 border border-brand-primary/20 rounded-xl">
              <div className="flex items-center gap-2 text-brand-primary mb-2">
                <ShieldAlert size={16} />
                <span className="text-sm font-bold">AI 智能分析</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                检测到“停车场枪机-05”离线，该区域近期有电力维护记录。建议：
              </p>
              <ul className="mt-3 space-y-2">
                <li className="flex items-center gap-2 text-xs text-slate-300">
                  <ArrowRight size={12} className="text-brand-primary" />
                  <span>尝试远程重启边缘网关</span>
                </li>
                <li className="flex items-center gap-2 text-xs text-slate-300">
                  <ArrowRight size={12} className="text-brand-primary" />
                  <span>核实该区域配电箱状态</span>
                </li>
              </ul>
              <button className="mt-4 w-full py-2 bg-brand-primary text-white rounded-lg text-xs font-bold">执行自动化脚本</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

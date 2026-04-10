import React from 'react';
import { 
  LayoutDashboard, 
  Video, 
  HardDrive, 
  Network, 
  Bell, 
  BarChart3, 
  Users, 
  Settings,
  ShieldCheck,
  Menu,
  X,
  ChevronRight
} from 'lucide-react';
import { cn } from '../lib/utils';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const navItems = [
  { id: 'dashboard', label: '系统总览', icon: LayoutDashboard },
  { id: 'devices', label: '终端设备运维', icon: ShieldCheck },
  { id: 'video', label: '视频流运维', icon: Video },
  { id: 'storage', label: '存储运维', icon: HardDrive },
  { id: 'network', label: '网络运维', icon: Network },
  { id: 'alarms', label: '智能告警', icon: Bell },
  { id: 'stats', label: '数据统计', icon: BarChart3 },
  { id: 'users', label: '权限管理', icon: Users },
  { id: 'settings', label: '系统管理', icon: Settings },
];

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const [collapsed, setCollapsed] = React.useState(false);

  return (
    <aside 
      className={cn(
        "h-screen glass-effect transition-all duration-300 flex flex-col z-50",
        collapsed ? "w-20" : "w-64"
      )}
    >
      <div className="p-6 flex items-center justify-between">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-brand-primary rounded-lg flex items-center justify-center">
              <ShieldCheck className="text-white w-5 h-5" />
            </div>
            <span className="font-bold text-lg tracking-tight truncate">智能运维系统</span>
          </div>
        )}
        <button 
          onClick={() => setCollapsed(!collapsed)}
          className="p-2 hover:bg-white/5 rounded-lg transition-colors"
        >
          {collapsed ? <Menu size={20} /> : <X size={20} />}
        </button>
      </div>

      <nav className="flex-1 px-3 space-y-1 overflow-y-auto py-4">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all group relative",
              activeTab === item.id 
                ? "bg-brand-primary text-white shadow-lg shadow-brand-primary/20" 
                : "text-slate-400 hover:bg-white/5 hover:text-white"
            )}
          >
            <item.icon size={20} className={cn(
              "shrink-0",
              activeTab === item.id ? "text-white" : "group-hover:text-brand-primary"
            )} />
            {!collapsed && <span className="font-medium">{item.label}</span>}
            {activeTab === item.id && !collapsed && (
              <ChevronRight size={16} className="ml-auto opacity-50" />
            )}
            
            {collapsed && (
              <div className="absolute left-full ml-2 px-2 py-1 bg-brand-card border border-brand-border rounded text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity">
                {item.label}
              </div>
            )}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-brand-border">
        {!collapsed && (
          <div className="flex items-center gap-3 px-2">
            <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center text-sm font-bold">
              AD
            </div>
            <div className="flex flex-col overflow-hidden">
              <span className="text-sm font-semibold truncate">管理员</span>
              <span className="text-xs text-slate-500 truncate">strive901211@gmail.com</span>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};

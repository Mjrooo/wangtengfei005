import React from 'react';
import { 
  Users, 
  ShieldCheck, 
  UserPlus, 
  Lock, 
  Eye, 
  Edit3, 
  Trash2, 
  Search,
  Key,
  ChevronRight,
  Shield
} from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

const ROLES = [
  { id: 'admin', name: '系统管理员', count: 2, permissions: '全部权限', color: 'bg-brand-danger' },
  { id: 'operator', name: '运维工程师', count: 8, permissions: '设备、告警、统计', color: 'bg-brand-primary' },
  { id: 'viewer', name: '安全查看员', count: 15, permissions: '视频查看、报表', color: 'bg-brand-success' },
];

const USERS = [
  { id: 1, name: '张伟', role: '系统管理员', email: 'zhangwei@example.com', status: 'active', lastLogin: '2026-04-10 07:00' },
  { id: 2, name: '李娜', role: '运维工程师', email: 'lina@example.com', status: 'active', lastLogin: '2026-04-09 18:30' },
  { id: 3, name: '王强', role: '运维工程师', email: 'wangqiang@example.com', status: 'inactive', lastLogin: '2026-04-05 10:15' },
  { id: 4, name: '赵敏', role: '安全查看员', email: 'zhaomin@example.com', status: 'active', lastLogin: '2026-04-10 06:45' },
];

export const PermissionManagement: React.FC = () => {
  return (
    <div className="space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">权限管理</h1>
          <p className="text-slate-400">精细化角色权限分配与用户安全审计</p>
        </div>
        <button className="px-4 py-2 bg-brand-primary text-white rounded-lg text-sm font-medium hover:bg-brand-primary/90 transition-colors flex items-center gap-2">
          <UserPlus size={18} />
          <span>新增用户</span>
        </button>
      </header>

      {/* Role Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {ROLES.map((role, i) => (
          <motion.div
            key={role.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="glass-effect p-6 rounded-2xl relative overflow-hidden group"
          >
            <div className={cn("absolute top-0 right-0 w-24 h-24 -mr-8 -mt-8 opacity-10 rounded-full", role.color)}></div>
            <div className="flex items-center gap-4 mb-4">
              <div className={cn("p-3 rounded-xl text-white", role.color)}>
                <Shield size={24} />
              </div>
              <div>
                <h3 className="font-bold text-white">{role.name}</h3>
                <p className="text-xs text-slate-500">{role.count} 位成员</p>
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">核心权限</p>
              <p className="text-sm text-slate-300">{role.permissions}</p>
            </div>
            <button className="mt-6 w-full py-2 border border-brand-border rounded-lg text-xs font-bold hover:bg-white/5 transition-all flex items-center justify-center gap-2">
              <Edit3 size={14} />
              <span>编辑角色权限</span>
            </button>
          </motion.div>
        ))}
      </div>

      {/* User Table */}
      <div className="glass-effect rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-brand-border flex items-center justify-between">
          <h3 className="font-bold text-lg">用户列表</h3>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={14} />
              <input 
                type="text" 
                placeholder="搜索用户名、邮箱..." 
                className="pl-9 pr-4 py-1.5 bg-white/5 border border-brand-border rounded-lg text-sm focus:outline-none"
              />
            </div>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-white/5 text-slate-500 text-xs uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4 font-semibold">用户信息</th>
                <th className="px-6 py-4 font-semibold">角色</th>
                <th className="px-6 py-4 font-semibold">状态</th>
                <th className="px-6 py-4 font-semibold">最后登录</th>
                <th className="px-6 py-4 font-semibold text-right">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-border">
              {USERS.map((user) => (
                <tr key={user.id} className="hover:bg-white/5 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs font-bold">
                        {user.name[0]}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white">{user.name}</p>
                        <p className="text-xs text-slate-500">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "text-[10px] px-2 py-0.5 rounded-full font-bold",
                      user.role === '系统管理员' ? "bg-brand-danger/10 text-brand-danger" : 
                      user.role === '运维工程师' ? "bg-brand-primary/10 text-brand-primary" : "bg-brand-success/10 text-brand-success"
                    )}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className={cn("w-1.5 h-1.5 rounded-full", user.status === 'active' ? "bg-brand-success" : "bg-slate-500")}></div>
                      <span className="text-xs text-slate-300">{user.status === 'active' ? '正常' : '禁用'}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-xs text-slate-500">{user.lastLogin}</td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-1.5 hover:bg-white/10 rounded text-slate-400 hover:text-white"><Key size={14} /></button>
                      <button className="p-1.5 hover:bg-white/10 rounded text-slate-400 hover:text-white"><Edit3 size={14} /></button>
                      <button className="p-1.5 hover:bg-white/10 rounded text-brand-danger"><Trash2 size={14} /></button>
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

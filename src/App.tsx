/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { DeviceManagement } from './components/DeviceManagement';
import { VideoMonitor } from './components/VideoMonitor';
import { StorageManagement } from './components/StorageManagement';
import { NetworkManagement } from './components/NetworkManagement';
import { AlarmManagement } from './components/AlarmManagement';
import { Statistics } from './components/Statistics';
import { PermissionManagement } from './components/PermissionManagement';
import { SystemSettings } from './components/SystemSettings';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [activeTab, setActiveTab] = React.useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'devices':
        return <DeviceManagement />;
      case 'video':
        return <VideoMonitor />;
      case 'storage':
        return <StorageManagement />;
      case 'network':
        return <NetworkManagement />;
      case 'alarms':
        return <AlarmManagement />;
      case 'stats':
        return <Statistics />;
      case 'users':
        return <PermissionManagement />;
      case 'settings':
        return <SystemSettings />;
      default:
        return (
          <div className="flex flex-col items-center justify-center h-full text-slate-500 space-y-4">
            <div className="p-6 bg-white/5 rounded-full">
              <span className="text-4xl">🚧</span>
            </div>
            <h2 className="text-xl font-bold">模块开发中</h2>
            <p>该功能模块正在接入“云-边-端”协同架构...</p>
          </div>
        );
    }
  };

  return (
    <div className="flex h-screen bg-brand-bg overflow-hidden font-sans">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 overflow-y-auto relative">
        {/* Background Accents */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-primary/5 blur-[120px] rounded-full pointer-events-none -z-10"></div>
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-brand-success/5 blur-[100px] rounded-full pointer-events-none -z-10"></div>

        <div className="max-w-7xl mx-auto p-6 md:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
              className="h-full"
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

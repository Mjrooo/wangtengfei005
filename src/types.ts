/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type DeviceStatus = 'online' | 'offline' | 'faulty';

export interface Device {
  id: string;
  name: string;
  type: 'camera' | 'nvr' | 'switch' | 'router';
  brand: string;
  ip: string;
  status: DeviceStatus;
  region: string;
  lastActive: string;
}

export interface Alarm {
  id: string;
  deviceId: string;
  deviceName: string;
  level: 'critical' | 'important' | 'normal';
  type: 'offline' | 'video_loss' | 'storage_full' | 'network_delay';
  time: string;
  status: 'pending' | 'processing' | 'resolved';
  description: string;
}

export interface MetricData {
  time: string;
  value: number;
}

export interface SystemStats {
  totalDevices: number;
  onlineDevices: number;
  faultyDevices: number;
  pendingAlarms: number;
  storageUsage: number;
  networkLoad: number;
}

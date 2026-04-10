import { Device, Alarm, SystemStats } from './types';

export const MOCK_DEVICES: Device[] = [
  { id: '1', name: '大门球机-01', type: 'camera', brand: '海康威视', ip: '192.168.1.10', status: 'online', region: '行政区', lastActive: '2026-04-10 07:00:00' },
  { id: '2', name: '停车场枪机-05', type: 'camera', brand: '大华', ip: '192.168.1.11', status: 'offline', region: '地下车库', lastActive: '2026-04-10 06:30:00' },
  { id: '3', name: '核心交换机-A', type: 'switch', brand: '华为', ip: '192.168.1.1', status: 'online', region: '机房', lastActive: '2026-04-10 07:03:00' },
  { id: '4', name: '存储服务器-01', type: 'nvr', brand: '海康威视', ip: '192.168.1.50', status: 'faulty', region: '机房', lastActive: '2026-04-10 06:55:00' },
  { id: '5', name: '西侧围墙球机-02', type: 'camera', brand: '海康威视', ip: '192.168.1.12', status: 'online', region: '围墙区', lastActive: '2026-04-10 07:02:00' },
];

export const MOCK_ALARMS: Alarm[] = [
  { id: 'A1', deviceId: '2', deviceName: '停车场枪机-05', level: 'critical', type: 'offline', time: '2026-04-10 06:30:15', status: 'pending', description: '设备连接超时，疑似断电' },
  { id: 'A2', deviceId: '4', deviceName: '存储服务器-01', level: 'important', type: 'storage_full', time: '2026-04-10 06:55:20', status: 'processing', description: '硬盘阵列容量占用超过95%' },
  { id: 'A3', deviceId: '3', deviceName: '核心交换机-A', level: 'normal', type: 'network_delay', time: '2026-04-10 07:01:10', status: 'pending', description: '端口24流量异常波动' },
];

export const SYSTEM_STATS: SystemStats = {
  totalDevices: 1250,
  onlineDevices: 1210,
  faultyDevices: 15,
  pendingAlarms: 25,
  storageUsage: 82,
  networkLoad: 45,
};

export const STORAGE_DEVICES = [
  { id: 'S1', name: '核心存储阵列-01', type: 'NVR', status: 'online', capacity: 500, used: 420, health: 98, disks: 24, faultyDisks: 0 },
  { id: 'S2', name: '分控中心存储-A', type: 'NVR', status: 'online', capacity: 200, used: 185, health: 85, disks: 12, faultyDisks: 1 },
  { id: 'S3', name: '边缘节点存储-05', type: 'Cloud', status: 'online', capacity: 100, used: 45, health: 100, disks: 0, faultyDisks: 0 },
];

export const NETWORK_DEVICES = [
  { id: 'N1', name: '核心交换机-机房A', type: 'Switch', status: 'online', cpu: 24, mem: 42, throughput: '1.2Gbps', latency: '2ms', loss: '0%' },
  { id: 'N2', name: '汇聚交换机-行政楼', type: 'Switch', status: 'online', cpu: 15, mem: 30, throughput: '450Mbps', latency: '5ms', loss: '0.01%' },
  { id: 'N3', name: '出口路由器-01', type: 'Router', status: 'online', cpu: 35, mem: 55, throughput: '850Mbps', latency: '12ms', loss: '0.05%' },
  { id: 'N4', name: '边缘网关-西门', type: 'Gateway', status: 'offline', cpu: 0, mem: 0, throughput: '0Mbps', latency: '-', loss: '-' },
];

export const CHART_DATA = [
  { time: '00:00', online: 1180, alarms: 5 },
  { time: '04:00', online: 1195, alarms: 3 },
  { time: '08:00', online: 1210, alarms: 8 },
  { time: '12:00', online: 1205, alarms: 12 },
  { time: '16:00', online: 1215, alarms: 6 },
  { time: '20:00', online: 1210, alarms: 4 },
];

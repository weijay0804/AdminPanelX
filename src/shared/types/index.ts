export interface Device {
  id: string;
  name: string;
  ip: string;
  os: string;
  type: 'Server' | 'NAS' | 'Router';
  location: string;
  description?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Service {
  id: string;
  deviceId: string;
  name: string;
  port: number;
  status: 'running' | 'stopped' | 'error';
  executionType: 'Docker' | 'Binary' | 'Systemd';
  serviceType: 'Business' | 'Infrastructure';
  dockerImage?: string;
  dockerContainer?: string;
  environmentVars?: Record<string, string>;
  dependencies?: string[];
  mountPaths?: string[];
  resourceUsage?: {
    cpu: number;
    memory: number;
    disk: number;
  };
  description?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Credential {
  id: string;
  serviceId: string;
  name: string;
  username: string;
  password: string;
  type: 'Web Console' | 'Database' | 'SSH' | 'FTP' | 'Other';
  url?: string;
  description?: string;
  tags?: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Conflict {
  id: string;
  deviceId: string;
  port: number;
  services: string[];
  severity: 'high' | 'medium' | 'low';
  status: 'active' | 'resolved';
  suggestion?: string;
  createdAt: Date;
}

export interface DashboardStats {
  totalDevices: number;
  totalServices: number;
  runningServices: number;
  dockerServices: number;
  totalConflicts: number;
  devicesByType: Record<string, number>;
  servicesByStatus: Record<string, number>;
}
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  IconSettings, 
  IconSearch, 
  IconPlus, 
  IconEdit, 
  IconTrash,
  IconEye,
  IconPlayerPlay,
  IconPlayerStop,
  IconAlertCircle,
  IconServer,
  IconBrandDocker,
  IconTerminal2
} from '@tabler/icons-react';
import { mockServices, mockDevices } from '../../../shared/services/mockData';

const ServiceList = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [selectedExecutionType, setSelectedExecutionType] = useState('');
  
  const filteredServices = mockServices.filter(service => {
    const matchesSearch = service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         service.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         service.port.toString().includes(searchTerm);
    const matchesStatus = !selectedStatus || service.status === selectedStatus;
    const matchesExecution = !selectedExecutionType || service.executionType === selectedExecutionType;
    return matchesSearch && matchesStatus && matchesExecution;
  });

  const getStatusIcon = (status) => {
    switch (status) {
      case 'running': return IconPlayerPlay;
      case 'stopped': return IconPlayerStop;
      case 'error': return IconAlertCircle;
      default: return IconPlayerStop;
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'running': return 'badge-success';
      case 'stopped': return 'badge-warning';
      case 'error': return 'badge-error';
      default: return 'badge-ghost';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'running': return '運行中';
      case 'stopped': return '已停止';
      case 'error': return '錯誤';
      default: return '未知';
    }
  };

  const getExecutionIcon = (type) => {
    switch (type) {
      case 'Docker': return IconBrandDocker;
      case 'Systemd': return IconTerminal2;
      case 'Binary': return IconServer;
      default: return IconServer;
    }
  };

  const getDeviceName = (deviceId) => {
    const device = mockDevices.find(d => d.id === deviceId);
    return device ? device.name : '未知設備';
  };

  const ServiceCard = ({ service }) => {
    const StatusIcon = getStatusIcon(service.status);
    const ExecutionIcon = getExecutionIcon(service.executionType);
    
    return (
      <div className="card bg-base-100 shadow hover:shadow-lg transition-shadow">
        <div className="card-body">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg ${
                service.status === 'running' ? 'bg-success/10' : 
                service.status === 'error' ? 'bg-error/10' : 'bg-warning/10'
              }`}>
                <StatusIcon size={20} className={
                  service.status === 'running' ? 'text-success' : 
                  service.status === 'error' ? 'text-error' : 'text-warning'
                } />
              </div>
              <div>
                <h4 className="card-title text-lg">{service.name}</h4>
                <div className="text-sm text-base-content/70">
                  {getDeviceName(service.deviceId)}
                </div>
              </div>
            </div>
            <div className={`badge ${getStatusBadge(service.status)}`}>
              {getStatusText(service.status)}
            </div>
          </div>

          <div className="mt-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-base-content/70">Port:</span>
              <span className="font-mono">{service.port}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-base-content/70">執行方式:</span>
              <div className="flex items-center gap-2">
                <ExecutionIcon size={16} />
                <span>{service.executionType}</span>
              </div>
            </div>
            {service.dockerImage && (
              <div className="flex justify-between text-sm">
                <span className="text-base-content/70">Image:</span>
                <span className="font-mono text-xs">{service.dockerImage}</span>
              </div>
            )}
            {service.resourceUsage && (
              <div className="text-sm">
                <span className="text-base-content/70">資源使用:</span>
                <div className="text-xs mt-1">
                  CPU: {service.resourceUsage.cpu}% | 
                  RAM: {service.resourceUsage.memory}MB | 
                  Disk: {service.resourceUsage.disk}MB
                </div>
              </div>
            )}
            {service.description && (
              <div className="text-sm text-base-content/70 mt-2">
                {service.description}
              </div>
            )}
          </div>

          <div className="card-actions justify-end mt-4">
            <Link to={`/services/${service.id}`} className="btn btn-primary btn-sm">
              <IconEye size={16} />
              查看詳情
            </Link>
            <button className="btn btn-ghost btn-sm">
              <IconEdit size={16} />
              編輯
            </button>
            <button className="btn btn-error btn-outline btn-sm">
              <IconTrash size={16} />
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">服務管理</h1>
          <p className="text-base-content/70 mt-1">管理所有設備上的服務</p>
        </div>
        <button className="btn btn-primary">
          <IconPlus size={20} />
          新增服務
        </button>
      </div>

      {/* Filters and Search */}
      <div className="card bg-base-100 shadow">
        <div className="card-body">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="form-control flex-1">
              <div className="input-group">
                <span>
                  <IconSearch size={20} />
                </span>
                <input
                  type="text"
                  placeholder="搜尋服務名稱、描述或 Port..."
                  className="input input-bordered w-full"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            {/* Status Filter */}
            <div className="form-control min-w-fit">
              <select
                className="select select-bordered"
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
              >
                <option value="">所有狀態</option>
                <option value="running">運行中</option>
                <option value="stopped">已停止</option>
                <option value="error">錯誤</option>
              </select>
            </div>

            {/* Execution Type Filter */}
            <div className="form-control min-w-fit">
              <select
                className="select select-bordered"
                value={selectedExecutionType}
                onChange={(e) => setSelectedExecutionType(e.target.value)}
              >
                <option value="">所有執行方式</option>
                <option value="Docker">Docker</option>
                <option value="Systemd">Systemd</option>
                <option value="Binary">Binary</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Statistics */}
      <div className="stats stats-vertical lg:stats-horizontal shadow w-full">
        <div className="stat">
          <div className="stat-title">總服務數</div>
          <div className="stat-value text-primary">{mockServices.length}</div>
          <div className="stat-desc">跨所有設備</div>
        </div>
        <div className="stat">
          <div className="stat-title">運行中</div>
          <div className="stat-value text-success">
            {mockServices.filter(s => s.status === 'running').length}
          </div>
          <div className="stat-desc">正常運行</div>
        </div>
        <div className="stat">
          <div className="stat-title">Docker 服務</div>
          <div className="stat-value text-info">
            {mockServices.filter(s => s.executionType === 'Docker').length}
          </div>
          <div className="stat-desc">容器化部署</div>
        </div>
        <div className="stat">
          <div className="stat-title">平均 CPU</div>
          <div className="stat-value text-warning">
            {(mockServices.reduce((acc, s) => acc + (s.resourceUsage?.cpu || 0), 0) / mockServices.length).toFixed(1)}%
          </div>
          <div className="stat-desc">平均使用率</div>
        </div>
      </div>

      {/* Service Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredServices.map(service => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>

      {/* Empty State */}
      {filteredServices.length === 0 && (
        <div className="text-center py-12">
          <IconSettings size={64} className="mx-auto text-base-content/30 mb-4" />
          <h3 className="text-lg font-medium text-base-content/70 mb-2">
            找不到符合條件的服務
          </h3>
          <p className="text-base-content/50 mb-4">
            請調整搜尋條件或新增服務
          </p>
          <button className="btn btn-primary">
            <IconPlus size={20} />
            新增服務
          </button>
        </div>
      )}
    </div>
  );
};

export default ServiceList;
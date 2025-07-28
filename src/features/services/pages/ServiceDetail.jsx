import { useParams, Link } from 'react-router-dom';
import { 
  IconArrowLeft, 
  IconSettings, 
  IconEdit, 
  IconTrash,
  IconPlayerPlay,
  IconPlayerStop,
  IconAlertCircle,
  IconServer,
  IconBrandDocker,
  IconTerminal2,
  IconKey,
  IconCpu,
  IconChartBar,
  IconDatabase,
  IconEye,
  IconEyeOff
} from '@tabler/icons-react';
import { useState } from 'react';
import { mockServices, mockDevices, mockCredentials } from '../../../shared/services/mockData';

const ServiceDetail = () => {
  const { serviceId } = useParams();
  const [showSensitive, setShowSensitive] = useState({});
  
  const service = mockServices.find(s => s.id === serviceId);
  const device = service ? mockDevices.find(d => d.id === service.deviceId) : null;
  const serviceCredentials = mockCredentials.filter(c => c.serviceId === serviceId);

  if (!service) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold mb-4">服務不存在</h2>
        <Link to="/services" className="btn btn-primary">
          <IconArrowLeft size={20} />
          返回服務列表
        </Link>
      </div>
    );
  }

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

  const togglePasswordVisibility = (credentialId) => {
    setShowSensitive(prev => ({
      ...prev,
      [credentialId]: !prev[credentialId]
    }));
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
  };

  const StatusIcon = getStatusIcon(service.status);
  const ExecutionIcon = getExecutionIcon(service.executionType);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link to="/services" className="btn btn-ghost btn-sm">
          <IconArrowLeft size={20} />
        </Link>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg ${
              service.status === 'running' ? 'bg-success/10' : 
              service.status === 'error' ? 'bg-error/10' : 'bg-warning/10'
            }`}>
              <StatusIcon size={24} className={
                service.status === 'running' ? 'text-success' : 
                service.status === 'error' ? 'text-error' : 'text-warning'
              } />
            </div>
            <div>
              <h1 className="text-3xl font-bold">{service.name}</h1>
              <p className="text-base-content/70">
                運行在 {device?.name} • Port {service.port}
              </p>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <div className={`badge ${getStatusBadge(service.status)} badge-lg`}>
            {getStatusText(service.status)}
          </div>
          <button className="btn btn-ghost">
            <IconEdit size={20} />
            編輯
          </button>
          <button className="btn btn-error btn-outline">
            <IconTrash size={20} />
            刪除
          </button>
        </div>
      </div>

      {/* Service Info Card */}
      <div className="card bg-base-100 shadow">
        <div className="card-body">
          <h2 className="card-title">服務詳細資訊</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
            <div>
              <div className="text-sm text-base-content/70">執行方式</div>
              <div className="flex items-center gap-2 font-medium">
                <ExecutionIcon size={16} />
                {service.executionType}
              </div>
            </div>
            <div>
              <div className="text-sm text-base-content/70">Port</div>
              <div className="font-medium font-mono">{service.port}</div>
            </div>
            <div>
              <div className="text-sm text-base-content/70">狀態</div>
              <div className="font-medium">{getStatusText(service.status)}</div>
            </div>
            {service.dockerImage && (
              <div className="md:col-span-2 lg:col-span-3">
                <div className="text-sm text-base-content/70">Docker Image</div>
                <div className="font-medium font-mono">{service.dockerImage}</div>
              </div>
            )}
            {service.dockerContainer && (
              <div>
                <div className="text-sm text-base-content/70">Container</div>
                <div className="font-medium font-mono">{service.dockerContainer}</div>
              </div>
            )}
          </div>
          {service.description && (
            <div className="mt-4">
              <div className="text-sm text-base-content/70">描述</div>
              <div className="mt-1">{service.description}</div>
            </div>
          )}
        </div>
      </div>

      {/* Resource Usage */}
      {service.resourceUsage && (
        <div className="card bg-base-100 shadow">
          <div className="card-body">
            <h2 className="card-title">資源使用情況</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
              <div className="stat">
                <div className="stat-figure text-primary">
                  <IconCpu size={32} />
                </div>
                <div className="stat-title">CPU 使用率</div>
                <div className="stat-value text-primary">{service.resourceUsage.cpu}%</div>
              </div>
              <div className="stat">
                <div className="stat-figure text-secondary">
                  <IconChartBar size={32} />
                </div>
                <div className="stat-title">記憶體使用</div>
                <div className="stat-value text-secondary">{service.resourceUsage.memory}MB</div>
              </div>
              <div className="stat">
                <div className="stat-figure text-accent">
                  <IconDatabase size={32} />
                </div>
                <div className="stat-title">磁碟使用</div>
                <div className="stat-value text-accent">{service.resourceUsage.disk}MB</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Environment Variables */}
      {service.environmentVars && Object.keys(service.environmentVars).length > 0 && (
        <div className="card bg-base-100 shadow">
          <div className="card-body">
            <h2 className="card-title">環境變數</h2>
            <div className="overflow-x-auto mt-4">
              <table className="table table-zebra">
                <thead>
                  <tr>
                    <th>變數名稱</th>
                    <th>值</th>
                    <th>操作</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(service.environmentVars).map(([key, value]) => (
                    <tr key={key}>
                      <td className="font-mono">{key}</td>
                      <td className="font-mono">{value}</td>
                      <td>
                        <button 
                          className="btn btn-ghost btn-xs"
                          onClick={() => copyToClipboard(value)}
                        >
                          複製
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Mount Paths */}
      {service.mountPaths && service.mountPaths.length > 0 && (
        <div className="card bg-base-100 shadow">
          <div className="card-body">
            <h2 className="card-title">掛載路徑</h2>
            <div className="space-y-2 mt-4">
              {service.mountPaths.map((path, index) => (
                <div key={index} className="flex items-center gap-2 p-2 bg-base-200 rounded">
                  <span className="font-mono text-sm">{path}</span>
                  <button 
                    className="btn btn-ghost btn-xs ml-auto"
                    onClick={() => copyToClipboard(path)}
                  >
                    複製
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Dependencies */}
      {service.dependencies && service.dependencies.length > 0 && (
        <div className="card bg-base-100 shadow">
          <div className="card-body">
            <h2 className="card-title">服務依賴</h2>
            <div className="flex flex-wrap gap-2 mt-4">
              {service.dependencies.map((dep, index) => (
                <div key={index} className="badge badge-outline badge-lg">
                  {dep}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Credentials */}
      {serviceCredentials.length > 0 && (
        <div className="card bg-base-100 shadow">
          <div className="card-body">
            <h2 className="card-title flex items-center gap-2">
              <IconKey size={24} />
              相關帳號密碼
            </h2>
            <div className="overflow-x-auto mt-4">
              <table className="table">
                <thead>
                  <tr>
                    <th>名稱</th>
                    <th>類型</th>
                    <th>帳號</th>
                    <th>密碼</th>
                    <th>操作</th>
                  </tr>
                </thead>
                <tbody>
                  {serviceCredentials.map(credential => (
                    <tr key={credential.id}>
                      <td>{credential.name}</td>
                      <td>
                        <div className="badge badge-outline">{credential.type}</div>
                      </td>
                      <td className="font-mono">{credential.username}</td>
                      <td>
                        <div className="flex items-center gap-2">
                          <span className="font-mono">
                            {showSensitive[credential.id] ? credential.password : '••••••••'}
                          </span>
                          <button
                            className="btn btn-ghost btn-xs"
                            onClick={() => togglePasswordVisibility(credential.id)}
                          >
                            {showSensitive[credential.id] ? <IconEyeOff size={16} /> : <IconEye size={16} />}
                          </button>
                        </div>
                      </td>
                      <td>
                        <div className="flex gap-1">
                          <button 
                            className="btn btn-ghost btn-xs"
                            onClick={() => copyToClipboard(credential.username)}
                          >
                            複製帳號
                          </button>
                          <button 
                            className="btn btn-ghost btn-xs"
                            onClick={() => copyToClipboard(credential.password)}
                          >
                            複製密碼
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="card bg-base-100 shadow">
        <div className="card-body">
          <h3 className="card-title">快速操作</h3>
          <div className="flex flex-wrap gap-2 mt-4">
            <button className="btn btn-primary">
              {service.status === 'running' ? '重新啟動' : '啟動服務'}
            </button>
            <button className="btn btn-outline">查看日誌</button>
            <button className="btn btn-outline">效能監控</button>
            <button className="btn btn-outline">備份設定</button>
            {service.dockerContainer && (
              <button className="btn btn-outline">進入容器</button>
            )}
          </div>
        </div>
      </div>

      {/* Timestamps */}
      <div className="card bg-base-100 shadow">
        <div className="card-body">
          <h3 className="card-title">時間資訊</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div>
              <div className="text-sm text-base-content/70">建立時間</div>
              <div className="font-medium">{service.createdAt.toLocaleString()}</div>
            </div>
            <div>
              <div className="text-sm text-base-content/70">最後更新</div>
              <div className="font-medium">{service.updatedAt.toLocaleString()}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetail;
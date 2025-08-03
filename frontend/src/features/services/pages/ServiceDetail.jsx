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
          <button 
            className="btn btn-ghost"
            onClick={() => {
              // TODO: 實作服務編輯功能
              console.log('編輯服務:', service.id);
            }}
          >
            <IconEdit size={20} />
            編輯
          </button>
          <button 
            className="btn btn-error btn-outline"
            onClick={() => {
              // TODO: 實作服務刪除功能
              console.log('刪除服務:', service.id);
            }}
          >
            <IconTrash size={20} />
            刪除
          </button>
        </div>
      </div>

      {/* Service Info Card */}
      <div className="card-enhanced">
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
            <div>
              <div className="text-sm text-base-content/70">服務類型</div>
              <div className={`badge ${service.serviceType === 'Business' ? 'badge-primary' : 'badge-secondary'} badge-lg mt-1`}>
                {service.serviceType === 'Business' ? '業務服務' : '基礎設施'}
              </div>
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


      {/* Environment Variables */}
      {service.environmentVars && Object.keys(service.environmentVars).length > 0 && (
        <div className="card-enhanced">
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
        <div className="card-enhanced">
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
        <div className="card-enhanced">
          <div className="card-body">
            <h2 className="card-title flex items-center gap-2">
              <IconSettings size={24} />
              服務依賴
            </h2>
            <div className="space-y-3 mt-4">
              {service.dependencies.map((depName, index) => {
                const depService = mockServices.find(s => s.name === depName);
                const depStatus = depService?.status || 'unknown';
                const depStatusBadge = 
                  depStatus === 'running' ? 'badge-success' :
                  depStatus === 'stopped' ? 'badge-warning' :
                  depStatus === 'error' ? 'badge-error' : 'badge-ghost';
                const depStatusText = 
                  depStatus === 'running' ? '運行中' :
                  depStatus === 'stopped' ? '已停止' :
                  depStatus === 'error' ? '錯誤' : '未知';
                
                return (
                  <div key={index} className="flex items-center justify-between p-3 bg-base-200 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded ${ 
                        depStatus === 'running' ? 'bg-success/10' : 
                        depStatus === 'error' ? 'bg-error/10' : 'bg-warning/10'
                      }`}>
                        <IconSettings size={16} className={
                          depStatus === 'running' ? 'text-success' : 
                          depStatus === 'error' ? 'text-error' : 'text-warning'
                        } />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{depName}</span>
                          {depService && (
                            <div className={`badge badge-xs ${
                              depService.serviceType === 'Business' ? 'badge-primary' : 'badge-secondary'
                            }`}>
                              {depService.serviceType === 'Business' ? '業務' : '基礎'}
                            </div>
                          )}
                        </div>
                        {depService && (
                          <div className="text-xs text-base-content/60">
                            Port: {depService.port} • {depService.executionType}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className={`badge ${depStatusBadge} badge-sm`}>
                        {depStatusText}
                      </div>
                      {depService && (
                        <Link 
                          to={`/services/${depService.id}`}
                          className="btn btn-ghost btn-xs"
                        >
                          查看
                        </Link>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
            
            {/* Dependency Health Summary */}
            <div className="mt-6 p-4 bg-base-100 rounded-lg border border-base-300">
              <div className="text-sm font-medium mb-2">依賴健康狀態</div>
              <div className="flex gap-4 text-xs">
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full bg-success"></div>
                  <span>運行中: {service.dependencies.filter(dep => {
                    const depService = mockServices.find(s => s.name === dep);
                    return depService?.status === 'running';
                  }).length}</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full bg-warning"></div>
                  <span>已停止: {service.dependencies.filter(dep => {
                    const depService = mockServices.find(s => s.name === dep);
                    return depService?.status === 'stopped';
                  }).length}</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full bg-error"></div>
                  <span>錯誤: {service.dependencies.filter(dep => {
                    const depService = mockServices.find(s => s.name === dep);
                    return depService?.status === 'error';
                  }).length}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Credentials */}
      {serviceCredentials.length > 0 && (
        <div className="card-enhanced">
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

      {/* Timestamps */}
      <div className="card-enhanced">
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
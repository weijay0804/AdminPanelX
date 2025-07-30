import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  IconAlertTriangle, 
  IconCheck, 
  IconX,
  IconSettings,
  IconServer,
  IconExclamationMark,
  IconAlertCircle,
  IconShieldCheck
} from '@tabler/icons-react';
import { mockConflicts, mockDevices, mockServices } from '../../../shared/services/mockData';

const ConflictList = () => {
  const [selectedSeverity, setSelectedSeverity] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [conflicts, setConflicts] = useState(mockConflicts);
  const [isScanning, setIsScanning] = useState(false);
  
  const filteredConflicts = conflicts.filter(conflict => {
    const matchesSeverity = !selectedSeverity || conflict.severity === selectedSeverity;
    const matchesStatus = !selectedStatus || conflict.status === selectedStatus;
    return matchesSeverity && matchesStatus;
  });

  // 處理衝突管理功能
  const handleMarkAsResolved = (conflictId) => {
    setConflicts(prev => prev.map(conflict => 
      conflict.id === conflictId 
        ? { ...conflict, status: 'resolved', resolvedAt: new Date() }
        : conflict
    ));
  };

  const handleViewDetails = (conflict) => {
    // TODO: 實作詳細資訊模態框或導航到詳細頁面
    console.log('查看衝突詳情:', conflict);
    alert(`衝突詳情:\n設備: ${mockDevices.find(d => d.id === conflict.deviceId)?.name}\nPort: ${conflict.port}\n影響服務: ${conflict.services.join(', ')}`);
  };

  const handleViewResolutionHistory = (conflict) => {
    // TODO: 實作解決記錄查看功能
    console.log('查看解決記錄:', conflict);
    alert(`解決記錄:\n解決時間: ${conflict.resolvedAt?.toLocaleString() || '未解決'}\n狀態: ${conflict.status === 'resolved' ? '已解決' : '未解決'}`);
  };

  const handleRescan = async () => {
    setIsScanning(true);
    // 模擬掃描過程
    setTimeout(() => {
      console.log('重新掃描 Port 衝突...');
      // TODO: 實作實際的掃描邏輯
      setIsScanning(false);
      alert('掃描完成！已更新衝突清單。');
    }, 2000);
  };

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'high': return IconExclamationMark;
      case 'medium': return IconAlertCircle;
      case 'low': return IconAlertTriangle;
      default: return IconAlertTriangle;
    }
  };

  const getSeverityBadge = (severity) => {
    switch (severity) {
      case 'high': return 'badge-error';
      case 'medium': return 'badge-warning';
      case 'low': return 'badge-info';
      default: return 'badge-ghost';
    }
  };

  const getSeverityText = (severity) => {
    switch (severity) {
      case 'high': return '高風險';
      case 'medium': return '中等風險';
      case 'low': return '低風險';
      default: return '未知';
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'active': return 'badge-error';
      case 'resolved': return 'badge-success';
      default: return 'badge-ghost';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'active': return '未解決';
      case 'resolved': return '已解決';
      default: return '未知';
    }
  };

  const getDeviceName = (deviceId) => {
    const device = mockDevices.find(d => d.id === deviceId);
    return device ? device.name : '未知設備';
  };

  const ConflictCard = ({ conflict }) => {
    const SeverityIcon = getSeverityIcon(conflict.severity);
    const device = mockDevices.find(d => d.id === conflict.deviceId);
    
    return (
      <div className={`card-enhanced hover:shadow-lg transition-shadow border-l-4 ${
        conflict.severity === 'high' ? 'border-l-error' : 
        conflict.severity === 'medium' ? 'border-l-warning' : 'border-l-info'
      }`}>
        <div className="card-body">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg ${
                conflict.severity === 'high' ? 'bg-error/10' : 
                conflict.severity === 'medium' ? 'bg-warning/10' : 'bg-info/10'
              }`}>
                <SeverityIcon size={24} className={
                  conflict.severity === 'high' ? 'text-error' : 
                  conflict.severity === 'medium' ? 'text-warning' : 'text-info'
                } />
              </div>
              <div>
                <h4 className="card-title text-lg">Port {conflict.port} 衝突</h4>
                <div className="text-sm text-base-content/70">
                  設備: {device?.name} ({device?.ip})
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <div className={`badge ${getSeverityBadge(conflict.severity)}`}>
                {getSeverityText(conflict.severity)}
              </div>
              <div className={`badge ${getStatusBadge(conflict.status)}`}>
                {getStatusText(conflict.status)}
              </div>
            </div>
          </div>

          <div className="mt-4">
            <div className="text-sm text-base-content/70 mb-2">衝突的服務:</div>
            <div className="space-y-2">
              {conflict.services.map((serviceName, index) => (
                <div key={index} className="flex items-center gap-2 p-2 bg-base-200 rounded">
                  <IconSettings size={16} />
                  <span className="font-medium">{serviceName}</span>
                  <div className="ml-auto text-xs text-base-content/50">
                    Port: {conflict.port}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {conflict.suggestion && (
            <div className="mt-4 p-3 bg-info/10 rounded-lg border border-info/20">
              <div className="text-sm text-base-content/70 mb-1">建議解決方案:</div>
              <div className="text-sm">{conflict.suggestion}</div>
            </div>
          )}

          <div className="mt-4 text-xs text-base-content/50">
            發現時間: {conflict.createdAt.toLocaleString()}
          </div>

          <div className="card-actions justify-end mt-4">
            {conflict.status === 'active' ? (
              <>
                <button 
                  className="btn btn-success btn-sm"
                  onClick={() => handleMarkAsResolved(conflict.id)}
                >
                  <IconCheck size={16} />
                  標記為已解決
                </button>
                <button 
                  className="btn btn-primary btn-sm"
                  onClick={() => handleViewDetails(conflict)}
                >
                  查看詳細資訊
                </button>
              </>
            ) : (
              <button 
                className="btn btn-ghost btn-sm"
                onClick={() => handleViewResolutionHistory(conflict)}
              >
                查看解決記錄
              </button>
            )}
          </div>
        </div>
      </div>
    );
  };

  // 生成額外的衝突檢查結果用於展示
  const generatePortAnalysis = () => {
    const portUsage = {};
    mockServices.forEach(service => {
      const deviceId = service.deviceId;
      if (!portUsage[deviceId]) {
        portUsage[deviceId] = {};
      }
      if (!portUsage[deviceId][service.port]) {
        portUsage[deviceId][service.port] = [];
      }
      portUsage[deviceId][service.port].push(service);
    });

    const potentialConflicts = [];
    Object.entries(portUsage).forEach(([deviceId, ports]) => {
      Object.entries(ports).forEach(([port, services]) => {
        if (services.length > 1) {
          // 檢查是否已經在 mockConflicts 中
          const existingConflict = mockConflicts.find(c => 
            c.deviceId === deviceId && c.port === parseInt(port)
          );
          if (!existingConflict) {
            potentialConflicts.push({
              deviceId,
              port: parseInt(port),
              services: services.map(s => s.name),
              count: services.length
            });
          }
        }
      });
    });

    return potentialConflicts;
  };

  const potentialConflicts = generatePortAnalysis();

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Port 衝突檢查</h1>
          <p className="text-base-content/70 mt-1">監控並解決 Port 使用衝突</p>
        </div>
        <button 
          className="btn btn-primary"
          onClick={handleRescan}
          disabled={isScanning}
        >
          {isScanning ? (
            <>
              <span className="loading loading-spinner loading-sm"></span>
              掃描中...
            </>
          ) : (
            '重新掃描'
          )}
        </button>
      </div>

      {/* Status Alert */}
      {conflicts.filter(c => c.status === 'active').length > 0 ? (
        <div className="alert alert-error">
          <IconAlertTriangle size={24} />
          <div>
            <h3 className="font-bold">發現 {conflicts.filter(c => c.status === 'active').length} 個未解決的衝突！</h3>
            <div className="text-xs">
              請盡快處理以避免服務異常
            </div>
          </div>
        </div>
      ) : (
        <div className="alert alert-success">
          <IconShieldCheck size={24} />
          <div>
            <h3 className="font-bold">目前沒有未解決的 Port 衝突</h3>
            <div className="text-xs">
              所有服務運行正常
            </div>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="card-enhanced">
        <div className="card-body">
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Severity Filter */}
            <div className="form-control min-w-fit">
              <select
                className="select select-bordered"
                value={selectedSeverity}
                onChange={(e) => setSelectedSeverity(e.target.value)}
              >
                <option value="">所有風險等級</option>
                <option value="high">高風險</option>
                <option value="medium">中等風險</option>
                <option value="low">低風險</option>
              </select>
            </div>

            {/* Status Filter */}
            <div className="form-control min-w-fit">
              <select
                className="select select-bordered"
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
              >
                <option value="">所有狀態</option>
                <option value="active">未解決</option>
                <option value="resolved">已解決</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Statistics */}
      <div className="stats stats-vertical lg:stats-horizontal shadow w-full">
        <div className="stat">
          <div className="stat-figure text-error">
            <IconAlertTriangle size={32} />
          </div>
          <div className="stat-title">總衝突數</div>
          <div className="stat-value text-error">{conflicts.length}</div>
          <div className="stat-desc">發現的衝突</div>
        </div>
        <div className="stat">
          <div className="stat-figure text-warning">
            <IconExclamationMark size={32} />
          </div>
          <div className="stat-title">未解決</div>
          <div className="stat-value text-warning">
            {conflicts.filter(c => c.status === 'active').length}
          </div>
          <div className="stat-desc">需要處理</div>
        </div>
        <div className="stat">
          <div className="stat-figure text-success">
            <IconShieldCheck size={32} />
          </div>
          <div className="stat-title">已解決</div>
          <div className="stat-value text-success">
            {conflicts.filter(c => c.status === 'resolved').length}
          </div>
          <div className="stat-desc">成功修復</div>
        </div>
        <div className="stat">
          <div className="stat-figure text-info">
            <IconServer size={32} />
          </div>
          <div className="stat-title">影響設備</div>
          <div className="stat-value text-info">
            {new Set(conflicts.map(c => c.deviceId)).size}
          </div>
          <div className="stat-desc">受影響設備數</div>
        </div>
      </div>

      {/* Conflict List */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold">衝突清單</h2>
        
        {filteredConflicts.length > 0 ? (
          <div className="space-y-4">
            {filteredConflicts.map(conflict => (
              <ConflictCard key={conflict.id} conflict={conflict} />
            ))}
          </div>
        ) : conflicts.length === 0 ? (
          <div className="text-center py-12 bg-base-100 rounded-lg">
            <IconShieldCheck size={64} className="mx-auto text-success mb-4" />
            <h3 className="text-lg font-medium text-success mb-2">
              沒有發現 Port 衝突
            </h3>
            <p className="text-base-content/50 mb-4">
              所有服務的 Port 配置都是正常的
            </p>
            <button 
              className="btn btn-primary"
              onClick={handleRescan}
              disabled={isScanning}
            >
              {isScanning ? (
                <>
                  <span className="loading loading-spinner loading-sm"></span>
                  掃描中...
                </>
              ) : (
                '重新掃描'
              )}
            </button>
          </div>
        ) : (
          <div className="text-center py-12">
            <IconAlertTriangle size={64} className="mx-auto text-base-content/30 mb-4" />
            <h3 className="text-lg font-medium text-base-content/70 mb-2">
              找不到符合條件的衝突
            </h3>
            <p className="text-base-content/50">
              請調整篩選條件
            </p>
          </div>
        )}
      </div>

      {/* Prevention Tips */}
      <div className="card-enhanced">
        <div className="card-body">
          <h3 className="card-title">預防 Port 衝突建議</h3>
          <div className="mt-4 space-y-2">
            <div className="flex items-center gap-2">
              <IconCheck size={16} className="text-success" />
              <span className="text-sm">為不同服務分配不同的 Port 範圍</span>
            </div>
            <div className="flex items-center gap-2">
              <IconCheck size={16} className="text-success" />
              <span className="text-sm">使用 Docker 的隨機 Port 映射功能</span>
            </div>
            <div className="flex items-center gap-2">
              <IconCheck size={16} className="text-success" />
              <span className="text-sm">定期檢查和更新 Port 配置文檔</span>
            </div>
            <div className="flex items-center gap-2">
              <IconCheck size={16} className="text-success" />
              <span className="text-sm">設置自動化監控和告警系統</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConflictList;
import { useState } from 'react';
import { 
  IconKey, 
  IconSearch, 
  IconPlus, 
  IconEdit, 
  IconTrash,
  IconEye,
  IconEyeOff,
  IconCopy,
  IconWorld,
  IconDatabase,
  IconTerminal,
  IconFolders,
  IconSettings
} from '@tabler/icons-react';
import { mockCredentials, mockServices, mockDevices } from '../../../shared/services/mockData';

const CredentialList = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [showPasswords, setShowPasswords] = useState({});
  
  const filteredCredentials = mockCredentials.filter(credential => {
    const matchesSearch = credential.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         credential.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         credential.description?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = !selectedType || credential.type === selectedType;
    return matchesSearch && matchesType;
  });

  const getTypeIcon = (type) => {
    switch (type) {
      case 'Web Console': return IconWorld;
      case 'Database': return IconDatabase;
      case 'SSH': return IconTerminal;
      case 'FTP': return IconFolders;
      default: return IconSettings;
    }
  };

  const getServiceName = (serviceId) => {
    const service = mockServices.find(s => s.id === serviceId);
    return service ? service.name : '未知服務';
  };

  const getDeviceName = (serviceId) => {
    const service = mockServices.find(s => s.id === serviceId);
    if (!service) return '未知設備';
    const device = mockDevices.find(d => d.id === service.deviceId);
    return device ? device.name : '未知設備';
  };

  const togglePasswordVisibility = (credentialId) => {
    setShowPasswords(prev => ({
      ...prev,
      [credentialId]: !prev[credentialId]
    }));
  };

  const copyToClipboard = (text, type = '') => {
    navigator.clipboard.writeText(text);
    // 可以加入 toast 通知
  };

  const CredentialCard = ({ credential }) => {
    const TypeIcon = getTypeIcon(credential.type);
    const isPasswordVisible = showPasswords[credential.id];
    
    return (
      <div className="card bg-base-100 shadow hover:shadow-lg transition-shadow">
        <div className="card-body">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <TypeIcon size={20} className="text-primary" />
              </div>
              <div>
                <h4 className="card-title text-lg">{credential.name}</h4>
                <div className="text-sm text-base-content/70">
                  {getServiceName(credential.serviceId)} • {getDeviceName(credential.serviceId)}
                </div>
              </div>
            </div>
            <div className="badge badge-outline">{credential.type}</div>
          </div>

          <div className="mt-4 space-y-3">
            {/* Username */}
            <div className="form-control">
              <label className="label">
                <span className="label-text text-sm">帳號</span>
              </label>
              <div className="input-group">
                <input
                  type="text"
                  value={credential.username}
                  className="input input-bordered input-sm flex-1 font-mono"
                  readOnly
                />
                <button 
                  className="btn btn-square btn-sm"
                  onClick={() => copyToClipboard(credential.username, '帳號')}
                >
                  <IconCopy size={16} />
                </button>
              </div>
            </div>

            {/* Password */}
            <div className="form-control">
              <label className="label">
                <span className="label-text text-sm">密碼</span>
              </label>
              <div className="input-group">
                <input
                  type={isPasswordVisible ? 'text' : 'password'}
                  value={credential.password}
                  className="input input-bordered input-sm flex-1 font-mono"
                  readOnly
                />
                <button 
                  className="btn btn-square btn-sm"
                  onClick={() => togglePasswordVisibility(credential.id)}
                >
                  {isPasswordVisible ? <IconEyeOff size={16} /> : <IconEye size={16} />}
                </button>
                <button 
                  className="btn btn-square btn-sm"
                  onClick={() => copyToClipboard(credential.password, '密碼')}
                >
                  <IconCopy size={16} />
                </button>
              </div>
            </div>

            {/* URL */}
            {credential.url && (
              <div className="form-control">
                <label className="label">
                  <span className="label-text text-sm">網址</span>
                </label>
                <div className="input-group">
                  <input
                    type="text"
                    value={credential.url}
                    className="input input-bordered input-sm flex-1 font-mono text-xs"
                    readOnly
                  />
                  <button 
                    className="btn btn-square btn-sm"
                    onClick={() => window.open(credential.url, '_blank')}
                  >
                    <IconWorld size={16} />
                  </button>
                  <button 
                    className="btn btn-square btn-sm"
                    onClick={() => copyToClipboard(credential.url, '網址')}
                  >
                    <IconCopy size={16} />
                  </button>
                </div>
              </div>
            )}

            {/* Tags */}
            {credential.tags && credential.tags.length > 0 && (
              <div>
                <div className="text-sm text-base-content/70 mb-2">標籤</div>
                <div className="flex flex-wrap gap-1">
                  {credential.tags.map(tag => (
                    <div key={tag} className="badge badge-sm badge-outline">
                      {tag}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Description */}
            {credential.description && (
              <div>
                <div className="text-sm text-base-content/70 mb-1">描述</div>
                <div className="text-sm">{credential.description}</div>
              </div>
            )}
          </div>

          <div className="card-actions justify-end mt-4">
            <button className="btn btn-ghost btn-sm">
              <IconEdit size={16} />
              編輯
            </button>
            <button className="btn btn-error btn-outline btn-sm">
              <IconTrash size={16} />
              刪除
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
          <h1 className="text-3xl font-bold">帳密管理</h1>
          <p className="text-base-content/70 mt-1">管理所有服務的帳號密碼</p>
        </div>
        <button className="btn btn-primary">
          <IconPlus size={20} />
          新增帳密
        </button>
      </div>

      {/* Security Alert */}
      <div className="alert alert-warning">
        <IconKey size={24} />
        <div>
          <h3 className="font-bold">安全提醒</h3>
          <div className="text-xs">
            請確保只有授權人員可以查看敏感資訊，並定期更新密碼
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="card bg-base-100 shadow">
        <div className="card-body">
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Search */}
            <div className="form-control flex-1">
              <div className="input-group">
                <span>
                  <IconSearch size={20} />
                </span>
                <input
                  type="text"
                  placeholder="搜尋帳密名稱、帳號或描述..."
                  className="input input-bordered w-full"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            {/* Type Filter */}
            <div className="form-control min-w-fit">
              <select
                className="select select-bordered"
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
              >
                <option value="">所有類型</option>
                <option value="Web Console">Web 控制台</option>
                <option value="Database">資料庫</option>
                <option value="SSH">SSH</option>
                <option value="FTP">FTP</option>
                <option value="Other">其他</option>
              </select>
            </div>

            {/* Bulk Actions */}
            <div className="form-control min-w-fit">
              <button 
                className="btn btn-ghost"
                onClick={() => setShowPasswords({})}
              >
                <IconEyeOff size={20} />
                隱藏所有密碼
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Statistics */}
      <div className="stats stats-vertical lg:stats-horizontal shadow w-full">
        <div className="stat">
          <div className="stat-title">總帳密數</div>
          <div className="stat-value text-primary">{mockCredentials.length}</div>
          <div className="stat-desc">所有服務</div>
        </div>
        <div className="stat">
          <div className="stat-title">Web Console</div>
          <div className="stat-value">
            {mockCredentials.filter(c => c.type === 'Web Console').length}
          </div>
          <div className="stat-desc">網頁控制台</div>
        </div>
        <div className="stat">
          <div className="stat-title">Database</div>
          <div className="stat-value">
            {mockCredentials.filter(c => c.type === 'Database').length}
          </div>
          <div className="stat-desc">資料庫帳號</div>
        </div>
        <div className="stat">
          <div className="stat-title">SSH</div>
          <div className="stat-value">
            {mockCredentials.filter(c => c.type === 'SSH').length}
          </div>
          <div className="stat-desc">遠端連線</div>
        </div>
      </div>

      {/* Credentials Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredCredentials.map(credential => (
          <CredentialCard key={credential.id} credential={credential} />
        ))}
      </div>

      {/* Empty State */}
      {filteredCredentials.length === 0 && (
        <div className="text-center py-12">
          <IconKey size={64} className="mx-auto text-base-content/30 mb-4" />
          <h3 className="text-lg font-medium text-base-content/70 mb-2">
            找不到符合條件的帳密
          </h3>
          <p className="text-base-content/50 mb-4">
            請調整搜尋條件或新增帳密
          </p>
          <button className="btn btn-primary">
            <IconPlus size={20} />
            新增帳密
          </button>
        </div>
      )}
    </div>
  );
};

export default CredentialList;
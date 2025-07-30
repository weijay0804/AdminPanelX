import { useState, useEffect } from 'react';
import { IconX, IconCheck, IconPlus, IconBrandDocker, IconTerminal2, IconServer } from '@tabler/icons-react';
import { mockDevices } from '../../../shared/services/mockData';

const EditServiceModal = ({ isOpen, onClose, onUpdate, service }) => {
  const [formData, setFormData] = useState({
    name: '',
    deviceId: '',
    port: '',
    status: 'stopped',
    executionType: 'Docker',
    serviceType: 'Business',
    dockerImage: '',
    dockerContainer: '',
    environmentVars: {},
    dependencies: [],
    mountPaths: [],
    description: ''
  });

  const [errors, setErrors] = useState({});
  const [envVarInput, setEnvVarInput] = useState({ key: '', value: '' });
  const [dependencyInput, setDependencyInput] = useState('');
  const [mountPathInput, setMountPathInput] = useState('');

  // 當 service 資料改變時，更新表單資料
  useEffect(() => {
    if (service) {
      setFormData({
        name: service.name || '',
        deviceId: service.deviceId || '',
        port: service.port?.toString() || '',
        status: service.status || 'stopped',
        executionType: service.executionType || 'Docker',
        serviceType: service.serviceType || 'Business',
        dockerImage: service.dockerImage || '',
        dockerContainer: service.dockerContainer || '',
        environmentVars: service.environmentVars || {},
        dependencies: service.dependencies || [],
        mountPaths: service.mountPaths || [],
        description: service.description || ''
      });
    }
  }, [service]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // 清除該欄位的錯誤
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const addEnvironmentVar = () => {
    if (envVarInput.key && envVarInput.value) {
      setFormData(prev => ({
        ...prev,
        environmentVars: {
          ...prev.environmentVars,
          [envVarInput.key]: envVarInput.value
        }
      }));
      setEnvVarInput({ key: '', value: '' });
    }
  };

  const removeEnvironmentVar = (key) => {
    setFormData(prev => {
      const newEnvVars = { ...prev.environmentVars };
      delete newEnvVars[key];
      return {
        ...prev,
        environmentVars: newEnvVars
      };
    });
  };

  const addDependency = () => {
    if (dependencyInput.trim() && !formData.dependencies.includes(dependencyInput.trim())) {
      setFormData(prev => ({
        ...prev,
        dependencies: [...prev.dependencies, dependencyInput.trim()]
      }));
      setDependencyInput('');
    }
  };

  const removeDependency = (index) => {
    setFormData(prev => ({
      ...prev,
      dependencies: prev.dependencies.filter((_, i) => i !== index)
    }));
  };

  const addMountPath = () => {
    if (mountPathInput.trim() && !formData.mountPaths.includes(mountPathInput.trim())) {
      setFormData(prev => ({
        ...prev,
        mountPaths: [...prev.mountPaths, mountPathInput.trim()]
      }));
      setMountPathInput('');
    }
  };

  const removeMountPath = (index) => {
    setFormData(prev => ({
      ...prev,
      mountPaths: prev.mountPaths.filter((_, i) => i !== index)
    }));
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = '服務名稱為必填';
    }
    
    if (!formData.deviceId) {
      newErrors.deviceId = '請選擇設備';
    }
    
    if (!formData.port) {
      newErrors.port = 'Port 為必填';
    } else if (isNaN(formData.port) || formData.port < 1 || formData.port > 65535) {
      newErrors.port = 'Port 必須是 1-65535 之間的數字';
    }

    if (formData.executionType === 'Docker' && !formData.dockerImage.trim()) {
      newErrors.dockerImage = 'Docker 執行方式需要指定 Image';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    // 更新服務物件
    const updatedService = {
      ...service,
      ...formData,
      port: parseInt(formData.port),
      dockerContainer: formData.dockerContainer || service.dockerContainer,
      updatedAt: new Date()
    };

    onUpdate(updatedService);
    handleClose();
  };

  const handleClose = () => {
    setFormData({
      name: '',
      deviceId: '',
      port: '',
      status: 'stopped',
      executionType: 'Docker',
      serviceType: 'Business',
      dockerImage: '',
      dockerContainer: '',
      environmentVars: {},
      dependencies: [],
      mountPaths: [],
      description: ''
    });
    setErrors({});
    setEnvVarInput({ key: '', value: '' });
    setDependencyInput('');
    setMountPathInput('');
    onClose();
  };

  const getExecutionIcon = (type) => {
    switch (type) {
      case 'Docker': return IconBrandDocker;
      case 'Systemd': return IconTerminal2;
      case 'Binary': return IconServer;
      default: return IconServer;
    }
  };

  if (!isOpen || !service) return null;

  return (
    <div className="modal modal-open">
      <div className="modal-box max-w-4xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-bold text-lg">編輯服務</h3>
          <button
            className="btn btn-sm btn-circle btn-ghost"
            onClick={handleClose}
          >
            <IconX size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* 基本資訊 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* 服務名稱 */}
            <div className="form-control">
              <label className="label">
                <span className="label-text">服務名稱 *</span>
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={`input input-bordered ${errors.name ? 'input-error' : ''}`}
                placeholder="例如: Nginx Web Server"
              />
              {errors.name && (
                <label className="label">
                  <span className="label-text-alt text-error">{errors.name}</span>
                </label>
              )}
            </div>

            {/* 設備選擇 */}
            <div className="form-control">
              <label className="label">
                <span className="label-text">部署設備 *</span>
              </label>
              <select
                name="deviceId"
                value={formData.deviceId}
                onChange={handleChange}
                className={`select select-bordered ${errors.deviceId ? 'select-error' : ''}`}
              >
                <option value="">請選擇設備</option>
                {mockDevices.map(device => (
                  <option key={device.id} value={device.id}>
                    {device.name} ({device.ip})
                  </option>
                ))}
              </select>
              {errors.deviceId && (
                <label className="label">
                  <span className="label-text-alt text-error">{errors.deviceId}</span>
                </label>
              )}
            </div>

            {/* Port */}
            <div className="form-control">
              <label className="label">
                <span className="label-text">Port *</span>
              </label>
              <input
                type="number"
                name="port"
                value={formData.port}
                onChange={handleChange}
                className={`input input-bordered ${errors.port ? 'input-error' : ''}`}
                placeholder="例如: 80"
                min="1"
                max="65535"
              />
              {errors.port && (
                <label className="label">
                  <span className="label-text-alt text-error">{errors.port}</span>
                </label>
              )}
            </div>

            {/* 服務類型 */}
            <div className="form-control">
              <label className="label">
                <span className="label-text">服務類型</span>
              </label>
              <select
                name="serviceType"
                value={formData.serviceType}
                onChange={handleChange}
                className="select select-bordered"
              >
                <option value="Business">業務服務</option>
                <option value="Infrastructure">基礎設施</option>
              </select>
            </div>
          </div>

          {/* 服務狀態 */}
          <div className="form-control">
            <label className="label">
              <span className="label-text">服務狀態</span>
            </label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="select select-bordered"
            >
              <option value="running">運行中</option>
              <option value="stopped">已停止</option>
              <option value="error">錯誤</option>
            </select>
          </div>

          {/* 執行方式 */}
          <div className="form-control">
            <label className="label">
              <span className="label-text">執行方式</span>
            </label>
            <div className="flex gap-4">
              {['Docker', 'Systemd', 'Binary'].map(type => {
                const Icon = getExecutionIcon(type);
                return (
                  <label key={type} className="label cursor-pointer">
                    <input
                      type="radio"
                      name="executionType"
                      value={type}
                      checked={formData.executionType === type}
                      onChange={handleChange}
                      className="radio radio-primary"
                    />
                    <div className="flex items-center gap-2 ml-2">
                      <Icon size={16} />
                      <span className="label-text">{type}</span>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Docker 相關設定 */}
          {formData.executionType === 'Docker' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Docker Image *</span>
                </label>
                <input
                  type="text"
                  name="dockerImage"
                  value={formData.dockerImage}
                  onChange={handleChange}
                  className={`input input-bordered ${errors.dockerImage ? 'input-error' : ''}`}
                  placeholder="例如: nginx:1.25"
                />
                {errors.dockerImage && (
                  <label className="label">
                    <span className="label-text-alt text-error">{errors.dockerImage}</span>
                  </label>
                )}
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text">Container 名稱</span>
                </label>
                <input
                  type="text"
                  name="dockerContainer"
                  value={formData.dockerContainer}
                  onChange={handleChange}
                  className="input input-bordered"
                  placeholder="留空則保持原名稱"
                />
              </div>
            </div>
          )}

          {/* 環境變數 */}
          <div className="form-control">
            <label className="label">
              <span className="label-text">環境變數</span>
            </label>
            <div className="space-y-2">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={envVarInput.key}
                  onChange={(e) => setEnvVarInput(prev => ({ ...prev, key: e.target.value }))}
                  className="input input-bordered input-sm flex-1"
                  placeholder="變數名稱"
                />
                <input
                  type="text"
                  value={envVarInput.value}
                  onChange={(e) => setEnvVarInput(prev => ({ ...prev, value: e.target.value }))}
                  className="input input-bordered input-sm flex-1"
                  placeholder="變數值"
                />
                <button
                  type="button"
                  onClick={addEnvironmentVar}
                  className="btn btn-sm btn-primary"
                >
                  <IconPlus size={16} />
                </button>
              </div>
              {Object.entries(formData.environmentVars).map(([key, value]) => (
                <div key={key} className="flex items-center gap-2 p-2 bg-base-200 rounded">
                  <span className="font-mono text-sm flex-1">{key}={value}</span>
                  <button
                    type="button"
                    onClick={() => removeEnvironmentVar(key)}
                    className="btn btn-sm btn-ghost text-error"
                  >
                    <IconX size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* 依賴服務 */}
          <div className="form-control">
            <label className="label">
              <span className="label-text">依賴服務</span>
            </label>
            <div className="space-y-2">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={dependencyInput}
                  onChange={(e) => setDependencyInput(e.target.value)}
                  className="input input-bordered input-sm flex-1"
                  placeholder="例如: MySQL Database"
                />
                <button
                  type="button"
                  onClick={addDependency}
                  className="btn btn-sm btn-primary"
                >
                  <IconPlus size={16} />
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {formData.dependencies.map((dep, index) => (
                  <div key={index} className="badge badge-outline gap-2">
                    {dep}
                    <button
                      type="button"
                      onClick={() => removeDependency(index)}
                      className="text-error"
                    >
                      <IconX size={12} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 掛載路徑 */}
          <div className="form-control">
            <label className="label">
              <span className="label-text">掛載路徑</span>
            </label>
            <div className="space-y-2">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={mountPathInput}
                  onChange={(e) => setMountPathInput(e.target.value)}
                  className="input input-bordered input-sm flex-1"
                  placeholder="例如: /var/www/html"
                />
                <button
                  type="button"
                  onClick={addMountPath}
                  className="btn btn-sm btn-primary"
                >
                  <IconPlus size={16} />
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {formData.mountPaths.map((path, index) => (
                  <div key={index} className="badge badge-outline gap-2">
                    {path}
                    <button
                      type="button"
                      onClick={() => removeMountPath(index)}
                      className="text-error"
                    >
                      <IconX size={12} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 描述 */}
          <div className="form-control">
            <label className="label">
              <span className="label-text">描述</span>
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="textarea textarea-bordered"
              placeholder="服務描述（選填）"
              rows="3"
            />
          </div>

          {/* 按鈕區域 */}
          <div className="modal-action">
            <button
              type="button"
              className="btn btn-ghost"
              onClick={handleClose}
            >
              取消
            </button>
            <button
              type="submit"
              className="btn btn-primary"
            >
              <IconCheck size={20} />
              更新服務
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditServiceModal;
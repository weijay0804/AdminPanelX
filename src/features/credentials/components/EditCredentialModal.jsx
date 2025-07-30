import { useState, useEffect } from 'react';
import { IconX, IconCheck, IconEye, IconEyeOff, IconWorld, IconDatabase, IconTerminal, IconFolders, IconSettings, IconPlus } from '@tabler/icons-react';
import { mockServices, mockDevices } from '../../../shared/services/mockData';

const EditCredentialModal = ({ isOpen, onClose, onUpdate, credential }) => {
  const [formData, setFormData] = useState({
    name: '',
    serviceId: '',
    type: 'Web Console',
    username: '',
    password: '',
    url: '',
    tags: [],
    description: ''
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [tagInput, setTagInput] = useState('');

  // 當 credential 資料改變時，更新表單資料
  useEffect(() => {
    if (credential) {
      setFormData({
        name: credential.name || '',
        serviceId: credential.serviceId || '',
        type: credential.type || 'Web Console',
        username: credential.username || '',
        password: credential.password || '',
        url: credential.url || '',
        tags: credential.tags || [],
        description: credential.description || ''
      });
    }
  }, [credential]);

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

  const addTag = () => {
    if (tagInput.trim() && !formData.tags.includes(tagInput.trim())) {
      setFormData(prev => ({
        ...prev,
        tags: [...prev.tags, tagInput.trim()]
      }));
      setTagInput('');
    }
  };

  const removeTag = (index) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter((_, i) => i !== index)
    }));
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = '帳密名稱為必填';
    }
    
    if (!formData.serviceId) {
      newErrors.serviceId = '請選擇服務';
    }
    
    if (!formData.username.trim()) {
      newErrors.username = '帳號為必填';
    }
    
    if (!formData.password.trim()) {
      newErrors.password = '密碼為必填';
    }

    // URL 格式驗證（如果有填寫的話）
    if (formData.url && !/^https?:\/\/.+/.test(formData.url)) {
      newErrors.url = 'URL 格式不正確（需要 http:// 或 https://）';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    // 更新帳密物件
    const updatedCredential = {
      ...credential,
      ...formData,
      updatedAt: new Date()
    };

    onUpdate(updatedCredential);
    handleClose();
  };

  const handleClose = () => {
    setFormData({
      name: '',
      serviceId: '',
      type: 'Web Console',
      username: '',
      password: '',
      url: '',
      tags: [],
      description: ''
    });
    setErrors({});
    setShowPassword(false);
    setTagInput('');
    onClose();
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'Web Console': return IconWorld;
      case 'Database': return IconDatabase;
      case 'SSH': return IconTerminal;
      case 'FTP': return IconFolders;
      default: return IconSettings;
    }
  };

  const getServiceWithDevice = (serviceId) => {
    const service = mockServices.find(s => s.id === serviceId);
    if (!service) return null;
    const device = mockDevices.find(d => d.id === service.deviceId);
    return { service, device };
  };

  if (!isOpen || !credential) return null;

  return (
    <div className="modal modal-open">
      <div className="modal-box max-w-3xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-bold text-lg">編輯帳密</h3>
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
            {/* 帳密名稱 */}
            <div className="form-control">
              <label className="label">
                <span className="label-text">帳密名稱 *</span>
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={`input input-bordered ${errors.name ? 'input-error' : ''}`}
                placeholder="例如: MySQL Admin Account"
              />
              {errors.name && (
                <label className="label">
                  <span className="label-text-alt text-error">{errors.name}</span>
                </label>
              )}
            </div>

            {/* 帳密類型 */}
            <div className="form-control">
              <label className="label">
                <span className="label-text">類型</span>
              </label>
              <select
                name="type"
                value={formData.type}
                onChange={handleChange}
                className="select select-bordered"
              >
                <option value="Web Console">Web 控制台</option>
                <option value="Database">資料庫</option>
                <option value="SSH">SSH</option>
                <option value="FTP">FTP</option>
                <option value="Other">其他</option>
              </select>
            </div>
          </div>

          {/* 關聯服務 */}
          <div className="form-control">
            <label className="label">
              <span className="label-text">關聯服務 *</span>
            </label>
            <select
              name="serviceId"
              value={formData.serviceId}
              onChange={handleChange}
              className={`select select-bordered ${errors.serviceId ? 'select-error' : ''}`}
            >
              <option value="">請選擇服務</option>
              {mockServices.map(service => {
                const serviceWithDevice = getServiceWithDevice(service.id);
                return (
                  <option key={service.id} value={service.id}>
                    {service.name} ({serviceWithDevice?.device?.name || '未知設備'})
                  </option>
                );
              })}
            </select>
            {errors.serviceId && (
              <label className="label">
                <span className="label-text-alt text-error">{errors.serviceId}</span>
              </label>
            )}
          </div>

          {/* 帳號密碼 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* 帳號 */}
            <div className="form-control">
              <label className="label">
                <span className="label-text">帳號 *</span>
              </label>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                className={`input input-bordered ${errors.username ? 'input-error' : ''}`}
                placeholder="例如: admin"
              />
              {errors.username && (
                <label className="label">
                  <span className="label-text-alt text-error">{errors.username}</span>
                </label>
              )}
            </div>

            {/* 密碼 */}
            <div className="form-control">
              <label className="label">
                <span className="label-text">密碼 *</span>
              </label>
              <div className="input-group">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className={`input input-bordered flex-1 ${errors.password ? 'input-error' : ''}`}
                  placeholder="請輸入密碼"
                />
                <button
                  type="button"
                  className="btn btn-square"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <IconEyeOff size={16} /> : <IconEye size={16} />}
                </button>
              </div>
              {errors.password && (
                <label className="label">
                  <span className="label-text-alt text-error">{errors.password}</span>
                </label>
              )}
            </div>
          </div>

          {/* URL */}
          <div className="form-control">
            <label className="label">
              <span className="label-text">網址</span>
              <span className="label-text-alt">選填</span>
            </label>
            <input
              type="url"
              name="url"
              value={formData.url}
              onChange={handleChange}
              className={`input input-bordered ${errors.url ? 'input-error' : ''}`}
              placeholder="例如: https://example.com:8080/admin"
            />
            {errors.url && (
              <label className="label">
                <span className="label-text-alt text-error">{errors.url}</span>
              </label>
            )}
          </div>

          {/* 標籤 */}
          <div className="form-control">
            <label className="label">
              <span className="label-text">標籤</span>
            </label>
            <div className="space-y-2">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  className="input input-bordered input-sm flex-1"
                  placeholder="例如: production, admin"
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                />
                <button
                  type="button"
                  onClick={addTag}
                  className="btn btn-sm btn-primary"
                >
                  <IconPlus size={16} />
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {formData.tags.map((tag, index) => (
                  <div key={index} className="badge badge-outline gap-2">
                    {tag}
                    <button
                      type="button"
                      onClick={() => removeTag(index)}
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
              placeholder="帳密描述或用途說明（選填）"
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
              更新帳密
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditCredentialModal;
import { useState, useEffect } from 'react';
import { IconX, IconCheck } from '@tabler/icons-react';

const EditDeviceModal = ({ isOpen, onClose, onUpdate, device }) => {
  const [formData, setFormData] = useState({
    name: '',
    ip: '',
    os: '',
    type: 'Server',
    location: '',
    description: ''
  });

  const [errors, setErrors] = useState({});

  // 當 device 資料改變時，更新表單資料
  useEffect(() => {
    if (device) {
      setFormData({
        name: device.name || '',
        ip: device.ip || '',
        os: device.os || '',
        type: device.type || 'Server',
        location: device.location || '',
        description: device.description || ''
      });
    }
  }, [device]);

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

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = '設備名稱為必填';
    }
    
    if (!formData.ip.trim()) {
      newErrors.ip = 'IP 位址為必填';
    } else if (!/^(\d{1,3}\.){3}\d{1,3}$/.test(formData.ip)) {
      newErrors.ip = 'IP 位址格式不正確';
    }
    
    if (!formData.os.trim()) {
      newErrors.os = '作業系統為必填';
    }
    
    if (!formData.location.trim()) {
      newErrors.location = '位置為必填';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    // 更新設備物件
    const updatedDevice = {
      ...device,
      ...formData,
      updatedAt: new Date()
    };

    onUpdate(updatedDevice);
    handleClose();
  };

  const handleClose = () => {
    setFormData({
      name: '',
      ip: '',
      os: '',
      type: 'Server',
      location: '',
      description: ''
    });
    setErrors({});
    onClose();
  };

  if (!isOpen || !device) return null;

  return (
    <div className="modal modal-open">
      <div className="modal-box max-w-2xl">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-bold text-lg">編輯設備</h3>
          <button
            className="btn btn-sm btn-circle btn-ghost"
            onClick={handleClose}
          >
            <IconX size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* 設備名稱 */}
          <div className="form-control">
            <label className="label">
              <span className="label-text">設備名稱 *</span>
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={`input input-bordered ${errors.name ? 'input-error' : ''}`}
              placeholder="例如: Production Server 01"
            />
            {errors.name && (
              <label className="label">
                <span className="label-text-alt text-error">{errors.name}</span>
              </label>
            )}
          </div>

          {/* IP 位址 */}
          <div className="form-control">
            <label className="label">
              <span className="label-text">IP 位址 *</span>
            </label>
            <input
              type="text"
              name="ip"
              value={formData.ip}
              onChange={handleChange}
              className={`input input-bordered ${errors.ip ? 'input-error' : ''}`}
              placeholder="例如: 192.168.1.100"
            />
            {errors.ip && (
              <label className="label">
                <span className="label-text-alt text-error">{errors.ip}</span>
              </label>
            )}
          </div>

          {/* 作業系統 */}
          <div className="form-control">
            <label className="label">
              <span className="label-text">作業系統 *</span>
            </label>
            <input
              type="text"
              name="os"
              value={formData.os}
              onChange={handleChange}
              className={`input input-bordered ${errors.os ? 'input-error' : ''}`}
              placeholder="例如: Ubuntu 22.04"
            />
            {errors.os && (
              <label className="label">
                <span className="label-text-alt text-error">{errors.os}</span>
              </label>
            )}
          </div>

          {/* 設備類型 */}
          <div className="form-control">
            <label className="label">
              <span className="label-text">設備類型</span>
            </label>
            <select
              name="type"
              value={formData.type}
              onChange={handleChange}
              className="select select-bordered"
            >
              <option value="Server">伺服器</option>
              <option value="NAS">NAS</option>
              <option value="Router">路由器</option>
            </select>
          </div>

          {/* 位置 */}
          <div className="form-control">
            <label className="label">
              <span className="label-text">位置 *</span>
            </label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              className={`input input-bordered ${errors.location ? 'input-error' : ''}`}
              placeholder="例如: 機房 A-01"
            />
            {errors.location && (
              <label className="label">
                <span className="label-text-alt text-error">{errors.location}</span>
              </label>
            )}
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
              placeholder="設備描述（選填）"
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
              更新設備
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditDeviceModal;
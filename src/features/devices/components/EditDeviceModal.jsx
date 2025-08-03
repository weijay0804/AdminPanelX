import { useEffect } from 'react';
import { IconX, IconCheck } from '@tabler/icons-react';
import useFormHandler from '../../../shared/hooks/useFormHandler';
import { validateDevice } from '../../../shared/utils/validation';

const EditDeviceModal = ({ isOpen, onClose, onUpdate, device }) => {
  const initialValues = {
    name: '',
    ip: '',
    os: '',
    type: 'Server',
    location: '',
    description: ''
  };

  const {
    formData,
    errors,
    handleChange,
    validateForm,
    resetForm,
    setFormValues
  } = useFormHandler(initialValues, validateDevice);

  // 當 device 資料改變時，更新表單資料
  useEffect(() => {
    if (device) {
      setFormValues({
        name: device.name || '',
        ip: device.ip || '',
        os: device.os || '',
        type: device.type || 'Server',
        location: device.location || '',
        description: device.description || ''
      });
    }
  }, [device, setFormValues]);

  const handleSubmit = () => {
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
    resetForm();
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

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* 設備名稱 */}
          <fieldset className="fieldset">
            <legend className="fieldset-legend">設備名稱（必填）</legend>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={`input input-bordered ${errors.name ? 'input-error' : ''}`}
              placeholder="例如：正式機"
            />
            {errors.name && (
              <p className="text-error text-xs mt-1">{errors.name}</p>
            )}
          </fieldset>

          {/* IP 位址 */}
          <fieldset className="fieldset">
            <legend className="fieldset-legend">IP 位址（必填）</legend>
            <input
              type="text"
              name="ip"
              value={formData.ip}
              onChange={handleChange}
              className={`input input-bordered ${errors.ip ? 'input-error' : ''}`}
              placeholder="例如：192.168.1.100"
            />
            {errors.ip && (
              <p className="text-error text-xs mt-1">{errors.ip}</p>
            )}
          </fieldset>

          {/* 作業系統 */}
          <fieldset className="fieldset">
            <legend className="fieldset-legend">作業系統（必填）</legend>
            <input
              type="text"
              name="os"
              value={formData.os}
              onChange={handleChange}
              className={`input input-bordered ${errors.os ? 'input-error' : ''}`}
              placeholder="例如：Ubuntu 22.04"
            />
            {errors.os && (
              <p className="text-error text-xs mt-1">{errors.os}</p>
            )}
          </fieldset>

          {/* 設備類型 */}
          <fieldset className="fieldset">
            <legend className="fieldset-legend">設備類型</legend>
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
          </fieldset>

          {/* 位置 */}
          <fieldset className="fieldset">
            <legend className="fieldset-legend">位置（必填）</legend>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              className={`input input-bordered ${errors.location ? 'input-error' : ''}`}
              placeholder="例如：機房 A-01"
            />
            {errors.location && (
              <p className="text-error text-xs mt-1">{errors.location}</p>
            )}
          </fieldset>

          {/* 描述（跨兩欄） */}
          <fieldset className="fieldset sm:col-span-2">
            <legend className="fieldset-legend">描述（選填）</legend>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="textarea textarea-bordered"
              placeholder="例如：這是一台伺服器，用於提供服務"
              rows={3}
            />
          </fieldset>

          {/* 按鈕組（跨兩欄，水平排列） */}
          <div className="sm:col-span-2 flex justify-end space-x-2">
            <button type="button" className="btn btn-ghost" onClick={handleClose}>
              取消
            </button>
            <button
              type="button"
              className="btn btn-primary flex items-center"
              onClick={handleSubmit}
            >
              <IconCheck size={20} className="mr-1" />
              更新設備
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditDeviceModal;
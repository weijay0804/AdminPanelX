import { IconX, IconPlus } from '@tabler/icons-react';
import useFormHandler from '../../../shared/hooks/useFormHandler';
import { validateDevice } from '../../../shared/utils/validation';

const AddDeviceModal = ({ isOpen, onClose, onAdd }) => {
    const initialValues = {
        name: '',
        ip: '',
        os: '',
        type: 'Server',
        location: '',
        description: '',
    };

    const { formData, errors, handleChange, validateForm, resetForm } = useFormHandler(
        initialValues,
        validateDevice
    );

    const handleSubmit = () => {
        if (!validateForm()) {
            return;
        }

        // 創建新設備物件
        const newDevice = {
            id: Date.now().toString(),
            ...formData,
            createdAt: new Date(),
            updatedAt: new Date(),
        };

        onAdd(newDevice);
        handleClose();
    };

    const handleClose = () => {
        resetForm();
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="modal modal-open">
            <div className="modal-box max-w-2xl">
                {/* 標題區 */}
                <div className="flex items-center justify-between mb-6">
                    <h3 className="font-bold text-lg">新增設備</h3>
                    <button className="btn btn-sm btn-circle btn-ghost" onClick={handleClose}>
                        <IconX size={20} />
                    </button>
                </div>

                {/* 使用 Grid 兩欄佈局，無 form */}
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
                    </fieldset>

                    {/* 作業系統 */}
                    <fieldset className="fieldset">
                        <legend className="fieldset-legend">作業系統</legend>
                        <input
                            type="text"
                            name="os"
                            value={formData.os}
                            onChange={handleChange}
                            className={`input input-bordered ${errors.os ? 'input-error' : ''}`}
                            placeholder="例如：Ubuntu 22.04"
                        />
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
                        <legend className="fieldset-legend">位置</legend>
                        <input
                            type="text"
                            name="location"
                            value={formData.location}
                            onChange={handleChange}
                            className={`input input-bordered ${
                                errors.location ? 'input-error' : ''
                            }`}
                            placeholder="例如：機房 A-01"
                        />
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
                            <IconPlus size={20} className="mr-1" />
                            新增設備
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AddDeviceModal;

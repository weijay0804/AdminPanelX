import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
    IconServer,
    IconPlus,
    IconEdit,
    IconTrash,
    IconEye,
    IconRouter,
    IconDatabase,
} from '@tabler/icons-react';
import { mockDevices, mockServices } from '../../../shared/services/mockData';
import AddDeviceModal from '../components/AddDeviceModal';
import EditDeviceModal from '../components/EditDeviceModal';
import DeleteConfirmModal from '../../../shared/components/DeleteConfirmModal';
import useCRUDOperations from '../../../shared/hooks/useCRUDOperations';
import { useMultipleModals } from '../../../shared/hooks/useModal';

const DeviceList = () => {
    const [selectedType, setSelectedType] = useState('');

    // 使用 CRUD Hook
    const {
        items: devices,
        addItem: addDevice,
        updateItem: updateDevice,
        deleteItem: deleteDevice,
        filterItems,
    } = useCRUDOperations(mockDevices);

    // 使用多重模態框 Hook
    const { registerModal, openModal, closeModal, isOpen, getCurrentItem } = useMultipleModals();

    // 註冊模態框
    React.useEffect(() => {
        registerModal('add');
        registerModal('edit');
        registerModal('delete');
    }, [registerModal]);

    const filteredDevices = filterItems(device => {
        const matchesType = !selectedType || device.type === selectedType;
        return matchesType;
    });

    const handleAddDevice = newDevice => {
        addDevice(newDevice);
    };

    const handleEditDevice = device => {
        openModal('edit', device);
    };

    const handleUpdateDevice = updatedDevice => {
        updateDevice(updatedDevice);
        closeModal('edit');
    };

    const handleDeleteDevice = device => {
        openModal('delete', device);
    };

    const confirmDeleteDevice = device => {
        deleteDevice(device.id);
        closeModal('delete');
    };

    const getDeviceIcon = type => {
        switch (type) {
            case 'Server':
                return IconServer;
            case 'NAS':
                return IconDatabase;
            case 'Router':
                return IconRouter;
            default:
                return IconServer;
        }
    };

    const getDeviceServiceCount = deviceId => {
        return mockServices.filter(service => service.deviceId === deviceId).length;
    };

    const getRunningServiceCount = deviceId => {
        return mockServices.filter(
            service => service.deviceId === deviceId && service.status === 'running'
        ).length;
    };

    const DeviceCard = ({ device }) => {
        const Icon = getDeviceIcon(device.type);
        const serviceCount = getDeviceServiceCount(device.id);
        const runningCount = getRunningServiceCount(device.id);

        return (
            <div className="card-enhanced hover:shadow-lg transition-shadow">
                <div className="card-body">
                    <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-primary/10 rounded-lg">
                                <Icon size={24} className="text-primary" />
                            </div>
                            <div>
                                <h3 className="card-title text-lg">{device.name}</h3>
                                <div className="text-sm text-base-content/70">
                                    {device.ip} • {device.os}
                                </div>
                            </div>
                        </div>
                        <div className="badge badge-outline">{device.type}</div>
                    </div>

                    <div className="mt-4 space-y-2">
                        <div className="flex justify-between text-sm">
                            <span className="text-base-content/70">位置:</span>
                            <span>{device.location}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-base-content/70">服務數:</span>
                            <span>
                                {runningCount}/{serviceCount} 運行中
                            </span>
                        </div>
                        {device.description && (
                            <div className="text-sm text-base-content/70 mt-2">
                                {device.description}
                            </div>
                        )}
                    </div>

                    <div className="card-actions justify-end mt-4">
                        <Link to={`/devices/${device.id}`} className="btn btn-primary btn-sm">
                            <IconEye size={16} />
                            查看詳情
                        </Link>
                        <button
                            className="btn btn-ghost btn-sm"
                            onClick={() => handleEditDevice(device)}
                        >
                            <IconEdit size={16} />
                            編輯
                        </button>
                        <button
                            className="btn btn-error btn-outline btn-sm"
                            onClick={() => handleDeleteDevice(device)}
                        >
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
                    <h1 className="text-3xl font-bold">設備管理</h1>
                    <p className="text-base-content/70 mt-1">管理所有公司內部設備</p>
                </div>
                <button className="btn btn-primary" onClick={() => openModal('add')}>
                    <IconPlus size={20} />
                    新增設備
                </button>
            </div>

            {/* Filters */}
            <div className="card-enhanced">
                <div className="card-body">
                    <div className="flex justify-start">
                        {/* Type Filter */}
                        <div className="form-control min-w-fit">
                            <select
                                className="select select-bordered"
                                value={selectedType}
                                onChange={e => setSelectedType(e.target.value)}
                            >
                                <option value="">所有類型</option>
                                <option value="Server">伺服器</option>
                                <option value="NAS">NAS</option>
                                <option value="Router">路由器</option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>

            {/* Statistics */}
            <div className="stats stats-vertical lg:stats-horizontal shadow w-full">
                <div className="stat">
                    <div className="stat-title">總設備數</div>
                    <div className="stat-value text-primary">{devices.length}</div>
                    <div className="stat-desc">目前管理中</div>
                </div>
                <div className="stat">
                    <div className="stat-title">伺服器</div>
                    <div className="stat-value">
                        {devices.filter(d => d.type === 'Server').length}
                    </div>
                    <div className="stat-desc">Server 類型</div>
                </div>
                <div className="stat">
                    <div className="stat-title">總服務數</div>
                    <div className="stat-value">{mockServices.length}</div>
                    <div className="stat-desc">跨所有設備</div>
                </div>
            </div>

            {/* Device Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredDevices.map(device => (
                    <DeviceCard key={device.id} device={device} />
                ))}
            </div>

            {/* Empty State */}
            {filteredDevices.length === 0 && (
                <div className="text-center py-12">
                    <IconServer size={64} className="mx-auto text-base-content/30 mb-4" />
                    <h3 className="text-lg font-medium text-base-content/70 mb-2">
                        找不到符合條件的設備
                    </h3>
                    <p className="text-base-content/50 mb-4">請調整篩選條件或新增設備</p>
                    <button className="btn btn-primary" onClick={() => openModal('add')}>
                        <IconPlus size={20} />
                        新增設備
                    </button>
                </div>
            )}

            {/* Add Device Modal */}
            <AddDeviceModal
                isOpen={isOpen('add')}
                onClose={() => closeModal('add')}
                onAdd={handleAddDevice}
            />

            {/* Edit Device Modal */}
            <EditDeviceModal
                isOpen={isOpen('edit')}
                onClose={() => closeModal('edit')}
                onUpdate={handleUpdateDevice}
                device={getCurrentItem('edit')}
            />

            {/* Delete Confirm Modal */}
            <DeleteConfirmModal
                isOpen={isOpen('delete')}
                onClose={() => closeModal('delete')}
                onConfirm={confirmDeleteDevice}
                item={getCurrentItem('delete')}
                title="刪除設備"
                message="您確定要刪除這個設備嗎？"
                itemDisplayName={getCurrentItem('delete')?.name}
                description="刪除設備後，該設備上的所有服務資訊也將被移除。此操作無法復原。"
                confirmButtonText="刪除設備"
            />
        </div>
    );
};

export default DeviceList;

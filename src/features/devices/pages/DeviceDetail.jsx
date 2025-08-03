import { useParams, Link } from 'react-router-dom';
import {
    IconArrowLeft,
    IconServer,
    IconEdit,
    IconTrash,
    IconPlus,
    IconPlayerPlay,
    IconPlayerStop,
    IconAlertCircle,
    IconRouter,
    IconDatabase,
    IconSettings,
} from '@tabler/icons-react';
import { mockDevices, mockServices, mockCredentials } from '../../../shared/services/mockData';

const DeviceDetail = () => {
    const { deviceId } = useParams();
    const device = mockDevices.find(d => d.id === deviceId);
    const deviceServices = mockServices.filter(s => s.deviceId === deviceId);
    const deviceCredentials = mockCredentials.filter(c =>
        deviceServices.some(s => s.id === c.serviceId)
    );

    if (!device) {
        return (
            <div className="text-center py-12">
                <h2 className="text-2xl font-bold mb-4">設備不存在</h2>
                <Link to="/devices" className="btn btn-primary">
                    <IconArrowLeft size={20} />
                    返回設備列表
                </Link>
            </div>
        );
    }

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

    const getServiceStatusIcon = status => {
        switch (status) {
            case 'running':
                return IconPlayerPlay;
            case 'stopped':
                return IconPlayerStop;
            case 'error':
                return IconAlertCircle;
            default:
                return IconPlayerStop;
        }
    };

    const getServiceStatusBadge = status => {
        switch (status) {
            case 'running':
                return 'badge-success';
            case 'stopped':
                return 'badge-warning';
            case 'error':
                return 'badge-error';
            default:
                return 'badge-ghost';
        }
    };

    const getServiceStatusText = status => {
        switch (status) {
            case 'running':
                return '運行中';
            case 'stopped':
                return '已停止';
            case 'error':
                return '錯誤';
            default:
                return '未知';
        }
    };

    const DeviceIcon = getDeviceIcon(device.type);
    const runningServices = deviceServices.filter(s => s.status === 'running').length;

    const ServiceCard = ({ service }) => {
        const StatusIcon = getServiceStatusIcon(service.status);

        return (
            <div className="card-enhanced">
                <div className="card-body">
                    <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                            <div
                                className={`p-2 rounded-lg ${
                                    service.status === 'running'
                                        ? 'bg-success/10'
                                        : service.status === 'error'
                                        ? 'bg-error/10'
                                        : 'bg-warning/10'
                                }`}
                            >
                                <StatusIcon
                                    size={20}
                                    className={
                                        service.status === 'running'
                                            ? 'text-success'
                                            : service.status === 'error'
                                            ? 'text-error'
                                            : 'text-warning'
                                    }
                                />
                            </div>
                            <div>
                                <h4 className="font-semibold">{service.name}</h4>
                                <div className="text-sm text-base-content/70">
                                    Port: {service.port} • {service.executionType}
                                </div>
                            </div>
                        </div>
                        <div className={`badge ${getServiceStatusBadge(service.status)}`}>
                            {getServiceStatusText(service.status)}
                        </div>
                    </div>

                    {service.description && (
                        <p className="text-sm text-base-content/70 mt-2">{service.description}</p>
                    )}

                    <div className="card-actions justify-end mt-4">
                        <Link to={`/services/${service.id}`} className="btn btn-primary btn-sm">
                            查看詳情
                        </Link>
                        <button
                            className="btn btn-ghost btn-sm"
                            onClick={() => {
                                // TODO: 實作服務編輯功能
                                console.log('編輯服務:', service.id);
                            }}
                        >
                            <IconEdit size={16} />
                        </button>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center gap-4">
                <Link to="/devices" className="btn btn-ghost btn-sm">
                    <IconArrowLeft size={20} />
                </Link>
                <div className="flex-1">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-primary/10 rounded-lg">
                            <DeviceIcon size={24} className="text-primary" />
                        </div>
                        <div>
                            <h1 className="text-3xl font-bold">{device.name}</h1>
                            <p className="text-base-content/70">
                                {device.ip} • {device.os}
                            </p>
                        </div>
                    </div>
                </div>
                <div className="flex gap-2">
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

            {/* Device Info Card */}
            <div className="card-enhanced">
                <div className="card-body">
                    <h2 className="card-title">設備詳細資訊</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
                        <div>
                            <div className="text-sm text-base-content/70">類型</div>
                            <div className="font-medium">{device.type}</div>
                        </div>
                        <div>
                            <div className="text-sm text-base-content/70">IP 位址</div>
                            <div className="font-medium font-mono">{device.ip}</div>
                        </div>
                        <div>
                            <div className="text-sm text-base-content/70">作業系統</div>
                            <div className="font-medium">{device.os}</div>
                        </div>
                        <div>
                            <div className="text-sm text-base-content/70">位置</div>
                            <div className="font-medium">{device.location}</div>
                        </div>
                    </div>
                    {device.description && (
                        <div className="mt-4">
                            <div className="text-sm text-base-content/70">描述</div>
                            <div className="mt-1">{device.description}</div>
                        </div>
                    )}
                    <div className="grid grid-cols-2 gap-4 mt-4">
                        <div>
                            <div className="text-sm text-base-content/70">建立時間</div>
                            <div className="font-medium">{device.createdAt.toLocaleString()}</div>
                        </div>
                        <div>
                            <div className="text-sm text-base-content/70">最後更新</div>
                            <div className="font-medium">{device.updatedAt.toLocaleString()}</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* TODO 之後加回來 */}
            {/* Statistics */}
            {/* <div className="stats stats-vertical lg:stats-horizontal shadow w-full">
        <div className="stat">
          <div className="stat-figure text-primary">
            <IconSettings size={32} />
          </div>
          <div className="stat-title">總服務數</div>
          <div className="stat-value text-primary">{deviceServices.length}</div>
          <div className="stat-desc">此設備上的服務</div>
        </div>
        <div className="stat">
          <div className="stat-figure text-success">
            <IconPlayerPlay size={32} />
          </div>
          <div className="stat-title">運行中</div>
          <div className="stat-value text-success">{runningServices}</div>
          <div className="stat-desc">正常運行的服務</div>
        </div>
        <div className="stat">
          <div className="stat-figure text-info">
            <IconDatabase size={32} />
          </div>
          <div className="stat-title">Docker 服務</div>
          <div className="stat-value text-info">
            {deviceServices.filter(s => s.executionType === 'Docker').length}
          </div>
          <div className="stat-desc">容器化服務</div>
        </div>
      </div> */}

            {/* TODO 之後加回來 */}
            {/* Services Section */}
            {/* <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-bold">服務清單</h2>
                    <button className="btn btn-primary">
                        <IconPlus size={20} />
                        新增服務
                    </button>
                </div>

                {deviceServices.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {deviceServices.map(service => (
                            <ServiceCard key={service.id} service={service} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-12 bg-base-100 rounded-lg">
                        <IconSettings size={64} className="mx-auto text-base-content/30 mb-4" />
                        <h3 className="text-lg font-medium text-base-content/70 mb-2">
                            尚未部署任何服務
                        </h3>
                        <p className="text-base-content/50 mb-4">開始在此設備上部署服務</p>
                        <button className="btn btn-primary">
                            <IconPlus size={20} />
                            新增服務
                        </button>
                    </div>
                )}
            </div> */}
        </div>
    );
};

export default DeviceDetail;

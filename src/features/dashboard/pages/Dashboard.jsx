import {
    IconServer,
    IconSettings,
    IconPlayerPlay,
    IconTrendingUp,
    IconDatabase,
} from '@tabler/icons-react';
import { mockDashboardStats, mockServices } from '../../../shared/services/mockData';

const Dashboard = () => {
    // TODO 從 API 取得
    const stats = mockDashboardStats;

    const StatCard = ({ title, value, icon: Icon, trend, color = 'primary' }) => (
        <div className="stats-enhanced">
            <div className="stat">
                <div className="stat-figure text-primary">
                    <Icon size={32} className={`text-${color}`} />
                </div>
                <div className="stat-title">{title}</div>
                <div className="stat-value text-primary">{value}</div>
                {trend && (
                    <div className="stat-desc flex items-center gap-1">
                        <IconTrendingUp size={16} />
                        <span>{trend}</span>
                    </div>
                )}
            </div>
        </div>
    );

    const RecentActivity = () => {
        const recentServices = mockServices.slice(0, 3);
        return (
            <div className="card-enhanced">
                <div className="card-body">
                    <h2 className="card-title">最近活動</h2>
                    <div className="space-y-3">
                        {recentServices.map(service => (
                            <div
                                key={service.id}
                                className="flex items-center justify-between p-3 bg-base-200 rounded-lg"
                            >
                                <div className="flex items-center gap-3">
                                    <div
                                        className={`badge ${
                                            service.status === 'running'
                                                ? 'badge-success'
                                                : 'badge-error'
                                        }`}
                                    >
                                        {service.status === 'running' ? '運行中' : '已停止'}
                                    </div>
                                    <div>
                                        <div className="font-medium">{service.name}</div>
                                        <div className="text-sm text-base-content/70">
                                            Port: {service.port}
                                        </div>
                                    </div>
                                </div>
                                <div className="text-xs text-base-content/50">
                                    {service.updatedAt.toLocaleDateString()}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        );
    };

    const DeviceOverview = () => (
        <div className="card-enhanced">
            <div className="card-body">
                <h2 className="card-title">設備概覽</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {Object.entries(stats.devicesByType).map(([type, count]) => (
                        <div key={type} className="text-center p-4 bg-base-200 rounded-lg">
                            <div className="text-2xl font-bold text-primary">{count}</div>
                            <div className="text-sm text-base-content/70">{type}</div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );

    const ServiceStatus = () => (
        <div className="card-enhanced">
            <div className="card-body">
                <h2 className="card-title">服務狀態</h2>
                <div className="space-y-3">
                    {Object.entries(stats.servicesByStatus).map(([status, count]) => {
                        const statusConfig = {
                            running: {
                                label: '運行中',
                                color: 'bg-success',
                                textColor: 'text-success-content',
                            },
                            stopped: {
                                label: '已停止',
                                color: 'bg-warning',
                                textColor: 'text-warning-content',
                            },
                            error: {
                                label: '錯誤',
                                color: 'bg-error',
                                textColor: 'text-error-content',
                            },
                        };
                        const config = statusConfig[status];

                        return (
                            <div key={status} className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <div className={`w-3 h-3 rounded-full ${config.color}`}></div>
                                    <span>{config.label}</span>
                                </div>
                                <div className="font-bold">{count}</div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div>
                <h1 className="text-3xl font-bold">儀表板</h1>
                <p className="text-base-content/70 mt-1">系統概覽與統計資訊</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard
                    title="總設備數"
                    value={stats.totalDevices}
                    icon={IconServer}
                    trend="+2 本月"
                />
                <StatCard
                    title="總服務數"
                    value={stats.totalServices}
                    icon={IconSettings}
                    trend="+5 本週"
                />
                <StatCard
                    title="運行中服務"
                    value={stats.runningServices}
                    icon={IconPlayerPlay}
                    color="success"
                />
                <StatCard
                    title="Docker 服務"
                    value={stats.dockerServices}
                    icon={IconDatabase}
                    trend="80% 容器化"
                />
            </div>

            {/* Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column - Recent Activity */}
                <div className="lg:col-span-2">
                    <RecentActivity />
                </div>

                {/* Right Column - Overview Cards */}
                <div className="space-y-6">
                    <DeviceOverview />
                    <ServiceStatus />
                </div>
            </div>
        </div>
    );
};

export default Dashboard;

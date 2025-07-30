import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  IconSettings, 
  IconPlus, 
  IconEdit, 
  IconTrash,
  IconEye,
  IconPlayerPlay,
  IconPlayerStop,
  IconAlertCircle,
  IconServer,
  IconBrandDocker,
  IconTerminal2
} from '@tabler/icons-react';
import { mockServices, mockDevices } from '../../../shared/services/mockData';
import AddServiceModal from '../components/AddServiceModal';
import EditServiceModal from '../components/EditServiceModal';
import DeleteConfirmModal from '../../../shared/components/DeleteConfirmModal';

const ServiceList = () => {
  const [selectedStatus, setSelectedStatus] = useState('');
  const [selectedExecutionType, setSelectedExecutionType] = useState('');
  const [selectedServiceType, setSelectedServiceType] = useState('');
  const [services, setServices] = useState(mockServices);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingService, setEditingService] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deletingService, setDeletingService] = useState(null);
  
  const filteredServices = services.filter(service => {
    const matchesStatus = !selectedStatus || service.status === selectedStatus;
    const matchesExecution = !selectedExecutionType || service.executionType === selectedExecutionType;
    const matchesServiceType = !selectedServiceType || service.serviceType === selectedServiceType;
    return matchesStatus && matchesExecution && matchesServiceType;
  });

  const handleAddService = (newService) => {
    setServices(prev => [...prev, newService]);
  };

  const handleEditService = (service) => {
    setEditingService(service);
    setIsEditModalOpen(true);
  };

  const handleUpdateService = (updatedService) => {
    setServices(prev => prev.map(service => 
      service.id === updatedService.id ? updatedService : service
    ));
  };

  const handleDeleteService = (service) => {
    setDeletingService(service);
    setIsDeleteModalOpen(true);
  };

  const confirmDeleteService = (service) => {
    setServices(prev => prev.filter(s => s.id !== service.id));
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'running': return IconPlayerPlay;
      case 'stopped': return IconPlayerStop;
      case 'error': return IconAlertCircle;
      default: return IconPlayerStop;
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'running': return 'badge-success';
      case 'stopped': return 'badge-warning';
      case 'error': return 'badge-error';
      default: return 'badge-ghost';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'running': return '運行中';
      case 'stopped': return '已停止';
      case 'error': return '錯誤';
      default: return '未知';
    }
  };

  const getExecutionIcon = (type) => {
    switch (type) {
      case 'Docker': return IconBrandDocker;
      case 'Systemd': return IconTerminal2;
      case 'Binary': return IconServer;
      default: return IconServer;
    }
  };

  const getDeviceName = (deviceId) => {
    const device = mockDevices.find(d => d.id === deviceId);
    return device ? device.name : '未知設備';
  };

  const getServiceTypeBadge = (serviceType) => {
    switch (serviceType) {
      case 'Business': return 'badge-primary';
      case 'Infrastructure': return 'badge-secondary';
      default: return 'badge-ghost';
    }
  };

  const getServiceTypeText = (serviceType) => {
    switch (serviceType) {
      case 'Business': return '業務服務';
      case 'Infrastructure': return '基礎設施';
      default: return '未知';
    }
  };

  const ServiceCard = ({ service }) => {
    const StatusIcon = getStatusIcon(service.status);
    const ExecutionIcon = getExecutionIcon(service.executionType);
    
    return (
      <div className="card-enhanced hover:shadow-lg transition-shadow">
        <div className="card-body">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0 flex-1">
              <div className={`p-2 rounded-lg flex-shrink-0 ${
                service.status === 'running' ? 'bg-success/10' : 
                service.status === 'error' ? 'bg-error/10' : 'bg-warning/10'
              }`}>
                <StatusIcon size={20} className={
                  service.status === 'running' ? 'text-success' : 
                  service.status === 'error' ? 'text-error' : 'text-warning'
                } />
              </div>
              <div className="min-w-0 flex-1">
                <h4 className="card-title text-lg leading-tight">{service.name}</h4>
                <div className="text-sm text-base-content/70">
                  {getDeviceName(service.deviceId)}
                </div>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 flex-shrink-0">
              <div className={`badge ${getServiceTypeBadge(service.serviceType)} badge-sm`}>
                {getServiceTypeText(service.serviceType)}
              </div>
              <div className={`badge ${getStatusBadge(service.status)}`}>
                {getStatusText(service.status)}
              </div>
            </div>
          </div>

          <div className="mt-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-base-content/70">Port:</span>
              <span className="font-mono">{service.port}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-base-content/70">執行方式:</span>
              <div className="flex items-center gap-2">
                <ExecutionIcon size={16} />
                <span>{service.executionType}</span>
              </div>
            </div>
            {service.dockerImage && (
              <div className="flex justify-between text-sm">
                <span className="text-base-content/70">Image:</span>
                <span className="font-mono text-xs truncate ml-2">{service.dockerImage}</span>
              </div>
            )}
            {service.dependencies && service.dependencies.length > 0 && (
              <div className="text-sm mt-2">
                <span className="text-base-content/70">依賴服務:</span>
                <div className="flex flex-wrap gap-1 mt-1">
                  {service.dependencies.map((dep, index) => (
                    <div key={index} className="badge badge-outline badge-xs">
                      {dep}
                    </div>
                  ))}
                </div>
              </div>
            )}
            {service.description && (
              <div className="text-sm text-base-content/70 mt-2">
                {service.description}
              </div>
            )}
          </div>

          <div className="card-actions justify-end mt-4 gap-2">
            <Link to={`/services/${service.id}`} className="btn btn-primary btn-sm">
              <IconEye size={16} />
              查看詳情
            </Link>
            <button 
              className="btn btn-ghost btn-sm"
              onClick={() => handleEditService(service)}
            >
              <IconEdit size={16} />
              編輯
            </button>
            <button 
              className="btn btn-error btn-outline btn-sm"
              onClick={() => handleDeleteService(service)}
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
          <h1 className="text-3xl font-bold">服務管理</h1>
          <p className="text-base-content/70 mt-1">管理所有設備上的服務</p>
        </div>
        <button 
          className="btn btn-primary"
          onClick={() => setIsAddModalOpen(true)}
        >
          <IconPlus size={20} />
          新增服務
        </button>
      </div>

      {/* Filters */}
      <div className="card-enhanced">
        <div className="card-body">
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Status Filter */}
            <div className="form-control min-w-fit">
              <select
                className="select select-bordered"
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
              >
                <option value="">所有狀態</option>
                <option value="running">運行中</option>
                <option value="stopped">已停止</option>
                <option value="error">錯誤</option>
              </select>
            </div>

            {/* Service Type Filter */}
            <div className="form-control min-w-fit">
              <select
                className="select select-bordered"
                value={selectedServiceType}
                onChange={(e) => setSelectedServiceType(e.target.value)}
              >
                <option value="">所有服務類型</option>
                <option value="Business">業務服務</option>
                <option value="Infrastructure">基礎設施</option>
              </select>
            </div>

            {/* Execution Type Filter */}
            <div className="form-control min-w-fit">
              <select
                className="select select-bordered"
                value={selectedExecutionType}
                onChange={(e) => setSelectedExecutionType(e.target.value)}
              >
                <option value="">所有執行方式</option>
                <option value="Docker">Docker</option>
                <option value="Systemd">Systemd</option>
                <option value="Binary">Binary</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Statistics */}
      <div className="stats stats-vertical lg:stats-horizontal shadow w-full">
        <div className="stat">
          <div className="stat-title">總服務數</div>
          <div className="stat-value text-primary">{services.length}</div>
          <div className="stat-desc">跨所有設備</div>
        </div>
        <div className="stat">
          <div className="stat-title">運行中</div>
          <div className="stat-value text-success">
            {services.filter(s => s.status === 'running').length}
          </div>
          <div className="stat-desc">正常運行</div>
        </div>
        <div className="stat">
          <div className="stat-title">業務服務</div>
          <div className="stat-value text-primary">
            {services.filter(s => s.serviceType === 'Business').length}
          </div>
          <div className="stat-desc">核心業務邏輯</div>
        </div>
        <div className="stat">
          <div className="stat-title">基礎設施</div>
          <div className="stat-value text-secondary">
            {services.filter(s => s.serviceType === 'Infrastructure').length}
          </div>
          <div className="stat-desc">支援服務</div>
        </div>
      </div>

      {/* Service Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredServices.map(service => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>

      {/* Empty State */}
      {filteredServices.length === 0 && (
        <div className="text-center py-12">
          <IconSettings size={64} className="mx-auto text-base-content/30 mb-4" />
          <h3 className="text-lg font-medium text-base-content/70 mb-2">
            找不到符合條件的服務
          </h3>
          <p className="text-base-content/50 mb-4">
            請調整篩選條件或新增服務
          </p>
          <button 
            className="btn btn-primary"
            onClick={() => setIsAddModalOpen(true)}
          >
            <IconPlus size={20} />
            新增服務
          </button>
        </div>
      )}

      {/* Add Service Modal */}
      <AddServiceModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdd={handleAddService}
      />

      {/* Edit Service Modal */}
      <EditServiceModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        onUpdate={handleUpdateService}
        service={editingService}
      />

      {/* Delete Confirm Modal */}
      <DeleteConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={confirmDeleteService}
        item={deletingService}
        title="刪除服務"
        message="您確定要刪除這個服務嗎？"
        itemDisplayName={deletingService?.name}
        description="刪除後將無法恢復服務配置和相關資料。此操作無法復原。"
        confirmButtonText="刪除服務"
      />
    </div>
  );
};

export default ServiceList;
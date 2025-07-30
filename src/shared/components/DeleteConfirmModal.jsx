import { IconX, IconTrash, IconAlertTriangle } from '@tabler/icons-react';

const DeleteConfirmModal = ({ 
  isOpen, 
  onClose, 
  onConfirm, 
  item,
  title = "確認刪除",
  message = "您確定要刪除這個項目嗎？",
  itemDisplayName = "",
  description = "此操作無法復原，請謹慎考慮。",
  confirmButtonText = "確認刪除",
  cancelButtonText = "取消"
}) => {
  
  const handleConfirm = () => {
    onConfirm(item);
    onClose();
  };

  if (!isOpen || !item) return null;

  return (
    <div className="modal modal-open">
      <div className="modal-box max-w-md">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-bold text-lg flex items-center gap-2">
            <IconAlertTriangle size={24} className="text-warning" />
            {title}
          </h3>
          <button
            className="btn btn-sm btn-circle btn-ghost"
            onClick={onClose}
          >
            <IconX size={20} />
          </button>
        </div>

        <div className="space-y-4">
          {/* 警告訊息 */}
          <div className="alert alert-warning">
            <IconAlertTriangle size={20} />
            <div>
              <div className="font-medium">{message}</div>
              {description && (
                <div className="text-sm mt-1">{description}</div>
              )}
            </div>
          </div>

          {/* 要刪除的項目資訊 */}
          {itemDisplayName && (
            <div className="bg-base-200 p-4 rounded-lg">
              <div className="text-sm text-base-content/70 mb-1">即將刪除的項目：</div>
              <div className="font-medium text-lg">{itemDisplayName}</div>
            </div>
          )}

          {/* 操作提示 */}
          <div className="text-sm text-base-content/70 text-center">
            刪除後將無法恢復，請確認您真的要執行此操作。
          </div>
        </div>

        {/* 按鈕區域 */}
        <div className="modal-action">
          <button
            className="btn btn-ghost"
            onClick={onClose}
          >
            {cancelButtonText}
          </button>
          <button
            className="btn btn-error"
            onClick={handleConfirm}
          >
            <IconTrash size={16} />
            {confirmButtonText}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmModal;
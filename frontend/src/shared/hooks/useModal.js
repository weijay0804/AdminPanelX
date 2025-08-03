import { useState, useCallback } from 'react';

/**
 * 統一的模態框狀態管理 Hook
 * @param {Object} options - 配置選項
 * @returns {Object} 模態框狀態和控制函數
 */
const useModal = (options = {}) => {
  const {
    initialOpen = false,
    onOpen = () => {},
    onClose = () => {}
  } = options;

  const [isOpen, setIsOpen] = useState(initialOpen);
  const [currentItem, setCurrentItem] = useState(null);

  // 開啟模態框
  const openModal = useCallback((item = null) => {
    setCurrentItem(item);
    setIsOpen(true);
    onOpen(item);
  }, [onOpen]);

  // 關閉模態框
  const closeModal = useCallback(() => {
    setIsOpen(false);
    setCurrentItem(null);
    onClose();
  }, [onClose]);

  // 切換模態框狀態
  const toggleModal = useCallback((item = null) => {
    if (isOpen) {
      closeModal();
    } else {
      openModal(item);
    }
  }, [isOpen, openModal, closeModal]);

  return {
    // 狀態
    isOpen,
    currentItem,
    
    // 操作函數
    openModal,
    closeModal,
    toggleModal,
    
    // 輔助屬性
    isClosed: !isOpen
  };
};

/**
 * 多重模態框管理 Hook
 * 用於管理多個不同類型的模態框（如新增、編輯、刪除確認）
 */
const useMultipleModals = () => {
  const [modals, setModals] = useState({});

  // 註冊模態框
  const registerModal = useCallback((modalName, options = {}) => {
    setModals(prev => ({
      ...prev,
      [modalName]: {
        isOpen: false,
        currentItem: null,
        ...options
      }
    }));
  }, []);

  // 開啟指定模態框
  const openModal = useCallback((modalName, item = null) => {
    setModals(prev => ({
      ...prev,
      [modalName]: {
        ...prev[modalName],
        isOpen: true,
        currentItem: item
      }
    }));
  }, []);

  // 關閉指定模態框
  const closeModal = useCallback((modalName) => {
    setModals(prev => ({
      ...prev,
      [modalName]: {
        ...prev[modalName],
        isOpen: false,
        currentItem: null
      }
    }));
  }, []);

  // 關閉所有模態框
  const closeAllModals = useCallback(() => {
    setModals(prev => {
      const updated = {};
      Object.keys(prev).forEach(key => {
        updated[key] = {
          ...prev[key],
          isOpen: false,
          currentItem: null
        };
      });
      return updated;
    });
  }, []);

  // 取得特定模態框狀態
  const getModalState = useCallback((modalName) => {
    return modals[modalName] || { isOpen: false, currentItem: null };
  }, [modals]);

  // 檢查是否有任何模態框開啟
  const hasOpenModal = useCallback(() => {
    return Object.values(modals).some(modal => modal.isOpen);
  }, [modals]);

  return {
    // 狀態
    modals,
    
    // 操作函數
    registerModal,
    openModal,
    closeModal,
    closeAllModals,
    getModalState,
    hasOpenModal,
    
    // 快捷方法
    isOpen: (modalName) => getModalState(modalName).isOpen,
    getCurrentItem: (modalName) => getModalState(modalName).currentItem
  };
};

export default useModal;
export { useMultipleModals };
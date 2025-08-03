import { useState, useCallback } from 'react';

/**
 * 統一的 CRUD 操作 Hook
 * @param {Array} initialData - 初始數據陣列
 * @param {Function} generateId - ID 生成函數，預設使用時間戳
 * @returns {Object} 數據狀態和 CRUD 操作函數
 */
const useCRUDOperations = (initialData = [], generateId = () => Date.now().toString()) => {
  const [items, setItems] = useState(initialData);

  // 新增項目
  const addItem = useCallback((newItem) => {
    const itemWithId = {
      ...newItem,
      id: generateId(),
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    setItems(prev => [...prev, itemWithId]);
    return itemWithId;
  }, [generateId]);

  // 更新項目
  const updateItem = useCallback((updatedItem) => {
    const itemWithTimestamp = {
      ...updatedItem,
      updatedAt: new Date()
    };
    
    setItems(prev => prev.map(item => 
      item.id === updatedItem.id ? itemWithTimestamp : item
    ));
    return itemWithTimestamp;
  }, []);

  // 刪除項目
  const deleteItem = useCallback((itemId) => {
    setItems(prev => prev.filter(item => item.id !== itemId));
  }, []);

  // 根據 ID 取得項目
  const getItemById = useCallback((itemId) => {
    return items.find(item => item.id === itemId);
  }, [items]);

  // 批量更新項目
  const updateItems = useCallback((updateFn) => {
    if (typeof updateFn !== 'function') {
      console.error('updateItems expects a function');
      return;
    }
    setItems(prev => updateFn(prev));
  }, []);

  // 重置為初始數據
  const resetItems = useCallback(() => {
    setItems(initialData);
  }, [initialData]);

  // 設置全部項目
  const setAllItems = useCallback((newItems) => {
    setItems(newItems);
  }, []);

  // 篩選項目
  const filterItems = useCallback((filterFn) => {
    return items.filter(filterFn);
  }, [items]);

  // 搜尋項目（根據指定欄位）
  const searchItems = useCallback((searchTerm, searchFields = ['name']) => {
    if (!searchTerm.trim()) return items;
    
    const lowerSearchTerm = searchTerm.toLowerCase();
    return items.filter(item => 
      searchFields.some(field => 
        item[field]?.toString().toLowerCase().includes(lowerSearchTerm)
      )
    );
  }, [items]);

  // 排序項目
  const sortItems = useCallback((sortFn) => {
    return [...items].sort(sortFn);
  }, [items]);

  // 統計數據
  const getStats = useCallback(() => {
    return {
      total: items.length,
      // 可以根據需要擴展更多統計
    };
  }, [items]);

  return {
    // 數據狀態
    items,
    
    // CRUD 操作
    addItem,
    updateItem,
    deleteItem,
    getItemById,
    
    // 批量操作
    updateItems,
    resetItems,
    setAllItems,
    
    // 查詢操作
    filterItems,
    searchItems,
    sortItems,
    
    // 統計
    getStats,
    
    // 輔助屬性
    isEmpty: items.length === 0,
    count: items.length
  };
};

export default useCRUDOperations;
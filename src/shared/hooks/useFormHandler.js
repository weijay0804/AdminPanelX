import { useState, useCallback } from 'react';

/**
 * 統一的表單處理 Hook
 * @param {Object} initialValues - 表單初始值
 * @param {Function} validateFn - 驗證函數，接收 formData，回傳 errors 物件
 * @returns {Object} 表單狀態和處理函數
 */
const useFormHandler = (initialValues = {}, validateFn = () => ({})) => {
  const [formData, setFormData] = useState(initialValues);
  const [errors, setErrors] = useState({});

  // 處理表單欄位變更
  const handleChange = useCallback((e) => {
    const { name, value, type, checked } = e.target;
    const finalValue = type === 'checkbox' ? checked : value;
    
    setFormData(prev => ({
      ...prev,
      [name]: finalValue
    }));
    
    // 清除該欄位的錯誤
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  }, [errors]);

  // 手動設置表單值（用於編輯模式）
  const setFormValues = useCallback((values) => {
    setFormData(values);
  }, []);

  // 手動設置單個欄位值
  const setFieldValue = useCallback((name, value) => {
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  }, []);

  // 驗證表單
  const validateForm = useCallback(() => {
    const newErrors = validateFn(formData);
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData, validateFn]);

  // 重置表單
  const resetForm = useCallback(() => {
    setFormData(initialValues);
    setErrors({});
  }, [initialValues]);

  // 清除所有錯誤
  const clearErrors = useCallback(() => {
    setErrors({});
  }, []);

  // 設置特定欄位錯誤
  const setFieldError = useCallback((fieldName, errorMessage) => {
    setErrors(prev => ({
      ...prev,
      [fieldName]: errorMessage
    }));
  }, []);

  return {
    // 狀態
    formData,
    errors,
    
    // 處理函數
    handleChange,
    setFormValues,
    setFieldValue,
    validateForm,
    resetForm,
    clearErrors,
    setFieldError,
    
    // 輔助函數
    isValid: Object.keys(errors).length === 0,
    hasErrors: Object.keys(errors).length > 0,
    getFieldProps: (fieldName) => ({
      name: fieldName,
      value: formData[fieldName] || '',
      onChange: handleChange,
      className: errors[fieldName] ? 'input-error' : ''
    })
  };
};

export default useFormHandler;
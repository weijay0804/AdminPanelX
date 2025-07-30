/**
 * 通用驗證工具函數
 */

// 基本驗證規則
export const validators = {
  // 必填驗證
  required: (value, fieldName = '此欄位') => {
    if (!value || (typeof value === 'string' && !value.trim())) {
      return `${fieldName}為必填`;
    }
    return null;
  },

  // IP 位址驗證
  ip: (value) => {
    if (!value) return null;
    const ipRegex = /^(\d{1,3}\.){3}\d{1,3}$/;
    if (!ipRegex.test(value)) {
      return 'IP 位址格式不正確';
    }
    // 驗證每個數字都在 0-255 範圍內
    const parts = value.split('.');
    for (const part of parts) {
      const num = parseInt(part, 10);
      if (num < 0 || num > 255) {
        return 'IP 位址格式不正確';
      }
    }
    return null;
  },

  // Port 驗證
  port: (value) => {
    if (!value) return null;
    const port = parseInt(value, 10);
    if (isNaN(port) || port < 1 || port > 65535) {
      return 'Port 必須是 1-65535 之間的數字';
    }
    return null;
  },

  // URL 驗證
  url: (value) => {
    if (!value) return null;
    const urlRegex = /^https?:\/\/.+/;
    if (!urlRegex.test(value)) {
      return 'URL 格式不正確（需要 http:// 或 https://）';
    }
    return null;
  },

  // 郵箱驗證
  email: (value) => {
    if (!value) return null;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) {
      return '郵箱格式不正確';
    }
    return null;
  },

  // 長度驗證
  minLength: (min) => (value) => {
    if (!value) return null;
    if (value.length < min) {
      return `長度不能少於 ${min} 個字符`;
    }
    return null;
  },

  maxLength: (max) => (value) => {
    if (!value) return null;
    if (value.length > max) {
      return `長度不能超過 ${max} 個字符`;
    }
    return null;
  },

  // 數字範圍驗證
  numberRange: (min, max) => (value) => {
    if (!value) return null;
    const num = parseFloat(value);
    if (isNaN(num)) {
      return '必須是有效數字';
    }
    if (num < min || num > max) {
      return `數值必須在 ${min} 到 ${max} 之間`;
    }
    return null;
  },

  // 正整數驗證
  positiveInteger: (value) => {
    if (!value) return null;
    const num = parseInt(value, 10);
    if (isNaN(num) || num <= 0) {
      return '必須是正整數';
    }
    return null;
  }
};

/**
 * 組合多個驗證規則
 * @param {Array} rules - 驗證規則陣列
 * @returns {Function} 組合後的驗證函數
 */
export const combineValidators = (rules) => {
  return (value) => {
    for (const rule of rules) {
      const error = rule(value);
      if (error) {
        return error;
      }
    }
    return null;
  };
};

/**
 * 表單驗證函數生成器
 * @param {Object} validationRules - 驗證規則配置
 * @returns {Function} 表單驗證函數
 */
export const createFormValidator = (validationRules) => {
  return (formData) => {
    const errors = {};
    
    Object.keys(validationRules).forEach(fieldName => {
      const rules = validationRules[fieldName];
      const value = formData[fieldName];
      
      if (Array.isArray(rules)) {
        // 多個驗證規則
        for (const rule of rules) {
          const error = rule(value);
          if (error) {
            errors[fieldName] = error;
            break;
          }
        }
      } else if (typeof rules === 'function') {
        // 單個驗證規則
        const error = rules(value);
        if (error) {
          errors[fieldName] = error;
        }
      }
    });
    
    return errors;
  };
};

// 預定義的驗證規則集合
export const validationRules = {
  // 設備驗證規則
  device: {
    name: [validators.required],
    ip: [validators.required, validators.ip],
    os: [validators.required],
    location: [validators.required]
  },

  // 服務驗證規則
  service: {
    name: [validators.required],
    deviceId: [validators.required],
    port: [validators.required, validators.port]
  },

  // 帳密驗證規則
  credential: {
    name: [validators.required],
    serviceId: [validators.required],
    username: [validators.required],
    password: [validators.required],
    url: [validators.url] // 選填，但如果填寫則需要驗證格式
  }
};

// 服務特殊驗證（包含 Docker 相關）
export const validateServiceWithDocker = (formData) => {
  const errors = {};
  
  // 基本驗證
  if (!formData.name?.trim()) {
    errors.name = '服務名稱為必填';
  }
  
  if (!formData.deviceId) {
    errors.deviceId = '請選擇設備';
  }
  
  if (!formData.port) {
    errors.port = 'Port 為必填';
  } else if (isNaN(formData.port) || formData.port < 1 || formData.port > 65535) {
    errors.port = 'Port 必須是 1-65535 之間的數字';
  }

  // Docker 特殊驗證
  if (formData.executionType === 'Docker' && !formData.dockerImage?.trim()) {
    errors.dockerImage = 'Docker 執行方式需要指定 Image';
  }
  
  return errors;
};

// 建立預定義的驗證函數
export const validateDevice = createFormValidator(validationRules.device);
export const validateService = createFormValidator(validationRules.service);
export const validateCredential = createFormValidator(validationRules.credential);
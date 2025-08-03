/**
 * 通用格式化工具函數
 */

// 日期格式化
export const formatters = {
  // 格式化日期為本地字串
  date: (date, options = {}) => {
    if (!date) return '未知';
    
    const dateObj = date instanceof Date ? date : new Date(date);
    if (isNaN(dateObj.getTime())) return '無效日期';
    
    const defaultOptions = {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      ...options
    };
    
    return dateObj.toLocaleDateString('zh-TW', defaultOptions);
  },

  // 格式化日期時間
  datetime: (date, options = {}) => {
    if (!date) return '未知';
    
    const dateObj = date instanceof Date ? date : new Date(date);
    if (isNaN(dateObj.getTime())) return '無效日期';
    
    const defaultOptions = {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      ...options
    };
    
    return dateObj.toLocaleString('zh-TW', defaultOptions);
  },

  // 相對時間格式化（如：2小時前）
  relativeTime: (date) => {
    if (!date) return '未知';
    
    const dateObj = date instanceof Date ? date : new Date(date);
    if (isNaN(dateObj.getTime())) return '無效日期';
    
    const now = new Date();
    const diff = now - dateObj;
    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);
    
    if (seconds < 60) return '剛才';
    if (minutes < 60) return `${minutes} 分鐘前`;
    if (hours < 24) return `${hours} 小時前`;
    if (days < 7) return `${days} 天前`;
    
    return formatters.date(dateObj);
  },

  // 設備類型格式化
  deviceType: (type) => {
    const typeMap = {
      'Server': '伺服器',
      'NAS': 'NAS',
      'Router': '路由器'
    };
    return typeMap[type] || type || '未知';
  },

  // 服務狀態格式化
  serviceStatus: (status) => {
    const statusMap = {
      'running': '運行中',
      'stopped': '已停止',
      'error': '錯誤'
    };
    return statusMap[status] || status || '未知';
  },

  // 執行方式格式化
  executionType: (type) => {
    const typeMap = {
      'Docker': 'Docker',
      'Systemd': 'Systemd',
      'Binary': 'Binary'
    };
    return typeMap[type] || type || '未知';
  },

  // 服務類型格式化
  serviceType: (type) => {
    const typeMap = {
      'Business': '業務服務',
      'Infrastructure': '基礎設施'
    };
    return typeMap[type] || type || '未知';
  },

  // 帳密類型格式化
  credentialType: (type) => {
    const typeMap = {
      'Web Console': 'Web 控制台',
      'Database': '資料庫',
      'SSH': 'SSH',
      'FTP': 'FTP',
      'Other': '其他'
    };
    return typeMap[type] || type || '未知';
  },

  // 衝突嚴重程度格式化
  conflictSeverity: (severity) => {
    const severityMap = {
      'high': '高風險',
      'medium': '中等風險',
      'low': '低風險'
    };
    return severityMap[severity] || severity || '未知';
  },

  // 衝突狀態格式化
  conflictStatus: (status) => {
    const statusMap = {
      'active': '未解決',
      'resolved': '已解決'
    };
    return statusMap[status] || status || '未知';
  },

  // 檔案大小格式化
  fileSize: (bytes) => {
    if (!bytes || bytes === 0) return '0 B';
    
    const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    const size = (bytes / Math.pow(1024, i)).toFixed(2);
    
    return `${size} ${sizes[i]}`;
  },

  // 百分比格式化
  percentage: (value, decimals = 1) => {
    if (value === null || value === undefined) return '0%';
    return `${Number(value).toFixed(decimals)}%`;
  },

  // 數字格式化（加入千分位逗號）
  number: (value) => {
    if (value === null || value === undefined) return '0';
    return Number(value).toLocaleString('zh-TW');
  },

  // 截斷文字
  truncate: (text, maxLength = 50, suffix = '...') => {
    if (!text) return '';
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + suffix;
  },

  // 隱藏敏感資訊（如密碼）
  maskSensitive: (text, visibleChars = 3, maskChar = '*') => {
    if (!text) return '';
    if (text.length <= visibleChars) return maskChar.repeat(text.length);
    
    const visible = text.substring(0, visibleChars);
    const masked = maskChar.repeat(text.length - visibleChars);
    return visible + masked;
  }
};

// 狀態相關的 CSS 類別輔助函數
export const statusHelpers = {
  // 取得服務狀態的 badge 類別
  getServiceStatusBadge: (status) => {
    const badgeMap = {
      'running': 'badge-success',
      'stopped': 'badge-warning',
      'error': 'badge-error'
    };
    return badgeMap[status] || 'badge-ghost';
  },

  // 取得服務類型的 badge 類別
  getServiceTypeBadge: (serviceType) => {
    const badgeMap = {
      'Business': 'badge-primary',
      'Infrastructure': 'badge-secondary'
    };
    return badgeMap[serviceType] || 'badge-ghost';
  },

  // 取得衝突嚴重程度的 badge 類別
  getConflictSeverityBadge: (severity) => {
    const badgeMap = {
      'high': 'badge-error',
      'medium': 'badge-warning',
      'low': 'badge-info'
    };
    return badgeMap[severity] || 'badge-ghost';
  },

  // 取得衝突狀態的 badge 類別
  getConflictStatusBadge: (status) => {
    const badgeMap = {
      'active': 'badge-error',
      'resolved': 'badge-success'
    };
    return badgeMap[status] || 'badge-ghost';
  }
};

// 預設匯出常用的格式化函數
export const {
  date,
  datetime,
  relativeTime,
  deviceType,
  serviceStatus,
  executionType,
  serviceType,
  credentialType,
  conflictSeverity,
  conflictStatus,
  fileSize,
  percentage,
  number,
  truncate,
  maskSensitive
} = formatters;
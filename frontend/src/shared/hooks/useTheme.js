import { useState, useEffect, useCallback } from 'react';

const useTheme = () => {
  const [theme, setTheme] = useState('emerald');

  // 檢測系統偏好的主題
  const getSystemPreference = () => {
    if (typeof window !== 'undefined') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dim' : 'emerald';
    }
    return 'emerald';
  };

  // 從 localStorage 獲取保存的主題，如果沒有則使用系統偏好
  const getSavedTheme = useCallback(() => {
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('adminpanelx-theme');
      return savedTheme || getSystemPreference();
    }
    return 'emerald';
  }, []);

  // 應用主題到 document
  const applyTheme = useCallback((themeName) => {
    if (typeof window !== 'undefined') {
      document.documentElement.setAttribute('data-theme', themeName);
      localStorage.setItem('adminpanelx-theme', themeName);
    }
  }, []);

  // 初始化主題
  useEffect(() => {
    const initialTheme = getSavedTheme();
    setTheme(initialTheme);
    applyTheme(initialTheme);

    // 監聽系統主題變化
    if (typeof window !== 'undefined') {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      const handleChange = (e) => {
        // 只有在沒有手動設置主題時才跟隨系統變化
        const savedTheme = localStorage.getItem('adminpanelx-theme');
        if (!savedTheme) {
          const newTheme = e.matches ? 'dim' : 'emerald';
          setTheme(newTheme);
          applyTheme(newTheme);
        }
      };

      mediaQuery.addListener(handleChange);
      return () => mediaQuery.removeListener(handleChange);
    }
  }, [getSavedTheme, applyTheme]);

  // 切換主題
  const toggleTheme = () => {
    const newTheme = theme === 'emerald' ? 'dim' : 'emerald';
    setTheme(newTheme);
    applyTheme(newTheme);
  };

  // 設置特定主題
  const setSpecificTheme = (themeName) => {
    setTheme(themeName);
    applyTheme(themeName);
  };

  // 重置為系統偏好
  const resetToSystemPreference = () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('adminpanelx-theme');
      const systemTheme = getSystemPreference();
      setTheme(systemTheme);
      applyTheme(systemTheme);
    }
  };

  // 是否為暗色主題
  const isDark = theme === 'dim';

  // 獲取可用的主題列表
  const availableThemes = [
    { name: 'emerald', label: '翠綠主題', type: 'light' },
    { name: 'dim', label: '暗色主題', type: 'dark' }
  ];

  return {
    theme,
    isDark,
    toggleTheme,
    setSpecificTheme,
    resetToSystemPreference,
    availableThemes,
    actions: {
      toggleTheme,
      setSpecificTheme,
      resetToSystemPreference
    }
  };
};

export default useTheme;
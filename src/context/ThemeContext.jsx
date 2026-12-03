import { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem('allysafe_darkMode') === 'true'
  );
  const [fontSize, setFontSize] = useState(
    () => localStorage.getItem('allysafe_fontSize') || 'normal'
  );
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('allysafe_darkMode', String(darkMode));
  }, [darkMode]);

  useEffect(() => {
    const root = document.documentElement;
    if (fontSize === 'small') root.style.fontSize = '14px';
    if (fontSize === 'normal') root.style.fontSize = '16px';
    if (fontSize === 'large') root.style.fontSize = '18px';
    localStorage.setItem('allysafe_fontSize', fontSize);
  }, [fontSize]);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return (
    <ThemeContext.Provider value={{ darkMode, setDarkMode, fontSize, setFontSize, isOnline, setIsOnline }}>
      {children}
    </ThemeContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useTheme = () => useContext(ThemeContext);
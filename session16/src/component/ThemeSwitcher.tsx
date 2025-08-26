import React, { useState } from 'react';

const ThemeSwitcher = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleTheme = () => {
    setIsDarkMode(prev => !prev);
  };

  return (
    <div className={isDarkMode ? 'dark-theme' : 'light-theme'}>
      <h2>
        {isDarkMode ? ' Chế độ Tối đang bật' : ' Chế độ Sáng đang bật'}
      </h2>
      <button onClick={toggleTheme}>Chuyển theme</button>
    </div>
  );
};

export default ThemeSwitcher;
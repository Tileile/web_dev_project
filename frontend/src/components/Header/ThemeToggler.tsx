import React from 'react';
import { useTheme } from '../../context/ThemeContext';

const ThemeToggler: React.FC = () => {
    const { theme, toggleTheme } = useTheme();

    return (
        <button
            onClick={toggleTheme}
            className="ml-2 rounded-2xl bg-dark-green text-white dark:bg-hint-of-green dark:text-dark-green px-2 py-1 rounded-md"
        >
            {theme === 'light' ? 'Dark' : 'Light'} Mode
        </button>
    );
}

export default ThemeToggler;
import { useTheme } from './useTheme';

const ThemeToggle = ({ className = '' }) => {
    const { isDark, toggleTheme } = useTheme();
    const label = isDark ? 'Switch to light theme' : 'Switch to dark theme';

    return (
        <button
            type='button'
            aria-label={label}
            title={label}
            onClick={toggleTheme}
            className={`theme-toggle ${isDark ? 'theme-toggle--dark' : ''} ${className}`}
        >
            <span className='theme-toggle__track'>
                <span className='theme-toggle__thumb'>
                    <svg className='theme-toggle__icon theme-toggle__icon--sun' viewBox='0 0 24 24' aria-hidden='true'>
                        <path d='M12 4V2m0 20v-2m8-8h2M2 12h2m14.95-6.95 1.41-1.41M3.64 20.36l1.41-1.41m0-13.9L3.64 3.64m16.72 16.72-1.41-1.41' />
                        <circle cx='12' cy='12' r='4' />
                    </svg>
                    <svg className='theme-toggle__icon theme-toggle__icon--moon' viewBox='0 0 24 24' aria-hidden='true'>
                        <path d='M21 14.8A8.5 8.5 0 0 1 9.2 3 7 7 0 1 0 21 14.8Z' />
                    </svg>
                </span>
            </span>
        </button>
    );
};

export default ThemeToggle;

import lightModeIcon from '../assets/svg/sun.svg'
import ColorDropdown from './ColorDropdown'
import { useTheme } from '../context/ThemeContext'

const Header = () => {
  const { isDarkMode, toggleDarkMode } = useTheme();

  return (
    <header className="flex justify-between items-center px-5 md:px-20 py-2 md:py-6 bg-primary text-text-primary transition-colors border-b border-border-color">
      <div className="flex items-center">
        <h1 className="text-2xl md:text-xl font-bold tracking-tight">KIZITO</h1>
        <span className="rounded-full w-2 h-2 mt-2 ml-0.5 bg-accent"></span>
      </div>
      <div className="flex items-center gap-4 md:gap-8">
        <button
          onClick={toggleDarkMode}
          className='rounded-full w-10 h-10 bg-secondary flex items-center justify-center border border-border-color hover:opacity-80 transition-all'
        >
          <span className="text-xl">{isDarkMode ? '🌙' : '☀️'}</span>
        </button>
        <ColorDropdown />
      </div>
    </header>
  )
}

export default Header
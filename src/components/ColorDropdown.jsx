import { useState } from 'react'
import { useTheme } from '../context/ThemeContext'

const ColorDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { accentColor, setAccentColor, colors } = useTheme();
  console.log(colors);
  console.log(accentColor)

  return (
    <div className="relative inline-block text-left">
      {/* Dropdown Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex justify-between w-32 md:w-48 px-4 py-2 text-sm font-medium text-text-primary bg-primary border border-border-color rounded shadow-sm hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-accent transition-all"
        id="menu-button"
        aria-expanded="true"  
        aria-haspopup="true"
      >
        <div className="flex items-center gap-2 font-Gabarito">
          <span
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: colors.find(c => c.name === accentColor)?.hex }}
          ></span>
          {accentColor}
        </div>
        <svg
          className="w-5 h-5 ml-2 -mr-1 text-gray-400"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 011.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
            clipRule="evenodd"
          />
        </svg>
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div
          className="absolute right-0 z-20 w-48 mt-2 origin-top-right bg-primary border border-border-color divide-y font-Gabarito divide-border-color rounded shadow-lg focus:outline-none"
          role="menu"
          aria-orientation="vertical"
          aria-labelledby="menu-button"
        >
          <div className="py-1">
            {colors.map((color) => (
              <button
                key={color.name}
                className="flex items-center w-full px-4 py-2 text-sm text-text-primary hover:bg-secondary transition-colors font-Gabarito"
                role="menuitem"
                onClick={() => {
                  setAccentColor(color.name);
                  setIsOpen(false);
                }}
              >
                <span
                  className="w-2 h-2 mr-2 rounded-full"
                  style={{ backgroundColor: color.hex }}
                ></span>
                {color.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default ColorDropdown
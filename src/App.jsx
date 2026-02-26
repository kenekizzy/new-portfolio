import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import MainComponent from './components/MainComponent'
import { ThemeProvider } from './context/ThemeContext'

function App() {

  return (
    <ThemeProvider>
      <div className="min-h-screen transition-colors duration-300">
        <Header />
        <hr className="border-gray-200 dark:border-gray-800" />
        <Hero />
        <MainComponent />
      </div>
    </ThemeProvider>
  )
}

export default App

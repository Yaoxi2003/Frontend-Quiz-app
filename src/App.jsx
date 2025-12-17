import Home from './pages/Home'
import Quiz from './pages/Quiz'
import { useState, useEffect } from 'react' 
import { BrowserRouter, Routes, Route } from "react-router-dom";

export default function App() {

  const [dark, setDark] = useState(false)
  
  const [prompt, setPrompt] = useState({
    moonIcon: '/images/icon-moon-dark.svg',
    sunIcon: '/images/icon-sun-dark.svg',
    bgMobileImg: 'bg-[url(/images/pattern-background-mobile-light.svg)]',
    bgTabletImg: 'sm:bg-[url(/images/pattern-background-tablet-light.svg)]',
    bgDesktopImg: 'lg:bg-[url(/images/pattern-background-desktop-light.svg)]',
    whiteToGrey: 'bg-white',
    titleToWhite: 'text-titles',
    bodyToBlue: 'text-body',
    bgColor: 'bg-bg',
    alertColor: 'text-Red'
  })


  useEffect(() => {
    if (dark) {
      setPrompt({
        moonIcon: '/images/icon-moon-light.svg',
        sunIcon: '/images/icon-sun-light.svg',
        bgMobileImg: 'bg-[url(/images/pattern-background-mobile-dark.svg)]',
        bgTabletImg: 'sm:bg-[url(/images/pattern-background-tablet-dark.svg)]',
        bgDesktopImg: 'lg:bg-[url(/images/pattern-background-desktop-dark.svg)]',
        whiteToGrey: 'bg-[#3B4D66]',
        titleToWhite: 'text-white',
        bodyToBlue: 'text-Blue',
        bgColor: 'bg-titles',
        alertColor: 'text-white'
      })
    } else {
      setPrompt({
        moonIcon: '/images/icon-moon-dark.svg',
        sunIcon: '/images/icon-sun-dark.svg',
        bgMobileImg: 'bg-[url(/images/pattern-background-mobile-light.svg)]',
        bgTabletImg: 'sm:bg-[url(/images/pattern-background-tablet-light.svg)]',
        bgDesktopImg: 'lg:bg-[url(/images/pattern-background-desktop-light.svg)]',
        whiteToGrey: 'bg-white',
        titleToWhite: 'text-titles',
        bodyToBlue: 'text-body',
        bgColor: 'bg-bg',
        alertColor: 'text-Red'
      })
    }
  }, [dark]) 

  function switchMode() {
    setDark(prev => !prev)
  }

  const modeBtn = (
    <div className='flex items-center gap-4'>
      <img src={prompt.sunIcon} alt="sun" />
      <label className="toggle-switch">
        <input 
          type="checkbox" 
          id="toggleMode" 
          onChange={switchMode} 
          checked={dark} 
        />
        <span className="slider"></span>
      </label>
      <img src={prompt.moonIcon} alt="moon" />
    </div>
  )

  return (
    <BrowserRouter>
      <main className={`lg:bg-cover bg-no-repeat transition-all duration-300
                      ${prompt.bgMobileImg} ${prompt.bgTabletImg} 
                      ${prompt.bgDesktopImg} ${prompt.bgColor} min-h-screen`}>
        <Routes>
          <Route path='/' element={<Home modeBtn={modeBtn} prompt={prompt} />} />
          <Route path='/quiz/:subject' element={<Quiz modeBtn={modeBtn} prompt={prompt} />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}
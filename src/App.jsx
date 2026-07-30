import React, { useEffect, useRef, useState } from 'react'
import { Home } from './pages/Home'
import { Routes, Route, useLocation } from 'react-router-dom'
import './App.css'

const LOADER_TEXT = 'MUHAMMAD\nUSMAN'
const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*'

const App = () => {
  const location = useLocation()
  const cursorRef = useRef(null)
  const [isLoading, setIsLoading] = useState(true)
  const [displayText, setDisplayText] = useState('')

  useEffect(() => {
    if (typeof window !== 'undefined' && typeof window.initTheme === 'function') {
      window.initTheme()
    }
  }, [location.pathname])

  useEffect(() => {
    let intervalId
    let timeoutId
    let frame = 0
    const totalFrames = 70

    const scramble = () => {
      const progress = frame / totalFrames
      const nextText = Array.from(LOADER_TEXT).map((char, index) => {
        if (char === '\n') return '\n'
        return progress > index / LOADER_TEXT.length ? char : SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)]
      }).join('')

      setDisplayText(nextText)
      frame += 1

      if (frame >= totalFrames) {
        setDisplayText(LOADER_TEXT)
        timeoutId = window.setTimeout(() => setIsLoading(false), 400)
        return
      }

      intervalId = window.setTimeout(scramble, 65)
    }

    scramble()

    return () => {
      if (intervalId) window.clearTimeout(intervalId)
      if (timeoutId) window.clearTimeout(timeoutId)
    }
  }, [])

  useEffect(() => {
    const dot = cursorRef.current
    if (!dot || typeof window === 'undefined') return

    const isDesktop = window.matchMedia('(min-width: 1025px)').matches
    if (!isDesktop) {
      dot.style.display = 'none'
      return
    }

    const mousePos = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    let rafId = 0

    const updatePosition = () => {
      if (dot) {
        dot.style.transform = `translate3d(${mousePos.x}px, ${mousePos.y}px, 0)`
      }
      rafId = window.requestAnimationFrame(updatePosition)
    }

    const handleMouseMove = (event) => {
      mousePos.x = event.clientX
      mousePos.y = event.clientY
      if (dot) dot.style.opacity = '1'
    }

    window.addEventListener('mousemove', handleMouseMove)
    updatePosition()

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <>
      <div ref={cursorRef} className="custom-cursor-dot" />
      {isLoading && (
        <div className="loader-screen" aria-live="polite">
          <div className="loader-screen__content">
            <div className="loader-screen__text">{displayText}</div>
            <div className="loader-screen__bar">
              <span></span>
            </div>
          </div>
        </div>
      )}

      <div className={isLoading ? 'app-shell app-shell--hidden' : 'app-shell'}>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </div>
    </>
  )
}

export default App

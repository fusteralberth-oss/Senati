"use client"

import { useState, useCallback, useEffect } from "react"
import Slide01Cover from "./slides/Slide01Cover"
import Slide02Fundamentos from "./slides/Slide02Fundamentos"
import Slide03Concepto from "./slides/Slide03Concepto"
import Slide04Ramas from "./slides/Slide04Ramas"
import Slide05Caracteristicas from "./slides/Slide05Caracteristicas"
import Slide06Importancia from "./slides/Slide06Importancia"
import Slide07Conocimiento from "./slides/Slide07Conocimiento"
import Slide08PensamientoCritico from "./slides/Slide08PensamientoCritico"
import Slide09MetodoCientifico from "./slides/Slide09MetodoCientifico"
import Slide10TiposMetodo from "./slides/Slide10TiposMetodo"
import Slide11Etapas from "./slides/Slide11Etapas"
import Slide12Cierre from "./slides/Slide12Cierre"

const slides = [
  { component: Slide01Cover, title: "Portada" },
  { component: Slide02Fundamentos, title: "Fundamentos" },
  { component: Slide03Concepto, title: "Concepto" },
  { component: Slide04Ramas, title: "Ramas (4)" },
  { component: Slide05Caracteristicas, title: "Características (6)" },
  { component: Slide06Importancia, title: "Importancia (5)" },
  { component: Slide07Conocimiento, title: "Conocimiento" },
  { component: Slide08PensamientoCritico, title: "Pensamiento Crítico" },
  { component: Slide09MetodoCientifico, title: "Método Científico" },
  { component: Slide10TiposMetodo, title: "Tipos (8)" },
  { component: Slide11Etapas, title: "Etapas (7)" },
  { component: Slide12Cierre, title: "Cierre" },
]

export default function Presentation() {
  const [current, setCurrent] = useState(0)
  const [isNavVisible, setIsNavVisible] = useState(true)
  const [isThumbsOpen, setIsThumbsOpen] = useState(false)

  const prev = useCallback(() => setCurrent(c => Math.max(0, c - 1)), [])
  const next = useCallback(() => setCurrent(c => Math.min(slides.length - 1, c + 1)), [])

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown" || e.key === " ") { e.preventDefault(); next() }
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); prev() }
      if (e.key === "Escape") setIsThumbsOpen(false)
    }
    window.addEventListener("keydown", handleKey)
    return () => window.removeEventListener("keydown", handleKey)
  }, [next, prev])

  const CurrentSlide = slides[current].component

  return (
    <div className="w-full h-screen flex flex-col overflow-hidden"
      style={{ background: '#080f1f' }}
      onMouseMove={() => setIsNavVisible(true)}
      onMouseLeave={() => setIsNavVisible(false)}>
      
      {/* Top bar */}
      <div className="flex-shrink-0 flex items-center justify-between px-6 py-3 border-b"
        style={{ backgroundColor: '#080f1f', borderColor: 'rgba(26,47,94,0.8)' }}>
        
        {/* Title */}
        <div className="flex items-center gap-3">
          <div className="flex gap-1">
            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: '#c41e3a' }} />
            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: '#d4a017' }} />
            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: '#6ab04c' }} />
          </div>
          <span className="text-sm font-medium" style={{ color: '#8a9bb8', fontFamily: 'Playfair Display, serif' }}>
            La Ciencia y el Método Científico
          </span>
        </div>

        {/* Center: slide title */}
        <span className="text-sm font-semibold" style={{ color: '#d4a017', fontFamily: 'Playfair Display, serif' }}>
          {slides[current].title}
        </span>

        {/* Right controls */}
        <div className="flex items-center gap-3">
          {/* Thumbnails toggle */}
          <button
            onClick={() => setIsThumbsOpen(v => !v)}
            className="px-3 py-1.5 rounded text-xs flex items-center gap-2 transition-all"
            style={{
              backgroundColor: isThumbsOpen ? 'rgba(212,160,23,0.2)' : 'rgba(26,47,94,0.6)',
              color: '#d4a017',
              border: '1px solid rgba(212,160,23,0.3)',
              fontFamily: 'sans-serif'
            }}
            aria-label="Toggle slide thumbnails"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="7" height="5" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/>
              <rect x="3" y="13" width="7" height="5" rx="1"/><rect x="14" y="13" width="7" height="5" rx="1"/>
            </svg>
            Diapositivas
          </button>

          {/* Slide counter */}
          <span className="text-sm font-mono" style={{ color: '#8a9bb8', fontFamily: 'sans-serif' }}>
            <span style={{ color: '#f5f3ee' }}>{String(current + 1).padStart(2, '0')}</span>
            <span style={{ color: 'rgba(138,155,184,0.5)' }}> / {String(slides.length).padStart(2, '0')}</span>
          </span>
        </div>
      </div>

      {/* Main area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Thumbnails sidebar */}
        {isThumbsOpen && (
          <div className="w-56 flex-shrink-0 overflow-y-auto border-r py-3 px-2 flex flex-col gap-2"
            style={{ backgroundColor: '#080f1f', borderColor: 'rgba(26,47,94,0.8)' }}>
            {slides.map((slide, i) => (
              <button
                key={i}
                onClick={() => { setCurrent(i); setIsThumbsOpen(false) }}
                className="rounded-lg p-2 flex items-center gap-2 text-left transition-all"
                style={{
                  backgroundColor: i === current ? 'rgba(212,160,23,0.15)' : 'rgba(26,47,94,0.3)',
                  border: i === current ? '1px solid rgba(212,160,23,0.5)' : '1px solid rgba(26,47,94,0.5)',
                }}>
                <span className="text-xs font-bold flex-shrink-0 w-5 text-center" style={{ color: '#d4a017', fontFamily: 'sans-serif' }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="text-xs truncate" style={{ color: i === current ? '#f5f3ee' : '#8a9bb8', fontFamily: 'sans-serif' }}>
                  {slide.title}
                </span>
              </button>
            ))}
          </div>
        )}

        {/* Slide frame */}
        <div className="flex-1 flex items-center justify-center p-4" style={{ backgroundColor: '#080f1f' }}>
          <div className="relative w-full h-full max-w-[177.8vh] rounded-2xl overflow-hidden shadow-2xl"
            style={{ aspectRatio: '16/9', maxHeight: '100%', boxShadow: '0 0 60px rgba(196,30,58,0.15), 0 0 120px rgba(0,0,0,0.8)' }}>
            <CurrentSlide />
          </div>
        </div>
      </div>

      {/* Bottom navigation */}
      <div className="flex-shrink-0 flex items-center justify-between px-8 py-3 border-t"
        style={{ backgroundColor: '#080f1f', borderColor: 'rgba(26,47,94,0.8)' }}>
        
        {/* Progress bar */}
        <div className="flex-1 flex items-center gap-4 mr-6">
          <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: 'rgba(26,47,94,0.8)' }}>
            <div className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${((current + 1) / slides.length) * 100}%`,
                background: 'linear-gradient(90deg, #c41e3a, #d4a017)'
              }}
            />
          </div>
          <span className="text-xs whitespace-nowrap" style={{ color: '#8a9bb8', fontFamily: 'sans-serif' }}>
            {Math.round(((current + 1) / slides.length) * 100)}%
          </span>
        </div>

        {/* Navigation buttons */}
        <div className="flex items-center gap-3">
          <button
            onClick={prev}
            disabled={current === 0}
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all disabled:opacity-30"
            style={{
              backgroundColor: 'rgba(26,47,94,0.8)',
              color: '#f5f3ee',
              border: '1px solid rgba(138,155,184,0.2)',
              fontFamily: 'sans-serif'
            }}
            aria-label="Diapositiva anterior">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="15,18 9,12 15,6" />
            </svg>
            Anterior
          </button>

          {/* Dot navigation */}
          <div className="flex items-center gap-1.5">
            {slides.map((_, i) => (
              <button key={i} onClick={() => setCurrent(i)}
                className="rounded-full transition-all duration-300"
                style={{
                  width: i === current ? '20px' : '6px',
                  height: '6px',
                  backgroundColor: i === current ? '#d4a017' : i < current ? 'rgba(196,30,58,0.5)' : 'rgba(138,155,184,0.3)'
                }}
                aria-label={`Ir a diapositiva ${i + 1}`}
              />
            ))}
          </div>

          <button
            onClick={next}
            disabled={current === slides.length - 1}
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all disabled:opacity-30"
            style={{
              background: current < slides.length - 1 ? 'linear-gradient(135deg, #c41e3a, #d4a017)' : 'rgba(26,47,94,0.8)',
              color: '#f5f3ee',
              border: 'none',
              fontFamily: 'sans-serif'
            }}
            aria-label="Siguiente diapositiva">
            Siguiente
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="9,18 15,12 9,6" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}

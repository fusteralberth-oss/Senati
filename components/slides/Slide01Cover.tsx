"use client"

export default function Slide01Cover() {
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #0d1b3e 0%, #1a2f5e 50%, #0d1b3e 100%)' }}>
      
      {/* Decorative grid lines */}
      <div className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(rgba(212,160,23,0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(212,160,23,0.3) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px'
        }}
      />

      {/* Top accent bar */}
      <div className="absolute top-0 left-0 right-0 h-2" style={{ background: 'linear-gradient(90deg, #c41e3a, #d4a017, #c41e3a)' }} />

      {/* Decorative circles */}
      <div className="absolute top-16 left-16 w-48 h-48 rounded-full opacity-10 border-2"
        style={{ borderColor: '#d4a017' }} />
      <div className="absolute bottom-20 right-16 w-72 h-72 rounded-full opacity-8 border"
        style={{ borderColor: '#c41e3a' }} />
      <div className="absolute top-1/2 left-8 w-24 h-24 rounded-full opacity-15"
        style={{ background: 'radial-gradient(circle, #c41e3a22, transparent)' }} />

      {/* Main content */}
      <div className="relative z-10 text-center px-16 max-w-5xl">
        {/* Overline */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="h-px w-20" style={{ backgroundColor: '#d4a017' }} />
          <span className="text-xs tracking-[0.3em] uppercase" style={{ color: '#d4a017', fontFamily: 'sans-serif' }}>
            Fundamentos del Conocimiento
          </span>
          <div className="h-px w-20" style={{ backgroundColor: '#d4a017' }} />
        </div>

        {/* Main title */}
        <h1 className="text-7xl font-bold leading-tight mb-4 text-balance"
          style={{ color: '#f5f3ee', fontFamily: 'Playfair Display, serif', letterSpacing: '-0.02em' }}>
          La{' '}
          <span style={{ color: '#d4a017' }}>Ciencia</span>
        </h1>
        <h2 className="text-3xl font-light mb-10" style={{ color: '#8a9bb8', fontFamily: 'sans-serif', letterSpacing: '0.05em' }}>
          y el Método Científico
        </h2>

        {/* Divider */}
        <div className="flex items-center justify-center gap-3 mb-10">
          <div className="h-px flex-1 max-w-32" style={{ backgroundColor: '#c41e3a' }} />
          <div className="w-3 h-3 rotate-45" style={{ backgroundColor: '#c41e3a' }} />
          <div className="h-px flex-1 max-w-32" style={{ backgroundColor: '#c41e3a' }} />
        </div>

        {/* Topics preview */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {['Fundamentos', 'Pensamiento Crítico', 'Ramas', 'Características', 'Importancia', 'Conocimiento'].map((topic) => (
            <span key={topic} className="px-4 py-1.5 text-sm rounded-full border"
              style={{
                borderColor: 'rgba(212,160,23,0.4)',
                color: '#d4a017',
                backgroundColor: 'rgba(212,160,23,0.08)',
                fontFamily: 'sans-serif',
                letterSpacing: '0.05em'
              }}>
              {topic}
            </span>
          ))}
        </div>
      </div>

      {/* Slide number */}
      <div className="absolute bottom-6 right-10 text-sm" style={{ color: '#8a9bb8', fontFamily: 'sans-serif' }}>
        01 / 12
      </div>
      {/* Bottom accent bar */}
      <div className="absolute bottom-0 left-0 right-0 h-1" style={{ background: 'linear-gradient(90deg, #d4a017, #c41e3a, #d4a017)' }} />
    </div>
  )
}

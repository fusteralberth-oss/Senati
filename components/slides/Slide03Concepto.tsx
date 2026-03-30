"use client"

export default function Slide03Concepto() {
  return (
    <div className="relative w-full h-full flex overflow-hidden"
      style={{ background: '#0d1b3e' }}>

      <div className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `linear-gradient(rgba(212,160,23,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(212,160,23,0.4) 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      />
      <div className="absolute top-0 left-0 right-0 h-1.5" style={{ background: 'linear-gradient(90deg, #d4a017, #c41e3a)' }} />

      {/* Left panel */}
      <div className="relative z-10 flex flex-col justify-center px-14 py-12 w-1/2">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-1" style={{ backgroundColor: '#d4a017' }} />
          <span className="text-xs tracking-widest uppercase" style={{ color: '#d4a017', fontFamily: 'sans-serif' }}>Concepto Central</span>
        </div>
        <h2 className="text-5xl font-bold mb-6" style={{ color: '#f5f3ee', fontFamily: 'Playfair Display, serif' }}>
          ¿Qué es la<br />
          <span style={{ color: '#d4a017' }}>Ciencia?</span>
        </h2>
        
        {/* Main definition */}
        <div className="mb-6 p-5 rounded-xl border-l-4"
          style={{ backgroundColor: 'rgba(26,47,94,0.7)', borderColor: '#c41e3a' }}>
          <p className="text-base leading-relaxed" style={{ color: '#f5f3ee', fontFamily: 'sans-serif' }}>
            Es una <strong style={{ color: '#d4a017' }}>actividad humana racional</strong> cuyo objetivo es comprender 
            la estructura y el funcionamiento de la realidad mediante el uso del método científico.
          </p>
        </div>

        <div className="p-5 rounded-xl border-l-4"
          style={{ backgroundColor: 'rgba(26,47,94,0.7)', borderColor: '#d4a017' }}>
          <p className="text-sm leading-relaxed" style={{ color: '#8a9bb8', fontFamily: 'sans-serif' }}>
            <strong style={{ color: '#f5f3ee' }}>Mario Bunge (1983)</strong> define la ciencia como un conjunto 
            de conocimientos racionales, sistemáticos, exactos, verificables y falibles sobre el universo.
          </p>
        </div>
      </div>

      {/* Right panel - visual */}
      <div className="relative z-10 w-1/2 flex flex-col justify-center items-center px-10 py-12 gap-5">
        {/* Central word */}
        <div className="relative">
          <div className="w-52 h-52 rounded-full flex items-center justify-center border-4"
            style={{ borderColor: '#c41e3a', backgroundColor: 'rgba(196,30,58,0.1)' }}>
            <div className="text-center">
              <div className="text-4xl font-bold" style={{ color: '#d4a017', fontFamily: 'Playfair Display, serif' }}>CIENCIA</div>
              <div className="text-sm mt-1" style={{ color: '#8a9bb8', fontFamily: 'sans-serif' }}>(concepto)</div>
            </div>
          </div>
          {/* Orbiting elements */}
          {['Sistemática', 'Verificable', 'Racional', 'Objetiva'].map((word, i) => {
            const positions = [
              { top: '-12%', left: '50%', transform: 'translateX(-50%)' },
              { top: '50%', right: '-30%', transform: 'translateY(-50%)' },
              { bottom: '-12%', left: '50%', transform: 'translateX(-50%)' },
              { top: '50%', left: '-30%', transform: 'translateY(-50%)' },
            ]
            return (
              <div key={i} className="absolute px-3 py-1.5 rounded-full text-xs font-semibold"
                style={{
                  ...positions[i],
                  backgroundColor: 'rgba(26,47,94,0.9)',
                  color: '#f5f3ee',
                  border: '1px solid rgba(212,160,23,0.4)',
                  fontFamily: 'sans-serif',
                  whiteSpace: 'nowrap'
                }}>
                {word}
              </div>
            )
          })}
        </div>

        {/* Etymology */}
        <div className="mt-4 p-4 rounded-xl text-center"
          style={{ backgroundColor: 'rgba(26,47,94,0.5)', border: '1px solid rgba(212,160,23,0.2)' }}>
          <p className="text-xs" style={{ color: '#8a9bb8', fontFamily: 'sans-serif' }}>
            Del latín <em style={{ color: '#d4a017' }}>scientia</em> = conocimiento
          </p>
        </div>
      </div>

      <div className="absolute bottom-6 right-10 text-sm" style={{ color: '#8a9bb8', fontFamily: 'sans-serif' }}>03 / 12</div>
      <div className="absolute bottom-0 left-0 right-0 h-1" style={{ background: 'linear-gradient(90deg, #c41e3a, #d4a017)' }} />
    </div>
  )
}

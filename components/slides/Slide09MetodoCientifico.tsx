"use client"

export default function Slide09MetodoCientifico() {
  const caracteristicas = [
    { n: "01", t: "Empírico", d: "Basado en la observación y la experiencia." },
    { n: "02", t: "Sistemático", d: "Sigue pasos organizados y planificados." },
    { n: "03", t: "Objetivo", d: "Libre de sesgos personales o emocionales." },
    { n: "04", t: "Reproducible", d: "Los resultados pueden verificarse nuevamente." },
    { n: "05", t: "Falible", d: "Abierto a revisión y corrección constante." },
    { n: "06", t: "Comunicable", d: "Los hallazgos se comparten con la comunidad." },
  ]

  return (
    <div className="relative w-full h-full flex flex-col overflow-hidden"
      style={{ background: '#0d1b3e' }}>

      <div className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `linear-gradient(rgba(212,160,23,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(212,160,23,0.4) 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      />
      <div className="absolute top-0 left-0 right-0 h-1.5" style={{ background: 'linear-gradient(90deg, #c41e3a, #d4a017, #c41e3a)' }} />

      <div className="relative z-10 flex flex-col h-full px-14 py-10">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-1" style={{ backgroundColor: '#c41e3a' }} />
            <span className="text-xs tracking-widest uppercase" style={{ color: '#d4a017', fontFamily: 'sans-serif' }}>Procedimiento</span>
          </div>
          <h2 className="text-5xl font-bold" style={{ color: '#f5f3ee', fontFamily: 'Playfair Display, serif' }}>
            Método Científico
          </h2>
          <p className="mt-2 text-sm" style={{ color: '#8a9bb8', fontFamily: 'sans-serif' }}>
            Conjunto de procedimientos racionales usados para producir conocimiento científico válido
          </p>
        </div>

        <div className="flex gap-6 flex-1">
          {/* Characteristics */}
          <div className="flex-1">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2"
              style={{ color: '#f5f3ee', fontFamily: 'Playfair Display, serif' }}>
              <span className="px-3 py-1 rounded-full text-sm"
                style={{ backgroundColor: 'rgba(196,30,58,0.2)', color: '#c41e3a', fontFamily: 'sans-serif', border: '1px solid #c41e3a50' }}>
                6
              </span>
              Características
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {caracteristicas.map((c, i) => (
                <div key={i} className="p-3 rounded-lg flex items-start gap-3"
                  style={{ backgroundColor: 'rgba(26,47,94,0.55)', border: '1px solid rgba(212,160,23,0.12)' }}>
                  <span className="text-xs font-bold flex-shrink-0 mt-0.5" style={{ color: '#d4a017', fontFamily: 'sans-serif' }}>{c.n}</span>
                  <div>
                    <div className="text-sm font-semibold" style={{ color: '#f5f3ee', fontFamily: 'sans-serif' }}>{c.t}</div>
                    <div className="text-xs" style={{ color: '#8a9bb8', fontFamily: 'sans-serif' }}>{c.d}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Divider */}
          <div className="w-px my-4" style={{ backgroundColor: 'rgba(212,160,23,0.2)' }} />

          {/* Definition + History */}
          <div className="w-2/5 flex flex-col gap-4">
            <div className="p-5 rounded-xl"
              style={{ backgroundColor: 'rgba(196,30,58,0.1)', border: '1px solid rgba(196,30,58,0.3)', borderLeft: '4px solid #c41e3a' }}>
              <h3 className="text-base font-bold mb-2" style={{ color: '#c41e3a', fontFamily: 'Playfair Display, serif' }}>Definición</h3>
              <p className="text-sm leading-relaxed" style={{ color: '#c8d4e8', fontFamily: 'sans-serif' }}>
                Es un proceso <strong style={{ color: '#d4a017' }}>sistemático e iterativo</strong> para investigar fenómenos, 
                adquirir nuevos conocimientos o corregir e integrar conocimientos anteriores.
              </p>
            </div>

            <div className="p-5 rounded-xl"
              style={{ backgroundColor: 'rgba(212,160,23,0.08)', border: '1px solid rgba(212,160,23,0.25)', borderLeft: '4px solid #d4a017' }}>
              <h3 className="text-base font-bold mb-2" style={{ color: '#d4a017', fontFamily: 'Playfair Display, serif' }}>Origen Histórico</h3>
              <p className="text-sm leading-relaxed" style={{ color: '#8a9bb8', fontFamily: 'sans-serif' }}>
                Formalizado por <strong style={{ color: '#f5f3ee' }}>Francis Bacon</strong> (siglo XVII) y 
                perfeccionado por <strong style={{ color: '#f5f3ee' }}>Galileo Galilei</strong>, sentando las bases 
                de la ciencia moderna occidental.
              </p>
            </div>

            <div className="p-4 rounded-xl"
              style={{ backgroundColor: 'rgba(26,47,94,0.6)', border: '1px solid rgba(138,155,184,0.2)' }}>
              <p className="text-xs italic leading-relaxed" style={{ color: '#8a9bb8', fontFamily: 'sans-serif' }}>
                <strong style={{ color: '#f5f3ee' }}>"La ciencia no es un conjunto de conocimientos inmutables, 
                sino un proceso continuo de descubrimiento."</strong>
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 right-10 text-sm" style={{ color: '#8a9bb8', fontFamily: 'sans-serif' }}>09 / 12</div>
      <div className="absolute bottom-0 left-0 right-0 h-1" style={{ background: 'linear-gradient(90deg, #d4a017, #c41e3a)' }} />
    </div>
  )
}

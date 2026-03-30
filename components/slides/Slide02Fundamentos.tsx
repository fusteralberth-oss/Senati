"use client"

export default function Slide02Fundamentos() {
  const fundamentos = [
    {
      icon: "🔬",
      title: "Observación",
      desc: "Base empírica del conocimiento científico. Todo parte de la percepción sistemática de la realidad."
    },
    {
      icon: "📐",
      title: "Sistematización",
      desc: "Organización ordenada y coherente del conocimiento a través de principios y categorías."
    },
    {
      icon: "🔍",
      title: "Verificabilidad",
      desc: "El conocimiento científico puede ser comprobado, refutado y replicado por cualquier investigador."
    },
    {
      icon: "💡",
      title: "Racionalidad",
      desc: "Uso de la razón y la lógica como herramientas fundamentales para explicar los fenómenos."
    },
  ]

  return (
    <div className="relative w-full h-full flex flex-col overflow-hidden"
      style={{ background: '#0d1b3e' }}>
      
      <div className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `linear-gradient(rgba(212,160,23,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(212,160,23,0.5) 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      />
      <div className="absolute top-0 left-0 right-0 h-1.5" style={{ background: 'linear-gradient(90deg, #c41e3a, #d4a017)' }} />

      {/* Large decorative circle */}
      <div className="absolute -right-20 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full opacity-5"
        style={{ background: 'radial-gradient(circle, #d4a017, transparent)' }} />

      <div className="relative z-10 flex flex-col h-full px-16 py-12">
        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-1" style={{ backgroundColor: '#c41e3a' }} />
            <span className="text-xs tracking-widest uppercase" style={{ color: '#d4a017', fontFamily: 'sans-serif' }}>Punto de Partida</span>
          </div>
          <h2 className="text-5xl font-bold" style={{ color: '#f5f3ee', fontFamily: 'Playfair Display, serif' }}>
            Fundamentos de la Ciencia
          </h2>
        </div>

        {/* Definition banner */}
        <div className="p-5 mb-8 rounded-lg border-l-4"
          style={{ backgroundColor: 'rgba(196,30,58,0.12)', borderColor: '#c41e3a' }}>
          <p className="text-lg leading-relaxed" style={{ color: '#f5f3ee', fontFamily: 'sans-serif' }}>
            La <strong style={{ color: '#d4a017' }}>ciencia</strong> es un conjunto de conocimientos organizados y verificables sobre la realidad, 
            obtenidos a través de la observación, experimentación y razonamiento sistemático.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-2 gap-5 flex-1">
          {fundamentos.map((f, i) => (
            <div key={i} className="flex gap-4 p-5 rounded-xl border transition-all"
              style={{ backgroundColor: 'rgba(26,47,94,0.6)', borderColor: 'rgba(212,160,23,0.2)' }}>
              <div className="text-3xl flex-shrink-0 mt-1" aria-hidden="true">
                <div className="w-12 h-12 rounded-full flex items-center justify-center text-lg"
                  style={{ backgroundColor: 'rgba(196,30,58,0.2)', color: '#d4a017', fontFamily: 'sans-serif', fontSize: '22px' }}>
                  {i + 1}
                </div>
              </div>
              <div>
                <h3 className="text-lg font-bold mb-1" style={{ color: '#d4a017', fontFamily: 'Playfair Display, serif' }}>{f.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: '#8a9bb8', fontFamily: 'sans-serif' }}>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-6 right-10 text-sm" style={{ color: '#8a9bb8', fontFamily: 'sans-serif' }}>02 / 12</div>
      <div className="absolute bottom-0 left-0 right-0 h-1" style={{ background: 'linear-gradient(90deg, #d4a017, #c41e3a)' }} />
    </div>
  )
}

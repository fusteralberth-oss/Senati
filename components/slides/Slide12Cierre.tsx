"use client"

export default function Slide12Cierre() {
  const resumen = [
    { label: "Fundamentos", color: "#d4a017", slide: "02" },
    { label: "Concepto", color: "#d4a017", slide: "03" },
    { label: "Ramas (4)", color: "#c41e3a", slide: "04" },
    { label: "Características (6)", color: "#4a90d9", slide: "05" },
    { label: "Importancia (5)", color: "#6ab04c", slide: "06" },
    { label: "Conocimiento", color: "#e67e22", slide: "07" },
    { label: "Pensamiento Crítico", color: "#9b59b6", slide: "08" },
    { label: "Método Científico", color: "#c41e3a", slide: "09" },
    { label: "Tipos (8)", color: "#1abc9c", slide: "10" },
    { label: "Etapas (7)", color: "#d4a017", slide: "11" },
  ]

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #0d1b3e 0%, #1a2f5e 60%, #0d1b3e 100%)' }}>

      <div className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `linear-gradient(rgba(212,160,23,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(212,160,23,0.5) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}
      />
      <div className="absolute top-0 left-0 right-0 h-2" style={{ background: 'linear-gradient(90deg, #c41e3a, #d4a017, #c41e3a)' }} />

      {/* Decorative elements */}
      <div className="absolute top-20 left-20 w-40 h-40 rounded-full opacity-10 border-2" style={{ borderColor: '#d4a017' }} />
      <div className="absolute bottom-24 right-20 w-56 h-56 rounded-full opacity-8 border" style={{ borderColor: '#c41e3a' }} />

      <div className="relative z-10 text-center px-16 max-w-5xl w-full">
        {/* Header */}
        <div className="flex items-center justify-center gap-4 mb-6">
          <div className="h-px w-20" style={{ backgroundColor: '#d4a017' }} />
          <span className="text-xs tracking-[0.3em] uppercase" style={{ color: '#d4a017', fontFamily: 'sans-serif' }}>
            Síntesis Final
          </span>
          <div className="h-px w-20" style={{ backgroundColor: '#d4a017' }} />
        </div>

        <h2 className="text-5xl font-bold mb-2" style={{ color: '#f5f3ee', fontFamily: 'Playfair Display, serif' }}>
          Mapa Conceptual
        </h2>
        <h3 className="text-2xl font-light mb-8" style={{ color: '#d4a017', fontFamily: 'Playfair Display, serif' }}>
          Resumen de la Presentación
        </h3>

        {/* Mind map visual summary */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {resumen.map((item, i) => (
            <div key={i} className="flex items-center gap-2 px-4 py-2 rounded-full"
              style={{
                backgroundColor: `${item.color}15`,
                border: `1px solid ${item.color}50`,
              }}>
              <span className="text-xs font-bold" style={{ color: item.color, fontFamily: 'sans-serif' }}>{item.slide}</span>
              <span className="w-px h-4" style={{ backgroundColor: `${item.color}40` }} />
              <span className="text-sm font-semibold" style={{ color: '#f5f3ee', fontFamily: 'sans-serif' }}>{item.label}</span>
            </div>
          ))}
        </div>

        {/* Key quote */}
        <div className="max-w-3xl mx-auto p-6 rounded-2xl mb-8"
          style={{ backgroundColor: 'rgba(196,30,58,0.12)', border: '1px solid rgba(196,30,58,0.3)' }}>
          <p className="text-lg leading-relaxed italic" style={{ color: '#f5f3ee', fontFamily: 'Playfair Display, serif' }}>
            &ldquo;La ciencia no es otra cosa que la <strong style={{ color: '#d4a017' }}>percepción refinada</strong>, 
            la <strong style={{ color: '#d4a017' }}>interpretación correcta</strong>, el <strong style={{ color: '#d4a017' }}>razonamiento 
            puro</strong> y el <strong style={{ color: '#d4a017' }}>juicio matemático</strong>.&rdquo;
          </p>
          <p className="mt-3 text-sm" style={{ color: '#8a9bb8', fontFamily: 'sans-serif' }}>— Thomas Huxley</p>
        </div>

        {/* Final divider */}
        <div className="flex items-center justify-center gap-3">
          <div className="h-px w-24" style={{ backgroundColor: '#c41e3a' }} />
          <div className="w-2 h-2 rotate-45" style={{ backgroundColor: '#d4a017' }} />
          <div className="h-px w-24" style={{ backgroundColor: '#d4a017' }} />
        </div>
      </div>

      <div className="absolute bottom-6 right-10 text-sm" style={{ color: '#8a9bb8', fontFamily: 'sans-serif' }}>12 / 12</div>
      <div className="absolute bottom-0 left-0 right-0 h-1" style={{ background: 'linear-gradient(90deg, #d4a017, #c41e3a, #d4a017)' }} />
    </div>
  )
}

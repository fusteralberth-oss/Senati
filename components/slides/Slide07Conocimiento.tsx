"use client"

export default function Slide07Conocimiento() {
  const tipos = [
    {
      tipo: "Empírico",
      subtitle: "Experiencia Directa",
      color: "#6ab04c",
      borderColor: "#6ab04c",
      icon: "◎",
      desc: "Se obtiene a través de la experiencia sensorial directa y la observación cotidiana. No requiere formación especializada.",
      caracteristicas: ["Basado en los sentidos", "Intuitivo y espontáneo", "No sistemático", "Experiencia acumulada"],
      ejemplo: "Saber que el fuego quema por haberlo tocado."
    },
    {
      tipo: "Técnico",
      subtitle: "Habilidades y Práctica",
      color: "#4a90d9",
      borderColor: "#4a90d9",
      icon: "◈",
      desc: "Se adquiere mediante el estudio sistemático y la práctica en un oficio o disciplina específica, con habilidades aplicadas.",
      caracteristicas: ["Basado en habilidades", "Aprendizaje estructurado", "Aplicación práctica", "Resultado de estudios"],
      ejemplo: "Un carpintero que conoce la técnica de ensamblado de madera."
    },
    {
      tipo: "Científico",
      subtitle: "Metodología Sistemática",
      color: "#c41e3a",
      borderColor: "#c41e3a",
      icon: "◉",
      desc: "Se obtiene mediante el método científico: sistemático, verificable, objetivo y basado en evidencia comprobable.",
      caracteristicas: ["Sistemático y metódico", "Verificable y reproducible", "Basado en evidencia", "Objetivo y crítico"],
      ejemplo: "Descubrimiento de la penicilina mediante experimentación controlada."
    },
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
      <div className="absolute top-0 left-0 right-0 h-1.5" style={{ background: 'linear-gradient(90deg, #d4a017, #c41e3a)' }} />

      {/* Evolution arrow */}
      <div className="absolute top-1/2 left-0 right-0 flex items-center justify-center pointer-events-none"
        style={{ marginTop: '40px' }}>
        <div className="w-3/4 flex items-center gap-0 opacity-10">
          <div className="h-1 flex-1" style={{ backgroundColor: '#d4a017' }} />
          <div className="w-0 h-0" style={{ borderTop: '8px solid transparent', borderBottom: '8px solid transparent', borderLeft: '12px solid #d4a017' }} />
        </div>
      </div>

      <div className="relative z-10 flex flex-col h-full px-14 py-10">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-1" style={{ backgroundColor: '#d4a017' }} />
            <span className="text-xs tracking-widest uppercase" style={{ color: '#d4a017', fontFamily: 'sans-serif' }}>Tipos de Saber</span>
          </div>
          <h2 className="text-5xl font-bold" style={{ color: '#f5f3ee', fontFamily: 'Playfair Display, serif' }}>
            El Conocimiento
          </h2>
          <p className="mt-2 text-sm" style={{ color: '#8a9bb8', fontFamily: 'sans-serif' }}>
            Evolución del conocimiento: de lo cotidiano a lo científico
          </p>
        </div>

        <div className="grid grid-cols-3 gap-5 flex-1 relative">
          {/* Progress arrow between cards */}
          {tipos.map((tipo, i) => (
            <div key={i} className="relative rounded-xl p-5 flex flex-col gap-3"
              style={{
                backgroundColor: 'rgba(26,47,94,0.6)',
                border: `1px solid ${tipo.color}25`,
                borderTop: `4px solid ${tipo.color}`
              }}>
              {/* Header */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold"
                  style={{ backgroundColor: `${tipo.color}20`, color: tipo.color, fontFamily: 'sans-serif' }}>
                  {tipo.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold" style={{ color: tipo.color, fontFamily: 'Playfair Display, serif' }}>{tipo.tipo}</h3>
                  <p className="text-xs" style={{ color: '#8a9bb8', fontFamily: 'sans-serif' }}>{tipo.subtitle}</p>
                </div>
              </div>
              
              <p className="text-sm leading-relaxed" style={{ color: '#c8d4e8', fontFamily: 'sans-serif' }}>{tipo.desc}</p>
              
              <ul className="space-y-1">
                {tipo.caracteristicas.map((c, j) => (
                  <li key={j} className="text-xs flex items-start gap-2" style={{ color: '#8a9bb8', fontFamily: 'sans-serif' }}>
                    <span style={{ color: tipo.color }}>▸</span> {c}
                  </li>
                ))}
              </ul>
              
              <div className="mt-auto p-3 rounded-lg"
                style={{ backgroundColor: `${tipo.color}10`, border: `1px solid ${tipo.color}25` }}>
                <p className="text-xs italic" style={{ color: '#f5f3ee', fontFamily: 'sans-serif' }}>
                  <strong style={{ color: tipo.color }}>Ej:</strong> {tipo.ejemplo}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-6 right-10 text-sm" style={{ color: '#8a9bb8', fontFamily: 'sans-serif' }}>07 / 12</div>
      <div className="absolute bottom-0 left-0 right-0 h-1" style={{ background: 'linear-gradient(90deg, #c41e3a, #d4a017)' }} />
    </div>
  )
}

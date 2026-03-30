"use client"

export default function Slide06Importancia() {
  const importancia = [
    {
      title: "Innovación Tecnológica",
      icon: "⚡",
      color: "#d4a017",
      desc: "El avance científico impulsa la creación de nuevas tecnologías que transforman la vida cotidiana y los procesos industriales.",
      ejemplos: ["Inteligencia Artificial", "Biotecnología", "Nanotecnología"]
    },
    {
      title: "Desarrollo Tecnológico",
      icon: "⚙",
      color: "#4a90d9",
      desc: "Permite el perfeccionamiento continuo de herramientas, instrumentos y procesos que mejoran la calidad de vida humana.",
      ejemplos: ["Medicina avanzada", "Energías limpias", "Comunicaciones"]
    },
    {
      title: "Calidad de Vida",
      icon: "◈",
      color: "#6ab04c",
      desc: "Los descubrimientos científicos han erradicado enfermedades, aumentado la esperanza de vida y mejorado el bienestar.",
      ejemplos: ["Vacunas", "Cirugía moderna", "Saneamiento"]
    },
    {
      title: "Comprensión del Universo",
      icon: "◉",
      color: "#c41e3a",
      desc: "La ciencia responde preguntas fundamentales sobre el origen, estructura y funcionamiento del cosmos y la vida.",
      ejemplos: ["Cosmología", "Genética", "Física cuántica"]
    },
    {
      title: "Toma de Decisiones",
      icon: "▸",
      color: "#e67e22",
      desc: "Provee evidencia objetiva para que gobiernos, empresas y personas tomen decisiones informadas y responsables.",
      ejemplos: ["Políticas públicas", "Gestión ambiental", "Salud pública"]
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
      <div className="absolute top-0 left-0 right-0 h-1.5" style={{ background: 'linear-gradient(90deg, #c41e3a, #d4a017, #c41e3a)' }} />

      <div className="relative z-10 flex flex-col h-full px-14 py-10">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-1" style={{ backgroundColor: '#c41e3a' }} />
            <span className="text-xs tracking-widest uppercase" style={{ color: '#d4a017', fontFamily: 'sans-serif' }}>¿Por qué importa?</span>
          </div>
          <div className="flex items-center gap-4">
            <h2 className="text-5xl font-bold" style={{ color: '#f5f3ee', fontFamily: 'Playfair Display, serif' }}>
              Importancia de la Ciencia
            </h2>
            <div className="px-4 py-1 rounded-full text-lg font-bold"
              style={{ backgroundColor: 'rgba(196,30,58,0.2)', color: '#c41e3a', fontFamily: 'sans-serif', border: '1px solid #c41e3a60' }}>
              5
            </div>
          </div>
        </div>

        <div className="flex gap-5 flex-1">
          {/* Main highlight - Innovación */}
          <div className="flex flex-col gap-4 w-1/3">
            {importancia.slice(0, 2).map((item, i) => (
              <div key={i} className="flex-1 rounded-xl p-5"
                style={{ backgroundColor: 'rgba(26,47,94,0.7)', border: `1px solid ${item.color}30`, borderLeft: `4px solid ${item.color}` }}>
                <div className="text-2xl mb-2 font-bold" style={{ color: item.color, fontFamily: 'sans-serif' }}>{item.icon}</div>
                <h3 className="text-base font-bold mb-2" style={{ color: item.color, fontFamily: 'Playfair Display, serif' }}>{item.title}</h3>
                <p className="text-xs leading-relaxed mb-3" style={{ color: '#8a9bb8', fontFamily: 'sans-serif' }}>{item.desc}</p>
                <div className="flex flex-wrap gap-1">
                  {item.ejemplos.map((ej, j) => (
                    <span key={j} className="px-2 py-0.5 rounded text-xs"
                      style={{ backgroundColor: `${item.color}15`, color: '#f5f3ee', fontFamily: 'sans-serif' }}>
                      {ej}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-4 flex-1">
            {importancia.slice(2).map((item, i) => (
              <div key={i} className="flex-1 rounded-xl p-4 flex gap-4"
                style={{ backgroundColor: 'rgba(26,47,94,0.5)', border: `1px solid ${item.color}25`, borderLeft: `3px solid ${item.color}` }}>
                <div className="text-xl font-bold flex-shrink-0" style={{ color: item.color, fontFamily: 'sans-serif' }}>{item.icon}</div>
                <div className="flex-1">
                  <h3 className="text-sm font-bold mb-1" style={{ color: item.color, fontFamily: 'Playfair Display, serif' }}>{item.title}</h3>
                  <p className="text-xs leading-relaxed mb-2" style={{ color: '#8a9bb8', fontFamily: 'sans-serif' }}>{item.desc}</p>
                  <div className="flex flex-wrap gap-1">
                    {item.ejemplos.map((ej, j) => (
                      <span key={j} className="px-2 py-0.5 rounded text-xs"
                        style={{ backgroundColor: `${item.color}15`, color: '#c8d4e8', fontFamily: 'sans-serif' }}>
                        {ej}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 right-10 text-sm" style={{ color: '#8a9bb8', fontFamily: 'sans-serif' }}>06 / 12</div>
      <div className="absolute bottom-0 left-0 right-0 h-1" style={{ background: 'linear-gradient(90deg, #d4a017, #c41e3a)' }} />
    </div>
  )
}

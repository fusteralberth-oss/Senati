"use client"

export default function Slide10TiposMetodo() {
  const tipos = [
    { name: "Analítico", color: "#c41e3a", icon: "◎", desc: "Descompone el objeto de estudio en partes para examinar cada una individualmente.", uso: "Filosofía, Lógica, Matemáticas" },
    { name: "Sintético", color: "#d4a017", icon: "◈", desc: "Reúne y combina elementos dispersos para formar un todo coherente.", uso: "Historia, Literatura, Síntesis científica" },
    { name: "Deductivo", color: "#4a90d9", icon: "▼", desc: "Va de lo general a lo particular. Aplica principios generales a casos específicos.", uso: "Matemáticas, Física teórica, Derecho" },
    { name: "Inductivo", color: "#6ab04c", icon: "▲", desc: "Va de lo particular a lo general. Extrae principios a partir de casos individuales.", uso: "Biología, Ciencias sociales, Estadística" },
    { name: "Cuantitativo", color: "#e67e22", icon: "∑", desc: "Utiliza datos numéricos y análisis estadístico para comprobar hipótesis.", uso: "Economía, Psicología experimental, Física" },
    { name: "Cualitativo", color: "#9b59b6", icon: "◉", desc: "Interpreta fenómenos desde la perspectiva de los participantes, sin cuantificación.", uso: "Sociología, Antropología, Educación" },
    { name: "Experimental", color: "#1abc9c", icon: "⚗", desc: "Manipula variables en condiciones controladas para observar efectos causales.", uso: "Química, Medicina, Biología" },
    { name: "Hipotético-Deductivo", color: "#e84393", icon: "◇", desc: "Formula hipótesis y las contrasta mediante deducción lógica y experimentación.", uso: "Ciencias naturales, Karl Popper" },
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

      {/* Big decorative 8 */}
      <div className="absolute right-6 top-1/2 -translate-y-1/2 text-[200px] font-black leading-none select-none"
        style={{ color: 'rgba(212,160,23,0.04)', fontFamily: 'Playfair Display, serif' }}>8</div>

      <div className="relative z-10 flex flex-col h-full px-14 py-10">
        <div className="mb-7">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-1" style={{ backgroundColor: '#c41e3a' }} />
            <span className="text-xs tracking-widest uppercase" style={{ color: '#d4a017', fontFamily: 'sans-serif' }}>Métodos de Investigación</span>
          </div>
          <div className="flex items-center gap-4">
            <h2 className="text-5xl font-bold" style={{ color: '#f5f3ee', fontFamily: 'Playfair Display, serif' }}>
              Tipos de Método Científico
            </h2>
            <span className="px-4 py-1 rounded-full text-lg font-bold"
              style={{ backgroundColor: 'rgba(196,30,58,0.2)', color: '#c41e3a', fontFamily: 'sans-serif', border: '1px solid #c41e3a50' }}>
              8
            </span>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-3 flex-1">
          {tipos.map((tipo, i) => (
            <div key={i} className="rounded-xl p-4 flex flex-col gap-2 overflow-hidden"
              style={{ backgroundColor: 'rgba(26,47,94,0.55)', border: `1px solid ${tipo.color}30`, borderTop: `3px solid ${tipo.color}` }}>
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold" style={{ color: tipo.color, fontFamily: 'sans-serif' }}>{tipo.icon}</span>
                <h3 className="text-sm font-bold" style={{ color: '#f5f3ee', fontFamily: 'Playfair Display, serif' }}>{tipo.name}</h3>
              </div>
              <p className="text-xs leading-relaxed flex-1" style={{ color: '#8a9bb8', fontFamily: 'sans-serif' }}>{tipo.desc}</p>
              <div className="mt-auto">
                <p className="text-xs" style={{ color: tipo.color, fontFamily: 'sans-serif' }}>
                  <span style={{ color: '#8a9bb8' }}>Uso: </span>{tipo.uso}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-6 right-10 text-sm" style={{ color: '#8a9bb8', fontFamily: 'sans-serif' }}>10 / 12</div>
      <div className="absolute bottom-0 left-0 right-0 h-1" style={{ background: 'linear-gradient(90deg, #d4a017, #c41e3a)' }} />
    </div>
  )
}

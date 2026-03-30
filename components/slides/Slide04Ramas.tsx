"use client"

export default function Slide04Ramas() {
  const ramas = [
    {
      category: "Ciencias Fácticas",
      color: "#c41e3a",
      bgColor: "rgba(196,30,58,0.12)",
      borderColor: "#c41e3a",
      icon: "⚗",
      desc: "Estudian hechos y fenómenos de la realidad. Requieren verificación empírica.",
      ejemplos: ["Física", "Química", "Biología", "Astronomía"],
      nota: "Naturales y Sociales"
    },
    {
      category: "Ciencias Formales",
      color: "#d4a017",
      bgColor: "rgba(212,160,23,0.12)",
      borderColor: "#d4a017",
      icon: "∑",
      desc: "Estudian formas y relaciones abstractas. No dependen de la observación empírica.",
      ejemplos: ["Matemáticas", "Lógica", "Estadística", "Informática Teórica"],
      nota: "Abstractas y deductivas"
    },
    {
      category: "Ciencias Aplicadas",
      color: "#4a90d9",
      bgColor: "rgba(74,144,217,0.12)",
      borderColor: "#4a90d9",
      icon: "⚙",
      desc: "Aplican el conocimiento científico para resolver problemas prácticos.",
      ejemplos: ["Ingeniería", "Medicina", "Arquitectura", "Tecnología"],
      nota: "Orientadas a la solución"
    },
    {
      category: "Ciencias Sociales",
      color: "#6ab04c",
      bgColor: "rgba(106,176,76,0.12)",
      borderColor: "#6ab04c",
      icon: "◈",
      desc: "Estudian el comportamiento humano y las sociedades.",
      ejemplos: ["Sociología", "Psicología", "Economía", "Antropología"],
      nota: "Conducta y sociedad"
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
            <span className="text-xs tracking-widest uppercase" style={{ color: '#d4a017', fontFamily: 'sans-serif' }}>Clasificación</span>
          </div>
          <h2 className="text-5xl font-bold" style={{ color: '#f5f3ee', fontFamily: 'Playfair Display, serif' }}>
            Ramas de la Ciencia <span className="text-3xl align-middle px-3 py-1 rounded-full ml-3"
              style={{ backgroundColor: 'rgba(196,30,58,0.2)', color: '#c41e3a', fontFamily: 'sans-serif', fontSize: '20px' }}>4</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-5 flex-1">
          {ramas.map((rama, i) => (
            <div key={i} className="rounded-xl p-5 border-l-4 flex flex-col gap-3"
              style={{ backgroundColor: rama.bgColor, borderColor: rama.color, border: `1px solid ${rama.color}40`, borderLeft: `4px solid ${rama.color}` }}>
              <div className="flex items-center gap-3">
                <span className="text-2xl font-bold" style={{ color: rama.color, fontFamily: 'sans-serif' }}>{rama.icon}</span>
                <h3 className="text-lg font-bold" style={{ color: rama.color, fontFamily: 'Playfair Display, serif' }}>{rama.category}</h3>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: '#c8d4e8', fontFamily: 'sans-serif' }}>{rama.desc}</p>
              <div className="flex flex-wrap gap-2 mt-auto">
                {rama.ejemplos.map((ej, j) => (
                  <span key={j} className="px-2 py-0.5 rounded text-xs"
                    style={{ backgroundColor: `${rama.color}25`, color: '#f5f3ee', fontFamily: 'sans-serif', border: `1px solid ${rama.color}30` }}>
                    {ej}
                  </span>
                ))}
              </div>
              <div className="text-xs italic" style={{ color: '#8a9bb8', fontFamily: 'sans-serif' }}>{rama.nota}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-6 right-10 text-sm" style={{ color: '#8a9bb8', fontFamily: 'sans-serif' }}>04 / 12</div>
      <div className="absolute bottom-0 left-0 right-0 h-1" style={{ background: 'linear-gradient(90deg, #d4a017, #c41e3a)' }} />
    </div>
  )
}

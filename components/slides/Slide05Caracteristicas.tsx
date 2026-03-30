"use client"

export default function Slide05Caracteristicas() {
  const caracteristicas = [
    { num: "01", title: "Fáctica", desc: "Parte de los hechos, los respeta y siempre vuelve a ellos para verificar sus conclusiones." },
    { num: "02", title: "Sistemática", desc: "Organiza el conocimiento de manera ordenada, coherente y consistente dentro de un sistema." },
    { num: "03", title: "Metódica", desc: "Sigue procedimientos planificados y rigurosos para alcanzar el conocimiento." },
    { num: "04", title: "Verificable", desc: "Sus afirmaciones pueden ser comprobadas mediante la observación o experimentación." },
    { num: "05", title: "Objetiva", desc: "Busca describir y explicar la realidad tal como es, independientemente de creencias personales." },
    { num: "06", title: "Autocorrectiva", desc: "Es capaz de revisar, corregir y ampliar sus propias teorías cuando aparecen nuevas evidencias." },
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

      {/* Decorative big number */}
      <div className="absolute right-10 top-1/2 -translate-y-1/2 text-[220px] font-black leading-none select-none"
        style={{ color: 'rgba(212,160,23,0.04)', fontFamily: 'Playfair Display, serif' }}>6</div>

      <div className="relative z-10 flex flex-col h-full px-14 py-10">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-1" style={{ backgroundColor: '#d4a017' }} />
            <span className="text-xs tracking-widest uppercase" style={{ color: '#d4a017', fontFamily: 'sans-serif' }}>Características</span>
          </div>
          <div className="flex items-center gap-4">
            <h2 className="text-5xl font-bold" style={{ color: '#f5f3ee', fontFamily: 'Playfair Display, serif' }}>
              Características de la Ciencia
            </h2>
            <div className="px-4 py-1 rounded-full text-lg font-bold"
              style={{ backgroundColor: 'rgba(196,30,58,0.2)', color: '#c41e3a', fontFamily: 'sans-serif', border: '1px solid #c41e3a60' }}>
              6
            </div>
          </div>
          <p className="mt-2 text-sm" style={{ color: '#8a9bb8', fontFamily: 'sans-serif' }}>
            Destacan la naturaleza <span style={{ color: '#d4a017' }}>sistemática</span> y <span style={{ color: '#d4a017' }}>metódica</span> como pilares fundamentales
          </p>
        </div>

        <div className="grid grid-cols-3 gap-4 flex-1">
          {caracteristicas.map((c, i) => (
            <div key={i} className="relative rounded-xl p-5 flex flex-col gap-2 overflow-hidden"
              style={{ backgroundColor: 'rgba(26,47,94,0.55)', border: '1px solid rgba(212,160,23,0.18)' }}>
              {/* Number background */}
              <div className="absolute top-2 right-3 text-5xl font-black opacity-10 select-none"
                style={{ color: '#d4a017', fontFamily: 'Playfair Display, serif' }}>{c.num}</div>
              
              <div className="w-8 h-1 mb-1" style={{ backgroundColor: i % 2 === 0 ? '#c41e3a' : '#d4a017' }} />
              <h3 className="text-lg font-bold relative z-10" style={{ color: '#f5f3ee', fontFamily: 'Playfair Display, serif' }}>{c.title}</h3>
              <p className="text-sm leading-relaxed relative z-10" style={{ color: '#8a9bb8', fontFamily: 'sans-serif' }}>{c.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-6 right-10 text-sm" style={{ color: '#8a9bb8', fontFamily: 'sans-serif' }}>05 / 12</div>
      <div className="absolute bottom-0 left-0 right-0 h-1" style={{ background: 'linear-gradient(90deg, #c41e3a, #d4a017)' }} />
    </div>
  )
}

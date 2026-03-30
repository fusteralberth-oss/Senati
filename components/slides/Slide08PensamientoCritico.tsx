"use client"

export default function Slide08PensamientoCritico() {
  const habilidades = [
    { title: "Análisis", desc: "Descomponer información compleja en partes para comprenderla mejor." },
    { title: "Evaluación", desc: "Juzgar la credibilidad y relevancia de las fuentes y argumentos." },
    { title: "Inferencia", desc: "Extraer conclusiones lógicas a partir de la evidencia disponible." },
    { title: "Interpretación", desc: "Comprender el significado de datos, textos y situaciones complejas." },
    { title: "Autorregulación", desc: "Revisar y corregir el propio pensamiento para mejorar la calidad." },
    { title: "Explicación", desc: "Presentar razonamientos de forma clara, coherente y convincente." },
  ]

  return (
    <div className="relative w-full h-full flex overflow-hidden"
      style={{ background: '#0d1b3e' }}>

      <div className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `linear-gradient(rgba(212,160,23,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(212,160,23,0.4) 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      />
      <div className="absolute top-0 left-0 right-0 h-1.5" style={{ background: 'linear-gradient(90deg, #c41e3a, #d4a017)' }} />

      {/* Left column */}
      <div className="relative z-10 w-5/12 flex flex-col justify-center px-14 py-12">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-1" style={{ backgroundColor: '#d4a017' }} />
          <span className="text-xs tracking-widest uppercase" style={{ color: '#d4a017', fontFamily: 'sans-serif' }}>Habilidad Clave</span>
        </div>
        <h2 className="text-5xl font-bold mb-6 leading-tight" style={{ color: '#f5f3ee', fontFamily: 'Playfair Display, serif' }}>
          Pensamiento<br />
          <span style={{ color: '#d4a017' }}>Crítico</span>
        </h2>

        <div className="p-5 rounded-xl mb-5"
          style={{ backgroundColor: 'rgba(196,30,58,0.12)', border: '1px solid rgba(196,30,58,0.3)' }}>
          <p className="text-sm leading-relaxed" style={{ color: '#f5f3ee', fontFamily: 'sans-serif' }}>
            Es la <strong style={{ color: '#d4a017' }}>capacidad de analizar, evaluar y cuestionar</strong> la información 
            de manera objetiva y fundamentada, para llegar a conclusiones racionales.
          </p>
        </div>

        <div className="p-4 rounded-xl"
          style={{ backgroundColor: 'rgba(26,47,94,0.7)', border: '1px solid rgba(212,160,23,0.2)' }}>
          <h3 className="text-sm font-bold mb-2" style={{ color: '#d4a017', fontFamily: 'Playfair Display, serif' }}>
            Relación con el Método Científico
          </h3>
          <p className="text-xs leading-relaxed" style={{ color: '#8a9bb8', fontFamily: 'sans-serif' }}>
            El pensamiento crítico es el fundamento del método científico. 
            Sin cuestionamiento riguroso no hay ciencia posible. Ambos se retroalimentan mutuamente.
          </p>
        </div>

        {/* Connection arrow */}
        <div className="mt-6 flex items-center gap-3">
          <div className="text-xs" style={{ color: '#8a9bb8', fontFamily: 'sans-serif' }}>Pensamiento Crítico</div>
          <div className="flex-1 relative h-6 flex items-center">
            <div className="h-px flex-1" style={{ backgroundColor: '#c41e3a' }} />
            <div className="w-0 h-0 border-t-4 border-b-4 border-l-6 border-transparent"
              style={{ borderLeftColor: '#c41e3a', borderTopColor: 'transparent', borderBottomColor: 'transparent' }} />
          </div>
          <div className="text-xs" style={{ color: '#c41e3a', fontFamily: 'sans-serif' }}>Método Científico</div>
        </div>
      </div>

      {/* Right column */}
      <div className="relative z-10 flex-1 flex flex-col justify-center px-10 py-12">
        <h3 className="text-xl font-bold mb-5" style={{ color: '#f5f3ee', fontFamily: 'Playfair Display, serif' }}>
          6 Habilidades Esenciales
        </h3>
        <div className="grid grid-cols-2 gap-3">
          {habilidades.map((h, i) => (
            <div key={i} className="p-4 rounded-xl flex gap-3"
              style={{ backgroundColor: 'rgba(26,47,94,0.6)', border: '1px solid rgba(212,160,23,0.15)' }}>
              <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold"
                style={{ backgroundColor: 'rgba(196,30,58,0.2)', color: '#c41e3a', fontFamily: 'sans-serif' }}>
                {i + 1}
              </div>
              <div>
                <h4 className="text-sm font-bold mb-1" style={{ color: '#d4a017', fontFamily: 'Playfair Display, serif' }}>{h.title}</h4>
                <p className="text-xs leading-relaxed" style={{ color: '#8a9bb8', fontFamily: 'sans-serif' }}>{h.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-6 right-10 text-sm" style={{ color: '#8a9bb8', fontFamily: 'sans-serif' }}>08 / 12</div>
      <div className="absolute bottom-0 left-0 right-0 h-1" style={{ background: 'linear-gradient(90deg, #d4a017, #c41e3a)' }} />
    </div>
  )
}

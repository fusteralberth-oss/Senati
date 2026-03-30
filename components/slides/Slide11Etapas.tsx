"use client"

export default function Slide11Etapas() {
  const etapas = [
    {
      n: "01",
      title: "Observación",
      desc: "Percepción atenta y sistemática del fenómeno de estudio. Se recopilan datos iniciales sin interpretación previa.",
      icon: "◎",
      keywords: ["Sensorial", "Sistemática", "Registro"]
    },
    {
      n: "02",
      title: "Planteamiento del Problema",
      desc: "Formulación precisa de la pregunta de investigación. Define el qué, cómo y por qué del fenómeno.",
      icon: "?",
      keywords: ["Pregunta guía", "Delimitación", "Relevancia"]
    },
    {
      n: "03",
      title: "Documentación",
      desc: "Revisión de la literatura científica existente. Permite conocer el estado del arte del tema.",
      icon: "◈",
      keywords: ["Fuentes", "Antecedentes", "Marco teórico"]
    },
    {
      n: "04",
      title: "Hipótesis",
      desc: "Proposición tentativa que responde provisionalmente al problema. Debe ser verificable y falsable.",
      icon: "→",
      keywords: ["Provisional", "Verificable", "Falsable"]
    },
    {
      n: "05",
      title: "Experimentación",
      desc: "Diseño y ejecución de pruebas controladas para someter la hipótesis a comprobación empírica.",
      icon: "⚗",
      keywords: ["Variables", "Control", "Medición"]
    },
    {
      n: "06",
      title: "Análisis de Datos",
      desc: "Procesamiento e interpretación de los resultados obtenidos mediante técnicas estadísticas o cualitativas.",
      icon: "∑",
      keywords: ["Estadística", "Patrones", "Interpretación"]
    },
    {
      n: "07",
      title: "Conclusión",
      desc: "Evaluación de si los datos confirman o refutan la hipótesis. Se elaboran nuevos conocimientos o teorías.",
      icon: "✓",
      keywords: ["Teoría", "Publicación", "Difusión"]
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

      <div className="relative z-10 flex flex-col h-full px-14 py-10">
        <div className="mb-7">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-1" style={{ backgroundColor: '#d4a017' }} />
            <span className="text-xs tracking-widest uppercase" style={{ color: '#d4a017', fontFamily: 'sans-serif' }}>Proceso Investigativo</span>
          </div>
          <div className="flex items-center gap-4">
            <h2 className="text-5xl font-bold" style={{ color: '#f5f3ee', fontFamily: 'Playfair Display, serif' }}>
              Etapas del Método Científico
            </h2>
            <span className="px-4 py-1 rounded-full text-lg font-bold"
              style={{ backgroundColor: 'rgba(212,160,23,0.15)', color: '#d4a017', fontFamily: 'sans-serif', border: '1px solid #d4a01750' }}>
              7
            </span>
          </div>
          <p className="mt-1 text-sm" style={{ color: '#8a9bb8', fontFamily: 'sans-serif' }}>
            Incluye: <span style={{ color: '#d4a017' }}>Observación</span> → <span style={{ color: '#c41e3a' }}>Hipótesis</span> → <span style={{ color: '#4a90d9' }}>Conclusión</span> como hitos principales
          </p>
        </div>

        {/* Horizontal timeline */}
        <div className="flex items-stretch gap-0 flex-1 relative">
          {/* Connecting line */}
          <div className="absolute top-8 left-0 right-0 h-0.5 z-0"
            style={{ background: 'linear-gradient(90deg, #d4a01740, #c41e3a80, #4a90d980)' }} />
          
          {etapas.map((etapa, i) => {
            const colors = ['#d4a017', '#6ab04c', '#4a90d9', '#c41e3a', '#e67e22', '#9b59b6', '#1abc9c']
            const color = colors[i]
            return (
              <div key={i} className="flex-1 flex flex-col relative z-10 px-2">
                {/* Number bubble */}
                <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3 flex-shrink-0 text-lg font-bold"
                  style={{
                    backgroundColor: `${color}20`,
                    border: `2px solid ${color}`,
                    color: color,
                    fontFamily: 'Playfair Display, serif'
                  }}>
                  {etapa.n}
                </div>
                
                <div className="flex flex-col gap-2 flex-1 rounded-xl p-3"
                  style={{ backgroundColor: 'rgba(26,47,94,0.55)', border: `1px solid ${color}20`, borderTop: `2px solid ${color}` }}>
                  <h3 className="text-xs font-bold text-center leading-tight" style={{ color: '#f5f3ee', fontFamily: 'Playfair Display, serif' }}>
                    {etapa.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-center" style={{ color: '#8a9bb8', fontFamily: 'sans-serif' }}>
                    {etapa.desc.length > 80 ? etapa.desc.substring(0, 80) + '…' : etapa.desc}
                  </p>
                  <div className="flex flex-wrap gap-1 justify-center mt-auto">
                    {etapa.keywords.slice(0, 2).map((kw, j) => (
                      <span key={j} className="px-1.5 py-0.5 rounded text-xs"
                        style={{ backgroundColor: `${color}15`, color: color, fontFamily: 'sans-serif', fontSize: '9px' }}>
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <div className="absolute bottom-6 right-10 text-sm" style={{ color: '#8a9bb8', fontFamily: 'sans-serif' }}>11 / 12</div>
      <div className="absolute bottom-0 left-0 right-0 h-1" style={{ background: 'linear-gradient(90deg, #c41e3a, #d4a017)' }} />
    </div>
  )
}

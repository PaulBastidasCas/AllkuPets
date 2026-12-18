import { useState } from 'react'
import { Check } from 'lucide-react'
import { SIZES, recommendSize } from '../data/catalog'

function DogDiagram() {
  return (
    <svg viewBox="0 0 260 150" className="dog-diagram" aria-label="Cómo medir a tu mascota">
      {/* silueta simple */}
      <path d="M86 50 L80 30 L73 13 L65 29 Q56 30 48 37 L35 46 Q31 53 38 56 L54 60 Q64 64 70 76 L74 92 L74 128 L86 128 L90 98 L132 98 L136 128 L148 128 L150 96 L196 94 L198 128 L210 128 L214 88 Q226 74 222 58 L231 38 Q233 29 226 33 L214 46 Q206 54 188 54 L130 54 Q104 55 86 50 Z"
        fill="#E8E0D3" stroke="#1D1C1A" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="56" cy="41" r="2.6" fill="#1D1C1A" /><circle cx="35" cy="50" r="2.4" fill="#1D1C1A" />
      {/* largo espalda */}
      <line x1="88" y1="44" x2="212" y2="46" stroke="#9E2B3F" strokeWidth="2.5" strokeDasharray="5 4" />
      <circle cx="88" cy="44" r="4" fill="#9E2B3F" /><circle cx="212" cy="44" r="4" fill="#9E2B3F" />
      <text x="150" y="34" textAnchor="middle" fontSize="12" fill="#9E2B3F" fontWeight="600">A · Largo de espalda</text>
      {/* pecho */}
      <ellipse cx="94" cy="76" rx="10" ry="22" fill="none" stroke="#C8862F" strokeWidth="2.5" strokeDasharray="5 4" />
      <text x="94" y="146" textAnchor="middle" fontSize="12" fill="#A66A1E" fontWeight="600">B · Contorno de pecho</text>
      <line x1="94" y1="100" x2="94" y2="132" stroke="#C8862F" strokeWidth="1.5" />
    </svg>
  )
}

export default function SizeGuide({ onPick }) {
  const [mode, setMode] = useState('medidas')
  const [back, setBack] = useState('')
  const [chest, setChest] = useState('')
  const [weight, setWeight] = useState('')
  const rec = mode === 'medidas' ? recommendSize({ back, chest }) : recommendSize({ weight })

  return (
    <div className="size-guide">
      <DogDiagram />
      <div className="seg">
        <button className={mode === 'medidas' ? 'on' : ''} onClick={() => setMode('medidas')}>Por medidas</button>
        <button className={mode === 'peso' ? 'on' : ''} onClick={() => setMode('peso')}>Por peso</button>
      </div>
      {mode === 'medidas' ? (
        <div className="field-row">
          <label className="field"><span>A · Espalda (cm)</span><input inputMode="decimal" value={back} onChange={e => setBack(e.target.value)} placeholder="Ej. 30" /></label>
          <label className="field"><span>B · Pecho (cm)</span><input inputMode="decimal" value={chest} onChange={e => setChest(e.target.value)} placeholder="Ej. 42" /></label>
        </div>
      ) : (
        <label className="field"><span>Peso aproximado (kg)</span><input inputMode="decimal" value={weight} onChange={e => setWeight(e.target.value)} placeholder="Ej. 5" /></label>
      )}

      {rec && (
        <div className="rec">
          <div className="rec-size">{rec.id}</div>
          <div>
            <strong>Le recomendamos talla {rec.id}</strong>
            <small>Razas de referencia: {rec.breeds}</small>
          </div>
          {onPick && <button className="btn btn-primary btn-sm" onClick={() => onPick(rec.id)}><Check size={16} /> Usar</button>}
        </div>
      )}

      <div className="table-wrap">
        <table className="size-table">
          <thead><tr><th>Talla</th><th>Espalda</th><th>Pecho</th><th>Peso</th></tr></thead>
          <tbody>
            {SIZES.map(s => (
              <tr key={s.id} className={rec?.id === s.id ? 'hl' : ''}>
                <td><strong>{s.id}</strong></td>
                <td>{s.back[0]}–{s.back[1]} cm</td>
                <td>{s.chest[0]}–{s.chest[1]} cm</td>
                <td>{s.weight[0]}–{s.weight[1]} kg</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="hint">Si está entre dos tallas, elige la mayor. Tabla referencial.</p>
    </div>
  )
}

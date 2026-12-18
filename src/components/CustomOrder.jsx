import { useState } from 'react'
import { Check, ChevronLeft, ChevronRight, Scissors, MessageCircle, Clock } from 'lucide-react'
import { PALETTES, SIZES, recommendSize, BUSINESS } from '../data/catalog'
import { useStore, money } from '../context/StoreContext'
import { PonchoPreview, Swatch } from './Tejido'

const TRIMS = [
  { id: '#1D1C1A', name: 'Negro' },
  { id: '#7A1E2C', name: 'Vino' },
  { id: '#1B3A6B', name: 'Azul' },
  { id: '#8A6A3B', name: 'Café' },
]
const STEPS = ['Tu mascota', 'Medidas', 'Diseño', 'Resumen']

export default function CustomOrder({ go }) {
  const { addCustomRequest, pet, notify } = useStore()
  const [step, setStep] = useState(0)
  const [sent, setSent] = useState(null)
  const [f, setF] = useState({
    pet: pet?.name || '', breed: pet?.breed || '', weight: '',
    neck: '', chest: '', back: '',
    model: 'Poncho', palette: 'inti', trim: '#1D1C1A', lining: false, embroidery: '', date: '', notes: '',
  })
  const set = k => e => setF(s => ({ ...s, [k]: e.target.value }))
  const rec = recommendSize({ back: f.back, chest: f.chest, weight: f.weight })
  const base = f.model === 'Hoodie' ? 22 : 18
  const sizeExtra = rec?.extra || 0
  const estimate = base + sizeExtra + (f.lining ? 3 : 0) + (f.embroidery ? 4 : 0)

  const canNext = [
    f.pet && f.breed,
    (f.back && f.chest) || f.weight,
    true,
    true,
  ][step]

  const submit = () => {
    const id = addCustomRequest({ ...f, size: rec?.id, estimate })
    setSent(id)
    notify('Solicitud enviada al taller')
  }

  const waText = encodeURIComponent(
    `¡Hola AllkuPets! Quiero un ${f.model.toLowerCase()} a medida para ${f.pet} (${f.breed}). ` +
    `Medidas: cuello ${f.neck || '-'} cm, pecho ${f.chest || '-'} cm, espalda ${f.back || '-'} cm. ` +
    `Tejido ${PALETTES[f.palette].name}${f.embroidery ? `, nombre bordado "${f.embroidery}"` : ''}${f.lining ? ', con forro' : ''}. Código: ${sent}`
  )

  if (sent) {
    return (
      <section className="container page narrow">
        <div className="panel success">
          <div className="success-icon"><Check size={34} /></div>
          <h2>¡Solicitud recibida!</h2>
          <p className="muted">Tu código es <strong>{sent}</strong>. El taller revisará las medidas y te confirmará el precio final y la fecha de entrega.</p>
          <div className="custom-done">
            <PonchoPreview colors={PALETTES[f.palette].colors} trim={f.trim} hood={f.model === 'Hoodie'} name={f.embroidery} lining={f.lining} />
            <div>
              <div className="sum-row"><span>Precio estimado</span><strong>{money(estimate)}</strong></div>
              <div className="sum-row"><span>Talla base</span><strong>{rec?.id || 'A medida'}</strong></div>
              <div className="sum-row"><span><Clock size={14} /> Confección</span><strong>5 – 7 días</strong></div>
            </div>
          </div>
          <div className="row-btns">
            <a className="btn btn-ghost" href={`https://wa.me/${BUSINESS.whatsapp}?text=${waText}`} target="_blank" rel="noreferrer"><MessageCircle size={17} /> Enviar también por WhatsApp</a>
            <button className="btn btn-primary" onClick={() => go('rastreo')}>Ver mis pedidos</button>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="container page">
      <div className="page-head">
        <span className="eyebrow"><Scissors size={14} /> Pedidos a medida</span>
        <h1>Diseña un poncho único</h1>
        <p className="muted">Para mascotas con medidas especiales o para quienes quieren un diseño solo suyo.</p>
      </div>

      <div className="custom-grid">
        <div className="custom-preview">
          <PonchoPreview colors={PALETTES[f.palette].colors} trim={f.trim} hood={f.model === 'Hoodie'} name={f.embroidery} lining={f.lining} />
          <div className="preview-meta">
            <strong>{f.model} {PALETTES[f.palette].name}</strong>
            <span>{money(estimate)} <small>estimado</small></span>
          </div>
          {rec && <span className="pill">Talla base sugerida: {rec.id}</span>}
        </div>

        <div className="panel">
          <div className="stepper compact">
            {STEPS.map((s, i) => (
              <div key={s} className={`st ${i < step ? 'done' : ''} ${i === step ? 'cur' : ''}`}><span>{i < step ? <Check size={12} /> : i + 1}</span>{s}</div>
            ))}
          </div>

          {step === 0 && (
            <>
              <label className="field"><span>¿Cómo se llama?</span><input value={f.pet} onChange={set('pet')} placeholder="Ej. Luna" /></label>
              <div className="field-row">
                <label className="field"><span>Raza</span><input value={f.breed} onChange={set('breed')} placeholder="Ej. Pug, mestizo…" /></label>
                <label className="field"><span>Peso (kg)</span><input value={f.weight} onChange={set('weight')} inputMode="decimal" placeholder="Opcional" /></label>
              </div>
              <label className="field"><span>¿Para cuándo lo necesitas?</span><input type="date" value={f.date} onChange={set('date')} /></label>
            </>
          )}

          {step === 1 && (
            <>
              <p className="hint">Mide con una cinta métrica flexible, sin apretar.</p>
              <div className="field-row three">
                <label className="field"><span>Cuello (cm)</span><input value={f.neck} onChange={set('neck')} inputMode="decimal" placeholder="28" /></label>
                <label className="field"><span>Pecho (cm)</span><input value={f.chest} onChange={set('chest')} inputMode="decimal" placeholder="42" /></label>
                <label className="field"><span>Espalda (cm)</span><input value={f.back} onChange={set('back')} inputMode="decimal" placeholder="30" /></label>
              </div>
              <div className="mini-sizes">
                {SIZES.map(s => <span key={s.id} className={rec?.id === s.id ? 'on' : ''}>{s.id}</span>)}
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <div className="opt">
                <div className="opt-head"><span>Modelo</span></div>
                <div className="seg">
                  {['Poncho', 'Hoodie'].map(m => <button key={m} className={f.model === m ? 'on' : ''} onClick={() => setF(s => ({ ...s, model: m }))}>{m === 'Hoodie' ? 'Con capucha' : 'Poncho clásico'}</button>)}
                </div>
              </div>
              <div className="opt">
                <div className="opt-head"><span>Tejido</span><small>{PALETTES[f.palette].name}</small></div>
                <div className="variant-row wrap">
                  {Object.entries(PALETTES).map(([k, p]) => (
                    <button key={k} className={`variant ${f.palette === k ? 'on' : ''}`} onClick={() => setF(s => ({ ...s, palette: k }))} aria-label={p.name}>
                      <Swatch colors={p.colors} size={34} />
                    </button>
                  ))}
                </div>
              </div>
              <div className="opt">
                <div className="opt-head"><span>Ribete</span><small>{TRIMS.find(t => t.id === f.trim)?.name}</small></div>
                <div className="trim-row">
                  {TRIMS.map(t => <button key={t.id} className={`trim ${f.trim === t.id ? 'on' : ''}`} style={{ background: t.id }} onClick={() => setF(s => ({ ...s, trim: t.id }))} aria-label={t.name} />)}
                </div>
              </div>
              <label className="toggle">
                <input type="checkbox" checked={f.lining} onChange={e => setF(s => ({ ...s, lining: e.target.checked }))} />
                <span>Forro interior abrigador <small>+$3</small></span>
              </label>
              <label className="field"><span>Nombre bordado (opcional, +$4)</span><input value={f.embroidery} maxLength={12} onChange={set('embroidery')} placeholder="Ej. LUNA" /></label>
            </>
          )}

          {step === 3 && (
            <>
              <div className="sum-row"><span>Mascota</span><strong>{f.pet} · {f.breed}</strong></div>
              <div className="sum-row"><span>Medidas</span><strong>{[f.neck && `cuello ${f.neck}`, f.chest && `pecho ${f.chest}`, f.back && `espalda ${f.back}`].filter(Boolean).join(' · ') || `${f.weight} kg`}</strong></div>
              <div className="sum-row"><span>Modelo</span><strong>{f.model} · {PALETTES[f.palette].name}</strong></div>
              <div className="sum-row"><span>Extras</span><strong>{[f.lining && 'Forro', f.embroidery && `Bordado "${f.embroidery}"`].filter(Boolean).join(', ') || 'Ninguno'}</strong></div>
              <div className="sum-row total"><span>Precio estimado</span><span>{money(estimate)}</span></div>
              <label className="field"><span>Notas para el taller</span><textarea rows={3} value={f.notes} onChange={set('notes')} placeholder="Ej. tiene el pecho ancho, prefiere cierre suave…" /></label>
            </>
          )}

          <div className="row-btns">
            {step > 0 && <button className="btn btn-ghost" onClick={() => setStep(s => s - 1)}><ChevronLeft size={17} /> Atrás</button>}
            {step < 3 ? (
              <button className="btn btn-primary grow" disabled={!canNext} onClick={() => setStep(s => s + 1)}>Siguiente <ChevronRight size={17} /></button>
            ) : (
              <button className="btn btn-primary grow" onClick={submit}>Enviar solicitud</button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

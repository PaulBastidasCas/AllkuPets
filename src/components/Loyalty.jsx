import { useState } from 'react'
import { PawPrint, Gift, ShoppingBag, Cake, Camera, Users, Copy, Crown, Check, Lock } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import { LEVELS, REWARDS, EARN_WAYS, SIZES } from '../data/catalog'
import { TejidoBand } from './Tejido'

const ICONS = { ShoppingBag, Cake, Camera, Users }

export default function Loyalty({ go }) {
  const { points, lifetime, level, redeem, coupon, claim, claimed, pet, updatePet, notify } = useStore()
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(pet)
  const { current, next } = level
  const progress = next ? ((lifetime - current.min) / (next.min - current.min)) * 100 : 100

  const earnAction = id => {
    if (id === 'bday') {
      if (!pet.birthday) { setEditing(true); return notify('Registra el cumpleaños de tu mascota', 'warn') }
      return claim('bday', 100, '¡+100 huellitas por el cumpleaños!')
    }
    if (id === 'photo') return claim('photo', 150, '¡Gracias por compartir! +150 huellitas')
    if (id === 'ref') {
      try { navigator.clipboard?.writeText('ALLKU-LUNA20') } catch { /* sin portapapeles */ }
      return notify('Código copiado: ALLKU-LUNA20')
    }
    go('catalogo')
  }

  return (
    <section className="page">
      <div className="container">
        <div className="page-head">
          <span className="eyebrow">Club Allku</span>
          <h1>Tu mascota suma huellitas</h1>
          <p className="muted">El programa de fidelidad para que vuelvas — estés en Otavalo o en cualquier parte del mundo.</p>
        </div>

        <div className="club-card">
          <div className="cc-top">
            <div>
              <small>Nivel actual</small>
              <h2>{current.name}</h2>
            </div>
            <div className="cc-points">
              <PawPrint size={20} />
              <strong>{points}</strong>
              <small>huellitas</small>
            </div>
          </div>
          <div className="cc-progress">
            <div className="bar light"><span style={{ width: progress + '%' }} /></div>
            <small>{next ? <>Te faltan <strong>{next.min - lifetime}</strong> para llegar a {next.name}</> : 'Llegaste al nivel máximo'}</small>
          </div>
          <TejidoBand colors={['#2A3236', '#9E2B3F', '#C8862F', '#F5F1EA']} height={14} />
        </div>

        <div className="levels">
          {LEVELS.map(l => {
            const reached = lifetime >= l.min
            return (
              <div key={l.id} className={`level ${current.id === l.id ? 'cur' : ''} ${reached ? '' : 'locked'}`}>
                <div className="lv-head">
                  {l.id === 'guardian' ? <Crown size={18} /> : <PawPrint size={18} />}
                  <strong>{l.name}</strong>
                  {!reached && <Lock size={14} />}
                </div>
                <small>Desde {l.min} huellitas</small>
                <ul>{l.perks.map(p => <li key={p}><Check size={13} /> {p}</li>)}</ul>
              </div>
            )
          })}
        </div>

        <div className="section-head"><div><span className="eyebrow">Canjea</span><h2>Recompensas</h2></div></div>
        <div className="rewards">
          {REWARDS.map(r => {
            const can = points >= r.cost
            const active = coupon?.id === r.id
            return (
              <div key={r.id} className={`reward ${can ? '' : 'dim'}`}>
                <Gift size={22} />
                <div><strong>{r.name}</strong><small>{r.desc}</small></div>
                <button className={`btn btn-sm ${active ? 'btn-ghost' : 'btn-primary'}`} disabled={!can || active} onClick={() => redeem(r.id)}>
                  {active ? 'Activo' : `${r.cost}`} {!active && <PawPrint size={13} />}
                </button>
              </div>
            )
          })}
        </div>

        <div className="section-head"><div><span className="eyebrow">Suma más</span><h2>Formas de ganar huellitas</h2></div></div>
        <div className="earn-grid">
          {EARN_WAYS.map(e => {
            const Icon = ICONS[e.icon]
            const done = claimed.includes(e.id)
            return (
              <button key={e.id} className={`earn-card ${done ? 'done' : ''}`} onClick={() => earnAction(e.id)}>
                <span className="value-icon"><Icon size={20} /></span>
                <strong>{e.title}</strong>
                <small>{e.desc}</small>
                <span className="earn-pts">{done ? <><Check size={13} /> Sumado</> : e.pts}</span>
              </button>
            )
          })}
        </div>

        <div className="section-head"><div><span className="eyebrow">Perfil</span><h2>Mi mascota</h2></div></div>
        <div className="panel pet-card">
          {!editing ? (
            <div className="pet-view">
              <div className="pet-avatar"><PawPrint size={26} /></div>
              <div className="grow">
                <strong>{pet.name}</strong>
                <small>{pet.breed} · Talla {pet.size}{pet.birthday ? ` · Cumple el ${pet.birthday}` : ''}</small>
              </div>
              <button className="btn btn-ghost btn-sm" onClick={() => { setDraft(pet); setEditing(true) }}>Editar</button>
            </div>
          ) : (
            <>
              <div className="field-row">
                <label className="field"><span>Nombre</span><input value={draft.name} onChange={e => setDraft(d => ({ ...d, name: e.target.value }))} /></label>
                <label className="field"><span>Raza</span><input value={draft.breed} onChange={e => setDraft(d => ({ ...d, breed: e.target.value }))} /></label>
              </div>
              <div className="field-row">
                <label className="field"><span>Cumpleaños</span><input type="date" value={draft.birthday} onChange={e => setDraft(d => ({ ...d, birthday: e.target.value }))} /></label>
                <label className="field"><span>Talla habitual</span>
                  <select value={draft.size} onChange={e => setDraft(d => ({ ...d, size: e.target.value }))}>{SIZES.map(s => <option key={s.id}>{s.id}</option>)}</select>
                </label>
              </div>
              <div className="row-btns">
                <button className="btn btn-ghost" onClick={() => setEditing(false)}>Cancelar</button>
                <button className="btn btn-primary grow" onClick={() => { updatePet(draft); setEditing(false); notify('Perfil actualizado') }}>Guardar</button>
              </div>
            </>
          )}
          <p className="hint">La talla guardada se preselecciona en el catálogo. En su cumpleaños recibe un regalo si es nivel Explorador o superior.</p>
        </div>

        <div className="referral">
          <div><strong>Tu código para invitar</strong><small>Tu amigo recibe 10 % en su primera compra y tú 200 huellitas.</small></div>
          <button className="code" onClick={() => earnAction('ref')}>ALLKU-LUNA20 <Copy size={15} /></button>
        </div>
      </div>
    </section>
  )
}

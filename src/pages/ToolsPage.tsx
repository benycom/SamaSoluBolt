import { useMemo, useState } from 'react'
import { ArrowRight, Search, X } from 'lucide-react'
import { Link } from 'react-router'
import { allTools, kits, type KitKey } from '../data/catalogue'

const normalize = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

export default function ToolsPage() {
  const [query, setQuery] = useState('')
  const [role, setRole] = useState<'all' | KitKey>('all')
  const filtered = useMemo(() => {
    const needle = normalize(query.trim())
    return allTools.filter(({ tool, kit }) => {
      const roleMatches = role === 'all' || kit.key === role
      const haystack = normalize(`${tool.id} ${tool.title} ${tool.purpose} ${tool.trigger} ${tool.sheet}`)
      return roleMatches && (!needle || haystack.includes(needle))
    })
  }, [query, role])

  return (
    <>
      <section className="catalog-hero">
        <div className="wrap narrow-heading">
          <p className="eyebrow">Le catalogue opérationnel</p>
          <h1>36 outils. Un point d’entrée : votre situation.</h1>
          <p>Recherchez par sujet, par identifiant ou par onglet Excel. Chaque page explique l’outil et renvoie à sa boîte, à son guide et à son aperçu.</p>
        </div>
      </section>
      <section className="section section-tinted">
        <div className="wrap catalog-controls">
          <label className="search-field">
            <span className="sr-only">Rechercher un outil</span>
            <Search size={20} aria-hidden="true" />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Ex. sauvegarde, risques, D01, migration…" type="search" />
            {query && <button type="button" onClick={() => setQuery('')} aria-label="Effacer la recherche"><X size={18} aria-hidden="true" /></button>}
          </label>
          <div className="filter-group" aria-label="Filtrer par public">
            <button type="button" className={role === 'all' ? 'filter active' : 'filter'} onClick={() => setRole('all')} aria-pressed={role === 'all'}>Tous <span>36</span></button>
            {kits.map((kit) => <button key={kit.key} type="button" className={role === kit.key ? 'filter active' : 'filter'} onClick={() => setRole(kit.key)} aria-pressed={role === kit.key}>{kit.key === 'it' ? 'Équipe IT' : kit.title.replace('Boîte d’outils des ', '').replace('Boîte d’outils de l’', '')} <span>12</span></button>)}
          </div>
          <p className="result-count" aria-live="polite">{filtered.length} outil{filtered.length > 1 ? 's' : ''} affiché{filtered.length > 1 ? 's' : ''}</p>
        </div>
        <div className="wrap catalog-list">
          {filtered.map(({ tool, kit }) => (
            <article className={`catalog-row kit-${kit.key}`} key={tool.id}>
              <div className="catalog-id"><span>{tool.id}</span><small>{kit.key === 'it' ? 'Équipe IT' : kit.key === 'managers' ? 'Managers' : 'Décideurs'}</small></div>
              <div className="catalog-main"><h2><Link to={`/outils/${tool.id}`}>{tool.title}</Link></h2><p>{tool.purpose}</p></div>
              <div className="catalog-meta"><span>{tool.level}</span><span>{tool.duration}</span><span>{tool.sheet}</span></div>
              <Link className="round-link" to={`/outils/${tool.id}`} aria-label={`Voir ${tool.id} — ${tool.title}`}><ArrowRight aria-hidden="true" /></Link>
            </article>
          ))}
          {filtered.length === 0 && <div className="empty-state"><h2>Aucun outil ne correspond à cette recherche.</h2><p>Essayez un terme plus large ou réinitialisez les filtres.</p><button className="button" type="button" onClick={() => { setQuery(''); setRole('all') }}>Afficher les 36 outils</button></div>}
        </div>
      </section>
    </>
  )
}

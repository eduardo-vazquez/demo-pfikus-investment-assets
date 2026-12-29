import { useEffect, useMemo, useState } from 'preact/hooks'
import sampleData from './assets/pfikusInvestmentAssets.json'
import './styles/PfikusInvestmentAssets.css'

const navigation = [
  { id: 'summary', label: 'Resumen', icon: 'dashboard' },
  { id: 'assets', label: 'Inmuebles', icon: 'building' },
  { id: 'investors', label: 'Inversores', icon: 'users' },
  { id: 'sellers', label: 'Vendedores', icon: 'person' },
  { id: 'collaborators', label: 'Colaboradores', icon: 'handshake' },
  { id: 'operations', label: 'Operaciones', icon: 'folder' },
]

const assetTabs = [
  ['overview', 'Resumen'],
  ['cadastral', 'Catastro'],
  ['registry', 'Registro'],
  ['deed', 'Escritura'],
  ['urban', 'Urbanismo'],
  ['energy', 'Energía'],
  ['documents', 'Documentos'],
  ['images', 'Imágenes'],
  ['dossier', 'Dossier'],
]

const statusLabels = {
  available: 'Disponible',
  reserved: 'Reservado',
  sold_pps: 'Vendido (PPS)',
  sold_third: 'Vendido (tercero)',
  inactive: 'No disponible',
}

const statusTones = {
  available: 'green',
  reserved: 'amber',
  sold_pps: 'blue',
  sold_third: 'red',
  inactive: 'gray',
}

const classLabels = {
  rental: 'En rentabilidad',
  transform: 'Para transformar',
  develop: 'Para desarrollar',
}

const iconPaths = {
  dashboard: 'M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z',
  building: 'M3 21V4a1 1 0 0 1 1-1h12v18M16 9h5v12M7 7h2m3 0h1M7 11h2m3 0h1M7 15h2m3 0h1M10 21v-3h3v3m6-7h-1m1 4h-1',
  users: 'M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2m6-10a4 4 0 1 0 0-8 4 4 0 0 0 0 8m6-7a4 4 0 0 1 0 8m2 3h1a3 3 0 0 1 3 3v1',
  person: 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2m8-10a4 4 0 1 0 0-8 4 4 0 0 0 0 8',
  handshake: 'M8 12l2 2a2 2 0 0 0 3 0l3-3m-9-5 3-2 4 2h4v6l-4 5a2 2 0 0 1-3 0l-2-2m-2-9-3 1-3 4 4 5 4-3m4-8 3 2 3-1',
  folder: 'M3 6a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z',
  search: 'm20 20-4.5-4.5M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0',
  bell: 'M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-8 12a2 2 0 0 0 4 0',
  plus: 'M12 5v14m-7-7h14',
  file: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zm0 0v6h6M8 15h8m-8 4h8',
  pin: 'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0m-5 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
  euro: 'M18 5a7 7 0 1 0 0 14M4 10h10m-10 4h8',
  ruler: 'm21 3-18 18m2-14 4 4m-1-7 4 4m-1-7 4 4m-1-7 4 4',
  chevron: 'm9 18 6-6-6-6',
  down: 'm6 9 6 6 6-6',
  back: 'm15 18-6-6 6-6M9 12h12M3 5v14',
  close: 'M18 6 6 18M6 6l12 12',
  image: 'M4 4h16v16H4zM8 10a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3m12 6-5-5L5 20',
  upload: 'M12 16V4m-4 4 4-4 4 4M4 16v4h16v-4',
  eye: 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12m10 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6',
  print: 'M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2m-12-4h12v7H6z',
  filter: 'M4 5h16M7 12h10m-7 7h4',
  check: 'm5 12 4 4L19 6',
  info: 'M12 16v-4m0-4h.01M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0',
  calendar: 'M8 2v4m8-4v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14H3V6a2 2 0 0 1 2-2',
}

const euro = (value, currency = 'EUR') => {
  if (value === null || value === undefined || value === '') return '—'
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: currency || 'EUR',
    maximumFractionDigits: 0,
  }).format(Number(value))
}

const number = (value, digits = 0) => {
  if (value === null || value === undefined || value === '') return '—'
  return new Intl.NumberFormat('es-ES', { maximumFractionDigits: digits }).format(Number(value))
}

const area = (value) => value === null || value === undefined ? '—' : `${number(value, 2)} m²`

const date = (value) => {
  if (!value) return '—'
  const dateValue = /^\d{4}-\d{2}-\d{2}$/.test(value) ? `${value}T12:00:00` : value
  const parsed = new Date(dateValue)
  return Number.isNaN(parsed.getTime()) ? String(value) : new Intl.DateTimeFormat('es-ES').format(parsed)
}

const humanize = (value) => value
  ? String(value).replaceAll('_', ' ').replace(/\S+/gu, (word) => `${word.charAt(0).toLocaleUpperCase('es')}${word.slice(1).toLocaleLowerCase('es')}`)
  : '—'

const classLabel = (value) => classLabels[value] || humanize(value)
const locationLabel = (...places) => [...new Map(
  places.filter(Boolean).map((place) => [String(place).toLocaleLowerCase('es'), place]),
).values()].join(', ') || '—'

const mandateLabel = (value) => ({
  exclusive: 'Exclusivo',
  open: 'Abierto',
  collaborator: 'Colaborador',
}[value] || humanize(value))

function investorFitsForAsset(asset, investors) {
  if (!['available', 'reserved'].includes(asset.status)) return []

  const normalize = (value) => String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()

  const fits = []
  for (const investor of investors) {
    if (investor.active === false) continue
    const preferences = investor.assetPreferences || {}
    const classes = preferences.assetClasses || []
    const types = preferences.propertyTypes || []
    const locations = preferences.locations || []
    const min = typeof preferences.budgetMin === 'number' ? preferences.budgetMin : null
    const max = typeof preferences.budgetMax === 'number' ? preferences.budgetMax : null
    const stated = []

    if (classes.length) {
      stated.push({
        label: 'Clase',
        verdict: classes.includes(asset.class) ? 'match' : 'miss',
      })
    }
    if (types.length) {
      const propertyType = asset.classDetails?.type
      stated.push({
        label: 'Tipo',
        verdict: !propertyType ? 'unknown' : types.includes(propertyType) ? 'match' : 'miss',
      })
    }
    if (locations.length) {
      const assetLocations = [asset.city, asset.state].map(normalize).filter(Boolean)
      const matches = locations.some((location) => {
        const wanted = normalize(location)
        return assetLocations.some((place) => place === wanted || place.includes(wanted) || wanted.includes(place))
      })
      stated.push({ label: 'Ubicación', verdict: assetLocations.length ? matches ? 'match' : 'miss' : 'unknown' })
    }
    if (min !== null || max !== null) {
      let verdict = 'unknown'
      if (typeof asset.askingPrice === 'number' && asset.askingPrice > 0) {
        const low = min ?? 0
        const high = max ?? Infinity
        if (asset.askingPrice >= low && asset.askingPrice <= high) verdict = 'match'
        else if (asset.askingPrice >= low * 0.8 && asset.askingPrice <= high * 1.2) verdict = 'near'
        else verdict = 'miss'
      }
      stated.push({ label: 'Presupuesto', verdict })
    }

    if (!stated.length) continue
    const score = stated.reduce((total, criterion) => (
      total + (criterion.verdict === 'match' ? 1 : criterion.verdict === 'near' ? 0.5 : 0)
    ), 0) / stated.length
    if (score > 0) fits.push({ investor, score, criteria: stated })
  }

  return fits.sort((a, b) => b.score - a.score || a.investor.name.localeCompare(b.investor.name, 'es'))
}

const valueText = (value) => {
  if (value === null || value === undefined || value === '') return '—'
  if (typeof value === 'boolean') return value ? 'Sí' : 'No'
  if (Array.isArray(value)) return value.join(', ')
  if (typeof value === 'object') return Object.entries(value)
    .map(([key, item]) => `${humanize(key)}: ${valueText(item)}`)
    .join(' · ')
  return String(value)
}

function Icon({ name, size = 18, className = '' }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.7"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path d={iconPaths[name] || iconPaths.info} />
    </svg>
  )
}

function Button({ children, variant = 'secondary', className = '', ...props }) {
  return <button className={`pf-button pf-button--${variant} ${className}`} {...props}>{children}</button>
}

function StatusBadge({ status }) {
  return (
    <span className={`pf-status pf-status--${statusTones[status] || 'gray'}`}>
      <span className="pf-status-dot" />
      {statusLabels[status] || humanize(status)}
    </span>
  )
}

function Card({ children, className = '' }) {
  return <section className={`pf-card ${className}`}>{children}</section>
}

function PageHeading({ eyebrow, title, description, action }) {
  return (
    <div className="pf-page-heading">
      <div>
        {eyebrow && <div className="pf-eyebrow">{eyebrow}</div>}
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>
      {action && <div className="pf-page-actions">{action}</div>}
    </div>
  )
}

function InfoGrid({ rows, columns = 2 }) {
  return (
    <div className={`pf-info-grid pf-info-grid--${columns}`}>
      {rows.map(([label, value]) => (
        <div className="pf-info-cell" key={label}>
          <span>{label}</span>
          <strong>{valueText(value)}</strong>
        </div>
      ))}
    </div>
  )
}

function EmptyState({ icon = 'file', title, description }) {
  return (
    <div className="pf-empty-state">
      <span className="pf-empty-icon"><Icon name={icon} size={23} /></span>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  )
}

function AppSidebar({ section, onNavigate }) {
  return (
    <aside className="pf-sidebar">
      <div className="pf-brand">
        <img src="/images/pfikus-logo.png" alt="Pfikus" />
      </div>
      <button className="pf-organization" type="button" aria-label="Organización actual">
        <span className="pf-organization-mark">P</span>
        <span className="pf-organization-copy">
          <strong>Pfikus Demo</strong>
          <small>Organización</small>
        </span>
        <Icon name="down" size={15} />
      </button>
      <div className="pf-sidebar-label">MENÚ PRINCIPAL</div>
      <nav className="pf-side-nav" aria-label="Navegación principal">
        {navigation.map((item) => (
          <button
            type="button"
            className={`pf-side-link ${section === item.id ? 'is-active' : ''}`}
            onClick={() => onNavigate(item.id)}
            key={item.id}
          >
            <Icon name={item.icon} size={18} />
            <span>{item.label}</span>
            {item.id === 'assets' && <span className="pf-side-count">{sampleData.assets.length}</span>}
          </button>
        ))}
      </nav>
      <div className="pf-sidebar-bottom">
        <button className="pf-side-link" type="button"><Icon name="info" size={18} /><span>Centro de ayuda</span></button>
        <div className="pf-profile">
          <span className="pf-avatar">UD</span>
          <span className="pf-profile-copy"><strong>Usuario de muestra</strong><small>Administrador</small></span>
          <Icon name="down" size={15} />
        </div>
      </div>
    </aside>
  )
}

function PortfolioStatus({ assets }) {
  const counts = Object.keys(statusLabels).map((status) => ({
    status,
    count: assets.filter((asset) => asset.status === status).length,
  }))
  const total = assets.length || 1
  return (
    <Card className="pf-status-card">
      <div className="pf-card-title-row">
        <div>
          <h2>Cartera de inversión</h2>
          <p>Distribución de inmuebles por estado</p>
        </div>
        <span className="pf-total-count">{assets.length} inmuebles</span>
      </div>
      <div className="pf-status-bar" role="img" aria-label="Distribución de inmuebles por estado">
        {counts.filter(({ count }) => count > 0).map(({ status, count }) => (
          <span
            key={status}
            className={`pf-status-segment pf-status-segment--${statusTones[status]}`}
            style={{ width: `${count / total * 100}%` }}
            title={`${statusLabels[status]}: ${count}`}
          />
        ))}
      </div>
      <div className="pf-status-legend">
        {counts.map(({ status, count }) => (
          <span key={status}>
            <i className={`pf-legend-dot pf-legend-dot--${statusTones[status]}`} />
            {statusLabels[status]}
            <strong>{count}</strong>
          </span>
        ))}
      </div>
    </Card>
  )
}

function Dashboard({ assets, onNavigate, onOpenAsset, entities }) {
  const [expanded, setExpanded] = useState('assets')
  const metrics = [
    { key: 'assets', label: 'Inmuebles', icon: 'building', count: assets.length },
    { key: 'investors', label: 'Inversores', icon: 'users', count: entities.investors.length },
    { key: 'sellers', label: 'Vendedores', icon: 'person', count: entities.sellers.length },
    { key: 'collaborators', label: 'Colaboradores', icon: 'handshake', count: entities.collaborators.length },
  ]

  return (
    <>
      <PageHeading
        eyebrow="GESTIÓN DE INVERSIONES"
        title="Resumen"
        description="Vista general de la cartera y de las relaciones de inversión."
      />
      <div className="pf-metric-grid">
        {metrics.map((metric) => (
          <button className="pf-metric-card" type="button" onClick={() => onNavigate(metric.key)} key={metric.key}>
            <span className="pf-metric-icon"><Icon name={metric.icon} size={20} /></span>
            <span className="pf-metric-copy"><small>{metric.label}</small><strong>{metric.count}</strong></span>
            <Icon name="chevron" size={17} className="pf-metric-chevron" />
          </button>
        ))}
      </div>
      <div className="pf-dashboard-grid">
        <PortfolioStatus assets={assets} />
        <Card className="pf-quick-card">
          <div className="pf-card-title-row">
            <div><h2>Acciones rápidas</h2><p>Accede a los registros de la cartera.</p></div>
          </div>
          <div className="pf-quick-list">
            {metrics.map((item) => {
              const rows = item.key === 'assets' ? assets : entities[item.key]
              return (
                <div className={`pf-quick-item ${expanded === item.key ? 'is-open' : ''}`} key={item.key}>
                  <button type="button" className="pf-quick-trigger" onClick={() => setExpanded(expanded === item.key ? '' : item.key)}>
                    <Icon name={item.icon} size={17} />
                    <span>{item.label}</span>
                    <small>{rows.length}</small>
                    <Icon name="down" size={15} />
                  </button>
                  {expanded === item.key && (
                    <div className="pf-quick-rows">
                      {rows.length ? rows.slice(0, 5).map((row) => (
                        <button
                          type="button"
                          className="pf-quick-row"
                          key={row.id}
                          onClick={() => item.key === 'assets' ? onOpenAsset(row) : onNavigate(item.key)}
                        >
                          <span className={item.key === 'assets' ? `pf-quick-status pf-quick-status--${statusTones[row.status] || 'gray'}` : 'pf-quick-status pf-quick-status--teal'} />
                          <span><strong>{row.name || row.commercialName}</strong><small>{row.reference || row.legalName || row.status || ''}</small></span>
                          <Icon name="chevron" size={15} />
                        </button>
                      )) : <p className="pf-quick-empty">No hay registros.</p>}
                      {rows.length > 5 && <button className="pf-quick-more" type="button" onClick={() => onNavigate(item.key)}>Ver todos los registros</button>}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </Card>
      </div>
    </>
  )
}

function AssetTable({ assets, onOpenAsset }) {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('all')
  const [assetClass, setAssetClass] = useState('all')
  const [sortKey, setSortKey] = useState('reference')
  const [sortDirection, setSortDirection] = useState(1)
  const classes = [...new Set(assets.map((asset) => asset.class).filter(Boolean))]
  const filtered = useMemo(() => assets
    .filter((asset) => status === 'all' || asset.status === status)
    .filter((asset) => assetClass === 'all' || asset.class === assetClass)
    .filter((asset) => `${asset.reference} ${asset.name} ${asset.address} ${asset.city}`.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => {
      const aValue = a[sortKey] ?? ''
      const bValue = b[sortKey] ?? ''
      return (typeof aValue === 'number' && typeof bValue === 'number'
        ? aValue - bValue
        : String(aValue).localeCompare(String(bValue), 'es')) * sortDirection
    }), [assets, status, assetClass, query, sortKey, sortDirection])

  const sortBy = (key) => {
    setSortDirection(sortKey === key ? sortDirection * -1 : 1)
    setSortKey(key)
  }

  return (
    <>
      <PageHeading
        eyebrow="CARTERA DE INVERSIÓN"
        title="Inmuebles"
        description="Consulta y gestiona los activos inmobiliarios de la organización."
        action={<Button variant="primary" onClick={() => window.dispatchEvent(new Event('pfikus:new-asset'))}><Icon name="plus" size={17} /> Añadir inmueble</Button>}
      />
      <Card className="pf-table-card">
        <div className="pf-table-toolbar">
          <label className="pf-search">
            <Icon name="search" size={17} />
            <input aria-label="Buscar inmuebles" value={query} onInput={(event) => setQuery(event.currentTarget.value)} placeholder="Buscar por referencia, nombre o ubicación..." />
          </label>
          <div className="pf-filter-controls">
            <label className="pf-select-wrap">
              <Icon name="filter" size={16} />
              <select aria-label="Filtrar por estado" value={status} onChange={(event) => setStatus(event.currentTarget.value)}>
                <option value="all">Todos los estados</option>
                {Object.entries(statusLabels).map(([key, label]) => <option value={key} key={key}>{label}</option>)}
              </select>
              <Icon name="down" size={14} />
            </label>
            <label className="pf-select-wrap">
              <select aria-label="Filtrar por clase" value={assetClass} onChange={(event) => setAssetClass(event.currentTarget.value)}>
                <option value="all">Todas las clases</option>
                {classes.map((value) => <option value={value} key={value}>{classLabel(value)}</option>)}
              </select>
              <Icon name="down" size={14} />
            </label>
          </div>
        </div>
        <div className="pf-table-scroll">
          <table className="pf-assets-table">
            <thead>
              <tr>
                <th><button type="button" onClick={() => sortBy('reference')}>Referencia <span>↕</span></button></th>
                <th><button type="button" onClick={() => sortBy('name')}>Inmueble <span>↕</span></button></th>
                <th>Ubicación</th>
                <th>Clase</th>
                <th>Estado</th>
                <th><button type="button" onClick={() => sortBy('askingPrice')}>Precio <span>↕</span></button></th>
                <th>Superficie</th>
                <th aria-label="Abrir" />
              </tr>
            </thead>
            <tbody>
              {filtered.map((asset) => {
                const photo = sampleData.photos.find((item) => item.assetReference === asset.reference)
                return (
                  <tr key={asset.id} onClick={() => onOpenAsset(asset)} tabIndex={0} onKeyDown={(event) => event.key === 'Enter' && onOpenAsset(asset)}>
                    <td className="pf-reference">{asset.reference}</td>
                    <td>
                      <div className="pf-asset-cell">
                        {photo ? <img src={photo.src} alt="" loading="lazy" /> : <span className="pf-asset-placeholder"><Icon name="building" size={18} /></span>}
                        <span><strong>{asset.name || 'Inmueble sin nombre'}</strong><small>{asset.subclass ? humanize(asset.subclass) : classLabel(asset.class)}</small></span>
                      </div>
                    </td>
                    <td><span className="pf-location"><Icon name="pin" size={15} />{locationLabel(asset.city, asset.state)}</span><small className="pf-address">{asset.address}</small></td>
                    <td>{classLabel(asset.class)}</td>
                    <td><StatusBadge status={asset.status} /></td>
                    <td className="pf-table-price">{euro(asset.askingPrice, asset.currency)}</td>
                    <td>{area(asset.cadastralBuiltArea || asset.sqmTechoValue)}</td>
                    <td><button className="pf-row-open" type="button" aria-label={`Abrir ${asset.reference}`} onClick={(event) => { event.stopPropagation(); onOpenAsset(asset) }}><Icon name="chevron" size={17} /></button></td>
                  </tr>
                )
              })}
              {!filtered.length && <tr><td className="pf-no-results" colSpan="8">No se han encontrado inmuebles con estos filtros.</td></tr>}
            </tbody>
          </table>
        </div>
        <div className="pf-table-footer"><span>Mostrando {filtered.length} de {assets.length} inmuebles</span><span>Datos de muestra locales</span></div>
      </Card>
    </>
  )
}

function DetailTabs({ activeTab, onChange }) {
  return (
    <nav className="pf-detail-tabs" aria-label="Secciones del inmueble">
      {assetTabs.map(([key, label]) => (
        <button type="button" className={activeTab === key ? 'is-active' : ''} onClick={() => onChange(key)} key={key}>{label}</button>
      ))}
    </nav>
  )
}

function PhotoGallery({ asset, photos, onView }) {
  const grouped = photos.reduce((groups, photo) => {
    const key = photo.groupName || 'Sin grupo'
    if (!groups[key]) groups[key] = []
    groups[key].push(photo)
    return groups
  }, {})
  return (
    <div className="pf-photo-groups">
      {Object.entries(grouped).map(([groupName, groupPhotos]) => (
        <section className="pf-photo-group" key={groupName}>
          <div className="pf-photo-group-heading"><h3>{groupName}</h3><span>{groupPhotos.length} {groupPhotos.length === 1 ? 'imagen' : 'imágenes'}</span></div>
          <div className="pf-photo-grid">
            {groupPhotos.map((photo, index) => (
              <button type="button" className="pf-photo-tile" key={photo.documentId} onClick={() => onView(photo)}>
                <img src={photo.src} alt={photo.name || `${asset.name}, ${groupName} ${index + 1}`} loading="lazy" />
                <span><Icon name="eye" size={15} />{photo.name || `Imagen ${index + 1}`}</span>
              </button>
            ))}
          </div>
        </section>
      ))}
      {!photos.length && <EmptyState icon="image" title="Sin imágenes" description="No hay imágenes locales asociadas a este inmueble." />}
    </div>
  )
}

function AssetDetails({ asset, activeTab, photos, onBack, onTabChange }) {
  const [activePhoto, setActivePhoto] = useState(null)
  const closePhoto = () => setActivePhoto(null)
  const baseRows = [
    ['Referencia', asset.reference],
    ['Clase de activo', classLabel(asset.class)],
    ['Subclase', humanize(asset.subclass)],
    ['Estado', statusLabels[asset.status] || humanize(asset.status)],
    ['Dirección', asset.address],
    ['Localidad', asset.city],
    ['Provincia', asset.state],
    ['Código postal', asset.postalCode],
    ['Mandato', mandateLabel(asset.mandate)],
  ]
  const cadastralRows = [
    ['Referencia catastral', asset.cadastralCode],
    ['Uso catastral', asset.cadastralUse],
    ['Superficie de parcela', area(asset.cadastralLandArea)],
    ['Superficie construida', area(asset.cadastralBuiltArea)],
    ['Valor catastral', euro(asset.cadastralValue, asset.currency)],
    ['Año de construcción', asset.yearBuilt],
    ['Fuente de superficie', humanize(asset.sqmTechoSource)],
    ['Superficie de techo', area(asset.sqmTechoValue)],
  ]
  const deedRows = [
    ['Superficie de parcela', area(asset.landAreaDeed)],
    ['Superficie construida', area(asset.builtAreaDeed)],
    ['Superficie útil', area(asset.usefulArea)],
    ['Precio de escritura', euro(asset.deedPrice, asset.currency)],
    ['Fecha de escritura', date(asset.deedDate)],
    ['Notaría', asset.deedNotary],
  ]
  const energyRows = [
    ['Calificación energética', asset.energyRating],
    ['Consumo energético', asset.energyConsumption === null ? null : `${number(asset.energyConsumption, 1)} kWh/m² año`],
    ['Emisiones de CO₂', asset.co2Emissions === null ? null : `${number(asset.co2Emissions, 1)} kg CO₂/m² año`],
    ['Certificado válido hasta', date(asset.energyCertificateValidUntil)],
  ]

  const content = () => {
    if (activeTab === 'overview') {
      const image = photos[0]
      return (
        <>
          <div className="pf-detail-overview-grid">
            <Card className="pf-overview-main">
              <div className="pf-detail-photo-cover">
                {image ? <img src={image.src} alt={asset.name || 'Inmueble'} /> : <span><Icon name="building" size={30} /></span>}
                <div className="pf-cover-overlay"><StatusBadge status={asset.status} /><span>{photos.length} imágenes</span></div>
              </div>
              <div className="pf-overview-content">
                <div className="pf-card-title-row"><div><h2>Datos del inmueble</h2><p>Información general del activo.</p></div><Button onClick={() => onTabChange('cadastral')}>Ver ficha completa <Icon name="chevron" size={15} /></Button></div>
                <InfoGrid rows={baseRows.slice(0, 8)} />
              </div>
            </Card>
            <div className="pf-detail-aside">
              <Card>
                <h3 className="pf-side-title">Resumen económico</h3>
                <div className="pf-price-highlight">{euro(asset.askingPrice, asset.currency)}<small>Precio de venta</small></div>
                <div className="pf-side-stat"><span>Alquiler mensual</span><strong>{euro(asset.monthlyRent, asset.currency)}</strong></div>
                <div className="pf-side-stat"><span>Alquiler anual</span><strong>{euro(asset.annualRent, asset.currency)}</strong></div>
                <div className="pf-side-stat"><span>Rentabilidad bruta</span><strong>{asset.askingPrice && asset.annualRent ? `${(asset.annualRent / asset.askingPrice * 100).toFixed(2)}%` : '—'}</strong></div>
              </Card>
              <Card>
                <h3 className="pf-side-title">Superficies</h3>
                <div className="pf-side-stat"><span>Construida</span><strong>{area(asset.cadastralBuiltArea || asset.sqmTechoValue)}</strong></div>
                <div className="pf-side-stat"><span>Parcela</span><strong>{area(asset.cadastralLandArea)}</strong></div>
                <div className="pf-side-stat"><span>Unidades</span><strong>{number(asset.numberOfUnits)}</strong></div>
              </Card>
              <Card>
                <h3 className="pf-side-title">Datos relacionados</h3>
                  <div className="pf-linked-row"><span>Vendedor</span><strong>—</strong></div>
                <div className="pf-linked-row"><span>Colaborador</span><strong>—</strong></div>
                <div className="pf-linked-row"><span>Operación</span><strong>—</strong></div>
              </Card>
            </div>
          </div>
          <Card className="pf-investor-fit">
            {(() => {
              const fits = investorFitsForAsset(asset, sampleData.entities.investors)
              return (
                <>
                  <div className="pf-card-title-row"><div><h2>Inversores a los que les puede encajar</h2><p>Coincidencia calculada con las preferencias registradas.</p></div><span className="pf-fit-count">{fits.length}</span></div>
                  {fits.length ? fits.slice(0, 5).map(({ investor, score, criteria }) => (
                    <div className="pf-investor-row" key={investor.id}>
                      <span className={`pf-fit-score ${score >= 0.75 ? 'is-strong' : ''}`}>{Math.round(score * 100)}%</span>
                      <span className="pf-investor-name"><strong>{investor.name}</strong><small>{criteria.map((criterion) => `${criterion.label}: ${criterion.verdict === 'match' ? 'coincide' : criterion.verdict === 'near' ? 'cerca del rango' : criterion.verdict === 'unknown' ? 'sin datos' : 'no coincide'}`).join(' · ')}</small></span>
                    </div>
                  )) : <p className="pf-fit-empty">No se han encontrado inversores activos que coincidan con los criterios registrados.</p>}
                </>
              )
            })()}
          </Card>
        </>
      )
    }

    if (activeTab === 'cadastral') return <Card><div className="pf-card-title-row"><div><h2>Información catastral</h2><p>Datos identificativos y superficies registrados en Catastro.</p></div><span className="pf-source-tag">Catastro</span></div><InfoGrid rows={cadastralRows} /></Card>
    if (activeTab === 'registry') {
      const registry = asset.registryData && typeof asset.registryData === 'object' ? asset.registryData : {}
      return <Card><div className="pf-card-title-row"><div><h2>Información registral</h2><p>Datos extraídos de la información registral del inmueble.</p></div><span className="pf-source-tag">Registro de la Propiedad</span></div><InfoGrid columns={2} rows={[['Superficie de parcela', area(asset.registryLandArea)], ['Superficie construida', area(asset.registryBuiltArea)], ...Object.entries(registry).map(([key, value]) => [humanize(key), value])]} /></Card>
    }
    if (activeTab === 'deed') return <Card><div className="pf-card-title-row"><div><h2>Datos de escritura</h2><p>Superficies, precio y referencia notarial.</p></div><span className="pf-source-tag">Escritura</span></div><InfoGrid rows={deedRows} /></Card>
    if (activeTab === 'urban') {
      const plan = asset.urbanPlanningData && typeof asset.urbanPlanningData === 'object' ? asset.urbanPlanningData : {}
      return <Card><div className="pf-card-title-row"><div><h2>Planeamiento urbanístico</h2><p>Condiciones y parámetros del planeamiento.</p></div><span className="pf-source-tag">Urbanismo</span></div><InfoGrid rows={Object.entries(plan).map(([key, value]) => [humanize(key), value])} /></Card>
    }
    if (activeTab === 'energy') return <Card><div className="pf-card-title-row"><div><h2>Certificado energético</h2><p>Consumo y emisiones del activo.</p></div><span className="pf-source-tag">Energía</span></div><InfoGrid rows={energyRows} /></Card>
    if (activeTab === 'documents') return <Card><div className="pf-card-title-row"><div><h2>Documentos</h2><p>Documentación asociada al inmueble.</p></div></div><EmptyState icon="file" title="No se exportaron documentos PDF" description="La copia local contiene las fotografías del activo, pero no los documentos originales." /></Card>
    if (activeTab === 'images') return <Card><div className="pf-card-title-row"><div><h2>Imágenes del inmueble</h2><p>Fotografías agrupadas según la organización original.</p></div><span className="pf-total-count">{photos.length} imágenes</span></div><PhotoGallery asset={asset} photos={photos} onView={setActivePhoto} /></Card>
    if (activeTab === 'dossier') {
      const valuationRows = [
        ['Valoración', euro(asset.valuation, asset.currency)],
        ['Valor de mercado', euro(asset.marketValue, asset.currency)],
        ['Fecha de tasación', date(asset.appraisalDate)],
        ['Sociedad tasadora', asset.appraisalCompany],
      ]
      return (
        <Card className="pf-dossier">
          <div className="pf-card-title-row"><div><h2>Dossier del inmueble</h2><p>Resumen imprimible del activo.</p></div><Button onClick={() => window.print()}><Icon name="print" size={16} /> Imprimir dossier</Button></div>
          <div className="pf-dossier-sheet">
            {photos[0] && <img className="pf-dossier-cover" src={photos[0].src} alt="" />}
            <div className="pf-dossier-heading"><img src="/images/pfikus-logo.png" alt="Pfikus" /><span>DOSSIER DE INVERSIÓN</span></div>
            <h2>{asset.name || 'Inmueble sin nombre'}</h2>
            <p className="pf-dossier-location">{asset.address}{asset.city ? ` · ${asset.city}` : ''}</p>
            <div className="pf-dossier-keyfacts"><div><small>Precio de venta</small><strong>{euro(asset.askingPrice, asset.currency)}</strong></div><div><small>Superficie construida</small><strong>{area(asset.cadastralBuiltArea || asset.sqmTechoValue)}</strong></div><div><small>Rentabilidad</small><strong>{asset.askingPrice && asset.annualRent ? `${(asset.annualRent / asset.askingPrice * 100).toFixed(2)}%` : '—'}</strong></div></div>
            <h3>Valoración</h3><InfoGrid rows={valuationRows} />
          </div>
        </Card>
      )
    }
    return null
  }

  return (
    <div className="pf-asset-detail">
      <button className="pf-back-link" type="button" onClick={onBack}><Icon name="back" size={16} /> Volver a inmuebles</button>
      <div className="pf-detail-title">
        <div>
          <div className="pf-detail-title-meta"><span>{asset.reference}</span><StatusBadge status={asset.status} /></div>
          <h1>{asset.name || 'Inmueble sin nombre'}</h1>
          <p><Icon name="pin" size={16} />{locationLabel(asset.address, asset.city, asset.state)}</p>
        </div>
        <Button onClick={() => onTabChange('dossier')}><Icon name="file" size={16} /> Ver dossier</Button>
      </div>
      <DetailTabs activeTab={activeTab} onChange={onTabChange} />
      <div className="pf-detail-content">{content()}</div>
      {activePhoto && (
        <div className="pf-lightbox" role="dialog" aria-modal="true" aria-label="Vista de imagen" onClick={closePhoto}>
          <button className="pf-lightbox-close" type="button" aria-label="Cerrar imagen" onClick={closePhoto}><Icon name="close" size={22} /></button>
          <figure onClick={(event) => event.stopPropagation()}><img src={activePhoto.src} alt={activePhoto.name || asset.name} /><figcaption>{activePhoto.name}</figcaption></figure>
        </div>
      )}
    </div>
  )
}

function EntityPage({ type, entities }) {
  const rows = entities[type] || []
  const label = navigation.find((item) => item.id === type)?.label || 'Registros'
  const [query, setQuery] = useState('')
  const filtered = rows.filter((row) => `${row.name} ${row.legalName || ''}`.toLowerCase().includes(query.toLowerCase()))
  return (
    <>
      <PageHeading eyebrow="GESTIÓN DE INVERSIONES" title={label} description={`Registros de ${label.toLowerCase()} de la organización.`} />
      <Card className="pf-table-card">
        <div className="pf-table-toolbar">
          <label className="pf-search"><Icon name="search" size={17} /><input value={query} onInput={(event) => setQuery(event.currentTarget.value)} placeholder={`Buscar ${label.toLowerCase()}...`} /></label>
          <span className="pf-total-count">{filtered.length} registros</span>
        </div>
        {filtered.length ? (
          <div className="pf-table-scroll"><table className="pf-assets-table pf-entity-table"><thead><tr><th>Nombre comercial</th><th>Denominación mercantil</th><th>Estado</th><th /></tr></thead><tbody>
            {filtered.map((row) => <tr key={row.id}><td className="pf-reference">{row.name}</td><td>{row.legalName || '—'}</td><td><span className={`pf-status pf-status--${row.active ? 'green' : 'gray'}`}><span className="pf-status-dot" />{row.active ? 'Activo' : 'Inactivo'}</span></td><td><Icon name="chevron" size={17} /></td></tr>)}
          </tbody></table></div>
        ) : <EmptyState icon={type === 'operations' ? 'folder' : 'users'} title={query ? 'Sin resultados' : 'No hay registros'} description={query ? 'Prueba con otro término de búsqueda.' : `La exportación local no contiene registros de ${label.toLowerCase()}.`} />}
      </Card>
    </>
  )
}

function AddAssetDialog({ onClose, onCreate }) {
  const [name, setName] = useState('')
  const [address, setAddress] = useState('')
  const [city, setCity] = useState('')
  const [price, setPrice] = useState('')
  const [assetClass, setAssetClass] = useState('rental')
  const submit = (event) => {
    event.preventDefault()
    if (!name.trim()) return
    onCreate({
      id: `local-${Date.now()}`,
      reference: `LOCAL-${String(Date.now()).slice(-5)}`,
      name: name.trim(),
      address: address.trim(),
      city: city.trim(),
      state: city.trim(),
      status: 'available',
      class: assetClass,
      subclass: null,
      askingPrice: price ? Number(price) : null,
      currency: 'EUR',
      cadastralBuiltArea: null,
      cadastralLandArea: null,
      photos: [],
    })
  }
  return (
    <div className="pf-modal-backdrop" role="presentation" onClick={(event) => event.target === event.currentTarget && onClose()}>
      <form className="pf-modal" role="dialog" aria-modal="true" aria-labelledby="pf-new-title" onSubmit={submit}>
        <div className="pf-modal-heading"><div><span className="pf-modal-icon"><Icon name="building" size={20} /></span><h2 id="pf-new-title">Añadir inmueble</h2><p>Completa la información básica del activo.</p></div><button type="button" className="pf-icon-button" aria-label="Cerrar" onClick={onClose}><Icon name="close" size={19} /></button></div>
        <div className="pf-form-grid">
          <label className="pf-field pf-field--wide">Nombre del inmueble<input required value={name} onInput={(event) => setName(event.currentTarget.value)} placeholder="Ej. Vivienda en Alicante" /></label>
          <label className="pf-field pf-field--wide">Dirección<input value={address} onInput={(event) => setAddress(event.currentTarget.value)} placeholder="Calle, número..." /></label>
          <label className="pf-field">Ciudad<input value={city} onInput={(event) => setCity(event.currentTarget.value)} /></label>
          <label className="pf-field">Clase<select value={assetClass} onChange={(event) => setAssetClass(event.currentTarget.value)}><option value="rental">En rentabilidad</option><option value="transform">Para transformar</option><option value="develop">Para desarrollar</option></select></label>
          <label className="pf-field pf-field--wide">Precio de venta (€)<input type="number" min="0" value={price} onInput={(event) => setPrice(event.currentTarget.value)} placeholder="0" /></label>
        </div>
        <p className="pf-modal-note"><Icon name="info" size={15} /> Este registro solo se mantiene en esta sesión de demostración.</p>
        <div className="pf-modal-actions"><Button type="button" onClick={onClose}>Cancelar</Button><Button type="submit" variant="primary"><Icon name="plus" size={16} /> Crear inmueble</Button></div>
      </form>
    </div>
  )
}

function DocumentImportDialog({ onClose, onOpenSample }) {
  const [files, setFiles] = useState([])
  return (
    <div className="pf-modal-backdrop" role="presentation" onClick={(event) => event.target === event.currentTarget && onClose()}>
      <div className="pf-modal" role="dialog" aria-modal="true" aria-labelledby="pf-import-title">
        <div className="pf-modal-heading"><div><span className="pf-modal-icon"><Icon name="file" size={20} /></span><h2 id="pf-import-title">Crear inmueble a partir de documentos</h2><p>Añade documentación para iniciar la revisión.</p></div><button type="button" className="pf-icon-button" aria-label="Cerrar" onClick={onClose}><Icon name="close" size={19} /></button></div>
        <label className="pf-upload-zone">
          <input type="file" accept=".pdf,image/*" multiple onChange={(event) => setFiles(Array.from(event.currentTarget.files || []))} />
          <span className="pf-upload-icon"><Icon name="upload" size={22} /></span>
          <strong>Arrastra los archivos aquí o selecciónalos</strong>
          <small>PDF o imágenes</small>
        </label>
        {files.length > 0 && <div className="pf-selected-files">{files.map((file) => <span key={`${file.name}-${file.size}`}><Icon name="file" size={15} />{file.name}</span>)}</div>}
        <div className="pf-local-notice"><Icon name="info" size={17} /><span><strong>Versión local de portfolio</strong>La extracción automática y la comparación de documentos requieren el servicio privado de Pfikus y no están conectadas en esta réplica.</span></div>
        <div className="pf-modal-actions"><Button type="button" onClick={onClose}>Cerrar</Button><Button type="button" variant="primary" onClick={onOpenSample}>Ver ficha de muestra <Icon name="chevron" size={16} /></Button></div>
      </div>
    </div>
  )
}

export default function PfikusInvestmentAssets() {
  const [section, setSection] = useState('summary')
  const [assets, setAssets] = useState(sampleData.assets)
  const [selectedAsset, setSelectedAsset] = useState(null)
  const [activeDetailTab, setActiveDetailTab] = useState('overview')
  const [showAddDialog, setShowAddDialog] = useState(false)
  const [showImportDialog, setShowImportDialog] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const entities = sampleData.entities

  useEffect(() => {
    document.documentElement.classList.add('pfikus-page')
    document.body.classList.add('pfikus-page')
    const previousTitle = document.title
    document.title = 'Pfikus: Investment Assets'
    const openAdd = () => setShowAddDialog(true)
    window.addEventListener('pfikus:new-asset', openAdd)
    return () => {
      document.documentElement.classList.remove('pfikus-page')
      document.body.classList.remove('pfikus-page')
      document.title = previousTitle
      window.removeEventListener('pfikus:new-asset', openAdd)
    }
  }, [])

  const openAsset = (asset) => {
    setSelectedAsset(asset)
    setActiveDetailTab('overview')
    setSection('assets')
  }

  const addAsset = (asset) => {
    setAssets((current) => [asset, ...current])
    setShowAddDialog(false)
    setSection('assets')
  }

  const photoList = useMemo(
    () => selectedAsset ? sampleData.photos.filter((photo) => photo.assetReference === selectedAsset.reference) : [],
    [selectedAsset],
  )

  return (
    <div className="pfikus-app">
      <AppSidebar section={selectedAsset ? 'assets' : section} onNavigate={(next) => { setSection(next); setSelectedAsset(null) }} />
      <div className="pf-main">
        <header className="pf-topbar">
          <div className="pf-breadcrumb"><span>Gestión de inversiones</span><Icon name="chevron" size={14} /><strong>{selectedAsset ? selectedAsset.reference : navigation.find((item) => item.id === section)?.label}</strong></div>
          <div className="pf-topbar-actions">
            <span className="pf-local-label"><i /> Entorno local · datos ficticios</span>
            {searchOpen && <label className="pf-top-search"><Icon name="search" size={16} /><input autoFocus placeholder="Buscar en Pfikus..." onInput={(event) => { const value = event.currentTarget.value; if (value) setSection('assets') }} /><button type="button" aria-label="Cerrar búsqueda" onClick={() => setSearchOpen(false)}><Icon name="close" size={16} /></button></label>}
            {!searchOpen && <button className="pf-icon-button" type="button" aria-label="Buscar" onClick={() => setSearchOpen(true)}><Icon name="search" size={18} /></button>}
            <button className="pf-icon-button pf-notification" type="button" aria-label="Notificaciones"><Icon name="bell" size={18} /><i /></button>
            <span className="pf-top-avatar">UD</span>
          </div>
        </header>
        <main className="pf-main-content">
          <div className="pf-product-heading">
            <span className="pf-product-mark"><Icon name="building" size={23} /></span>
            <div><h2>Gestión de inversiones</h2><p>Activos, inversores y operaciones</p></div>
          </div>
          <nav className="pf-product-nav" aria-label="Secciones de gestión de inversiones">
            {navigation.map((item) => (
              <button type="button" className={(selectedAsset ? item.id === 'assets' : section === item.id) ? 'is-active' : ''} onClick={() => { setSection(item.id); setSelectedAsset(null) }} key={item.id}>
                <Icon name={item.icon} size={16} /><span>{item.label}</span>
              </button>
            ))}
          </nav>
          {selectedAsset ? (
            <AssetDetails
              asset={selectedAsset}
              activeTab={activeDetailTab}
              photos={photoList}
              onBack={() => setSelectedAsset(null)}
              onTabChange={setActiveDetailTab}
            />
          ) : section === 'summary' ? (
            <Dashboard assets={assets} entities={entities} onNavigate={setSection} onOpenAsset={openAsset} />
          ) : section === 'assets' ? (
            <>
              <div className="pf-assets-actions">
                <Button onClick={() => setShowImportDialog(true)}><Icon name="file" size={16} /> Crear a partir de documentos</Button>
              </div>
              <AssetTable assets={assets} onOpenAsset={openAsset} />
            </>
          ) : (
            <EntityPage type={section} entities={entities} />
          )}
        </main>
        <footer className="pf-footer"><span>Pfikus: Investment Assets</span><span>Réplica de portfolio · Datos de muestra locales</span></footer>
      </div>
      {showAddDialog && <AddAssetDialog onClose={() => setShowAddDialog(false)} onCreate={addAsset} />}
      {showImportDialog && <DocumentImportDialog onClose={() => setShowImportDialog(false)} onOpenSample={() => { setShowImportDialog(false); openAsset(assets[0]) }} />}
    </div>
  )
}

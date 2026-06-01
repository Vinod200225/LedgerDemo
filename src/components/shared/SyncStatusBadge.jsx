import { useSync } from '../../context/SyncContext.jsx'

// Demo build: there is no remote sync. The badge simply signals that the data
// shown is local fake/demo data.
export default function SyncStatusBadge() {
  const { status } = useSync()
  const label = status === 'demo' ? 'Demo data' : 'Local only'
  return (
    <span
      title="Showcase build — all data is fake and stored locally"
      className="chip bg-brand-600/20 text-brand-400 select-none"
    >
      <span className="w-1.5 h-1.5 rounded-full bg-brand-400" />
      {label}
    </span>
  )
}

import { useDeferredValue, useState, useTransition } from 'react'
import {
  learningTracks,
  reviewSections,
} from '@/features/learning/data/react-refresh'
import { useUiStore } from '@/state/ui-store'
import { cn } from '@/shared/lib/cn'
import { Card } from '@/shared/ui/Card'
import { StatusPill } from '@/shared/ui/StatusPill'

export function LearningPage() {
  const selectedTrack = useUiStore((state) => state.selectedTrack)
  const setSelectedTrack = useUiStore((state) => state.setSelectedTrack)
  const [search, setSearch] = useState('')

  // El texto del input cambia de inmediato; el filtro pesado puede esperar un poco.
  const deferredSearch = useDeferredValue(search)
  const [isPending, startTransition] = useTransition()

  const normalizedSearch = deferredSearch.trim().toLowerCase()

  const filteredSections = reviewSections.filter((section) => {
    const matchesTrack =
      selectedTrack === 'all' || section.track === selectedTrack

    const matchesSearch =
      normalizedSearch.length === 0 ||
      `${section.title} ${section.summary} ${section.takeaway} ${section.learnInFiles.join(' ')}`
        .toLowerCase()
        .includes(normalizedSearch)

    return matchesTrack && matchesSearch
  })

  return (
    <section className="page-stack">
      <div className="page-header reveal">
        <StatusPill tone="success">Review corto 2022 → 2026</StatusPill>
        <h1>Repaso guiado de React moderno</h1>
        <p>
          Usa esta pantalla para recordar el modelo mental correcto y conectar
          cada idea con archivos concretos del proyecto.
        </p>
      </div>

      <Card className="reveal">
        <div className="toolbar">
          <label className="search-field">
            <span>Buscar tema</span>
            <input
              className="input"
              type="search"
              placeholder="effects, router, pkce, state..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </label>

          <div className="chip-group" aria-label="Seleccion de pista">
            {learningTracks.map((track) => (
              <button
                key={track.id}
                type="button"
                className={cn(
                  'chip',
                  selectedTrack === track.id && 'chip--active',
                )}
                onClick={() => {
                  // startTransition marca este cambio como no urgente.
                  startTransition(() => setSelectedTrack(track.id))
                }}
              >
                {track.label}
              </button>
            ))}
          </div>
        </div>

        <div className="toolbar-meta">
          <span>{filteredSections.length} temas visibles</span>
          {isPending ? <StatusPill tone="warning">Filtrando...</StatusPill> : null}
        </div>
      </Card>

      <div className="grid reveal">
        {filteredSections.map((section) => (
          <Card key={section.id}>
            <div className="card-header">
              <StatusPill tone="neutral">{section.track}</StatusPill>
              <h2>{section.title}</h2>
            </div>
            <p className="card-copy">{section.summary}</p>
            <p className="callout">{section.takeaway}</p>
            <div className="file-pill-list">
              {section.learnInFiles.map((file) => (
                <code key={file} className="file-pill">
                  {file}
                </code>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </section>
  )
}

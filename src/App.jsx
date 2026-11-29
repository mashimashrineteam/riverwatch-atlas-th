import { useCallback, useEffect, useRef, useState } from 'react'
import { BookOpen, ChevronDown, Clapperboard, Languages } from 'lucide-react'
import MapView from './components/MapView'
import LayerRow, { FamilyRow } from './components/LayerRow'
import LayerPanel from './components/LayerPanel'
import LoadingScreen from './components/LoadingScreen'
import NewsPanel from './components/NewsPanel'
import ReferencesPanel from './components/ReferencesPanel'
import Story from './components/Story'
import Timeline from './components/Timeline'
import ShowingBox from './components/ShowingBox'
import SCENES from './config/story.config'
import { parseFile, makeLayer, bboxOf, isReady, featureCount } from './lib/geo'
import { loadContent, toStub } from './lib/load'
import CONFIG, { GROUPS } from './config/layers.config'
import { LANGS, useI18n } from './i18n'

const FAMILIES = new Map(CONFIG.filter(i => i.sublayers).map(i => [i.id, i]))
const LAYERS = CONFIG.flatMap(i => (i.sublayers ? i.sublayers.map(s => ({ ...s, parent: i.id })) : [i]))

function familyOf(id, layers) {
  const meta = FAMILIES.get(id)
  if (!meta) return null
  const children = layers.filter(l => l.parent === id)
  const first = children[0]
  return {
    ...first,
    ...meta,
    id,
    children,
    note: meta.note ?? first.note,
    cite: meta.cite ?? first.cite,
    data: undefined,
    count: children.reduce((n, c) => n + (featureCount(c) ?? 0), 0),
  }
}

export default function App() {
  const { lang, setLang, t } = useI18n()
  const [layers, setLayers] = useState(() => LAYERS.map(toStub))
  const [map, setMap] = useState(null)
  const started = useRef(new Set())

  const zoomTo = layer => {
    const b = layer.bounds ?? (layer.data && bboxOf(layer.data)) // [[south, west], [north, east]]
    if (map && b)
      map.fitBounds(
        [
          [b[0][1], b[0][0]],
          [b[1][1], b[1][0]],
        ],
        { padding: 20 },
      )
  }
  const add = layer => setLayers(ls => [...ls, layer])
  const patch = (id, p) => setLayers(ls => ls.map(l => (l.id === id ? { ...l, ...p } : l)))

  //=============== Preload Layer ================
  useEffect(() => {
    for (const l of layers) {
      if (!l.file || started.current.has(l.id) || (l.status === 'error' && !l.visible)) continue
      started.current.add(l.id)
      patch(l.id, { status: 'loading' })
      loadContent(l).then(
        content => patch(l.id, { ...content, status: undefined }),
        e => {
          started.current.delete(l.id)
          patch(l.id, { status: 'error', error: e.message, visible: false })
        },
      )
    }
  }, [layers])

  // ============== Loading screen on first entry ====================
  const [booted, setBooted] = useState(false)
  const [timedOut, setTimedOut] = useState(false)
  const onSettled = useCallback(() => setBooted(true), [])
  useEffect(() => {
    const t = setTimeout(() => setTimedOut(true), 60000)
    return () => clearTimeout(t)
  }, []) // never block forever
  const [initialIds] = useState(() => new Set(layers.filter(l => l.file).map(l => l.id)))
  const initial = layers.filter(l => initialIds.has(l.id))
  const initialLoaded = initial.filter(l => isReady(l) || l.status === 'error').length
  const ready = (booted && initialLoaded === initial.length) || timedOut

  const [panel, setPanel] = useState({ id: null, open: false })
  const closePanel = useCallback(() => setPanel(p => ({ ...p, open: false })), [])
  const [newsOpen, setNewsOpen] = useState(false)
  const closeNews = useCallback(() => setNewsOpen(false), [])
  const [refsOpen, setRefsOpen] = useState(false)
  const closeRefs = useCallback(() => setRefsOpen(false), [])
  const toggleNews = () => {
    setNewsOpen(o => !o)
    closePanel()
    closeRefs()
  }
  const toggleRefs = () => {
    setRefsOpen(o => !o)
    closePanel()
    closeNews()
  }

  const [choice, setChoice] = useState(null)
  const setRound = useCallback(
    r => setLayers(ls => ls.map(l => (l.timeline ? { ...l, round: typeof r === 'function' ? r(l.round) : r } : l))),
    [],
  )
  const [step, setStep] = useState(null)
  const saved = useRef(null)
  const goTo = useCallback(
    n => {
      const scene = SCENES[n]
      setStep(n)
      setLayers(ls => ls.map(l => ({ ...l, visible: scene.layers.includes(l.id), sample: scene.sample?.[l.id] })))
      const camera = SCENES.slice(0, n + 1).findLast(s => s.camera)?.camera
      if (!map || !camera) return
      const h = map.getContainer().clientHeight
      map.fitBounds(camera.bounds, {
        padding: { top: 40, right: 40, left: 40, bottom: Math.round(h * 0.3) },
        duration: 3500,
        essential: true,
      })
    },
    [map],
  )
  const startStory = useCallback(() => {
    saved.current = new Map(layers.map(l => [l.id, l.visible]))
    closePanel()
    setNewsOpen(false)
    goTo(0)
  }, [layers, goTo, closePanel])
  const endStory = useCallback(() => {
    setStep(null)
    setLayers(ls => ls.map(l => ({ ...l, visible: saved.current?.get(l.id) ?? l.visible, sample: undefined })))
  }, [])
  const autoStarted = useRef(false)
  useEffect(() => {
    if (!ready || choice !== 'tour' || autoStarted.current) return
    autoStarted.current = true
    startStory()
  }, [ready, choice, startStory])

  const importFiles = async files => {
    for (const file of files) {
      try {
        const layer = makeLayer(file.name, await parseFile(file))
        add(layer)
        zoomTo(layer)
      } catch (e) {
        console.warn(`Could not import ${file.name}: ${e.message}`)
      }
    }
  }

  const timeline = layers.find(l => l.timeline && l.visible && l.data?.rounds?.length)

  return (
    <div
      className="flex h-screen text-sm text-ink"
      onDragOver={e => e.preventDefault()}
      onDrop={e => {
        e.preventDefault()
        importFiles([...e.dataTransfer.files])
      }}
    >
      <aside className="sidebar flex w-72 flex-col gap-4">
        <div className="flex items-center gap-2">
          <h1 className="flex-1 font-semibold">RiverWatch Atlas TH</h1>
          <button
            className="icon-btn"
            onClick={() => setLang(LANGS.find(l => l !== lang))}
            title={t('switchLang')}
            aria-label={t('switchLang')}
          >
            <Languages className="size-4" aria-hidden="true" />
          </button>
          <button
            className="icon-btn"
            onClick={startStory}
            disabled={!ready || step != null}
            title={t('playTour')}
            aria-label={t('playTour')}
          >
            <Clapperboard className="size-4" aria-hidden="true" />
          </button>
          <button className="icon-btn" onClick={toggleRefs} title={t('references')} aria-label={t('references')}>
            <BookOpen className="size-4" aria-hidden="true" />
          </button>
        </div>
        {[...GROUPS, 'other'].map(g => {
          const inGroup = layers.filter(l => !l.control && (l.group ?? 'other') === g)
          return (
            inGroup.length > 0 && (
              <details key={g} open className="group/section space-y-2">
                <summary className="disclosure">
                  <h2 className="eyebrow flex-1">{t(`groups.${g}`)}</h2>
                  <span className="subtle tabular-nums">
                    {inGroup.filter(l => l.visible).length}/{inGroup.length}
                  </span>
                  <ChevronDown
                    className="size-3.5 text-faint transition-transform group-open/section:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <ul className="space-y-2">
                  {inGroup.map((l, i) => {
                    const id = l.parent ?? l.id
                    const active = panel.open && panel.id === id
                    const readMore = () => {
                      setPanel({ id, open: !active })
                      closeNews()
                      closeRefs()
                    }
                    if (l.parent)
                      return inGroup.findIndex(x => x.parent === l.parent) === i ? (
                        <FamilyRow
                          key={id}
                          family={familyOf(id, layers)}
                          active={active}
                          onChange={patch}
                          onReadMore={readMore}
                        />
                      ) : null
                    return (
                      <LayerRow
                        key={l.id}
                        layer={l}
                        active={active}
                        onChange={p => patch(l.id, p)}
                        onReadMore={readMore}
                      />
                    )
                  })}
                </ul>
              </details>
            )
          )
        })}
      </aside>

      <main className="relative flex-1 overflow-hidden">
        <MapView
          layers={layers}
          onReady={setMap}
          onChange={patch}
          onSettled={onSettled}
          onNews={toggleNews}
          newsOpen={newsOpen}
        />
        <LayerPanel
          layer={layers.find(l => l.id === panel.id) ?? familyOf(panel.id, layers)}
          open={panel.open}
          onClose={closePanel}
        />
        <NewsPanel open={newsOpen} onClose={closeNews} />
        <ReferencesPanel layers={layers} open={refsOpen} onClose={closeRefs} />
        {step != null && <Story step={step} layers={layers} onStep={goTo} onEnd={endStory} />}
        {step == null && (
          <div className="pointer-events-none absolute inset-x-2 bottom-2 z-bottom-bar flex items-end gap-2 pr-10">
            <ShowingBox layers={layers} />
            {timeline && (
              <div className="flex min-w-0 flex-1 justify-center">
                <Timeline layer={timeline} onRound={setRound} onClose={() => patch(timeline.id, { visible: false })} />
              </div>
            )}
          </div>
        )}
      </main>
      <LoadingScreen
        ready={ready}
        done={ready && choice != null}
        loaded={initialLoaded}
        total={initial.length}
        onChoose={setChoice}
      />
    </div>
  )
}

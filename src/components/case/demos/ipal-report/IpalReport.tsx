import { ArrowPathIcon, CheckIcon, MapPinIcon, MinusIcon, PaperAirplaneIcon, PhotoIcon, PlusIcon, XMarkIcon } from '@heroicons/react/16/solid'
import { Bar, Button, Collapse, Field, Stage, States, Text, Window, type Act, type Layout } from '@/components/stageshow/kit'
import { Mark, Note, PixelGround, type GroundMap } from '@/components/case/demos/case-shared/Ground'
import './ipal.css'

/* IPAL GIS, the "Lapor Masalah" page as designed in Figma: the map on the left, the
   report form on the right. A citizen picks a manhole on the map, its ID and location
   fill themselves, they describe the problem, add a photo, answer the sum and send. */

type S = {
  picked: boolean
  popup: boolean
  note1: boolean
  focus: '' | 'desc' | 'sum'
  desc: string
  photo: boolean
  sum: string
  sent: boolean
  ticket: boolean
  mark2: boolean
}

const initial: S = { picked: false, popup: false, note1: false, focus: '', desc: '', photo: false, sum: '', sent: false, ticket: false, mark2: false }
const POSTER: S = { picked: true, popup: true, note1: false, focus: '', desc: 'Air meluap dari manhole', photo: true, sum: '12', sent: true, ticket: true, mark2: true }

const PINK = '#d4447a'
const PINK_LIGHT = '#f6bed0'

const GROUND: Record<Layout, GroundMap> = {
  wide: [
    'LcSSSSSSSSSSSSSSSCcSLL',
    'SC.SSSSSSSSSSSSSSSSCc.',
    'Cc....................',
    'SL....................',
    'Sc....................',
    'c.....................',
    '......................',
    'LC....................',
    'SS....................',
    'cS....................',
    'SL....................',
    'CS....................',
    'SS....................',
    'LS....................',
  ],
  compact: ['LLcCSSSSSSSSCLc', 'S..............', 'C..............', 'c..............', 'L..............', 'S..............', 'S..............', 'C..............', 'c..............', 'L..............', 'S..............', 'C..............', 'S..............', 'S..............', 'L..............', 'c..............', 'S..............', 'L..............', 'S..............'],
}

const REST = { wide: { x: 330, y: 520 }, compact: { x: 120, y: 330 } }

/* a quiet street map, green manholes along a line, one picked */
function MapArt({ picked }: { picked: boolean }) {
  const dots = [[150, 300], [166, 330], [178, 360], [170, 392], [160, 424]]
  return (
    <svg className="ip-map-art" width="340" height="460" viewBox="0 0 340 460" aria-hidden>
      <rect width="340" height="460" fill="#eef0f2" />
      {[[20, 40, 110, 80], [170, 30, 130, 90], [20, 160, 80, 90], [210, 170, 110, 100], [30, 300, 80, 120], [220, 320, 100, 110]].map(([x, y, w, h], i) => (
        <rect key={i} x={x} y={y} width={w} height={h} rx="3" fill={i % 2 ? '#f4ecdc' : '#e6e9ec'} />
      ))}
      <path d="M-10 140 C 110 130, 220 150, 350 140" stroke="#fff" strokeWidth="14" fill="none" />
      <path d="M-10 286 C 120 270, 230 300, 350 292" stroke="#fff" strokeWidth="12" fill="none" />
      <path d="M150 -10 C 140 120, 160 300, 150 470" stroke="#fff" strokeWidth="11" fill="none" />
      <path d="M300 -10 L 310 470" stroke="#fff" strokeWidth="8" fill="none" />
      <path d="M40 210 L 150 300" stroke="#e0a100" strokeWidth="2.5" fill="none" />
      <path d="M150 300 L 300 250" stroke="#1f9d55" strokeWidth="2.5" fill="none" />
      {dots.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="5" fill="#22a35a" stroke="#fff" strokeWidth="1.5" />
      ))}
      <g className="ip-pin" data-on={picked}>
        <path d="M150 300 c-12 -14 -18 -22 -18 -32 a18 18 0 0 1 36 0 c0 10 -6 18 -18 32z" fill="#c8312d" />
        <circle cx="150" cy="268" r="6.5" fill="#fff" />
      </g>
    </svg>
  )
}

async function script(a: Act<S>) {
  const wide = a.layout === 'wide'
  if (wide) {
    await a.wait(700)
    await a.move('manhole')
    await a.wait(200)
    await a.click()
    await a.set({ picked: true, popup: true })
    await a.wait(500)
    await a.set({ note1: true })
    await a.move('rest')
    await a.wait(2400)
    await a.set({ note1: false })
  } else {
    await a.wait(900)
  }

  await a.click('desc')
  await a.set({ focus: 'desc' })
  await a.wait(200)
  await a.type('desc', 'Air meluap dari manhole')
  await a.wait(300)
  if (wide) {
    await a.click('photo')
    await a.set({ focus: '', photo: true })
    await a.wait(500)
  }
  await a.click('sum')
  await a.set({ focus: 'sum' })
  await a.wait(200)
  await a.type('sum', '12')
  await a.wait(350)

  await a.click('send')
  await a.set({ focus: '', sent: true })
  await a.wait(350)
  await a.set({ ticket: true })
  await a.wait(400)
  await a.set({ mark2: true })
  await a.move('rest')
  await a.wait(2600)

  // "Buat laporan baru": the form clears and the map lets go of the manhole
  await a.move('again')
  await a.wait(150)
  await a.click()
  await a.set({ mark2: false, ticket: false, popup: false })
  await a.wait(250)
  await a.set({ sent: false, photo: false, picked: false })
  await a.snap({ desc: '', sum: '' })
  await a.move('rest')
  await a.wait(500)
}

export function IpalReport() {
  return (
    <Stage
      width={820}
      height={560}
      compact={{ below: 620, width: 358, height: 350 }}
      initial={initial}
      poster={POSTER}
      script={script}
      accent="#2563eb"
      cursor={{ at: REST }}
      className="ip"
    >
      {(s, rect, layout) => {
        const wide = layout === 'wide'
        const ids = rect('ids')
        const send = rect('send')
        // the phone column shows the form only, its asset already picked on the map
        const picked = s.picked || !wide
        return (
          <>
            <PixelGround map={GROUND[layout]} cell={wide ? 40 : 24} color={PINK} light={PINK_LIGHT} />
            <Window url="bpalpjk.jogjaprov.go.id/ipal/lapor" urlShape="pill" className="ip-window">
              <header className="ip-head">
                <span className="ip-emblem" />
                <span className="ip-org">{wide ? 'Balai Pengelolaan Air Limbah' : 'BPALPJK'}</span>
                <nav className="ip-nav">
                  {wide && <span>Beranda</span>}
                  <span className="ip-nav-on">Lapor Masalah</span>
                </nav>
              </header>
              <div className="ip-body">
                {wide && (
                  <div className="ip-map">
                    <MapArt picked={s.picked} />
                    <div className="ip-asset" data-on={s.picked}>
                      <span className="ip-asset-id">MH-001</span>
                      <span className="ip-asset-sub">Jetis · Gowongan</span>
                    </div>
                    <div className="ip-popup" data-on={s.popup}>
                      <div className="ip-popup-head">
                        <span>
                          <span className="ip-cap">ID manhole</span>
                          <span className="ip-popup-id">MH-001</span>
                        </span>
                        <XMarkIcon className="ip-popup-x" />
                      </div>
                      <div className="ip-popup-grid">
                        <span>
                          <span className="ip-cap">Kondisi</span>Lancar
                        </span>
                        <span>
                          <span className="ip-cap">Klasifikasi</span>Risiko Sedang
                        </span>
                      </div>
                    </div>
                    <span className="ip-hit" data-target="manhole" data-cursor="pointer" />
                    <div className="ip-zoom">
                      <span><PlusIcon /></span>
                      <span><MinusIcon /></span>
                    </div>
                  </div>
                )}

                <div className="ip-form">
                  <div className="ip-form-title">Lapor Masalah Jaringan IPAL</div>
                  <div className="ip-row" data-target="ids">
                    <div className="ip-ro">
                      <span className="ip-label">ID IPAL</span>
                      <span className="ip-ro-box" data-filled={picked}>
                        <span className="ip-ro-val">{picked ? 'MH-001' : 'Pilih di peta'}</span>
                      </span>
                    </div>
                    <div className="ip-ro">
                      <span className="ip-label">Titik Lokasi</span>
                      <span className="ip-ro-box" data-filled={picked}>
                        <MapPinIcon className="ip-ro-icon" />
                        <span className="ip-ro-val">{picked ? '-7.7618, 110.3782' : 'Otomatis'}</span>
                      </span>
                    </div>
                  </div>
                  <Field label="Deskripsi Laporan" value={s.desc} placeholder="Jelaskan detail masalah…" focused={s.focus === 'desc'} box={{ 'data-target': 'desc', 'data-cursor': 'ibeam' }} />
                  <div className="ip-split">
                    <div className="ip-photo">
                      <span className="ip-label">Foto</span>
                      <div className="ip-drop" data-target="photo" data-cursor="pointer">
                        <span className="ip-thumb" data-on={s.photo}>
                          <PhotoIcon />
                        </span>
                        <span className="ip-drop-bar" data-on={s.photo}>
                          <Bar w={54} h={6} tone={2} />
                        </span>
                      </div>
                    </div>
                    <div>
                      <span className="ip-label ip-verify-label">Verifikasi</span>
                      <div className="ip-verify">
                        <Text className="ip-verify-q">3 + 9 =</Text>
                        <Field value={s.sum} focused={s.focus === 'sum'} className="ip-sum" box={{ 'data-target': 'sum', 'data-cursor': 'ibeam' }} />
                        <ArrowPathIcon className="ip-verify-icon" />
                      </div>
                    </div>
                  </div>
                  <Button variant="primary" size="large" className="ip-send" data-target="send" icon={<States value={s.sent ? 'ok' : 'send'} states={{ send: <PaperAirplaneIcon />, ok: <CheckIcon /> }} />}>
                    {s.sent ? 'Laporan terkirim' : 'Kirim Laporan'}
                  </Button>
                  <Collapse open={s.ticket}>
                    <div className="ip-ticket">
                      <span className="ip-ticket-id">ADU-20260522-00012</span>
                      <span className="ip-again" data-target="again" data-cursor="pointer">
                        Buat laporan baru
                      </span>
                    </div>
                  </Collapse>
                </div>
              </div>
            </Window>

            <Mark n={1} at={ids} show={wide ? s.picked : true} pad={6} />
            <Note show={s.note1 && wide} style={{ left: ids.x - 226, top: ids.y + 14, width: 200 }}>
              Picked on the map, so nobody has to know an asset ID or coordinates.
            </Note>
            <Mark n={2} at={send} show={s.mark2} pad={5} />
            <Note show={s.mark2 && wide} style={{ left: ids.x - 226, top: ids.y + 14, width: 200 }}>
              No account needed. A sentence, a photo and a sum, then it’s on an officer’s list.
            </Note>
            <span data-target="rest" style={{ position: 'absolute', left: REST[layout].x, top: REST[layout].y }} />
          </>
        )
      }}
    </Stage>
  )
}

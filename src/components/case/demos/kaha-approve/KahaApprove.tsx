import { ArrowUturnLeftIcon, ChatBubbleLeftEllipsisIcon, CheckIcon, CodeBracketIcon, EyeIcon, FolderIcon, PhoneIcon, PhotoIcon, Squares2X2Icon, TrashIcon, UsersIcon, BuildingOffice2Icon } from '@heroicons/react/16/solid'
import { Avatar, Bar, Roll, Stage, Text, Toast, Window, type Act, type Layout } from '@/components/stageshow/kit'
import { Mark, Note, PixelGround, type GroundMap } from '@/components/case/demos/case-shared/Ground'
import './kaha.css'

/* Kahasolusi's CMS as designed in Figma ("Manajemen ..." pages): a client's feedback
   waits for an admin, one click puts it live, the counts follow, and the quote shows
   on the homepage in the site's own testimonial card. Undo is the reset. */

type S = { note1: boolean; approved: boolean; toast: boolean; site: boolean; mark2: boolean }

const initial: S = { note1: true, approved: false, toast: false, site: false, mark2: false }
const POSTER: S = { note1: false, approved: true, toast: true, site: true, mark2: true }

const PINK = '#d4447a'
const PINK_LIGHT = '#f6bed0'
const QUOTE = 'Sangat membantu! Cepat, dapat diandalkan, dan profesional.'

const GROUND: Record<Layout, GroundMap> = {
  wide: [
    'cLSSSSSSSSSSSSSSSCcSSL',
    'CS.SSSSSSSSSSSSSSSSCc.',
    'Sc....................',
    'SL....................',
    'cS....................',
    'L.....................',
    '......................',
    'cC....................',
    'SS....................',
    'SL....................',
    'cS....................',
    'CS....................',
    'SS....................',
    'LS....................',
  ],
  compact: ['LLcCSSSSSSSSCLc', 'S..............', 'C..............', 'c..............', 'L..............', 'S..............', 'S..............', 'C..............', 'c..............', 'L..............', 'S.............c', 'C............cS', 'S...........cSS', 'SSccLSScSSLcSSS', 'LSSSSScSSSSSSCL', 'cSSLccSSSSLSScS', 'SSSSSSSSSSSSSSS', 'LcSSSSSSSSSSSSS'],
}

const REST = { wide: { x: 420, y: 520 }, compact: { x: 300, y: 160 } }

const NAV: { group?: string; icon?: React.ReactNode; label: string; on?: boolean }[] = [
  { icon: <Squares2X2Icon />, label: 'Dashboard' },
  { group: 'Proyek', icon: <FolderIcon />, label: 'Portfolio' },
  { icon: <CodeBracketIcon />, label: 'Teknologi' },
  { icon: <UsersIcon />, label: 'SDM' },
  { group: 'Perusahaan', icon: <BuildingOffice2Icon />, label: 'Profil Perusahaan' },
  { group: 'Komunikasi', icon: <PhotoIcon />, label: 'Multimedia' },
  { icon: <PhoneIcon />, label: 'Contact CTA' },
  { icon: <ChatBubbleLeftEllipsisIcon />, label: 'Feedback', on: true },
]

async function script(a: Act<S>) {
  await a.wait(2600)
  await a.set({ note1: false })
  await a.move('approve')
  await a.wait(200)
  await a.click()
  await a.set({ approved: true })
  await a.wait(450)
  await a.set({ toast: true })
  await a.wait(350)
  await a.set({ site: true })
  await a.wait(700)
  await a.set({ mark2: true })
  await a.move('rest')
  await a.wait(2600)

  // Undo is the reset: the feedback goes back to waiting, and off the homepage.
  await a.move({ at: 'undo', x: 0.1, y: 0.5 })
  await a.wait(150)
  await a.click()
  await a.set({ toast: false, mark2: false, site: false })
  await a.wait(150)
  await a.set({ approved: false })
  await a.wait(700)
  await a.set({ note1: true })
  await a.move('rest')
  await a.wait(300)
}

function Logo() {
  return (
    <div className="kh-logo">
      <span className="kh-logo-mark">K</span>
      <span className="kh-logo-word">
        KAHA<small>SOLUTION</small>
      </span>
    </div>
  )
}

export function KahaApprove() {
  return (
    <Stage width={820} height={560} compact={{ below: 620, width: 358, height: 500 }} initial={initial} poster={POSTER} script={script} accent="#1f5eff" cursor={{ at: REST }} className="kh">
      {(s, rect, layout) => {
        const wide = layout === 'wide'
        const row = rect('pending')
        const site = rect('site')
        return (
          <>
            <PixelGround map={GROUND[layout]} cell={wide ? 40 : 24} color={PINK} light={PINK_LIGHT} />
            <Window url="kahasolusi.com/admin/feedback" urlShape="pill" className="kh-window">
              <div className="kh-body">
                {wide && (
                  <aside className="kh-side">
                    <Logo />
                    {NAV.map((n) => (
                      <div key={n.label}>
                        {n.group && <div className="kh-group">{n.group}</div>}
                        <div className="kh-nav" data-on={n.on || undefined}>
                          {n.icon}
                          <span>{n.label}</span>
                        </div>
                      </div>
                    ))}
                  </aside>
                )}
                <main className="kh-main">
                  <div className="kh-title">Manajemen Feedback</div>
                  <div className="kh-sub">Kelola testimoni klien sebelum tampil di website</div>
                  <div className="kh-table">
                    <div className="kh-table-title">Daftar Feedback</div>
                    <div className="kh-tr kh-th">
                      <span>Klien</span>
                      {wide && <span>Testimoni</span>}
                      <span>Status</span>
                      <span>Aksi</span>
                    </div>
                    <div className="kh-tr" data-target="pending">
                      <span className="kh-client">
                        <Avatar name="Sarah Mediana" size={28} />
                        <span className="kh-client-text">
                          <span className="kh-client-name">Sarah Mediana</span>
                          <span className="kh-client-role">CEO Alternativa</span>
                        </span>
                      </span>
                      {wide && <Text className="kh-quote">{QUOTE}</Text>}
                      <span>
                        <span className="kh-pill" data-tone={s.approved ? 'ok' : 'wait'}>
                          <Roll>{s.approved ? 'Tayang' : 'Menunggu'}</Roll>
                        </span>
                      </span>
                      <span className="kh-acts">
                        <EyeIcon className="kh-act" />
                        <span className="kh-approve" data-gone={s.approved} data-target="approve" data-cursor="pointer">
                          <CheckIcon />
                        </span>
                        {wide && <TrashIcon className="kh-act kh-act--del" />}
                      </span>
                    </div>
                    {(wide ? [['Budi Santoso', 'IT Lead Universitas XYZ'], ['Tiana Rosa', 'CEO Efektiva']] : [['Budi Santoso', 'IT Lead Universitas XYZ']]).map(([n, r]) => (
                      <div key={n} className="kh-tr kh-tr--quiet">
                        <span className="kh-client">
                          <Avatar name={n} size={28} />
                          <span className="kh-client-text">
                            <span className="kh-client-name">{n}</span>
                            <span className="kh-client-role">{r}</span>
                          </span>
                        </span>
                        {wide && (
                          <span className="kh-quote-bars">
                            <Bar w={140} h={6} tone={2} />
                          </span>
                        )}
                        <span>
                          <span className="kh-pill" data-tone="ok">
                            Tayang
                          </span>
                        </span>
                        <span className="kh-acts">
                          <EyeIcon className="kh-act" />
                          <span className="kh-approve-slot" />
                          {wide && <TrashIcon className="kh-act kh-act--del" />}
                        </span>
                      </div>
                    ))}
                  </div>
                </main>
              </div>
            </Window>

            {/* the company homepage's testimonial card, where approved feedback lands */}
            <div className="kh-site" data-show={s.site} data-target="site">
              <span className="kh-site-tab">“</span>
              <div className="kh-site-quote">“{QUOTE}”</div>
              <div className="kh-site-rule" />
              <div className="kh-site-who">
                <Avatar name="Sarah Mediana" size={28} />
                <span className="kh-client-text">
                  <span className="kh-client-name">Sarah Mediana</span>
                  <span className="kh-client-role">CEO Alternativa</span>
                </span>
              </div>
            </div>

            <Toast
              show={s.toast}
              className="kh-toast"
              icon={<CheckIcon />}
              action={
                <span className="kh-undo" data-target="undo" data-cursor="pointer">
                  <ArrowUturnLeftIcon />
                  Urungkan
                </span>
              }
            >
              Feedback ditayangkan
            </Toast>

            <Mark n={1} at={row} show pad={4} />
            <Note show={s.note1} style={wide ? { left: row.x + 150, top: row.y + row.height + 18 } : { left: 24, top: row.y + row.height + 18 }}>
              Anyone can send feedback. It waits here until an admin approves it.
            </Note>
            <Mark n={2} at={site} show={s.mark2} pad={0} radius={16} />
            <Note show={s.mark2 && wide} style={{ left: site.x - 222, top: site.y + 10, width: 200 }}>
              Approved, it’s on the homepage in the client’s own words.
            </Note>
            <span data-target="rest" style={{ position: 'absolute', left: REST[layout].x, top: REST[layout].y }} />
          </>
        )
      }}
    </Stage>
  )
}

import { useEffect, useState } from 'react'
import { DownloadSimple } from '@phosphor-icons/react'
import JournalHeader from '@/components/JournalHeader'
import Hero from '@/sections/Hero'
import Timeline from '@/sections/Timeline'
import Gallery from '@/sections/Gallery'
import { useJournal } from '@/hooks/useJournal'
import './App.css'

export default function App() {
  const { memories, storageError } = useJournal()
  const [toast, setToast] = useState('')

  useEffect(() => {
    if (!storageError) return
    const timeout = window.setTimeout(() => setToast(storageError), 0)
    return () => window.clearTimeout(timeout)
  }, [storageError])
  useEffect(() => {
    if (!toast) return
    const timeout = window.setTimeout(() => setToast(''), 4500)
    return () => window.clearTimeout(timeout)
  }, [toast])

  const exportBackup = () => {
    const payload = JSON.stringify({ version: 1, exportedAt: new Date().toISOString(), memories }, null, 2)
    const url = URL.createObjectURL(new Blob([payload], { type: 'application/json' }))
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = `nuestra-historia-${new Date().toISOString().slice(0, 10)}.json`
    anchor.click()
    URL.revokeObjectURL(url)
    setToast('Copia de seguridad descargada.')
  }

  return (
    <div className="app-shell">
      <JournalHeader />
      <main>
        <Hero />
        <Timeline memories={memories} />
        <Gallery memories={memories} />
      </main>
      <footer className="site-footer">
        <section className="footer-closing" aria-label="Seguir escribiendo nuestra historia">
          <img src="./media/cascada/foto-06.webp" alt="Dulce y Félix juntos en su cita de La Cascada" loading="lazy" />
          <div className="footer-closing-wash" aria-hidden="true" />
          <div className="footer-closing-copy"><span className="eyebrow">ESTO NO ES UN FINAL</span><h2>Y la mejor parte<br /><em>es que falta tanto.</em></h2></div>
        </section>
        <div className="footer-paper">
          <div className="footer-message"><span>D <i>&</i> F</span><p>Hecho para guardar todo aquello<br />que no queremos olvidar.</p></div>
          <div className="backup-area"><div><span className="eyebrow">VUESTRO ARCHIVO, SIEMPRE CON VOSOTROS</span><p>Los recuerdos se guardan en este navegador. Exportad una copia para conservarlos o pasarlos a otro dispositivo.</p></div><div className="backup-actions"><button className="button button-outline" type="button" onClick={exportBackup}><DownloadSimple size={17} weight="light" aria-hidden="true" />Exportar copia</button></div></div>
          <div className="footer-meta"><span>DULCEYFELIX.DATE · NUESTRO DIARIO</span><a href="./CREDITS.md" target="_blank" rel="noreferrer">Créditos de las fotografías</a></div>
        </div>
      </footer>
      {toast && <div className="toast" role="status">{toast}</div>}
    </div>
  )
}

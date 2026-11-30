import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { EditorialImage } from './EditorialImage'

export function PageHero({ label, title, intro, artwork, action }: {
  label: string
  title: ReactNode
  intro: string
  artwork: Parameters<typeof EditorialImage>[0]['kind']
  action: { text: string; to: string }
}) {
  return <section className="el-wrap el-hero el-page-hero" aria-labelledby="page-title">
    <div className="el-hero-copy">
      <p className="el-kicker">{label}</p>
      <h1 id="page-title">{title}</h1>
      <p className="el-lead">{intro}</p>
      <div className="el-actions">
        <Link className="el-button" to={action.to}>{action.text}</Link>
      </div>
    </div>
    <EditorialImage kind={artwork} />
  </section>
}

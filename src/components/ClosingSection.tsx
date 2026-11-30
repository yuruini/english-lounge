import type { ReactNode } from 'react'

export function ClosingSection({ id, title, description, children }: {
  id: string
  title: ReactNode
  description: string
  children: ReactNode
}) {
  return <section className="el-close" id={id} aria-labelledby={`${id}-title`} tabIndex={-1}>
    <div className="el-wrap el-close-inner">
      <span className="el-close-mark" aria-hidden="true">“</span>
      <div>
        <h2 className="el-title" id={`${id}-title`}>{title}</h2>
        <p>{description}</p>
        {children}
      </div>
    </div>
  </section>
}

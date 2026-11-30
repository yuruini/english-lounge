export type EventPhoto = {
  file: string // Path relative to public/, e.g. assets/images/conversations.webp
  alt: string
}

type Artwork = 'hero' | 'conversations' | 'social' | 'special'

export function EditorialImage({ kind, photo, priority = false }: {
  kind: Artwork
  photo?: EventPhoto | null
  priority?: boolean
}) {
  return <div className={`el-art el-art--${kind}`}>
    {photo ? <img
      src={`${import.meta.env.BASE_URL}${photo.file}`}
      alt={photo.alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
    /> : <div className="el-artwork" aria-hidden="true">
      <span className="el-artwork-first" />
      <span className="el-artwork-second" />
      <span className="el-artwork-mark">“</span>
    </div>}
  </div>
}

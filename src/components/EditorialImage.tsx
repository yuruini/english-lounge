import type { EventPhoto } from '../data/photos'

const photoDirectory = `${import.meta.env.BASE_URL}assets/images/`

export const heroPhotoSizes = '(max-width: 760px) 94vw, (max-width: 1440px) 50vw, 700px'

export function Photo({ photo, sizes, className, priority = false }: {
  photo: EventPhoto
  sizes: string
  className?: string
  priority?: boolean
}) {
  const source = `${photoDirectory}${photo.name}`

  return <img
    className={className}
    src={`${source}.webp`}
    srcSet={`${source}-640.webp 640w, ${source}.webp ${photo.width}w`}
    sizes={sizes}
    width={photo.width}
    height={photo.height}
    alt={photo.alt}
    style={{ objectPosition: photo.position }}
    loading={priority ? 'eager' : 'lazy'}
    fetchPriority={priority ? 'high' : undefined}
    decoding="async"
  />
}

export function EditorialImage(props: Parameters<typeof Photo>[0]) {
  return <div className="el-art"><Photo {...props} /></div>
}

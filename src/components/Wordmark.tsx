import { Link } from 'react-router-dom'

export function Wordmark() {
  return <Link to="/" className="wordmark">
    <img src={`${import.meta.env.BASE_URL}assets/logo/english-lounge.svg`}
      width={1080} height={689} alt="English Lounge home" />
  </Link>
}

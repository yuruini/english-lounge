import { Link } from 'react-router-dom'

export function Wordmark() {
  return <Link to="/" className="wordmark">
    <img src={`${import.meta.env.BASE_URL}assets/logo/english-lounge.webp`}
      width={336} height={217} alt="English Lounge home" />
  </Link>
}

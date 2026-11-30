import { Link } from 'react-router-dom'

export function Wordmark() {
  return <Link to="/" className="wordmark" aria-label="English Lounge home">
    <span>EL</span><small>ENGLISH LOUNGE<br /><span lang="zh-Hans">易言</span></small>
  </Link>
}

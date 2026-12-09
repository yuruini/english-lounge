import { Link } from 'react-router-dom'

export function Wordmark() {
  return <Link to="/" className="wordmark">
    <span>EL</span><small>ENGLISH LOUNGE<br /><span lang="zh-Hans">易言</span><span className="sr-only"> home</span></small>
  </Link>
}

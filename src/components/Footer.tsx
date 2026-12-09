import { Link } from 'react-router-dom'
import { contact } from '../data/contact'
import { navigationLinks } from '../data/navigation'
import { Wordmark } from './Wordmark'

export function Footer() {
  return <footer className="el-footer">
    <div className="el-wrap el-footer-inner">
      <div><Wordmark /><p>Dalian, China</p></div>
      <nav aria-label="Footer navigation">
        {navigationLinks.map(([label, href]) => <Link key={href} to={href}>{label}</Link>)}
      </nav>
      <div className="el-footer-contact">
        <a href={`mailto:${contact.email}`}>{contact.email}</a>
        <p>© {new Date().getFullYear()} English Lounge</p>
      </div>
    </div>
  </footer>
}

import { useState } from 'react'
import {
  ArrowDown, ArrowRight, ArrowUpRight, BookOpen, BookOpenText, Camera, Check, Copy,
  Globe, Mail, MessageCircle, Minus, Music2, Plus, ScanLine, type LucideIcon,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { contact, optionalSocialAccounts } from '../data/contact'
import './join.css'

const contactAnchor = '#join-contact'
const artwork = `${import.meta.env.BASE_URL}assets/images/el-editorial`

const steps = [
  { title: 'Connect', description: 'Follow our social accounts or find us on WeChat.', link: 'Find us online', to: contactAnchor },
  { title: 'Find an event', description: 'Browse our upcoming weekly sessions and special events.', link: 'See upcoming events', to: '/events' },
  { title: 'Come say hello', description: 'Follow your event’s registration instructions and meet us there.' },
]

const questions = [
  {
    question: 'Can I come alone?',
    answer: 'Absolutely. You don’t need to bring a friend. English Lounge is a place to meet new people.',
  },
  {
    question: 'Do I need to speak fluent English?',
    answer: 'No. Being willing to communicate is what matters. Our gatherings are a chance to use English in a relaxed social setting.',
  },
  {
    question: 'What kind of activities do you organize?',
    answer: 'We host weekly casual socials, themed conversations, games, cultural activities, and larger special events.',
  },
  {
    question: 'How do I find the next event?',
    answer: <>Visit the <Link className="el-inline-link" to="/events">Events page</Link> for current dates, locations, prices, and registration details.</>,
  },
]

const exploreLinks = [
  { label: 'Upcoming Events', to: '/events' },
  { label: 'Recent Activities', to: '/highlights' },
  { label: 'About EL', to: '/about' },
]

function SearchChannel({ icon: Icon, label, searchTerm, instruction }: {
  icon: LucideIcon
  label: string
  searchTerm: string
  instruction: string
}) {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'failed'>('idle')

  async function copySearchTerm() {
    try {
      await navigator.clipboard.writeText(searchTerm)
      setCopyStatus('copied')
    } catch {
      setCopyStatus('failed')
    }
  }

  return <li className="join-channel">
    <Icon className="join-channel-icon" size={20} aria-hidden="true" />
    <div className="join-channel-text">
      <h4>{label}</h4>
      <strong lang="zh-Hans">{searchTerm}</strong>
      <p>{instruction}</p>
      <p role="status" className={copyStatus === 'failed' ? 'join-copy-error' : 'sr-only'}>
        {copyStatus === 'copied' && `Copied the ${label} search term.`}
        {copyStatus === 'failed' && 'Select and copy the search term above.'}
      </p>
    </div>
    <button className="join-copy" type="button" onClick={copySearchTerm}
      aria-label={copyStatus === 'copied' ? `Copied. Copy search term for ${label} again` : `Copy search term for ${label}`}>
      {copyStatus === 'copied' ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
      {copyStatus === 'copied' ? 'Copied' : 'Copy'}
    </button>
  </li>
}

function DirectChannel({ icon: Icon, label, value, href }: {
  icon: LucideIcon
  label: string
  value: string
  href: string
}) {
  return <li>
    <a className="join-channel join-channel-link" href={href}>
      <Icon className="join-channel-icon" size={20} aria-hidden="true" />
      <div className="join-channel-text">
        <h4>{label}</h4>
        <strong>{value}</strong>
      </div>
      <ArrowUpRight size={17} aria-hidden="true" />
    </a>
  </li>
}

function ContactDirectory() {
  return <section className="el-wrap join-section" aria-labelledby="join-contact">
    <h2 className="el-title join-contact-title" id="join-contact" tabIndex={-1}>Connect <em>with us.</em></h2>
    <div className="join-contact-grid">
      <section className="join-wechat" aria-labelledby="join-wechat-title">
        <MessageCircle className="join-wechat-icon" size={28} strokeWidth={1.5} aria-hidden="true" />
        <div>
          <h3 id="join-wechat-title">WeChat</h3>
          <p>Our main contact channel</p>
        </div>
        {contact.wechat.qrImage ? (
          <img className="join-qr" src={`${import.meta.env.BASE_URL}${contact.wechat.qrImage}`}
            alt="Scan this QR code in WeChat to connect with English Lounge" loading="lazy" />
        ) : (
          <div className="join-qr join-qr-placeholder">
            <ScanLine size={34} strokeWidth={1.3} aria-hidden="true" />
            <span>WeChat QR code — coming soon</span>
          </div>
        )}
        <p className="join-wechat-note">
          {contact.wechat.qrImage ? 'Open WeChat and scan to connect.' : <>In the meantime, search <strong lang="zh-Hans">{contact.wechat.officialAccount}</strong> in WeChat.</>}
        </p>
      </section>
      <div className="join-directory">
        <section aria-labelledby="join-china-title">
          <h3 className="el-kicker" id="join-china-title">Chinese platforms</h3>
          <ul className="join-channels">
            <SearchChannel icon={BookOpenText} label="WeChat Official Account"
              searchTerm={contact.wechat.officialAccount} instruction="Search in WeChat to follow." />
            <SearchChannel icon={BookOpen} label="Xiaohongshu / RED (小红书)"
              searchTerm={contact.xiaohongshu.searchTerm} instruction="Search in Xiaohongshu." />
            <SearchChannel icon={Music2} label="Douyin (抖音)"
              searchTerm={contact.douyin.searchTerm} instruction="Search in Douyin." />
          </ul>
        </section>
        <section aria-labelledby="join-international-title">
          <h3 className="el-kicker" id="join-international-title">International &amp; email</h3>
          <ul className="join-channels">
            <DirectChannel icon={Camera} label="Instagram" value={contact.instagram.handle} href={contact.instagram.url} />
            <DirectChannel icon={Mail} label="Email" value={contact.email} href={`mailto:${contact.email}`} />
            {optionalSocialAccounts.map(({ label, handle, url }) => handle && url && (
              <DirectChannel key={label} icon={Globe} label={label} value={handle} href={url} />
            ))}
          </ul>
        </section>
      </div>
    </div>
  </section>
}

export function JoinPage() {
  return <div className="join-page">
    <section className="el-wrap join-hero" aria-labelledby="join-title">
      <div className="join-intro">
        <p className="el-kicker join-eyebrow">Join English Lounge</p>
        <h1 id="join-title">Find your <em>people.</em></h1>
        <p>English Lounge is Dalian’s English-speaking community. We bring local and international people together through weekly socials, themed conversations, and shared experiences.</p>
        <p>Whether you’re new to Dalian, looking to meet people, or just want to enjoy speaking English outside a classroom, there’s a place for you here.</p>
        <div className="el-actions">
          <Link className="el-button" to={contactAnchor}>Connect with us <ArrowDown size={16} aria-hidden="true" /></Link>
          <Link className="el-inline-link" to="/events">Explore upcoming events <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </div>
      <figure className="join-hero-art">
        <img src={`${artwork}-1280.webp`} srcSet={`${artwork}-640.webp 640w, ${artwork}-1280.webp 1280w`}
          sizes="(max-width: 760px) calc(100vw - 2.5rem), (max-width: 1440px) 48vw, 44rem"
          width={1280} height={720} alt="English Lounge / 易言 artwork depicting a group chatting on Dalian’s waterfront"
          fetchPriority="high" decoding="async" />
        <figcaption>English Lounge community artwork</figcaption>
      </figure>
    </section>

    <section className="join-steps" aria-labelledby="join-steps-title">
      <div className="el-wrap join-section">
        <div className="join-steps-header">
          <h2 className="el-title" id="join-steps-title">How to <em>join.</em></h2>
          <p>First time? Come on your own or bring a friend. Newcomers are always welcome.</p>
        </div>
        <ol className="join-step-list" role="list">
          {steps.map(({ title, description, link, to }, index) => <li key={title}>
            <span className="join-step-number" aria-hidden="true">0{index + 1}</span>
            <div>
              <h3>{title}</h3>
              <p>{description}</p>
              {to && <Link className="el-inline-link" to={to}>{link} <ArrowRight size={15} aria-hidden="true" /></Link>}
            </div>
          </li>)}
        </ol>
      </div>
    </section>

    <ContactDirectory />

    <section className="join-faq" aria-labelledby="join-faq-title">
      <div className="el-wrap join-section join-faq-inner">
        <h2 className="el-title" id="join-faq-title">Before your <em>first visit.</em></h2>
        <div className="join-questions">
          {questions.map(({ question, answer }, index) => <details key={question} open={index === 0}>
            <summary>
              {question}
              <Plus className="join-question-plus" size={19} aria-hidden="true" />
              <Minus className="join-question-minus" size={19} aria-hidden="true" />
            </summary>
            <p>{answer}</p>
          </details>)}
        </div>
      </div>
    </section>

    <section className="el-close" aria-labelledby="join-close-title">
      <div className="el-wrap join-section join-close-inner">
        <div>
          <h2 className="el-title" id="join-close-title">See you <em>at EL.</em></h2>
          <p>Say hello before you come or ask us about your first event.</p>
          <Link className="el-button el-button--cream" to={contactAnchor}>Connect with EL <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
        <div className="join-close-links">
          <nav aria-label="Explore English Lounge">
            <ul>
              {exploreLinks.map(({ label, to }) => <li key={to}>
                <Link to={to}>{label} <ArrowRight size={16} aria-hidden="true" /></Link>
              </li>)}
            </ul>
          </nav>
          <Link className="el-inline-link join-partner-link" to="/collaborate">
            Collaboration Opportunities <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  </div>
}

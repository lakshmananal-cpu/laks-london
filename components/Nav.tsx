import Link from 'next/link'
import Logo from '@/components/Logo'

export default function Nav() {
  return (
    <nav>
      <Link href="/" className="nav-brand" aria-label="laks.london home">
        <Logo size={28} />
      </Link>
      <ul className="nav-links">
        <li><Link href="/#profile">About</Link></li>
        <li><Link href="/#capital-markets">Capital Markets</Link></li>
        <li className="nav-keep"><Link href="/blog">Blog</Link></li>
        <li><Link href="/#talks">Speaking</Link></li>
        <li><Link href="/#ventures">Building</Link></li>
        <li><Link href="/#contact" className="nav-cta">Get in touch</Link></li>
      </ul>
    </nav>
  )
}

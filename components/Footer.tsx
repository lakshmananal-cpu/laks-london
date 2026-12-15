import { LogoMark } from '@/components/Logo'

export default function Footer() {
  return (
    <div>
      <div className="footer-inner">
        <span className="footer-brand">
          <LogoMark size={18} />
          <span>© 2026 Laks Alagappan · laks.london</span>
        </span>
        <span>London, UK</span>
      </div>
      <p className="footer-disclaimer">
        Views expressed on this site are my own and do not represent the views of any organisation I&apos;m affiliated with.
      </p>
    </div>
  )
}

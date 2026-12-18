import Link from "next/link";
import { ArrowUpRight, ArrowUp } from "lucide-react";
export default function Footer() {
  return <footer className="footer">
    <div className="footer-top"><div><span className="eyebrow">HAVE A PROJECT IN MIND?</span><h2>Let&apos;s make<br/><em>something useful.</em></h2></div><Link className="round-link" href="/contact" aria-label="Contact Umar"><ArrowUpRight size={28}/></Link></div>
    <div className="footer-bottom"><Link href="/" className="wordmark">UA<span>®</span></Link><span>© {new Date().getFullYear()} Umar Alli</span><div className="footer-links"><a href="mailto:alliumar779@gmail.com">Email</a><a href="https://github.com/alliumar779-hue" target="_blank" rel="noreferrer">GitHub</a><a href="https://www.behance.net/" target="_blank" rel="noreferrer">Behance</a><a href="https://contra.com/" target="_blank" rel="noreferrer">Contra</a></div><a href="#top" className="back-top">Back to top <ArrowUp size={14}/></a></div>
  </footer>;
}

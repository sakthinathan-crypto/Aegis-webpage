import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";
export function Footer(){return <footer className="footer"><div className="shell"><div className="footer-grid"><div><div className="logo"><BrandLogo/></div><p>Building Future-Ready Students.</p></div><div className="footer-links"><Link href="/about">About</Link><a href="/#programs">Programs</a><Link href="/contact">Contact</Link><Link href="/enroll">Enroll</Link></div></div><div className="copyright">© {new Date().getFullYear()} Aegis Academy. Built for what’s next.</div></div></footer>}

"use client";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { BrandLogo } from "@/components/BrandLogo";
const links=[['Programs','/#programs'],['IT Solutions','/#solutions'],['Events','/events'],['About','/about'],['Contact','/contact']];
export function Navbar(){const [open,setOpen]=useState(false);return <div className="nav-wrap"><nav className="nav shell"><Link href="/" className="logo"><BrandLogo/></Link><div className="links">{links.map(([label,href])=><Link key={label} href={href}>{label}</Link>)}</div><div className="nav-actions"><Link href="/enroll" className="pill">Enroll now</Link><button className="menu-button" aria-label="Toggle navigation" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></div></nav><AnimatePresence>{open&&<motion.div className="mobile-menu shell" initial={{opacity:0,y:-12,filter:'blur(8px)'}} animate={{opacity:1,y:0,filter:'blur(0px)'}} exit={{opacity:0,y:-12,filter:'blur(8px)'}}>{links.map(([label,href])=><Link key={label} href={href} onClick={()=>setOpen(false)}>{label}</Link>)}<Link href="/enroll" onClick={()=>setOpen(false)}>Enroll now →</Link></motion.div>}</AnimatePresence></div>}

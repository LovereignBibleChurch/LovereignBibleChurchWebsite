"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"
import { ArrowUpRight, Menu, X } from "lucide-react"
import CartIconInline from "@/components/cart/CartIconInline"
import "./navbar.css"

const navLinks = [
  { name: "Home", href: "/" }, { name: "Our Story", href: "/our-story" },
  { name: "Branches", href: "/church-branches" }, { name: "Founder", href: "/founder" },
  { name: "Books", href: "/books" }, { name: "Media", href: "/media" },
  { name: "Give", href: "/give" }, { name: "Contact", href: "/contact-us" },
]

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === href : pathname === href || pathname.startsWith(`${href}/`)
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname() || "/"
  const showCartIcon = pathname.startsWith("/shop")

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false) }
    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [open])

  return (
    <header className="site-nav-shell">
      <nav className="site-nav" aria-label="Primary navigation">
        <Link href="/" className="site-nav__brand" onClick={() => setOpen(false)}>
          <img src="/logos/logo.png" alt="" className="site-nav__crest" />
          <span className="site-nav__brand-copy"><strong>Lovereign</strong><span>Bible Church</span></span>
        </Link>
        <div className="site-nav__links">
          {navLinks.map((link) => {
            const active = isActive(pathname, link.href)
            return <Link key={link.href} href={link.href} aria-current={active ? "page" : undefined} className={`site-nav__link${active ? " is-active" : ""}`}>{link.name}</Link>
          })}
        </div>
        <div className="site-nav__actions">
          {showCartIcon && <div className="site-nav__cart"><CartIconInline /></div>}
          <button type="button" onClick={() => setOpen(value => !value)} aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? "Close navigation" : "Open navigation"} className="site-nav__menu-button">
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </nav>
      <div id="mobile-navigation" className="site-nav__mobile" hidden={!open}>
        <p className="site-nav__mobile-label">Explore</p>
        <div className="site-nav__mobile-links">{navLinks.map(link => {
          const active = isActive(pathname, link.href)
          return <Link key={link.href} href={link.href} onClick={() => setOpen(false)} aria-current={active ? "page" : undefined} className={`site-nav__mobile-link${active ? " is-active" : ""}`}><span>{link.name}</span><ArrowUpRight size={16} aria-hidden="true" /></Link>
        })}</div>
        <p className="site-nav__mobile-footer">YOUR PLACE TO SHINE <span>✦</span></p>
      </div>
    </header>
  )
}

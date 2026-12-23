"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import logo from "@/assets/logo.png";
import { links } from "@/lib/links";
import styles from "./site-header.module.css";

const items = [
  { href: links.work, label: "Our work" },
  { href: links.impact, label: "Our impact" },
  { href: links.stories, label: "Women’s stories" },
  { href: links.contact, label: "Get in touch" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className={styles.header}>
      <div className={`wrap ${styles.bar}`}>
        <Link href="/" className={styles.logo} onClick={() => setOpen(false)}>
          <Image src={logo} alt="Even Cargo, home" width={68} height={68} priority />
        </Link>

        <button
          ref={toggle}
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>

        <nav id="site-nav" aria-label="Main" className={styles.nav} data-open={open}>
          <ul>
            {items.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={pathname === href ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href={links.partner}
                className={styles.partner}
                onClick={() => setOpen(false)}
              >
                Partner with us
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

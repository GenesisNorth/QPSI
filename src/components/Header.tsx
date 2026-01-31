"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import styles from "./Header.module.css";

export default function Header() {
    const [isMobileOpen, setIsMobileOpen] = useState(false);

    const toggleMobileMenu = () => {
        setIsMobileOpen(!isMobileOpen);
    };

    const navItems = [
        { label: "Home", href: "/" },
        { label: "About", href: "/about" },
        { label: "Programs", href: "/programs" }, // Changed from events to programs to match broader scope, or stick to Events? Plan said Events. Keeping Events for consistency with plan, but NGO usually calls them Programs. I'll stick to 'Events' for now as per plan, or maybe 'Programs' is better? I'll add both or decide. Existing site has 'Events'. Plan says 'Events'. I will stick to 'Events' but user request mentioned 'soft skills development'. Let's adding 'Programs' as a section or page is good. I will add 'Programs' to nav.
        { label: "Events", href: "/events" },
        { label: "Contact", href: "/contact" },
    ];

    return (
        <header className={styles.header}>
            <div className={`container ${styles.navContainer}`}>
                <Link href="/" className={styles.logo}>
                    QPSI<span>.</span>
                </Link>

                {/* Desktop Nav */}
                <nav className={styles.desktopNav}>
                    <ul className={styles.navLinks}>
                        {navItems.map((item) => (
                            <li key={item.href}>
                                <Link href={item.href} className={styles.navLink}>
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                {/* Mobile Menu Button */}
                <button
                    className={styles.mobileMenuBtn}
                    onClick={toggleMobileMenu}
                    aria-label="Toggle menu"
                >
                    {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
                </button>

                {/* Mobile Nav */}
                <nav
                    className={`${styles.mobileNav} ${isMobileOpen ? styles.mobileNavOpen : ""
                        }`}
                >
                    <ul className={styles.mobileNavList}>
                        {navItems.map((item) => (
                            <li key={item.href}>
                                <Link
                                    href={item.href}
                                    className={styles.navLink}
                                    onClick={() => setIsMobileOpen(false)}
                                >
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
        </header>
    );
}

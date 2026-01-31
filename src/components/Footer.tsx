import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import styles from "./Footer.module.css";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className={styles.footer}>
            <div className={`container ${styles.footerContent}`}>
                {/* Brand Column */}
                <div className={styles.footerBrand}>
                    <Link href="/" style={{ fontWeight: 700, fontSize: "1.5rem", color: "var(--primary)" }}>
                        QPSI<span>.</span>
                    </Link>
                    <p>
                        Guiding young people on a journey of self-discovery where they cultivate
                        essential soft skills for a fulfilling life.
                    </p>
                </div>

                {/* Quick Links */}
                <div>
                    <h4 className={styles.footerHeading}>Quick Links</h4>
                    <ul className={styles.footerLinks}>
                        <li><Link href="/about">About Us</Link></li>
                        <li><Link href="/programs">Our Programs</Link></li>
                        <li><Link href="/events">Events</Link></li>
                        <li><Link href="/contact">Contact</Link></li>
                    </ul>
                </div>

                {/* Contact Info */}
                <div>
                    <h4 className={styles.footerHeading}>Connect</h4>
                    <ul className={`${styles.footerLinks} ${styles.footerContact}`}>
                        <li>
                            <MapPin size={18} />
                            <span>11 Jimoh Sobowale St, Magodo Phase 1, Isheri, Lagos</span>
                        </li>
                        <li>
                            <Phone size={18} />
                            <span>+234 816 910 5349</span>
                        </li>
                        <li>
                            <Mail size={18} />
                            <span>queenpalmsupportinitiative@gmail.com</span>
                        </li>
                    </ul>
                </div>
            </div>

            <div className={styles.copyright}>
                <div className="container">
                    <p>&copy; {currentYear} Queen’s Palm Support Initiative. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}

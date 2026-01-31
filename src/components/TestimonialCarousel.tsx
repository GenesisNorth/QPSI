"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import styles from "./TestimonialCarousel.module.css";

const testimonials = [
    {
        name: "Faithful Atewe",
        role: "Participant",
        quote: "QPSI has been a beacon of light in my journey. The leadership sessions helped me discover potential I never knew I had.",
        initial: "F",
    },
    {
        name: "Jennifer David",
        role: "Alumni",
        quote: "The emotional intelligence masterclass changed how I relate with people. It gave me the confidence to step up in my career.",
        initial: "J",
    },
    {
        name: "Sarah O.",
        role: "Volunteer",
        quote: "Volunteering with QPSI showed me the power of community. It's truly a place where love and excellence meet.",
        initial: "S",
    },
    {
        name: "Michael Chen",
        role: "Partner",
        quote: "Watching these young minds transform into confident leaders is evident proof of QPSI's impactful curriculum.",
        initial: "M",
    },
];

export default function TestimonialCarousel() {
    const containerRef = useRef(null);

    // Optional: Horizontal scroll animation logic can be added here
    // For now, we use a simple flex scroll with drag

    return (
        <div className={styles.carouselContainer} ref={containerRef}>
            <motion.div
                className={styles.scroller}
                drag="x"
                dragConstraints={{ right: 0, left: -600 }}
            >
                {testimonials.map((t, i) => (
                    <motion.div
                        key={i}
                        className={styles.card}
                        whileHover={{ scale: 1.02 }}
                        transition={{ type: "spring", stiffness: 300 }}
                    >
                        <div className={styles.quoteDisplay}>"</div>
                        <blockquote className={styles.quote}>{t.quote}</blockquote>
                        <div className={styles.author}>
                            <div className={styles.avatar}>{t.initial}</div>
                            <div className={styles.info}>
                                <h4>{t.name}</h4>
                                <p>{t.role}</p>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </motion.div>
        </div>
    );
}

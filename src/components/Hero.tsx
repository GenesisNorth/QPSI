"use client";

import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import styles from "./Hero.module.css";

export default function Hero() {
    return (
        <section className={styles.hero}>
            {/* Animated Background Mesh */}
            <motion.div
                className={styles.bgMesh}
                animate={{
                    scale: [1, 1.1, 1],
                    opacity: [0.5, 0.8, 0.5],
                }}
                transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
            />

            <div className={styles.content}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <div className={styles.badge}>
                        <Sparkles size={16} fill="currentColor" />
                        <span>Redefining Youth Excellence</span>
                    </div>
                </motion.div>

                <motion.h1
                    className={styles.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                >
                    Love & Excellence:<br />
                    The <span className={styles.highlight}>Heartbeat</span> of Our Community
                </motion.h1>

                <motion.p
                    className={styles.subtitle}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    Guiding young people on a journey of self-discovery where they cultivate
                    essential soft skills for a fulfilling life and create real global impact.
                </motion.p>

                <motion.div
                    className={styles.actions}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                >
                    <Link href="/contact" className="btn btn-primary">
                        Join Us Today
                        <ArrowRight size={20} style={{ marginLeft: "0.5rem" }} />
                    </Link>
                    <Link href="/programs" className="btn btn-secondary">
                        View Programs
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}

"use client";

import Hero from "@/components/Hero";
import FeatureCard from "@/components/FeatureCard";
import TestimonialCarousel from "@/components/TestimonialCarousel";
import { Users, Mic, Heart, Crown } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import styles from "./page.module.css";

export default function Home() {


  const stats = [
    { label: "Lives Impacted", value: "1K+" },
    { label: "Masterclasses", value: "10+" },
    { label: "Success Stories", value: "100%" },
  ];

  return (
    <>
      <Hero />

      {/* Services Section with Bento-ish feel */}
      <section className={`section ${styles.featuresSection}`}>
        <div className="container">
          <motion.div
            className={styles.sectionHeading}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2>Our Core Pillars</h2>
            <p>
              Essential soft skills that empower individuals to standout and succeed.
            </p>
          </motion.div>

          <div className="grid grid-2">
            <FeatureCard
              icon={<Users size={32} />}
              title="Leadership"
              description="Cultivating visionary leaders who inspire positive change."
            />
            <FeatureCard
              icon={<Mic size={32} />}
              title="Communication"
              description="Mastering the art of effective expression and public speaking."
            />
            <FeatureCard
              icon={<Heart size={32} />}
              title="Emotional IQ"
              description="Developing self-awareness and empathy for better relationships."
            />
            <FeatureCard
              icon={<Crown size={32} />}
              title="Poise & Etiquette"
              description="Building confidence and social grace for any environment."
            />
          </div>

          {/* Integrated Stats "Bento" Row */}
          <div className={styles.statsContainer}>
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className={styles.statCard}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <div className={styles.statNumber}>{stat.value}</div>
                <div className={styles.statLabel}>{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section">
        <div className="container">
          <motion.div
            className={styles.sectionHeading}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2>Transformed Lives</h2>
            <p>Real stories from our community of excellence.</p>
          </motion.div>
          <TestimonialCarousel />
        </div>
      </section>

      {/* Modern Inset CTA Section */}
      <div className="container">
        <section className={styles.ctaSection}>
          <div className={styles.ctaContent}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2>Start Your Journey</h2>
              <p>
                Join a community dedicated to your growth. Discover your potential with QPSI today.
              </p>
              <Link href="/contact" className="btn btn-secondary" style={{ padding: "1rem 2.5rem", fontSize: "1.125rem" }}>
                Get Involved
              </Link>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
}

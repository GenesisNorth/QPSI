import Link from "next/link";
import { Users, Mic, Heart, Crown } from "lucide-react";
import FeatureCard from "@/components/FeatureCard";

export const metadata = {
    title: "Our Programs | QPSI",
    description: "Explore our soft skills development programs designed for leadership and personal growth.",
};

export default function ProgramsPage() {
    return (
        <>
            <section className="section text-center" style={{ backgroundColor: "var(--background-alt)" }}>
                <div className="container">
                    <h1 className="text-primary font-bold mb-4" style={{ fontSize: "2.5rem" }}>Our Programs</h1>
                    <p style={{ maxWidth: "700px", margin: "0 auto", color: "var(--foreground-muted)", fontSize: "1.125rem" }}>
                        Comprehensive training designed to bridge the gap between academic knowledge and real-world success.
                    </p>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="grid grid-2">
                        <FeatureCard
                            icon={<Users size={32} />}
                            title="Leadership Development"
                            description="Our flagship program focuses on nurturing visionary leaders who can navigate complex challenges with integrity and foresight. We cover decision-making, team building, and strategic thinking."
                        />
                        <FeatureCard
                            icon={<Mic size={32} />}
                            title="Effective Communication"
                            description="Learn to articulate ideas clearly and persuasively. This program covers public speaking, active listening, and non-verbal communication skills essential for professional success."
                        />
                        <FeatureCard
                            icon={<Heart size={32} />}
                            title="Emotional Intelligence"
                            description="Understand and manage your own emotions, and those of the people around you. We teach empathy, self-regulation, and social skills to improve interpersonal relationships."
                        />
                        <FeatureCard
                            icon={<Crown size={32} />}
                            title="Poise, Etiquette & Grooming"
                            description="Project confidence and professionalism in any setting. This program covers social etiquette, dining protocols, and personal branding to help you make a lasting impression."
                        />
                    </div>
                </div>
            </section>

            <section className="section bg-primary" style={{ backgroundColor: "var(--primary)", color: "white" }}>
                <div className="container text-center">
                    <h2 className="mb-4 font-bold" style={{ fontSize: "2rem" }}>Interested in a Custom Workshop?</h2>
                    <p className="mb-8" style={{ fontSize: "1.125rem", opacity: 0.9 }}>
                        We organize tailored masterclasses for schools, organizations, and youth groups.
                    </p>
                    <Link href="/contact" className="btn btn-secondary">
                        Request a Session
                    </Link>
                </div>
            </section>
        </>
    );
}

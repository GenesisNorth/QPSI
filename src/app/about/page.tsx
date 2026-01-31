import Link from "next/link";
import { CheckCircle } from "lucide-react";

export const metadata = {
    title: "About Us | QPSI",
    description: "Learn about Queen's Palm Support Initiative, our mission, vision, and values.",
};

export default function AboutPage() {
    return (
        <>
            <section className="section" style={{ backgroundColor: "var(--background-alt)" }}>
                <div className="container">
                    <div className="text-center mb-8">
                        <h1 style={{ fontSize: "2.5rem", fontWeight: 800, color: "var(--primary)", marginBottom: "1rem" }}>
                            About Us
                        </h1>
                        <p style={{ maxWidth: "800px", margin: "0 auto", fontSize: "1.25rem", color: "var(--foreground-muted)" }}>
                            We are dedicated to shaping the future by empowering the youth of today.
                        </p>
                    </div>
                </div>
            </section>

            <section className="section">
                <div className="container grid grid-2">
                    <div>
                        <h2 className="mb-4 text-primary font-bold" style={{ fontSize: "1.75rem" }}>Who We Are</h2>
                        <p className="mb-4">
                            Queen's Palm Support Initiative (QPSI) is a Non-Governmental Organization committed to the holistic development of young people.
                            We believe that while technical skills are important, soft skills are the key to unlocking true potential and achieving sustainable success.
                        </p>
                        <p>
                            Founded with a passion for youth development, we have grown into a community that fosters growth, encourages self-discovery, and promotes excellence in every endeavor.
                        </p>
                    </div>
                    <div style={{ padding: "2rem", backgroundColor: "var(--background-alt)", borderRadius: "var(--radius)" }}>
                        <h3 className="mb-4 font-bold" style={{ color: "var(--foreground)" }}>Our Stats</h3>
                        <ul style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                            <li style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                                <CheckCircle size={20} color="var(--secondary)" />
                                <span>Incorporated in Nigeria (CAC/IT/NO 182684)</span>
                            </li>
                            <li style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                                <CheckCircle size={20} color="var(--secondary)" />
                                <span>Focused on SDG 4 (Quality Education)</span>
                            </li>
                            <li style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                                <CheckCircle size={20} color="var(--secondary)" />
                                <span>Over 1,000 lives impacted</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </section>

            <section className="section" style={{ backgroundColor: "var(--primary)", color: "white", textAlign: "center" }}>
                <div className="container grid grid-2">
                    <div>
                        <h3 style={{ fontSize: "1.75rem", marginBottom: "1rem", color: "var(--secondary)" }}>Our Vision</h3>
                        <p style={{ fontSize: "1.125rem", lineHeight: "1.7" }}>
                            "To empower individuals to flourish with purpose and ignite positive change in the world."
                        </p>
                    </div>
                    <div>
                        <h3 style={{ fontSize: "1.75rem", marginBottom: "1rem", color: "var(--secondary)" }}>Our Mission</h3>
                        <p style={{ fontSize: "1.125rem", lineHeight: "1.7" }}>
                            "Guiding young people on a journey of self-discovery where they cultivate essential soft skills for a fulfilling life."
                        </p>
                    </div>
                </div>
            </section>

            <section className="section text-center">
                <div className="container">
                    <h2 className="mb-8 text-primary font-bold" style={{ fontSize: "2rem" }}>Join Our Community</h2>
                    <p className="mb-8" style={{ maxWidth: "600px", margin: "0 auto 2rem", color: "var(--foreground-muted)" }}>
                        Whether you want to volunteer, partner with us, or become a member, there is a place for you at QPSI.
                    </p>
                    <Link href="/contact" className="btn btn-primary">
                        Get in Touch
                    </Link>
                </div>
            </section>
        </>
    );
}

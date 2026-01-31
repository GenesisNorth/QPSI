import { Mail, MapPin, Phone } from "lucide-react";

export const metadata = {
    title: "Contact Us | QPSI",
    description: "Get in touch with Queen's Palm Support Initiative.",
};

export default function ContactPage() {
    return (
        <>
            <section className="section text-center" style={{ backgroundColor: "var(--background-alt)" }}>
                <div className="container">
                    <h1 className="text-primary font-bold mb-4" style={{ fontSize: "2.5rem" }}>Contact Us</h1>
                    <p style={{ maxWidth: "600px", margin: "0 auto", fontSize: "1.125rem", color: "var(--foreground-muted)" }}>
                        Have questions or want to get involved? We'd love to hear from you.
                    </p>
                </div>
            </section>

            <section className="section">
                <div className="container grid grid-2">
                    {/* Contact Info */}
                    <div>
                        <h2 className="mb-8 font-bold text-primary" style={{ fontSize: "1.75rem" }}>Get in Touch</h2>
                        <ul style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
                            <li style={{ display: "flex", gap: "1rem" }}>
                                <div style={{
                                    width: "48px", height: "48px", borderRadius: "50%", backgroundColor: "var(--background-alt)",
                                    display: "flex", alignItems: "center", justifyContent: "center", color: "var(--primary)"
                                }}>
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <h4 className="font-bold mb-2">Visit Us</h4>
                                    <p className="text-muted">11 Jimoh Sobowale St, Magodo Phase 1, Isheri, Lagos</p>
                                </div>
                            </li>
                            <li style={{ display: "flex", gap: "1rem" }}>
                                <div style={{
                                    width: "48px", height: "48px", borderRadius: "50%", backgroundColor: "var(--background-alt)",
                                    display: "flex", alignItems: "center", justifyContent: "center", color: "var(--primary)"
                                }}>
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <h4 className="font-bold mb-2">Call Us</h4>
                                    <p className="text-muted">+234 816 910 5349</p>
                                </div>
                            </li>
                            <li style={{ display: "flex", gap: "1rem" }}>
                                <div style={{
                                    width: "48px", height: "48px", borderRadius: "50%", backgroundColor: "var(--background-alt)",
                                    display: "flex", alignItems: "center", justifyContent: "center", color: "var(--primary)"
                                }}>
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <h4 className="font-bold mb-2">Email Us</h4>
                                    <p className="text-muted">queenpalmsupportinitiative@gmail.com</p>
                                </div>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Form */}
                    <div style={{
                        backgroundColor: "white", padding: "2rem", borderRadius: "var(--radius)", border: "1px solid var(--border)",
                        boxShadow: "0 4px 6px -1px rgba(0,0,0,0.05)"
                    }}>
                        <h2 className="mb-6 font-bold" style={{ fontSize: "1.5rem" }}>Send a Message</h2>
                        <form style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                            <div>
                                <label className="mb-2 block font-bold" style={{ fontSize: "0.9rem" }}>Full Name</label>
                                <input type="text" placeholder="John Doe" style={{
                                    width: "100%", padding: "0.75rem", borderRadius: "var(--radius)", border: "1px solid var(--border)", fontSize: "1rem"
                                }} />
                            </div>
                            <div>
                                <label className="mb-2 block font-bold" style={{ fontSize: "0.9rem" }}>Email Address</label>
                                <input type="email" placeholder="john@example.com" style={{
                                    width: "100%", padding: "0.75rem", borderRadius: "var(--radius)", border: "1px solid var(--border)", fontSize: "1rem"
                                }} />
                            </div>
                            <div>
                                <label className="mb-2 block font-bold" style={{ fontSize: "0.9rem" }}>Message</label>
                                <textarea rows={5} placeholder="How can we help you?" style={{
                                    width: "100%", padding: "0.75rem", borderRadius: "var(--radius)", border: "1px solid var(--border)", fontSize: "1rem", resize: "vertical"
                                }}></textarea>
                            </div>
                            <button type="submit" className="btn btn-primary" style={{ width: "100%" }}>
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </section>
        </>
    );
}

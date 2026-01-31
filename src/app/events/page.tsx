import Link from "next/link";
import { Calendar, MapPin } from "lucide-react";

export const metadata = {
    title: "Events | QPSI",
    description: "Stay updated with upcoming masterclasses, seminars, and community events.",
};

export default function EventsPage() {
    const events = [
        {
            title: "Soft Skills Masterclass 2026",
            date: "August 15, 2026",
            location: "Magodo, Lagos / Online",
            description: "An intensive workshop focusing on emotional intelligence and leadership for young professionals.",
            status: "Upcoming",
        },
        {
            title: "Youth Leadership Summit",
            date: "November 10, 2025",
            location: "Lagos",
            description: "Annual gathering of youth leaders across the state to discuss sustainable development goals.",
            status: "Past",
        },
    ];

    return (
        <>
            <section className="section bg-primary text-center" style={{ backgroundColor: "var(--primary)", color: "white" }}>
                <div className="container">
                    <h1 className="font-bold mb-4" style={{ fontSize: "2.5rem" }}>Events & Programs</h1>
                    <p style={{ maxWidth: "600px", margin: "0 auto", fontSize: "1.125rem", opacity: 0.9 }}>
                        Join us at our upcoming sessions or catch up on what we’ve been doing.
                    </p>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <h2 className="mb-8 text-primary font-bold" style={{ fontSize: "2rem" }}>Upcoming Events</h2>
                    <div className="grid grid-2">
                        {/* Filtered list could go here, for now showing all with status badge */}
                        {events.map((event, index) => (
                            <div key={index} style={{
                                padding: "2rem",
                                borderRadius: "var(--radius)",
                                border: "1px solid var(--border)",
                                backgroundColor: "white",
                                display: "flex",
                                flexDirection: "column",
                                gap: "1rem"
                            }}>
                                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
                                    <span style={{
                                        padding: "0.25rem 0.75rem",
                                        borderRadius: "20px",
                                        fontSize: "0.875rem",
                                        fontWeight: 600,
                                        backgroundColor: event.status === "Upcoming" ? "var(--secondary)" : "var(--background-alt)",
                                        color: event.status === "Upcoming" ? "var(--foreground)" : "var(--foreground-muted)"
                                    }}>
                                        {event.status}
                                    </span>
                                </div>
                                <h3 className="font-bold" style={{ fontSize: "1.5rem", color: "var(--foreground)" }}>{event.title}</h3>
                                <div style={{ display: "flex", gap: "1.5rem", color: "var(--foreground-muted)", fontSize: "0.95rem" }}>
                                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                                        <Calendar size={18} />
                                        {event.date}
                                    </div>
                                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                                        <MapPin size={18} />
                                        {event.location}
                                    </div>
                                </div>
                                <p style={{ color: "var(--foreground-muted)" }}>{event.description}</p>
                                {event.status === "Upcoming" && (
                                    <Link href="/contact" className="btn btn-primary" style={{ alignSelf: "start", marginTop: "auto" }}>
                                        Register Now
                                    </Link>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}

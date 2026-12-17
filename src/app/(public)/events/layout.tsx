
export default function EventsLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <section>
            <h2>Sección de eventos</h2>
            {children}
        </section>
    );
}

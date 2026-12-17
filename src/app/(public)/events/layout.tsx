
export default function EventsLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <section>
            {/* Títol compartit per totes les pàgines d'events */}
            <h2>Sección de eventos</h2>
            {/* Mostra el contingut de la pàgina corresponent */}
            {children}
        </section>
    );
}

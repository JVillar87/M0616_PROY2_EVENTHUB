
export default async function EventDetail({
    params,
}: {
    params: Promise<{ id: string }>; //indica el tipus de data
}) {
    const { id } = await params; //Obtenim l'id de l'event des de la URL

    return (
        <main>
            <h1>Detalle del evento</h1>
            <p>Estás consultando el evento {id}</p>
        </main>
    );
}

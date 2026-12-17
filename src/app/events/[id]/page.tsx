
export default async function EventDetail({
    params,
}: {
    params: Promise<{ id: string }>; //indica el tipo de dato
}) {
    const { id } = await params; //obtenemos parametros de ruta

    return (
        <main>
            <h1>Detalle del evento</h1>
            <p>Estás consultando el evento {id}</p>
        </main>
    );
}

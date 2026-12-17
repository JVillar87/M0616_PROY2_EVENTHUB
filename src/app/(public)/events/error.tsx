"use client";

export default function Error({
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    return (
        <div>
            <h2>Ha ocurrido un error al cargar los eventos.</h2>
            <button onClick={() => reset()}>
                Intentar de nuevo
            </button>
        </div>
    );
}

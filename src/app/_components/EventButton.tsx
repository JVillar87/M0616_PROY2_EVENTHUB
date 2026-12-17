
"use client";

import { useRouter } from "next/navigation";

export default function EventButton() {
    const router = useRouter();

    function goToEvents() {
        router.push("/events");
    }

    return (
        <button onClick={goToEvents}>
            Explorar eventos
        </button>
    );
}

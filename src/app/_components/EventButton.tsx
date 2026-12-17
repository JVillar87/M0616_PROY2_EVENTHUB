
"use client";

import { useRouter } from "next/navigation";

export default function EventButton() {
    const router = useRouter(); /*Router per navega entre pàgines*/

    function goToEvents() {
        router.push("/events");
    }

    return (
        /*Executa la funció goToEvents al clicar*/
        <button onClick={goToEvents}> 
            Explorar eventos
        </button>
    );
}


"use client";

import Link from "next/link";
import { usePathname } from "next/navigation"; //PathName retorna la ruta

export default function NavLinks() {
    const pathname = usePathname();

    return (
        <nav>
            {/*Enllaç a la principal*/}
            <Link
                href="/"
                style={{ fontWeight: pathname === "/" ? "bold" : "normal" }}
            >
                Inicio
            </Link>

            {" | "}
            {/*Enllaç a Events*/}
            <Link
                href="/events"
                style={{ fontWeight: pathname === "/events" ? "bold" : "normal" }}
            >
                Eventos
            </Link>
        </nav>
    );
}

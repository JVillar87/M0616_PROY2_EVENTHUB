
import Link from "next/link";
import EventButton from "../_components/EventButton";

export default function Home() {
  return (
    <main>
      <h1>EventHub</h1>
      <p>Descubre eventos relacionados con la cultura asiática.</p>
      {/* Enllaç per navegar a la pàgina d'events */}
      <Link href="/events">Ver eventos</Link><br></br>
      {/* Component que permet navegar mitjançant una funció */}
      <EventButton />
    </main>
  );
}

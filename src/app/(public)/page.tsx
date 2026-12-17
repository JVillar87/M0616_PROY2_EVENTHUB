
import Link from "next/link";
import EventButton from "../_components/EventButton";

export default function Home() {
  return (
    <main>
      <h1>EventHub</h1>
      <p>Descubre eventos relacionados con la cultura asiática.</p>

      <Link href="/events">Ver eventos</Link><br></br>
      <EventButton />
    </main>
  );
}

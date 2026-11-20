import { profile } from '../data/profile';

// Calculado uma vez ao carregar: o ano não muda durante a visita.
const year = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="border-t border-band-border bg-band text-band-foreground">
      <div className="mx-auto w-full max-w-6xl px-4 py-8 text-sm sm:px-6 lg:px-8">
        <p>© {year} · {profile.name}</p>
      </div>
    </footer>
  );
}

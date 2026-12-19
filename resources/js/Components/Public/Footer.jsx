import { Link } from '@inertiajs/react';

export default function Footer() {
    return (
        <footer className="border-t border-hairline bg-surface mt-16">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-muted">
                <div>
                    <p className="font-serif text-base text-primary">Walking Drums</p>
                    <p className="text-xs mt-1">Patiunus · Depok · Ancol · Surabaya · Drumstairs · Hallf Courtyard</p>
                </div>
                <div className="flex items-center gap-5 text-xs">
                    <Link href="/locations" className="hover:text-primary">Locations</Link>
                    <Link href="/menu" className="hover:text-primary">Menu</Link>
                    <Link href="/events" className="hover:text-primary">Events</Link>
                    <Link href="/contact" className="hover:text-primary">Contact</Link>
                </div>
            </div>
        </footer>
    );
}

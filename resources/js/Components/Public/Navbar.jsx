import { useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { Menu, X } from 'lucide-react';

const navLinks = [
    { label: 'Locations', href: '/locations' },
    { label: 'Menu', href: '/menu' },
    { label: 'Events', href: '/events' },
    { label: 'Contact', href: '/contact' },
];

export default function Navbar({ onOpenReservation }) {
    const { url } = usePage();
    const [mobileOpen, setMobileOpen] = useState(false);

    const isActive = (href) => url === href || url.startsWith(`${href}/`);

    return (
        <header className="sticky top-0 z-40 border-b border-hairline bg-canvas">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
                <Link
                    href="/"
                    className="font-serif text-xl sm:text-2xl tracking-tight text-primary hover:opacity-80 transition-opacity"
                >
                    Walking Drums
                </Link>

                <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
                    {navLinks.map((item) => {
                        const active = isActive(item.href);
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`text-sm transition-colors py-1 border-b ${
                                    active
                                        ? 'text-primary border-brand font-medium'
                                        : 'text-muted border-transparent hover:text-primary'
                                }`}
                            >
                                {item.label}
                            </Link>
                        );
                    })}
                </nav>

                <div className="hidden md:flex items-center gap-3">
                    {onOpenReservation ? (
                        <button
                            type="button"
                            onClick={onOpenReservation}
                            className="px-4 py-2 text-xs uppercase tracking-[0.14em] font-medium border border-primary text-primary bg-canvas hover:bg-primary hover:text-canvas rounded-[2px] transition-colors cursor-pointer"
                        >
                            Reservasi
                        </button>
                    ) : (
                        <Link
                            href="/locations"
                            className="px-4 py-2 text-xs uppercase tracking-[0.14em] font-medium border border-primary text-primary bg-canvas hover:bg-primary hover:text-canvas rounded-[2px] transition-colors"
                        >
                            Reservasi
                        </Link>
                    )}
                </div>

                <button
                    type="button"
                    onClick={() => setMobileOpen((prev) => !prev)}
                    aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
                    aria-expanded={mobileOpen}
                    className="md:hidden p-2 -mr-2 text-primary hover:text-brand transition-colors cursor-pointer"
                >
                    {mobileOpen ? <X className="w-5 h-5" strokeWidth={1.5} /> : <Menu className="w-5 h-5" strokeWidth={1.5} />}
                </button>
            </div>

            {mobileOpen && (
                <div className="md:hidden border-t border-hairline bg-canvas">
                    <nav className="px-4 py-3 flex flex-col divide-y divide-hairline">
                        {navLinks.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setMobileOpen(false)}
                                className={`py-3 text-sm ${
                                    isActive(item.href) ? 'text-brand font-medium' : 'text-primary'
                                }`}
                            >
                                {item.label}
                            </Link>
                        ))}
                        <div className="pt-4 pb-2 flex items-center gap-3">
                            <Link
                                href="/menu"
                                onClick={() => setMobileOpen(false)}
                                className="flex-1 text-center py-2.5 bg-brand text-canvas text-xs uppercase tracking-[0.12em] font-medium rounded-[2px]"
                            >
                                Lihat Menu
                            </Link>
                            {onOpenReservation ? (
                                <button
                                    type="button"
                                    onClick={() => {
                                        setMobileOpen(false);
                                        onOpenReservation();
                                    }}
                                    className="flex-1 text-center py-2.5 border border-primary text-primary text-xs uppercase tracking-[0.12em] font-medium rounded-[2px] cursor-pointer"
                                >
                                    Reservasi WA
                                </button>
                            ) : (
                                <Link
                                    href="/locations"
                                    onClick={() => setMobileOpen(false)}
                                    className="flex-1 text-center py-2.5 border border-primary text-primary text-xs uppercase tracking-[0.12em] font-medium rounded-[2px]"
                                >
                                    Reservasi WA
                                </Link>
                            )}
                        </div>
                    </nav>
                </div>
            )}
        </header>
    );
}

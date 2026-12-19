import { Link } from '@inertiajs/react';

const navLinks = [
    { label: 'Locations', href: '/locations' },
    { label: 'Menu', href: '/menu' },
    { label: 'Events', href: '/events' },
    { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
    return (
        <header className="border-b border-hairline bg-canvas">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
                <Link href="/" className="font-serif text-xl tracking-tight text-primary">
                    Walking Drums
                </Link>
                <nav className="flex items-center gap-6 text-sm text-muted">
                    {navLinks.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className="hover:text-primary transition-colors"
                        >
                            {item.label}
                        </Link>
                    ))}
                </nav>
            </div>
        </header>
    );
}

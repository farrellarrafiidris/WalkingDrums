import { Link } from '@inertiajs/react';
import { ArrowUpRight } from 'lucide-react';
import { trackOutboundClick } from '@/lib/trackClick';

const locationsList = [
    { name: 'Patiunus (HQ)', slug: 'patiunus' },
    { name: 'Depok Margonda', slug: 'depok' },
    { name: 'Ancol', slug: 'ancol' },
    { name: 'Surabaya', slug: 'surabaya' },
    { name: 'Drumstairs', slug: 'drumstairs' },
    { name: 'Hallf Courtyard', slug: 'hallf-courtyard' },
];

export default function Footer({ settings = {} }) {
    const email = settings?.contact_email || 'info@walkingdrums.id';

    return (
        <footer className="border-t border-hairline bg-surface">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-hairline">
                    <div className="md:col-span-4">
                        <Link href="/" className="font-serif text-2xl text-primary tracking-tight">
                            Walking Drums
                        </Link>
                        <p className="mt-3 text-xs leading-relaxed text-muted max-w-xs">
                            Jl. Pati Unus No.F4, Kebayoran Baru, Jakarta Selatan 12120.
                        </p>
                        <div className="mt-4 flex flex-col gap-1.5 text-xs">
                            <a
                                href={`mailto:${email}`}
                                className="text-primary hover:text-brand transition-colors w-fit"
                            >
                                {email}
                            </a>
                            {settings?.instagram_url && (
                                <a
                                    href={settings.instagram_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 text-muted hover:text-primary transition-colors w-fit"
                                >
                                    Instagram (@walkingdrums)
                                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                                </a>
                            )}
                        </div>
                    </div>

                    <div className="md:col-span-4">
                        <p className="text-[11px] uppercase tracking-[0.16em] text-muted font-medium">
                            Cabang &amp; Sub-brand
                        </p>
                        <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
                            {locationsList.map((loc) => (
                                <li key={loc.slug}>
                                    <Link
                                        href={`/locations/${loc.slug}`}
                                        className="text-primary hover:text-brand transition-colors"
                                    >
                                        {loc.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="md:col-span-4">
                        <p className="text-[11px] uppercase tracking-[0.16em] text-muted font-medium">
                            Navigasi &amp; Pesan Antar
                        </p>
                        <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
                            <Link href="/locations" className="text-primary hover:text-brand transition-colors">
                                Semua Lokasi
                            </Link>
                            <Link href="/menu" className="text-primary hover:text-brand transition-colors">
                                Digital Menu
                            </Link>
                            <Link href="/events" className="text-primary hover:text-brand transition-colors">
                                Events &amp; Venue
                            </Link>
                            <Link href="/contact" className="text-primary hover:text-brand transition-colors">
                                Kontak
                            </Link>
                            {settings?.gofood_url && (
                                <a
                                    href={settings.gofood_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() => trackOutboundClick({ actionType: 'gofood' })}
                                    className="inline-flex items-center gap-1 text-muted hover:text-primary transition-colors"
                                >
                                    GoFood
                                    <ArrowUpRight className="w-3 h-3" strokeWidth={1.5} />
                                </a>
                            )}
                            {settings?.grabfood_url && (
                                <a
                                    href={settings.grabfood_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() => trackOutboundClick({ actionType: 'grabfood' })}
                                    className="inline-flex items-center gap-1 text-muted hover:text-primary transition-colors"
                                >
                                    GrabFood
                                    <ArrowUpRight className="w-3 h-3" strokeWidth={1.5} />
                                </a>
                            )}
                        </div>
                    </div>
                </div>

                <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[11px] text-muted">
                    <p>&copy; {new Date().getFullYear()} Walking Drums. Seluruh hak cipta dilindungi.</p>
                    <p>walkingdrums.id</p>
                </div>
            </div>
        </footer>
    );
}

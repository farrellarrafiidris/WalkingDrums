import { useMemo } from 'react';
import { Link } from '@inertiajs/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Download, MapPin } from 'lucide-react';
import PublicLayout from '@/Layouts/PublicLayout';
import MenuCard from '@/Components/Public/MenuCard';
import PromoBanner from '@/Components/Public/PromoBanner';
import { trackOutboundClick } from '@/lib/trackClick';

const typeLabels = {
    main: 'Cabang Utama',
    sub_brand: 'Sub-brand',
    venue: 'Event Venue',
};

export default function LocationShow({
    branch,
    promos = [],
    featuredMenus = [],
    otherBranches = [],
    serverTimeWib = '',
    settings = {},
}) {
    const isVenue = branch.type === 'venue';
    const waUrl = isVenue ? branch.whatsapp_event_url : branch.whatsapp_reservation_url;
    const actionType = isVenue ? 'whatsapp_event' : 'whatsapp_reservation';

    const facilitiesList = useMemo(() => {
        if (!branch.venue_facilities) return [];
        return branch.venue_facilities
            .split(',')
            .map((item) => item.trim())
            .filter(Boolean);
    }, [branch.venue_facilities]);

    const jsonLd = useMemo(
        () => ({
            '@context': 'https://schema.org',
            '@type': isVenue ? 'EventVenue' : 'CafeOrCoffeeShop',
            name: branch.name,
            address: branch.address,
            telephone: `+${branch.whatsapp_number}`,
            hasMap: branch.google_maps_url,
            image: branch.hero_image,
        }),
        [branch, isVenue],
    );

    return (
        <PublicLayout
            title={branch.name}
            description={`${branch.name} — ${branch.address}. Jam operasional: ${branch.weekday_hours}. Reservasi langsung via WhatsApp.`}
            settings={settings}
            jsonLd={jsonLd}
        >
            {/* Top Breadcrumb */}
            <div className="border-b border-hairline bg-surface">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4 text-xs">
                    <Link
                        href="/locations"
                        className="inline-flex items-center gap-1.5 text-muted hover:text-primary transition-colors"
                    >
                        <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.5} />
                        <span>Semua Lokasi</span>
                    </Link>
                    {serverTimeWib && <span className="text-muted">Waktu Jakarta: {serverTimeWib}</span>}
                </div>
            </div>

            {/* Hero & Operational Summary */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                    <div className="lg:col-span-7">
                        <div className="aspect-[16/10] bg-surface border border-hairline overflow-hidden">
                            {branch.hero_image && (
                                <img
                                    src={branch.hero_image}
                                    alt={branch.name}
                                    className="w-full h-full object-cover"
                                />
                            )}
                        </div>
                    </div>

                    <div className="lg:col-span-5">
                        <div className="flex items-center justify-between gap-3 pb-4 border-b border-hairline">
                            <span className="text-[11px] uppercase tracking-[0.16em] text-muted font-medium">
                                {branch.slug === 'patiunus' ? 'Flagship HQ' : typeLabels[branch.type]}
                            </span>
                            <span
                                className={`inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.12em] font-medium ${
                                    branch.is_open ? 'text-olive' : 'text-sold-out'
                                }`}
                            >
                                <span
                                    className={`w-2 h-2 rounded-full ${
                                        branch.is_open ? 'bg-olive' : 'bg-sold-out'
                                    }`}
                                />
                                {branch.is_open ? 'Open Now' : 'Closed'}
                            </span>
                        </div>

                        <h1 className="mt-4 font-serif text-3xl sm:text-4xl text-primary tracking-tight">
                            {branch.name}
                        </h1>

                        <dl className="mt-6 border-t border-hairline divide-y divide-hairline text-xs">
                            <div className="py-3.5 grid grid-cols-3 gap-3">
                                <dt className="text-muted">Senin – Jumat</dt>
                                <dd className="col-span-2 text-primary font-medium">
                                    {branch.weekday_hours}
                                </dd>
                            </div>
                            <div className="py-3.5 grid grid-cols-3 gap-3">
                                <dt className="text-muted">Sabtu – Minggu</dt>
                                <dd className="col-span-2 text-primary font-medium">
                                    {branch.weekend_hours}
                                </dd>
                            </div>
                            <div className="py-3.5 grid grid-cols-3 gap-3">
                                <dt className="text-muted">Alamat</dt>
                                <dd className="col-span-2 text-primary leading-relaxed">
                                    {branch.address}
                                </dd>
                            </div>
                            {branch.venue_capacity_seated && (
                                <div className="py-3.5 grid grid-cols-3 gap-3">
                                    <dt className="text-muted">Kapasitas Venue</dt>
                                    <dd className="col-span-2 text-primary font-medium">
                                        Duduk {branch.venue_capacity_seated} orang
                                        {branch.venue_capacity_standing
                                            ? ` · Berdiri ${branch.venue_capacity_standing} orang`
                                            : ''}
                                    </dd>
                                </div>
                            )}
                        </dl>

                        {facilitiesList.length > 0 && (
                            <div className="mt-5 pt-4 border-t border-hairline">
                                <p className="text-[11px] uppercase tracking-[0.14em] text-muted font-medium">
                                    Fasilitas
                                </p>
                                <div className="mt-2.5 flex flex-wrap gap-2">
                                    {facilitiesList.map((facility) => (
                                        <span
                                            key={facility}
                                            className="px-2.5 py-1 text-xs border border-hairline bg-surface text-primary"
                                        >
                                            {facility}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}

                        <div className="mt-7 space-y-3">
                            <a
                                href={waUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() =>
                                    trackOutboundClick({
                                        actionType,
                                        branchId: branch.id,
                                    })
                                }
                                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-brand text-canvas hover:bg-[#b04e13] text-xs uppercase tracking-[0.14em] font-medium rounded-[2px] transition-colors"
                            >
                                <span>{isVenue ? 'Inquiry Event via WhatsApp' : 'Reservasi via WhatsApp'}</span>
                                <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
                            </a>

                            <div className="grid grid-cols-2 gap-3">
                                <a
                                    href={branch.google_maps_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 border border-primary bg-canvas text-primary hover:bg-primary hover:text-canvas text-xs uppercase tracking-[0.12em] font-medium rounded-[2px] transition-colors"
                                >
                                    <MapPin className="w-3.5 h-3.5" strokeWidth={1.5} />
                                    <span>Google Maps</span>
                                </a>

                                {!isVenue ? (
                                    <Link
                                        href={`/menu?branch=${branch.slug}`}
                                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 border border-hairline bg-surface text-primary hover:border-primary text-xs uppercase tracking-[0.12em] font-medium rounded-[2px] transition-colors"
                                    >
                                        <span>Lihat Menu</span>
                                        <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                                    </Link>
                                ) : branch.brochure_pdf_url ? (
                                    <a
                                        href={branch.brochure_pdf_url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 border border-hairline bg-surface text-primary hover:border-primary text-xs uppercase tracking-[0.12em] font-medium rounded-[2px] transition-colors"
                                    >
                                        <Download className="w-3.5 h-3.5" strokeWidth={1.5} />
                                        <span>Brosur PDF</span>
                                    </a>
                                ) : (
                                    <Link
                                        href="/events"
                                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 border border-hairline bg-surface text-primary hover:border-primary text-xs uppercase tracking-[0.12em] font-medium rounded-[2px] transition-colors"
                                    >
                                        <span>Halaman Event</span>
                                        <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                                    </Link>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Active Promos for this Branch / Global */}
            <PromoBanner promos={promos} />

            {/* Featured Menus Available at This Branch */}
            {featuredMenus.length > 0 && (
                <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 border-t border-hairline">
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-hairline">
                        <div>
                            <p className="text-[11px] uppercase tracking-[0.18em] text-muted font-medium">
                                Pilihan Menu di {branch.name}
                            </p>
                            <h2 className="mt-1 font-serif text-2xl sm:text-3xl text-primary">
                                Menu Unggulan Cabang Ini
                            </h2>
                        </div>
                        <Link
                            href={`/menu?branch=${branch.slug}`}
                            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] font-medium text-brand hover:underline"
                        >
                            <span>Lihat seluruh menu cabang</span>
                            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10">
                        {featuredMenus.map((item) => (
                            <MenuCard key={item.id} item={item} />
                        ))}
                    </div>
                </section>
            )}

            {/* Other Locations Strip */}
            {otherBranches.length > 0 && (
                <section className="border-t border-hairline bg-surface">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                        <p className="text-[11px] uppercase tracking-[0.18em] text-muted font-medium">
                            Lokasi Lainnya
                        </p>
                        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                            {otherBranches.map((other) => (
                                <Link
                                    key={other.id}
                                    href={`/locations/${other.slug}`}
                                    className="border border-hairline bg-canvas p-4 hover:border-primary transition-colors flex flex-col justify-between gap-3"
                                >
                                    <div>
                                        <p className="font-serif text-base text-primary">{other.name}</p>
                                        <p className="mt-1 text-[11px] text-muted">{other.today_hours}</p>
                                    </div>
                                    <span
                                        className={`inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.12em] font-medium ${
                                            other.is_open ? 'text-olive' : 'text-sold-out'
                                        }`}
                                    >
                                        <span
                                            className={`w-1.5 h-1.5 rounded-full ${
                                                other.is_open ? 'bg-olive' : 'bg-sold-out'
                                            }`}
                                        />
                                        {other.is_open ? 'Open Now' : 'Closed'}
                                    </span>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            )}
        </PublicLayout>
    );
}

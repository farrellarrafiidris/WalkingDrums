import { useMemo, useState } from 'react';
import { Link } from '@inertiajs/react';
import { ArrowRight, ArrowUpRight, Download } from 'lucide-react';
import PublicLayout from '@/Layouts/PublicLayout';
import PromoBanner from '@/Components/Public/PromoBanner';
import BranchCard from '@/Components/Public/BranchCard';
import ReservationModal from '@/Components/Public/ReservationModal';
import { trackOutboundClick } from '@/lib/trackClick';

export default function Home({
    branches = [],
    activePromos = [],
    venue = null,
    settings = {},
    serverTimeWib = '',
}) {
    const [activeFilter, setActiveFilter] = useState('all');
    const [reservationOpen, setReservationOpen] = useState(false);

    const openBranchesCount = useMemo(
        () => branches.filter((b) => b.is_open).length,
        [branches],
    );

    const filteredBranches = useMemo(() => {
        if (activeFilter === 'main') {
            return branches.filter((b) => b.type === 'main');
        }
        if (activeFilter === 'other') {
            return branches.filter((b) => b.type !== 'main');
        }
        return branches;
    }, [branches, activeFilter]);

    const mainCount = useMemo(
        () => branches.filter((b) => b.type === 'main').length,
        [branches],
    );

    const otherCount = branches.length - mainCount;

    const jsonLd = useMemo(
        () => ({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'Walking Drums',
            url: 'https://walkingdrums.id',
            email: settings?.contact_email || 'info@walkingdrums.id',
            sameAs: settings?.instagram_url ? [settings.instagram_url] : [],
            department: branches.map((b) => ({
                '@type': b.type === 'venue' ? 'EventVenue' : 'CafeOrCoffeeShop',
                name: b.name,
                address: b.address,
                telephone: `+${b.whatsapp_number}`,
                hasMap: b.google_maps_url,
            })),
        }),
        [branches, settings],
    );

    const filterTabs = [
        { key: 'all', label: `Semua (${branches.length})` },
        { key: 'main', label: `Cabang Utama (${mainCount})` },
        { key: 'other', label: `Sub-brand & Venue (${otherCount})` },
    ];

    return (
        <PublicLayout
            title="Walking Drums — Kopi, Dapur & Ruang Temu"
            description="Informasi lokasi cabang Walking Drums (Patiunus, Depok, Ancol, Surabaya), Drumstairs, Hallf Courtyard, menu digital, dan reservasi WhatsApp."
            onOpenReservation={() => setReservationOpen(true)}
            settings={settings}
            jsonLd={jsonLd}
        >
            {/* 1. Full-Bleed Architectural Hero */}
            <section className="relative w-full min-h-[76vh] lg:min-h-[82vh] flex flex-col justify-between bg-primary overflow-hidden">
                <img
                    src="/images/hero-walking-drums.jpg"
                    alt="Suasana ruang kopi dan halaman Walking Drums"
                    className="absolute inset-0 w-full h-full object-cover object-center"
                />
                {/* Clean editorial legibility scrim — no blur, no neon */}
                <div
                    className="absolute inset-0 bg-gradient-to-t from-[#1E1C1A]/85 via-[#1E1C1A]/35 to-[#1E1C1A]/25"
                    aria-hidden="true"
                />

                <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10">
                    <p className="text-[11px] uppercase tracking-[0.22em] text-canvas/80">
                        Patiunus &middot; Depok &middot; Ancol &middot; Surabaya &middot; Drumstairs &middot; Hallf Courtyard
                    </p>
                </div>

                <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
                    <div className="max-w-2xl">
                        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-canvas leading-[1.08] tracking-tight">
                            Kopi, dapur, dan ruang berkumpul di enam lokasi.
                        </h1>
                        <p className="mt-4 text-sm sm:text-base text-canvas/85 leading-relaxed max-w-lg">
                            Cek jam buka cabang, telusuri menu digital per lokasi, atau reservasi meja langsung via WhatsApp.
                        </p>

                        <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                            <Link
                                href="/menu"
                                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-brand text-canvas hover:bg-[#b04e13] text-xs uppercase tracking-[0.16em] font-medium rounded-[2px] transition-colors"
                            >
                                <span>Lihat Menu</span>
                                <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                            </Link>

                            <button
                                type="button"
                                onClick={() => setReservationOpen(true)}
                                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-canvas text-primary hover:bg-surface border border-canvas text-xs uppercase tracking-[0.16em] font-medium rounded-[2px] transition-colors cursor-pointer"
                            >
                                <span>Reservasi WhatsApp</span>
                                <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Operational Status Strip */}
            <div className="border-b border-hairline bg-surface">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
                        <span className="inline-flex items-center gap-2 font-medium text-primary">
                            <span
                                className={`w-2 h-2 rounded-full ${
                                    openBranchesCount > 0 ? 'bg-olive' : 'bg-sold-out'
                                }`}
                            />
                            {openBranchesCount > 0
                                ? `${openBranchesCount} dari ${branches.length} lokasi buka sekarang`
                                : 'Seluruh lokasi tutup untuk hari ini'}
                        </span>
                        {serverTimeWib && (
                            <span className="text-muted">Waktu Jakarta: {serverTimeWib}</span>
                        )}
                    </div>

                    <div className="flex items-center gap-5 text-muted">
                        <a href="#locations" className="hover:text-primary transition-colors">
                            Daftar Cabang
                        </a>
                        {venue && (
                            <a href="#events" className="hover:text-primary transition-colors">
                                Hallf Courtyard
                            </a>
                        )}
                        <a href="#delivery" className="hover:text-primary transition-colors">
                            GoFood &amp; GrabFood
                        </a>
                    </div>
                </div>
            </div>

            {/* 2. Promo Aktif (Auto-Hide jika kosong) */}
            <PromoBanner promos={activePromos} />

            {/* 3. Locations & Sub-Brands Directory */}
            <section id="locations" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-hairline">
                    <div>
                        <p className="text-[11px] uppercase tracking-[0.18em] text-muted font-medium">
                            01 &mdash; Lokasi &amp; Sub-brand
                        </p>
                        <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-primary tracking-tight">
                            Cabang &amp; Ruang Walking Drums
                        </h2>
                    </div>

                    <div
                        className="flex flex-wrap items-center gap-1 border border-hairline bg-surface p-1 w-fit"
                        role="tablist"
                        aria-label="Filter lokasi"
                    >
                        {filterTabs.map((tab) => {
                            const active = activeFilter === tab.key;
                            return (
                                <button
                                    key={tab.key}
                                    type="button"
                                    role="tab"
                                    aria-selected={active}
                                    onClick={() => setActiveFilter(tab.key)}
                                    className={`px-3.5 py-2 text-xs transition-colors rounded-[2px] cursor-pointer ${
                                        active
                                            ? 'bg-primary text-canvas font-medium'
                                            : 'text-muted hover:text-primary'
                                    }`}
                                >
                                    {tab.label}
                                </button>
                            );
                        })}
                    </div>
                </div>

                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredBranches.map((branch) => (
                        <BranchCard key={branch.id} branch={branch} />
                    ))}
                </div>

                <div className="mt-8 pt-6 border-t border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <p className="text-xs text-muted">
                        Perlu info fasilitas lengkap, jam weekday vs weekend, atau rute tiap lokasi?
                    </p>
                    <Link
                        href="/locations"
                        className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] font-medium text-brand hover:underline"
                    >
                        <span>Buka direktori lokasi</span>
                        <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                    </Link>
                </div>
            </section>

            {/* 4. Events & Venue Highlight (Hallf Courtyard) */}
            {venue && (
                <section id="events" className="border-y border-hairline bg-surface">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                            <div className="lg:col-span-6">
                                <div className="aspect-[4/3] bg-canvas border border-hairline overflow-hidden">
                                    {venue.hero_image && (
                                        <img
                                            src={venue.hero_image}
                                            alt={venue.name}
                                            loading="lazy"
                                            className="w-full h-full object-cover"
                                        />
                                    )}
                                </div>
                            </div>

                            <div className="lg:col-span-6 flex flex-col justify-between">
                                <div>
                                    <p className="text-[11px] uppercase tracking-[0.18em] text-brand font-medium">
                                        02 &mdash; Events &amp; Venue
                                    </p>
                                    <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-primary tracking-tight">
                                        {venue.name}
                                    </h2>
                                    <p className="mt-3 text-sm text-muted leading-relaxed">
                                        Ruang acara terbuka dan amphitheater di area Patiunus untuk gathering perusahaan, peluncuran produk, workshop, hingga resepsi intim.
                                    </p>

                                    <dl className="mt-6 border-t border-hairline divide-y divide-hairline text-xs">
                                        {venue.venue_capacity_seated && (
                                            <div className="py-3 grid grid-cols-3 gap-4">
                                                <dt className="text-muted">Kapasitas Duduk</dt>
                                                <dd className="col-span-2 text-primary font-medium">
                                                    Hingga {venue.venue_capacity_seated} orang
                                                </dd>
                                            </div>
                                        )}
                                        {venue.venue_capacity_standing && (
                                            <div className="py-3 grid grid-cols-3 gap-4">
                                                <dt className="text-muted">Kapasitas Berdiri</dt>
                                                <dd className="col-span-2 text-primary font-medium">
                                                    Hingga {venue.venue_capacity_standing} orang
                                                </dd>
                                            </div>
                                        )}
                                        {venue.venue_facilities && (
                                            <div className="py-3 grid grid-cols-3 gap-4">
                                                <dt className="text-muted">Fasilitas Utama</dt>
                                                <dd className="col-span-2 text-primary leading-relaxed">
                                                    {venue.venue_facilities}
                                                </dd>
                                            </div>
                                        )}
                                        <div className="py-3 grid grid-cols-3 gap-4">
                                            <dt className="text-muted">Alamat</dt>
                                            <dd className="col-span-2 text-primary leading-relaxed">
                                                {venue.address}
                                            </dd>
                                        </div>
                                    </dl>
                                </div>

                                <div className="mt-7 flex flex-wrap items-center gap-3">
                                    <a
                                        href={venue.whatsapp_event_url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        onClick={() =>
                                            trackOutboundClick({
                                                actionType: 'whatsapp_event',
                                                branchId: venue.id,
                                            })
                                        }
                                        className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-brand text-canvas hover:bg-[#b04e13] text-xs uppercase tracking-[0.14em] font-medium rounded-[2px] transition-colors"
                                    >
                                        <span>Inquiry Event via WA</span>
                                        <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
                                    </a>

                                    {venue.brochure_pdf_url ? (
                                        <a
                                            href={venue.brochure_pdf_url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center justify-center gap-2 px-5 py-3 border border-primary bg-canvas text-primary hover:bg-primary hover:text-canvas text-xs uppercase tracking-[0.14em] font-medium rounded-[2px] transition-colors"
                                        >
                                            <Download className="w-3.5 h-3.5" strokeWidth={1.5} />
                                            <span>Download Brosur PDF</span>
                                        </a>
                                    ) : (
                                        <Link
                                            href="/events"
                                            className="inline-flex items-center justify-center gap-2 px-5 py-3 border border-primary bg-canvas text-primary hover:bg-primary hover:text-canvas text-xs uppercase tracking-[0.14em] font-medium rounded-[2px] transition-colors"
                                        >
                                            <span>Info Paket &amp; Venue</span>
                                            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                                        </Link>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {/* 5. Delivery & Quick Contact Bar */}
            <section id="delivery" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
                <div className="border border-hairline bg-canvas p-6 sm:p-8 lg:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                    <div className="max-w-xl">
                        <p className="text-[11px] uppercase tracking-[0.18em] text-muted font-medium">
                            03 &mdash; Pesan Antar &amp; Kontak
                        </p>
                        <h2 className="mt-2 font-serif text-2xl sm:text-3xl text-primary">
                            Pesan menu Walking Drums langsung dari rumah.
                        </h2>
                        <p className="mt-2 text-xs sm:text-sm text-muted leading-relaxed">
                            Tersedia di GoFood dan GrabFood untuk pengiriman cepat, atau hubungi kami di{' '}
                            <a
                                href={`mailto:${settings?.contact_email || 'info@walkingdrums.id'}`}
                                className="text-primary underline underline-offset-4 hover:text-brand"
                            >
                                {settings?.contact_email || 'info@walkingdrums.id'}
                            </a>
                            .
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                        {settings?.gofood_url && (
                            <a
                                href={settings.gofood_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => trackOutboundClick({ actionType: 'gofood' })}
                                className="inline-flex items-center gap-2 px-5 py-3 bg-primary text-canvas hover:bg-brand text-xs uppercase tracking-[0.14em] font-medium rounded-[2px] transition-colors"
                            >
                                <span>GoFood</span>
                                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                            </a>
                        )}

                        {settings?.grabfood_url && (
                            <a
                                href={settings.grabfood_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => trackOutboundClick({ actionType: 'grabfood' })}
                                className="inline-flex items-center gap-2 px-5 py-3 border border-primary bg-canvas text-primary hover:bg-primary hover:text-canvas text-xs uppercase tracking-[0.14em] font-medium rounded-[2px] transition-colors"
                            >
                                <span>GrabFood</span>
                                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                            </a>
                        )}

                        <Link
                            href="/contact"
                            className="inline-flex items-center gap-2 px-5 py-3 border border-hairline bg-surface text-primary hover:border-primary text-xs uppercase tracking-[0.14em] font-medium rounded-[2px] transition-colors"
                        >
                            <span>Kontak &amp; Cabang</span>
                            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Quick Branch WhatsApp Reservation Picker */}
            <ReservationModal
                open={reservationOpen}
                onClose={() => setReservationOpen(false)}
                branches={branches}
            />
        </PublicLayout>
    );
}

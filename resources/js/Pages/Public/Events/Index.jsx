import { Link } from '@inertiajs/react';
import { ArrowUpRight, Download, Mail, MapPin } from 'lucide-react';
import PublicLayout from '@/Layouts/PublicLayout';
import { trackOutboundClick } from '@/lib/trackClick';

export default function EventsIndex({
    primaryVenue = null,
    otherVenues = [],
    settings = {},
}) {
    const email = settings?.contact_email || 'info@walkingdrums.id';

    return (
        <PublicLayout
            title="Events & Venue — Hallf Courtyard"
            description="Sewa ruang acara Hallf Courtyard dan area event Walking Drums. Cek kapasitas duduk/berdiri, fasilitas, unduh brosur paket PDF, dan hubungi tim event via WhatsApp."
            settings={settings}
        >
            {/* Header */}
            <section className="border-b border-hairline bg-surface">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
                    <p className="text-[11px] uppercase tracking-[0.18em] text-brand font-medium">
                        Events &amp; Private Venue
                    </p>
                    <h1 className="mt-2 font-serif text-4xl sm:text-5xl text-primary tracking-tight max-w-2xl">
                        Hallf Courtyard &amp; Ruang Acara
                    </h1>
                    <p className="mt-3 text-sm text-muted max-w-xl leading-relaxed">
                        Pilihan ruang terbuka dan semi-outdoor untuk gathering perusahaan, peluncuran produk, diskusi komunitas, hingga resepsi intim.
                    </p>
                </div>
            </section>

            {/* Primary Venue — Hallf Courtyard */}
            {primaryVenue && (
                <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                        <div className="lg:col-span-7">
                            <div className="aspect-[16/10] bg-surface border border-hairline overflow-hidden">
                                {primaryVenue.hero_image && (
                                    <img
                                        src={primaryVenue.hero_image}
                                        alt={primaryVenue.name}
                                        className="w-full h-full object-cover"
                                    />
                                )}
                            </div>
                        </div>

                        <div className="lg:col-span-5">
                            <p className="text-[11px] uppercase tracking-[0.16em] text-muted font-medium">
                                Venue Utama
                            </p>
                            <h2 className="mt-1 font-serif text-3xl text-primary">
                                {primaryVenue.name}
                            </h2>

                            <dl className="mt-6 border-t border-hairline divide-y divide-hairline text-xs">
                                {primaryVenue.venue_capacity_seated && (
                                    <div className="py-3.5 grid grid-cols-3 gap-3">
                                        <dt className="text-muted">Kapasitas Duduk</dt>
                                        <dd className="col-span-2 text-primary font-medium">
                                            Hingga {primaryVenue.venue_capacity_seated} orang
                                        </dd>
                                    </div>
                                )}
                                {primaryVenue.venue_capacity_standing && (
                                    <div className="py-3.5 grid grid-cols-3 gap-3">
                                        <dt className="text-muted">Kapasitas Berdiri</dt>
                                        <dd className="col-span-2 text-primary font-medium">
                                            Hingga {primaryVenue.venue_capacity_standing} orang
                                        </dd>
                                    </div>
                                )}
                                {primaryVenue.venue_facilities && (
                                    <div className="py-3.5 grid grid-cols-3 gap-3">
                                        <dt className="text-muted">Fasilitas Utama</dt>
                                        <dd className="col-span-2 text-primary leading-relaxed">
                                            {primaryVenue.venue_facilities}
                                        </dd>
                                    </div>
                                )}
                                <div className="py-3.5 grid grid-cols-3 gap-3">
                                    <dt className="text-muted">Jam Operasional</dt>
                                    <dd className="col-span-2 text-primary">
                                        Weekday: {primaryVenue.weekday_hours}
                                        <br />
                                        Weekend: {primaryVenue.weekend_hours}
                                    </dd>
                                </div>
                                <div className="py-3.5 grid grid-cols-3 gap-3">
                                    <dt className="text-muted">Alamat</dt>
                                    <dd className="col-span-2 text-primary leading-relaxed">
                                        {primaryVenue.address}
                                    </dd>
                                </div>
                            </dl>

                            <div className="mt-7 space-y-3">
                                <a
                                    href={primaryVenue.whatsapp_event_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() =>
                                        trackOutboundClick({
                                            actionType: 'whatsapp_event',
                                            branchId: primaryVenue.id,
                                        })
                                    }
                                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-brand text-canvas hover:bg-[#b04e13] text-xs uppercase tracking-[0.14em] font-medium rounded-[2px] transition-colors"
                                >
                                    <span>Inquiry Event via WhatsApp</span>
                                    <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
                                </a>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    {primaryVenue.brochure_pdf_url ? (
                                        <a
                                            href={primaryVenue.brochure_pdf_url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-primary bg-canvas text-primary hover:bg-primary hover:text-canvas text-xs uppercase tracking-[0.12em] font-medium rounded-[2px] transition-colors"
                                        >
                                            <Download className="w-3.5 h-3.5" strokeWidth={1.5} />
                                            <span>Download Brosur PDF</span>
                                        </a>
                                    ) : (
                                        <a
                                            href={`mailto:${email}?subject=${encodeURIComponent(`Permintaan Brosur Event — ${primaryVenue.name}`)}`}
                                            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-primary bg-canvas text-primary hover:bg-primary hover:text-canvas text-xs uppercase tracking-[0.12em] font-medium rounded-[2px] transition-colors"
                                        >
                                            <Mail className="w-3.5 h-3.5" strokeWidth={1.5} />
                                            <span>Minta Brosur via Email</span>
                                        </a>
                                    )}

                                    <a
                                        href={primaryVenue.google_maps_url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-hairline bg-surface text-primary hover:border-primary text-xs uppercase tracking-[0.12em] font-medium rounded-[2px] transition-colors"
                                    >
                                        <MapPin className="w-3.5 h-3.5" strokeWidth={1.5} />
                                        <span>Google Maps</span>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {/* Other Event-Capable Spaces */}
            {otherVenues.length > 0 && (
                <section className="border-t border-hairline bg-surface">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
                        <div className="pb-6 border-b border-hairline">
                            <p className="text-[11px] uppercase tracking-[0.18em] text-muted font-medium">
                                Area Event Lainnya
                            </p>
                            <h2 className="mt-1 font-serif text-2xl sm:text-3xl text-primary">
                                Ruang Gathering di Cabang Lain
                            </h2>
                        </div>

                        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                            {otherVenues.map((space) => (
                                <article
                                    key={space.id}
                                    className="border border-hairline bg-canvas flex flex-col"
                                >
                                    <div className="aspect-[16/9] bg-surface border-b border-hairline overflow-hidden">
                                        {space.hero_image && (
                                            <img
                                                src={space.hero_image}
                                                alt={space.name}
                                                loading="lazy"
                                                className="w-full h-full object-cover"
                                            />
                                        )}
                                    </div>
                                    <div className="p-6 flex-1 flex flex-col justify-between">
                                        <div>
                                            <h3 className="font-serif text-2xl text-primary">
                                                {space.name}
                                            </h3>
                                            <dl className="mt-4 border-t border-hairline divide-y divide-hairline text-xs">
                                                <div className="py-2.5 flex justify-between gap-4">
                                                    <dt className="text-muted">Kapasitas</dt>
                                                    <dd className="text-primary font-medium text-right">
                                                        {space.venue_capacity_seated
                                                            ? `Duduk ${space.venue_capacity_seated}`
                                                            : ''}
                                                        {space.venue_capacity_seated &&
                                                        space.venue_capacity_standing
                                                            ? ' · '
                                                            : ''}
                                                        {space.venue_capacity_standing
                                                            ? `Berdiri ${space.venue_capacity_standing}`
                                                            : ''}
                                                    </dd>
                                                </div>
                                                {space.venue_facilities && (
                                                    <div className="py-2.5 flex justify-between gap-4">
                                                        <dt className="text-muted shrink-0">Fasilitas</dt>
                                                        <dd className="text-primary text-right">
                                                            {space.venue_facilities}
                                                        </dd>
                                                    </div>
                                                )}
                                            </dl>
                                        </div>

                                        <div className="mt-5 pt-4 border-t border-hairline flex flex-wrap items-center gap-3">
                                            <a
                                                href={space.whatsapp_event_url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                onClick={() =>
                                                    trackOutboundClick({
                                                        actionType: 'whatsapp_event',
                                                        branchId: space.id,
                                                    })
                                                }
                                                className="inline-flex items-center gap-1.5 px-4 py-2 bg-primary text-canvas hover:bg-brand text-xs uppercase tracking-[0.12em] font-medium rounded-[2px] transition-colors"
                                            >
                                                <span>Inquiry WA</span>
                                                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                                            </a>
                                            {space.brochure_pdf_url && (
                                                <a
                                                    href={space.brochure_pdf_url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center gap-1.5 px-4 py-2 border border-hairline text-primary hover:border-primary text-xs uppercase tracking-[0.12em] font-medium rounded-[2px] transition-colors"
                                                >
                                                    <Download className="w-3.5 h-3.5" strokeWidth={1.5} />
                                                    <span>PDF</span>
                                                </a>
                                            )}
                                            <Link
                                                href={`/locations/${space.slug}`}
                                                className="ml-auto text-xs text-brand font-medium hover:underline"
                                            >
                                                Detail lokasi &rarr;
                                            </Link>
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>
            )}
        </PublicLayout>
    );
}

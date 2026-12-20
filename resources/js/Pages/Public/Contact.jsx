import { Link } from '@inertiajs/react';
import { ArrowUpRight, Mail, MapPin } from 'lucide-react';
import PublicLayout from '@/Layouts/PublicLayout';
import { trackOutboundClick } from '@/lib/trackClick';

function formatPhoneDisplay(number) {
    if (!number) return '-';
    const digits = String(number).replace(/\D+/g, '');
    if (digits.startsWith('62')) {
        return `+62 ${digits.slice(2, 5)}-${digits.slice(5, 9)}-${digits.slice(9)}`;
    }
    return number;
}

export default function Contact({
    branches = [],
    settings = {},
    serverTimeWib = '',
}) {
    const email = settings?.contact_email || 'info@walkingdrums.id';

    return (
        <PublicLayout
            title="Contact & Delivery"
            description="Kontak pusat Walking Drums, link GoFood & GrabFood, Instagram, serta daftar nomor WhatsApp reservasi seluruh cabang."
            settings={settings}
        >
            {/* Header */}
            <section className="border-b border-hairline bg-surface">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
                    <p className="text-[11px] uppercase tracking-[0.18em] text-brand font-medium">
                        Kontak &amp; Pesan Antar
                    </p>
                    <h1 className="mt-2 font-serif text-4xl sm:text-5xl text-primary tracking-tight">
                        Contact &amp; Delivery
                    </h1>
                    <p className="mt-3 text-sm text-muted max-w-xl leading-relaxed">
                        Hubungi cabang langsung untuk reservasi meja, kirim pertanyaan kemitraan via email, atau pesan antar lewat GoFood dan GrabFood.
                    </p>
                </div>
            </section>

            {/* General Contact + Delivery Grid */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="border border-hairline bg-surface p-6 sm:p-8 flex flex-col justify-between gap-6">
                        <div>
                            <p className="text-[11px] uppercase tracking-[0.16em] text-muted font-medium">
                                Pesan Antar (Delivery)
                            </p>
                            <h2 className="mt-2 font-serif text-2xl text-primary">
                                GoFood &amp; GrabFood
                            </h2>
                            <p className="mt-2 text-xs text-muted leading-relaxed">
                                Pesan kopi dan makanan Walking Drums langsung melalui mitra pengantaran resmi.
                            </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-3">
                            {settings?.gofood_url && (
                                <a
                                    href={settings.gofood_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() => trackOutboundClick({ actionType: 'gofood' })}
                                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand text-canvas hover:bg-[#b04e13] text-xs uppercase tracking-[0.14em] font-medium rounded-[2px] transition-colors"
                                >
                                    <span>Buka GoFood</span>
                                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                                </a>
                            )}
                            {settings?.grabfood_url && (
                                <a
                                    href={settings.grabfood_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() => trackOutboundClick({ actionType: 'grabfood' })}
                                    className="inline-flex items-center gap-2 px-5 py-2.5 border border-primary bg-canvas text-primary hover:bg-primary hover:text-canvas text-xs uppercase tracking-[0.14em] font-medium rounded-[2px] transition-colors"
                                >
                                    <span>Buka GrabFood</span>
                                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                                </a>
                            )}
                        </div>
                    </div>

                    <div className="border border-hairline bg-canvas p-6 sm:p-8 flex flex-col justify-between gap-6">
                        <div>
                            <p className="text-[11px] uppercase tracking-[0.16em] text-muted font-medium">
                                Kontak Pusat &amp; Media Sosial
                            </p>
                            <h2 className="mt-2 font-serif text-2xl text-primary">
                                Manajemen &amp; Kemitraan
                            </h2>
                            <dl className="mt-4 border-t border-hairline divide-y divide-hairline text-xs">
                                <div className="py-3 flex items-center justify-between gap-4">
                                    <dt className="text-muted">Email</dt>
                                    <dd>
                                        <a
                                            href={`mailto:${email}`}
                                            className="inline-flex items-center gap-1.5 text-primary font-medium hover:text-brand"
                                        >
                                            <Mail className="w-3.5 h-3.5" strokeWidth={1.5} />
                                            {email}
                                        </a>
                                    </dd>
                                </div>
                                {settings?.instagram_url && (
                                    <div className="py-3 flex items-center justify-between gap-4">
                                        <dt className="text-muted">Instagram</dt>
                                        <dd>
                                            <a
                                                href={settings.instagram_url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-1 text-primary font-medium hover:text-brand"
                                            >
                                                @walkingdrums
                                                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                                            </a>
                                        </dd>
                                    </div>
                                )}
                                <div className="py-3 flex items-center justify-between gap-4">
                                    <dt className="text-muted">Kantor Pusat</dt>
                                    <dd className="text-primary text-right">
                                        Jl. Pati Unus No.F4, Jakarta Selatan
                                    </dd>
                                </div>
                            </dl>
                        </div>
                    </div>
                </div>
            </section>

            {/* Directory Table of All Branch WhatsApp Numbers */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-5 border-b border-primary">
                    <div>
                        <p className="text-[11px] uppercase tracking-[0.18em] text-muted font-medium">
                            Direct WhatsApp Reservasi
                        </p>
                        <h2 className="mt-1 font-serif text-2xl sm:text-3xl text-primary">
                            Nomor Reservasi Tiap Cabang
                        </h2>
                    </div>
                    {serverTimeWib && (
                        <span className="text-xs text-muted">Waktu Jakarta: {serverTimeWib}</span>
                    )}
                </div>

                <div className="divide-y divide-hairline border-b border-hairline">
                    {branches.map((branch) => {
                        const isVenue = branch.type === 'venue';
                        const waUrl = isVenue
                            ? branch.whatsapp_event_url
                            : branch.whatsapp_reservation_url;
                        const actionType = isVenue ? 'whatsapp_event' : 'whatsapp_reservation';

                        return (
                            <div
                                key={branch.id}
                                className="py-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center"
                            >
                                <div className="lg:col-span-4">
                                    <div className="flex items-center gap-2.5">
                                        <Link
                                            href={`/locations/${branch.slug}`}
                                            className="font-serif text-xl text-primary hover:text-brand transition-colors"
                                        >
                                            {branch.name}
                                        </Link>
                                        <span
                                            className={`inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.12em] font-medium ${
                                                branch.is_open ? 'text-olive' : 'text-sold-out'
                                            }`}
                                        >
                                            <span
                                                className={`w-1.5 h-1.5 rounded-full ${
                                                    branch.is_open ? 'bg-olive' : 'bg-sold-out'
                                                }`}
                                            />
                                            {branch.is_open ? 'Open' : 'Closed'}
                                        </span>
                                    </div>
                                    <p className="mt-1 text-xs text-muted">{branch.today_hours}</p>
                                </div>

                                <div className="lg:col-span-4 text-xs text-muted leading-relaxed">
                                    {branch.address}
                                </div>

                                <div className="lg:col-span-4 flex flex-wrap items-center lg:justify-end gap-2.5">
                                    <span className="text-xs text-primary font-medium mr-1 tabular-nums">
                                        {formatPhoneDisplay(branch.whatsapp_number)}
                                    </span>
                                    <a
                                        href={branch.google_maps_url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1 px-3 py-2 border border-hairline bg-surface text-xs text-primary hover:border-primary rounded-[2px] transition-colors"
                                    >
                                        <MapPin className="w-3.5 h-3.5" strokeWidth={1.5} />
                                        <span>Maps</span>
                                    </a>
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
                                        className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-primary text-canvas hover:bg-brand text-xs uppercase tracking-[0.12em] font-medium rounded-[2px] transition-colors"
                                    >
                                        <span>Chat WA</span>
                                        <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                                    </a>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </section>
        </PublicLayout>
    );
}

import { Link } from '@inertiajs/react';
import { ArrowUpRight, Clock, MapPin } from 'lucide-react';
import { trackOutboundClick } from '@/lib/trackClick';

const typeLabels = {
    main: 'Cabang Utama',
    sub_brand: 'Sub-brand',
    venue: 'Event Venue',
};

export default function BranchCard({ branch }) {
    if (!branch) return null;

    const isHq = branch.slug === 'patiunus';
    const typeLabel = isHq ? 'Flagship HQ' : (typeLabels[branch.type] || 'Cabang');
    const isVenue = branch.type === 'venue';
    const waUrl = isVenue ? branch.whatsapp_event_url : branch.whatsapp_reservation_url;
    const actionType = isVenue ? 'whatsapp_event' : 'whatsapp_reservation';

    return (
        <article className="group border border-hairline bg-canvas flex flex-col">
            <Link
                href={`/locations/${branch.slug}`}
                className="block aspect-[4/3] bg-surface border-b border-hairline overflow-hidden"
            >
                {branch.hero_image ? (
                    <img
                        src={branch.hero_image}
                        alt={branch.name}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                ) : (
                    <div className="w-full h-full bg-surface" />
                )}
            </Link>

            <div className="p-5 flex-1 flex flex-col">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-hairline">
                    <span className="text-[11px] uppercase tracking-[0.14em] text-muted font-medium">
                        {typeLabel}
                    </span>

                    <span
                        className={`inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.12em] font-medium ${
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

                <div className="pt-4 flex-1">
                    <Link href={`/locations/${branch.slug}`} className="block">
                        <h3 className="font-serif text-2xl text-primary group-hover:text-brand transition-colors leading-snug">
                            {branch.name}
                        </h3>
                    </Link>

                    <div className="mt-3 space-y-2 text-xs text-muted">
                        <p className="flex items-start gap-2 leading-relaxed">
                            <Clock className="w-3.5 h-3.5 mt-0.5 shrink-0 text-primary/70" strokeWidth={1.5} />
                            <span>Hari ini: {branch.today_hours}</span>
                        </p>
                        <p className="flex items-start gap-2 leading-relaxed">
                            <MapPin className="w-3.5 h-3.5 mt-0.5 shrink-0 text-primary/70" strokeWidth={1.5} />
                            <span className="line-clamp-2">{branch.address}</span>
                        </p>
                    </div>
                </div>

                <div className="mt-5 pt-4 border-t border-hairline space-y-3">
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
                        className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 bg-primary text-canvas hover:bg-brand text-xs uppercase tracking-[0.12em] font-medium rounded-[2px] transition-colors"
                    >
                        <span>{isVenue ? 'Inquiry Event via WA' : 'Reservasi WhatsApp'}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                    </a>

                    <div className="flex items-center justify-between gap-2 text-xs text-muted pt-1">
                        <a
                            href={branch.google_maps_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 hover:text-primary transition-colors"
                        >
                            Google Maps
                            <ArrowUpRight className="w-3 h-3" strokeWidth={1.5} />
                        </a>

                        <div className="flex items-center gap-4">
                            {!isVenue && (
                                <Link
                                    href={`/menu?branch=${branch.slug}`}
                                    className="hover:text-primary transition-colors"
                                >
                                    Menu
                                </Link>
                            )}
                            <Link
                                href={`/locations/${branch.slug}`}
                                className="text-brand font-medium hover:underline"
                            >
                                Detail &rarr;
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </article>
    );
}

import { Link } from '@inertiajs/react';

export default function PromoBanner({ promos = [] }) {
    if (!promos || promos.length === 0) {
        return null;
    }

    return (
        <section className="border-b border-hairline bg-surface" aria-label="Promo aktif">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-6 border-b border-hairline">
                    <div>
                        <p className="text-[11px] uppercase tracking-[0.18em] text-brand font-medium">
                            Sedang Berlangsung
                        </p>
                        <h2 className="mt-1 font-serif text-2xl sm:text-3xl text-primary">
                            Promo &amp; Agenda Cabang
                        </h2>
                    </div>
                    <p className="text-xs text-muted">
                        Berlaku sesuai periode cabang terkait.
                    </p>
                </div>

                <div
                    className={`mt-6 grid grid-cols-1 gap-6 ${
                        promos.length === 1
                            ? 'md:grid-cols-1'
                            : promos.length === 2
                              ? 'md:grid-cols-2'
                              : 'md:grid-cols-3'
                    }`}
                >
                    {promos.map((promo) => (
                        <article
                            key={promo.id}
                            className="border border-hairline bg-canvas flex flex-col"
                        >
                            {promo.poster_image && (
                                <div className="aspect-[16/9] bg-surface border-b border-hairline overflow-hidden">
                                    <img
                                        src={promo.poster_image}
                                        alt={promo.title}
                                        loading="lazy"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            )}
                            <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                                <div>
                                    <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.14em] text-muted">
                                        <span>{promo.branch_name}</span>
                                        {promo.end_date && (
                                            <span>s/d {promo.end_date}</span>
                                        )}
                                    </div>
                                    <h3 className="mt-2 font-serif text-xl text-primary leading-snug">
                                        {promo.title}
                                    </h3>
                                </div>
                                {promo.branch_slug && (
                                    <div className="pt-3 border-t border-hairline">
                                        <Link
                                            href={`/locations/${promo.branch_slug}`}
                                            className="text-xs font-medium text-brand hover:underline"
                                        >
                                            Info cabang terkait &rarr;
                                        </Link>
                                    </div>
                                )}
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

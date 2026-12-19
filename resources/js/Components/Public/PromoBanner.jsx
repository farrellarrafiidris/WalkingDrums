export default function PromoBanner({ promos = [] }) {
    if (!promos.length) return null;

    return (
        <section className="border-b border-hairline bg-surface">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4">
                <p className="text-xs uppercase tracking-wider text-brand font-medium">
                    Promo Aktif
                </p>
                <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {promos.map((promo) => (
                        <div key={promo.id} className="border border-hairline bg-canvas p-3">
                            <p className="font-serif text-sm text-primary">{promo.title}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

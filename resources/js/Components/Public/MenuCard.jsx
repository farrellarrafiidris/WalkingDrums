const tagLabels = {
    signature: 'Signature',
    spicy: 'Spicy',
    vegetarian: 'Vegetarian',
    new: 'New',
};

export default function MenuCard({ item }) {
    if (!item) return null;

    const isSoldOut = item.is_available === false;
    const tagLabel = item.tag && item.tag !== 'none' ? tagLabels[item.tag] || item.tag : null;
    const price = Number(item.price ?? item.default_price ?? 0);

    return (
        <article
            className={`py-5 border-b border-hairline flex items-start gap-4 ${
                isSoldOut ? 'opacity-60' : ''
            }`}
        >
            {item.image_url && (
                <div className="w-20 h-20 shrink-0 bg-surface border border-hairline overflow-hidden">
                    <img
                        src={item.image_url}
                        alt={item.name}
                        loading="lazy"
                        className={`w-full h-full object-cover ${isSoldOut ? 'grayscale' : ''}`}
                    />
                </div>
            )}

            <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                        <h3 className="font-serif text-lg text-primary leading-snug">
                            {item.name}
                        </h3>

                        {(tagLabel || isSoldOut) && (
                            <div className="mt-1 flex flex-wrap items-center gap-2">
                                {tagLabel && (
                                    <span
                                        className={`text-[10px] uppercase tracking-[0.14em] font-medium px-1.5 py-0.5 border ${
                                            item.tag === 'signature'
                                                ? 'border-brand/50 text-brand'
                                                : item.tag === 'vegetarian'
                                                  ? 'border-olive/50 text-olive'
                                                  : 'border-hairline text-muted'
                                        }`}
                                    >
                                        {tagLabel}
                                    </span>
                                )}
                                {isSoldOut && (
                                    <span className="text-[10px] uppercase tracking-[0.14em] font-medium text-sold-out">
                                        Sold Out
                                    </span>
                                )}
                            </div>
                        )}
                    </div>

                    <div className="shrink-0 text-right">
                        <p
                            className={`text-sm font-medium tabular-nums ${
                                isSoldOut ? 'line-through text-sold-out' : 'text-primary'
                            }`}
                        >
                            Rp {price.toLocaleString('id-ID')}
                        </p>
                    </div>
                </div>

                {item.description && (
                    <p className="mt-2 text-xs text-muted leading-relaxed">
                        {item.description}
                    </p>
                )}
            </div>
        </article>
    );
}

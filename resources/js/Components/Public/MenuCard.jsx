export default function MenuCard({ item }) {
    if (!item) return null;

    const isSoldOut = item.is_available === false;

    return (
        <div
            className={`border-b border-hairline py-4 flex items-start justify-between gap-4 ${
                isSoldOut ? 'opacity-60' : ''
            }`}
        >
            <div className="min-w-0">
                <div className="flex items-center gap-2">
                    <h4 className="font-serif text-base text-primary">{item.name}</h4>
                    {item.tag && item.tag !== 'none' && (
                        <span className="text-[11px] uppercase tracking-wider text-muted border border-hairline px-1.5 py-0.5">
                            {item.tag}
                        </span>
                    )}
                    {isSoldOut && (
                        <span className="text-[11px] uppercase tracking-wider text-sold-out">
                            Sold Out
                        </span>
                    )}
                </div>
                {item.description && (
                    <p className="mt-1 text-xs text-muted">{item.description}</p>
                )}
            </div>
            <div className="shrink-0 text-sm font-medium text-primary">
                Rp {Number(item.price ?? item.default_price ?? 0).toLocaleString('id-ID')}
            </div>
        </div>
    );
}

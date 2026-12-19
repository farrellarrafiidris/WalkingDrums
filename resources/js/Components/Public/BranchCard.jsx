import { Link } from '@inertiajs/react';

export default function BranchCard({ branch }) {
    if (!branch) return null;

    return (
        <article className="border border-hairline bg-surface">
            <div className="aspect-[4/3] bg-canvas border-b border-hairline overflow-hidden">
                {branch.hero_image && (
                    <img
                        src={branch.hero_image}
                        alt={branch.name}
                        className="w-full h-full object-cover"
                    />
                )}
            </div>
            <div className="p-4">
                <div className="flex items-center justify-between gap-2">
                    <h3 className="font-serif text-lg text-primary">{branch.name}</h3>
                    <span className="inline-flex items-center gap-1.5 text-xs text-olive">
                        <span className="w-2 h-2 rounded-full bg-olive" />
                        {branch.is_open ? 'Open Now' : 'Closed'}
                    </span>
                </div>
                {branch.address && (
                    <p className="mt-1 text-xs text-muted line-clamp-2">{branch.address}</p>
                )}
                <div className="mt-4">
                    <Link
                        href={`/locations/${branch.slug}`}
                        className="text-xs font-medium text-brand hover:underline"
                    >
                        Lihat detail cabang →
                    </Link>
                </div>
            </div>
        </article>
    );
}

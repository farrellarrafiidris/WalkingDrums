import { useState } from 'react';
import { router } from '@inertiajs/react';

export default function AvailabilityToggle({ branchMenuId, isAvailable }) {
    const [loading, setLoading] = useState(false);

    const handleToggle = () => {
        if (loading) return;
        setLoading(true);
        router.patch(
            `/admin/menus/${branchMenuId}/toggle`,
            {},
            {
                preserveScroll: true,
                onFinish: () => setLoading(false),
            },
        );
    };

    return (
        <button
            type="button"
            disabled={loading}
            onClick={handleToggle}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] uppercase tracking-[0.1em] font-medium border rounded-[2px] cursor-pointer transition-colors disabled:opacity-50 ${
                isAvailable
                    ? 'border-olive text-olive bg-canvas hover:bg-olive hover:text-canvas'
                    : 'border-sold-out text-sold-out bg-surface hover:border-primary hover:text-primary'
            }`}
        >
            <span
                className={`w-1.5 h-1.5 rounded-full ${
                    isAvailable ? 'bg-olive' : 'bg-sold-out'
                }`}
            />
            <span>{loading ? '...' : isAvailable ? 'Tersedia' : 'Sold Out'}</span>
        </button>
    );
}

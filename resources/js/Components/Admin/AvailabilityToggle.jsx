import { router } from '@inertiajs/react';

export default function AvailabilityToggle({ branchMenuId, isAvailable }) {
    const handleToggle = () => {
        router.patch(
            `/admin/menus/${branchMenuId}/toggle`,
            {},
            { preserveScroll: true },
        );
    };

    return (
        <button
            type="button"
            onClick={handleToggle}
            className={`px-3 py-1 text-xs border rounded-[2px] cursor-pointer transition-colors ${
                isAvailable
                    ? 'border-olive text-olive bg-canvas hover:bg-olive hover:text-canvas'
                    : 'border-sold-out text-sold-out bg-surface hover:text-primary'
            }`}
        >
            {isAvailable ? 'Tersedia' : 'Sold Out'}
        </button>
    );
}

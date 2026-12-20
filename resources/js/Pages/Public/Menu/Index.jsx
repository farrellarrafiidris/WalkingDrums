import { useMemo, useState } from 'react';
import { router } from '@inertiajs/react';
import { ArrowUpRight, Search } from 'lucide-react';
import PublicLayout from '@/Layouts/PublicLayout';
import MenuCard from '@/Components/Public/MenuCard';
import { trackOutboundClick } from '@/lib/trackClick';

export default function MenuIndex({
    branches = [],
    selectedBranch = null,
    categories = [],
    menus = [],
    settings = {},
}) {
    const [selectedCategoryId, setSelectedCategoryId] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');

    const handleSwitchBranch = (slug) => {
        router.get(
            '/menu',
            { branch: slug },
            {
                preserveState: true,
                preserveScroll: true,
                replace: true,
            },
        );
    };

    const filteredMenus = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        return menus.filter((item) => {
            const matchCat =
                selectedCategoryId === 'all' ||
                Number(item.category_id) === Number(selectedCategoryId);
            const matchSearch =
                !q ||
                item.name.toLowerCase().includes(q) ||
                (item.description && item.description.toLowerCase().includes(q));
            return matchCat && matchSearch;
        });
    }, [menus, selectedCategoryId, searchQuery]);

    const groupedMenus = useMemo(() => {
        const groups = [];
        const catsToRender =
            selectedCategoryId === 'all'
                ? categories
                : categories.filter((c) => Number(c.id) === Number(selectedCategoryId));

        for (const cat of catsToRender) {
            const items = filteredMenus.filter((m) => Number(m.category_id) === Number(cat.id));
            if (items.length > 0) {
                groups.push({ category: cat, items });
            }
        }
        return groups;
    }, [categories, filteredMenus, selectedCategoryId]);

    const soldOutCount = useMemo(
        () => menus.filter((m) => m.is_available === false).length,
        [menus],
    );

    return (
        <PublicLayout
            title={selectedBranch ? `Menu — ${selectedBranch.name}` : 'Digital Menu'}
            description="Menu digital Walking Drums dengan harga dan ketersediaan real-time per cabang (Patiunus, Depok, Ancol, Surabaya, Drumstairs)."
            settings={settings}
        >
            {/* Header & Quick Branch Switcher */}
            <section className="border-b border-hairline bg-surface">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
                    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                        <div>
                            <p className="text-[11px] uppercase tracking-[0.18em] text-brand font-medium">
                                Digital Menu
                            </p>
                            <h1 className="mt-2 font-serif text-4xl sm:text-5xl text-primary tracking-tight">
                                Daftar Menu
                            </h1>
                            <p className="mt-2 text-xs sm:text-sm text-muted">
                                Pilih cabang untuk menyesuaikan harga dan ketersediaan stok hari ini.
                            </p>
                        </div>

                        {selectedBranch && (
                            <div className="flex flex-wrap items-center gap-3 text-xs">
                                <span
                                    className={`inline-flex items-center gap-1.5 font-medium ${
                                        selectedBranch.is_open ? 'text-olive' : 'text-sold-out'
                                    }`}
                                >
                                    <span
                                        className={`w-2 h-2 rounded-full ${
                                            selectedBranch.is_open ? 'bg-olive' : 'bg-sold-out'
                                        }`}
                                    />
                                    {selectedBranch.is_open ? 'Open Now' : 'Closed'} &middot;{' '}
                                    {selectedBranch.today_hours}
                                </span>
                                <a
                                    href={selectedBranch.whatsapp_reservation_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() =>
                                        trackOutboundClick({
                                            actionType: 'whatsapp_reservation',
                                            branchId: selectedBranch.id,
                                        })
                                    }
                                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-primary text-canvas hover:bg-brand uppercase tracking-[0.12em] font-medium rounded-[2px] transition-colors"
                                >
                                    <span>Reservasi Cabang Ini</span>
                                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                                </a>
                            </div>
                        )}
                    </div>

                    {/* Quick Branch Switcher */}
                    <div className="mt-8">
                        <p className="text-[11px] uppercase tracking-[0.16em] text-muted font-medium mb-2.5">
                            Pilih Cabang
                        </p>
                        <div className="flex flex-wrap gap-2">
                            {branches.map((branch) => {
                                const active = selectedBranch?.slug === branch.slug;
                                return (
                                    <button
                                        key={branch.id}
                                        type="button"
                                        onClick={() => handleSwitchBranch(branch.slug)}
                                        className={`px-4 py-2.5 text-xs border rounded-[2px] transition-colors cursor-pointer ${
                                            active
                                                ? 'border-primary bg-primary text-canvas font-medium'
                                                : 'border-hairline bg-canvas text-primary hover:border-primary'
                                        }`}
                                    >
                                        {branch.name.replace('Walking Drums ', '')}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </section>

            {/* Category Filter + Search Bar */}
            <section className="sticky top-16 z-30 border-b border-hairline bg-canvas">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col md:flex-row md:items-center justify-between gap-3">
                    <div
                        className="flex items-center gap-1 overflow-x-auto pb-1 md:pb-0"
                        role="tablist"
                        aria-label="Filter kategori menu"
                    >
                        <button
                            type="button"
                            role="tab"
                            aria-selected={selectedCategoryId === 'all'}
                            onClick={() => setSelectedCategoryId('all')}
                            className={`shrink-0 px-3.5 py-2 text-xs rounded-[2px] transition-colors cursor-pointer ${
                                selectedCategoryId === 'all'
                                    ? 'bg-brand text-canvas font-medium'
                                    : 'text-muted hover:text-primary'
                            }`}
                        >
                            Semua ({menus.length})
                        </button>
                        {categories.map((cat) => {
                            const active = Number(selectedCategoryId) === Number(cat.id);
                            return (
                                <button
                                    key={cat.id}
                                    type="button"
                                    role="tab"
                                    aria-selected={active}
                                    onClick={() => setSelectedCategoryId(cat.id)}
                                    className={`shrink-0 px-3.5 py-2 text-xs rounded-[2px] transition-colors cursor-pointer ${
                                        active
                                            ? 'bg-brand text-canvas font-medium'
                                            : 'text-muted hover:text-primary'
                                    }`}
                                >
                                    {cat.name}
                                </button>
                            );
                        })}
                    </div>

                    <div className="relative w-full md:w-64">
                        <Search
                            className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                            strokeWidth={1.5}
                        />
                        <input
                            type="search"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Cari kopi atau makanan..."
                            className="w-full pl-9 pr-3 py-2 text-xs border border-hairline bg-surface/60 text-primary placeholder:text-muted rounded-[2px] focus:outline-none focus:border-primary"
                        />
                    </div>
                </div>
            </section>

            {/* Menu List */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
                {selectedBranch && soldOutCount > 0 && (
                    <div className="mb-8 px-4 py-3 border border-hairline bg-surface text-xs text-muted flex items-center justify-between gap-4">
                        <span>
                            Menampilkan menu untuk <strong className="text-primary">{selectedBranch.name}</strong>.
                            Harga belum termasuk pajak &amp; layanan jika berlaku.
                        </span>
                        <span className="shrink-0 text-sold-out">
                            {soldOutCount} item Sold Out
                        </span>
                    </div>
                )}

                {groupedMenus.length === 0 ? (
                    <div className="py-16 text-center border border-hairline bg-surface">
                        <p className="font-serif text-xl text-primary">Menu tidak ditemukan</p>
                        <p className="mt-1 text-xs text-muted">
                            Coba ubah kata kunci pencarian atau pilih kategori lain.
                        </p>
                    </div>
                ) : (
                    <div className="space-y-12">
                        {groupedMenus.map(({ category, items }) => (
                            <div key={category.id}>
                                <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-primary">
                                    <h2 className="font-serif text-2xl sm:text-3xl text-primary">
                                        {category.name}
                                    </h2>
                                    <span className="text-xs text-muted">{items.length} item</span>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10">
                                    {items.map((item) => (
                                        <MenuCard key={item.branch_menu_id ?? item.id} item={item} />
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Delivery CTA Bar */}
                {(settings?.gofood_url || settings?.grabfood_url) && (
                    <div className="mt-14 border border-hairline bg-surface p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                            <p className="font-serif text-xl text-primary">Ingin pesan antar?</p>
                            <p className="mt-1 text-xs text-muted">
                                Pemesanan delivery tersedia langsung melalui GoFood dan GrabFood.
                            </p>
                        </div>
                        <div className="flex flex-wrap items-center gap-3">
                            {settings?.gofood_url && (
                                <a
                                    href={settings.gofood_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() =>
                                        trackOutboundClick({
                                            actionType: 'gofood',
                                            branchId: selectedBranch?.id ?? null,
                                        })
                                    }
                                    className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-primary text-canvas hover:bg-brand text-xs uppercase tracking-[0.12em] font-medium rounded-[2px] transition-colors"
                                >
                                    <span>GoFood</span>
                                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                                </a>
                            )}
                            {settings?.grabfood_url && (
                                <a
                                    href={settings.grabfood_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() =>
                                        trackOutboundClick({
                                            actionType: 'grabfood',
                                            branchId: selectedBranch?.id ?? null,
                                        })
                                    }
                                    className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-primary bg-canvas text-primary hover:bg-primary hover:text-canvas text-xs uppercase tracking-[0.12em] font-medium rounded-[2px] transition-colors"
                                >
                                    <span>GrabFood</span>
                                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                                </a>
                            )}
                        </div>
                    </div>
                )}
            </section>
        </PublicLayout>
    );
}

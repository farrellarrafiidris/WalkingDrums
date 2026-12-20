import { Link } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import StatCard from '@/Components/Admin/StatCard';
import AvailabilityToggle from '@/Components/Admin/AvailabilityToggle';

export default function Dashboard({
    monthLabel = '',
    stats = {},
    branchStats = [],
    soldOutMenus = [],
    activePromos = [],
}) {
    return (
        <AdminLayout
            title="Dashboard & Analytics"
            subtitle={`Rekap performa klik & operasional — ${monthLabel}`}
        >
            {/* Top KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard
                    label="Klik WA Reservasi"
                    value={stats.wa_reservation ?? 0}
                    note={monthLabel}
                />
                <StatCard
                    label="Klik WA Event"
                    value={stats.wa_event ?? 0}
                    note={monthLabel}
                />
                <StatCard
                    label="Klik Delivery"
                    value={stats.delivery_total ?? 0}
                    note={`GoFood: ${stats.gofood ?? 0} · GrabFood: ${stats.grabfood ?? 0}`}
                />
                <StatCard
                    label="Menu Sold Out"
                    value={stats.sold_out_total ?? 0}
                    note={`Promo aktif: ${stats.active_promos_total ?? 0}`}
                />
            </div>

            {/* Branch Click Breakdown */}
            <section className="mt-8 border border-hairline bg-canvas">
                <div className="px-5 py-4 border-b border-hairline bg-surface flex items-center justify-between gap-4">
                    <div>
                        <h2 className="font-serif text-lg text-primary">
                            Rekap Klik &amp; Status per Cabang
                        </h2>
                        <p className="text-xs text-muted">Periode {monthLabel}</p>
                    </div>
                    <Link
                        href="/admin/menus"
                        className="text-xs text-brand font-medium hover:underline"
                    >
                        Kelola Stok Menu &rarr;
                    </Link>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                        <thead className="border-b border-hairline text-[11px] uppercase tracking-[0.12em] text-muted bg-surface/50">
                            <tr>
                                <th className="px-5 py-3 font-medium">Cabang / Venue</th>
                                <th className="px-5 py-3 font-medium">Status</th>
                                <th className="px-5 py-3 font-medium text-right">WA Reservasi</th>
                                <th className="px-5 py-3 font-medium text-right">WA Event</th>
                                <th className="px-5 py-3 font-medium text-right">Menu Sold Out</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-hairline">
                            {branchStats.map((row) => (
                                <tr key={row.id} className="hover:bg-surface/40">
                                    <td className="px-5 py-3.5 font-medium text-primary">
                                        {row.name}
                                    </td>
                                    <td className="px-5 py-3.5">
                                        <span
                                            className={`inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.1em] ${
                                                row.is_open ? 'text-olive' : 'text-sold-out'
                                            }`}
                                        >
                                            <span
                                                className={`w-1.5 h-1.5 rounded-full ${
                                                    row.is_open ? 'bg-olive' : 'bg-sold-out'
                                                }`}
                                            />
                                            {row.is_open ? 'Open' : 'Closed'}
                                        </span>
                                    </td>
                                    <td className="px-5 py-3.5 text-right tabular-nums text-primary">
                                        {row.wa_reservation_count}
                                    </td>
                                    <td className="px-5 py-3.5 text-right tabular-nums text-primary">
                                        {row.wa_event_count}
                                    </td>
                                    <td className="px-5 py-3.5 text-right tabular-nums text-muted">
                                        {row.sold_out_count}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>

            {/* Bottom 2-Column Operational Panel */}
            <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Currently Sold Out Menus */}
                <section className="border border-hairline bg-canvas">
                    <div className="px-5 py-4 border-b border-hairline bg-surface flex items-center justify-between gap-4">
                        <h2 className="font-serif text-lg text-primary">Menu Sedang Sold Out</h2>
                        <Link
                            href="/admin/menus"
                            className="text-xs text-brand font-medium hover:underline"
                        >
                            Semua Menu &rarr;
                        </Link>
                    </div>
                    {soldOutMenus.length === 0 ? (
                        <p className="p-5 text-xs text-muted">
                            Seluruh menu saat ini tersedia.
                        </p>
                    ) : (
                        <div className="divide-y divide-hairline">
                            {soldOutMenus.map((item) => (
                                <div
                                    key={item.id}
                                    className="px-5 py-3.5 flex items-center justify-between gap-4"
                                >
                                    <div className="min-w-0">
                                        <p className="text-sm font-medium text-primary truncate">
                                            {item.menu_name}
                                        </p>
                                        <p className="text-[11px] text-muted">
                                            {item.branch_name} &middot; {item.category_name}
                                        </p>
                                    </div>
                                    <AvailabilityToggle
                                        branchMenuId={item.id}
                                        isAvailable={item.is_available}
                                    />
                                </div>
                            ))}
                        </div>
                    )}
                </section>

                {/* Active Promos */}
                <section className="border border-hairline bg-canvas">
                    <div className="px-5 py-4 border-b border-hairline bg-surface flex items-center justify-between gap-4">
                        <h2 className="font-serif text-lg text-primary">Promo Aktif Hari Ini</h2>
                        <Link
                            href="/admin/promos"
                            className="text-xs text-brand font-medium hover:underline"
                        >
                            Kelola Promo &rarr;
                        </Link>
                    </div>
                    {activePromos.length === 0 ? (
                        <p className="p-5 text-xs text-muted">
                            Tidak ada promo aktif. Slot promo di website otomatis tersembunyi.
                        </p>
                    ) : (
                        <div className="divide-y divide-hairline">
                            {activePromos.map((promo) => (
                                <div
                                    key={promo.id}
                                    className="px-5 py-3.5 flex items-center justify-between gap-4"
                                >
                                    <div className="min-w-0">
                                        <p className="text-sm font-medium text-primary truncate">
                                            {promo.title}
                                        </p>
                                        <p className="text-[11px] text-muted">
                                            {promo.branch_name}
                                        </p>
                                    </div>
                                    <span className="shrink-0 text-[11px] text-muted">
                                        s/d {promo.end_date}
                                    </span>
                                </div>
                            ))}
                        </div>
                    )}
                </section>
            </div>
        </AdminLayout>
    );
}

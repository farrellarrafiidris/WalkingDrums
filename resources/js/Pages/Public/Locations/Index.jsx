import { useMemo, useState } from 'react';
import PublicLayout from '@/Layouts/PublicLayout';
import BranchCard from '@/Components/Public/BranchCard';
import ReservationModal from '@/Components/Public/ReservationModal';

export default function LocationsIndex({
    branches = [],
    serverTimeWib = '',
    settings = {},
}) {
    const [filter, setFilter] = useState('all');
    const [reservationOpen, setReservationOpen] = useState(false);

    const openCount = useMemo(() => branches.filter((b) => b.is_open).length, [branches]);

    const filteredBranches = useMemo(() => {
        if (filter === 'all') return branches;
        return branches.filter((b) => b.type === filter);
    }, [branches, filter]);

    const tabs = [
        { key: 'all', label: `Semua (${branches.length})` },
        { key: 'main', label: `Cabang Utama (${branches.filter((b) => b.type === 'main').length})` },
        { key: 'sub_brand', label: `Sub-brand (${branches.filter((b) => b.type === 'sub_brand').length})` },
        { key: 'venue', label: `Event Venue (${branches.filter((b) => b.type === 'venue').length})` },
    ];

    return (
        <PublicLayout
            title="Locations & Sub-brands"
            description="Daftar cabang Walking Drums Patiunus, Depok, Ancol, Surabaya, Drumstairs, dan Hallf Courtyard beserta jam buka, alamat Google Maps, dan reservasi WhatsApp."
            onOpenReservation={() => setReservationOpen(true)}
            settings={settings}
        >
            <section className="border-b border-hairline bg-surface">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
                    <p className="text-[11px] uppercase tracking-[0.18em] text-brand font-medium">
                        Direktori Lokasi
                    </p>
                    <h1 className="mt-2 font-serif text-4xl sm:text-5xl text-primary tracking-tight">
                        Locations &amp; Sub-brands
                    </h1>
                    <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-muted">
                        <span className="inline-flex items-center gap-2 text-primary font-medium">
                            <span
                                className={`w-2 h-2 rounded-full ${
                                    openCount > 0 ? 'bg-olive' : 'bg-sold-out'
                                }`}
                            />
                            {openCount} dari {branches.length} lokasi buka sekarang
                        </span>
                        {serverTimeWib && <span>Waktu Jakarta: {serverTimeWib}</span>}
                    </div>
                </div>
            </section>

            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-hairline">
                    <div
                        className="flex flex-wrap items-center gap-1 border border-hairline bg-surface p-1"
                        role="tablist"
                        aria-label="Filter tipe lokasi"
                    >
                        {tabs.map((tab) => (
                            <button
                                key={tab.key}
                                type="button"
                                role="tab"
                                aria-selected={filter === tab.key}
                                onClick={() => setFilter(tab.key)}
                                className={`px-3.5 py-2 text-xs rounded-[2px] transition-colors cursor-pointer ${
                                    filter === tab.key
                                        ? 'bg-primary text-canvas font-medium'
                                        : 'text-muted hover:text-primary'
                                }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>
                    <p className="text-xs text-muted">
                        Klik tombol WhatsApp di tiap kartu untuk reservasi langsung ke cabang terkait.
                    </p>
                </div>

                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredBranches.map((branch) => (
                        <BranchCard key={branch.id} branch={branch} />
                    ))}
                </div>
            </section>

            <ReservationModal
                open={reservationOpen}
                onClose={() => setReservationOpen(false)}
                branches={branches}
            />
        </PublicLayout>
    );
}

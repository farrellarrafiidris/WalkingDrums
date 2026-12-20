import { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { trackOutboundClick } from '@/lib/trackClick';

export default function ReservationModal({ open, onClose, branches = [] }) {
    useEffect(() => {
        if (!open) return;

        const onKeyDown = (e) => {
            if (e.key === 'Escape') onClose();
        };

        document.addEventListener('keydown', onKeyDown);
        document.body.style.overflow = 'hidden';

        return () => {
            document.removeEventListener('keydown', onKeyDown);
            document.body.style.overflow = '';
        };
    }, [open, onClose]);

    if (!open) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#1E1C1A]/60 p-0 sm:p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="reservation-modal-title"
            onClick={onClose}
        >
            <div
                className="w-full max-w-xl bg-canvas border border-primary max-h-[85vh] flex flex-col"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="px-6 py-5 border-b border-hairline flex items-start justify-between gap-4 bg-surface">
                    <div>
                        <p className="text-[11px] uppercase tracking-[0.16em] text-brand font-medium">
                            WhatsApp Reservasi
                        </p>
                        <h2 id="reservation-modal-title" className="mt-1 font-serif text-2xl text-primary">
                            Pilih Lokasi Cabang
                        </h2>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Tutup"
                        className="p-1.5 text-muted hover:text-primary transition-colors cursor-pointer"
                    >
                        <X className="w-5 h-5" strokeWidth={1.5} />
                    </button>
                </div>

                <div className="overflow-y-auto divide-y divide-hairline">
                    {branches.map((branch) => {
                        const isVenue = branch.type === 'venue';
                        const waUrl = isVenue
                            ? branch.whatsapp_event_url
                            : branch.whatsapp_reservation_url;
                        const actionType = isVenue ? 'whatsapp_event' : 'whatsapp_reservation';

                        return (
                            <div
                                key={branch.id}
                                className="px-6 py-4 flex items-center justify-between gap-4 hover:bg-surface/60 transition-colors"
                            >
                                <div className="min-w-0">
                                    <div className="flex items-center gap-2.5">
                                        <p className="font-serif text-lg text-primary truncate">
                                            {branch.name}
                                        </p>
                                        <span
                                            className={`inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.12em] font-medium shrink-0 ${
                                                branch.is_open ? 'text-olive' : 'text-sold-out'
                                            }`}
                                        >
                                            <span
                                                className={`w-1.5 h-1.5 rounded-full ${
                                                    branch.is_open ? 'bg-olive' : 'bg-sold-out'
                                                }`}
                                            />
                                            {branch.is_open ? 'Open' : 'Closed'}
                                        </span>
                                    </div>
                                    <p className="mt-0.5 text-xs text-muted">
                                        Hari ini: {branch.today_hours}
                                    </p>
                                </div>

                                <a
                                    href={waUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() =>
                                        trackOutboundClick({
                                            actionType,
                                            branchId: branch.id,
                                        })
                                    }
                                    className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 bg-primary text-canvas hover:bg-brand text-xs uppercase tracking-[0.1em] font-medium rounded-[2px] transition-colors"
                                >
                                    <span>Chat WA</span>
                                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                                </a>
                            </div>
                        );
                    })}
                </div>

                <div className="px-6 py-3 border-t border-hairline bg-surface text-[11px] text-muted">
                    Pesan WhatsApp otomatis terisi nama cabang yang dipilih.
                </div>
            </div>
        </div>
    );
}

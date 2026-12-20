import { useState } from 'react';
import { router, useForm } from '@inertiajs/react';
import { Pencil, Plus, Trash2, X } from 'lucide-react';
import AdminLayout from '@/Layouts/AdminLayout';

const statusMeta = {
    active: { label: 'Aktif', className: 'border-olive text-olive' },
    scheduled: { label: 'Terjadwal', className: 'border-brand text-brand' },
    expired: { label: 'Kadaluarsa (Auto-Hide)', className: 'border-sold-out text-sold-out' },
    inactive: { label: 'Nonaktif', className: 'border-hairline text-muted' },
};

export default function PromosIndex({
    isSuperAdmin = false,
    branches = [],
    promos = [],
}) {
    const [modalOpen, setModalOpen] = useState(false);
    const [editingPromo, setEditingPromo] = useState(null);

    const todayStr = new Date().toISOString().slice(0, 10);

    const form = useForm({
        branch_id: isSuperAdmin ? '' : (branches[0]?.id ?? ''),
        title: '',
        poster: null,
        start_date: todayStr,
        end_date: todayStr,
        is_active: true,
        _method: 'post',
    });

    const openCreate = () => {
        setEditingPromo(null);
        form.clearErrors();
        form.setData({
            branch_id: isSuperAdmin ? '' : (branches[0]?.id ?? ''),
            title: '',
            poster: null,
            start_date: todayStr,
            end_date: todayStr,
            is_active: true,
            _method: 'post',
        });
        setModalOpen(true);
    };

    const openEdit = (promo) => {
        setEditingPromo(promo);
        form.clearErrors();
        form.setData({
            branch_id: promo.branch_id ?? '',
            title: promo.title,
            poster: null,
            start_date: promo.start_date || todayStr,
            end_date: promo.end_date || todayStr,
            is_active: promo.is_active,
            _method: 'put',
        });
        setModalOpen(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const url = editingPromo ? `/admin/promos/${editingPromo.id}` : '/admin/promos';

        form.post(url, {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => {
                setModalOpen(false);
                setEditingPromo(null);
            },
        });
    };

    const handleDelete = (promo) => {
        if (!window.confirm(`Hapus promo "${promo.title}"?`)) return;
        router.delete(`/admin/promos/${promo.id}`, { preserveScroll: true });
    };

    return (
        <AdminLayout
            title="Manajemen Promo & Event"
            subtitle="Promo otomatis disembunyikan dari website setelah melewati tanggal berakhir (Auto-Expire)"
            actions={
                <button
                    type="button"
                    onClick={openCreate}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-brand text-canvas hover:bg-[#b04e13] text-xs uppercase tracking-[0.12em] font-medium rounded-[2px] transition-colors cursor-pointer"
                >
                    <Plus className="w-3.5 h-3.5" strokeWidth={1.75} />
                    <span>Tambah Promo</span>
                </button>
            }
        >
            <div className="border border-hairline bg-canvas overflow-x-auto">
                <table className="w-full text-left text-xs">
                    <thead className="border-b border-hairline bg-surface text-[11px] uppercase tracking-[0.12em] text-muted">
                        <tr>
                            <th className="px-4 py-3 font-medium">Promo</th>
                            <th className="px-4 py-3 font-medium">Berlaku Di</th>
                            <th className="px-4 py-3 font-medium">Periode</th>
                            <th className="px-4 py-3 font-medium">Status</th>
                            <th className="px-4 py-3 font-medium text-right">Aksi</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-hairline">
                        {promos.length === 0 ? (
                            <tr>
                                <td colSpan={5} className="px-4 py-10 text-center text-muted">
                                    Belum ada promo terdaftar.
                                </td>
                            </tr>
                        ) : (
                            promos.map((promo) => {
                                const badge = statusMeta[promo.status] || statusMeta.inactive;
                                return (
                                    <tr key={promo.id} className="hover:bg-surface/40">
                                        <td className="px-4 py-3.5">
                                            <div className="flex items-center gap-3">
                                                {promo.poster_image ? (
                                                    <img
                                                        src={promo.poster_image}
                                                        alt={promo.title}
                                                        className="w-16 h-10 object-cover border border-hairline shrink-0"
                                                    />
                                                ) : (
                                                    <div className="w-16 h-10 bg-surface border border-hairline shrink-0" />
                                                )}
                                                <span className="font-medium text-primary text-sm">
                                                    {promo.title}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-4 py-3.5 text-muted">
                                            {promo.branch_name}
                                        </td>
                                        <td className="px-4 py-3.5 text-primary whitespace-nowrap">
                                            {promo.start_date_label} &ndash; {promo.end_date_label}
                                        </td>
                                        <td className="px-4 py-3.5">
                                            <span
                                                className={`inline-block px-2 py-0.5 text-[10px] uppercase tracking-[0.1em] border ${badge.className}`}
                                            >
                                                {badge.label}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3.5 text-right">
                                            {promo.can_manage ? (
                                                <div className="inline-flex items-center gap-2">
                                                    <button
                                                        type="button"
                                                        onClick={() => openEdit(promo)}
                                                        aria-label={`Edit ${promo.title}`}
                                                        className="p-1.5 border border-hairline hover:border-primary text-primary rounded-[2px] cursor-pointer"
                                                    >
                                                        <Pencil className="w-3.5 h-3.5" strokeWidth={1.5} />
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() => handleDelete(promo)}
                                                        aria-label={`Hapus ${promo.title}`}
                                                        className="p-1.5 border border-hairline hover:border-brand text-muted hover:text-brand rounded-[2px] cursor-pointer"
                                                    >
                                                        <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                                                    </button>
                                                </div>
                                            ) : (
                                                <span className="text-[11px] text-muted">Global</span>
                                            )}
                                        </td>
                                    </tr>
                                );
                            })
                        )}
                    </tbody>
                </table>
            </div>

            {modalOpen && (
                <div
                    className="fixed inset-0 z-50 bg-[#1E1C1A]/60 flex items-center justify-center p-4"
                    onClick={() => setModalOpen(false)}
                >
                    <div
                        className="w-full max-w-lg bg-canvas border border-primary"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="px-6 py-4 border-b border-hairline bg-surface flex items-center justify-between">
                            <h2 className="font-serif text-xl text-primary">
                                {editingPromo ? 'Edit Promo' : 'Tambah Promo Baru'}
                            </h2>
                            <button
                                type="button"
                                onClick={() => setModalOpen(false)}
                                className="p-1 text-muted hover:text-primary cursor-pointer"
                            >
                                <X className="w-5 h-5" strokeWidth={1.5} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
                            <div>
                                <label className="block text-muted mb-1">Judul Promo *</label>
                                <input
                                    type="text"
                                    required
                                    maxLength={150}
                                    value={form.data.title}
                                    onChange={(e) => form.setData('title', e.target.value)}
                                    className="w-full border border-hairline bg-surface/50 px-3 py-2 text-primary rounded-[2px]"
                                />
                                {form.errors.title && (
                                    <p className="mt-1 text-brand">{form.errors.title}</p>
                                )}
                            </div>

                            {isSuperAdmin && (
                                <div>
                                    <label className="block text-muted mb-1">Target Cabang</label>
                                    <select
                                        value={form.data.branch_id}
                                        onChange={(e) => form.setData('branch_id', e.target.value)}
                                        className="w-full border border-hairline bg-surface/50 px-3 py-2 text-primary rounded-[2px]"
                                    >
                                        <option value="">Semua Cabang (Global)</option>
                                        {branches.map((branch) => (
                                            <option key={branch.id} value={branch.id}>
                                                {branch.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            )}

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-muted mb-1">Tanggal Mulai *</label>
                                    <input
                                        type="date"
                                        required
                                        value={form.data.start_date}
                                        onChange={(e) => form.setData('start_date', e.target.value)}
                                        className="w-full border border-hairline bg-surface/50 px-3 py-2 text-primary rounded-[2px]"
                                    />
                                </div>
                                <div>
                                    <label className="block text-muted mb-1">Tanggal Berakhir *</label>
                                    <input
                                        type="date"
                                        required
                                        value={form.data.end_date}
                                        onChange={(e) => form.setData('end_date', e.target.value)}
                                        className="w-full border border-hairline bg-surface/50 px-3 py-2 text-primary rounded-[2px]"
                                    />
                                    {form.errors.end_date && (
                                        <p className="mt-1 text-brand">{form.errors.end_date}</p>
                                    )}
                                </div>
                            </div>

                            <div>
                                <label className="block text-muted mb-1">Poster Promo (Gambar)</label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) =>
                                        form.setData('poster', e.target.files?.[0] ?? null)
                                    }
                                    className="w-full border border-hairline bg-surface/50 px-3 py-2 text-primary rounded-[2px]"
                                />
                                {form.errors.poster && (
                                    <p className="mt-1 text-brand">{form.errors.poster}</p>
                                )}
                            </div>

                            <label className="flex items-center gap-2 text-primary cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={form.data.is_active}
                                    onChange={(e) => form.setData('is_active', e.target.checked)}
                                    className="accent-brand"
                                />
                                <span>Aktifkan promo (tetap tunduk pada tanggal mulai &amp; berakhir)</span>
                            </label>

                            <div className="pt-3 border-t border-hairline flex items-center justify-end gap-2">
                                <button
                                    type="button"
                                    onClick={() => setModalOpen(false)}
                                    className="px-4 py-2 border border-hairline text-muted hover:text-primary rounded-[2px] cursor-pointer"
                                >
                                    Batal
                                </button>
                                <button
                                    type="submit"
                                    disabled={form.processing}
                                    className="px-5 py-2 bg-brand text-canvas hover:bg-[#b04e13] uppercase tracking-[0.12em] font-medium rounded-[2px] cursor-pointer disabled:opacity-50"
                                >
                                    {form.processing ? 'Menyimpan...' : 'Simpan Promo'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
}

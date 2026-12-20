import { useState } from 'react';
import { router, useForm } from '@inertiajs/react';
import { FileText, Pencil, Plus, Trash2, X } from 'lucide-react';
import AdminLayout from '@/Layouts/AdminLayout';

const typeLabels = {
    main: 'Cabang Utama',
    sub_brand: 'Sub-brand',
    venue: 'Event Venue',
};

const defaultFormState = {
    name: '',
    slug: '',
    type: 'main',
    address: '',
    google_maps_url: '',
    whatsapp_number: '',
    open_time_weekday: '08:00',
    close_time_weekday: '22:00',
    open_time_weekend: '08:00',
    close_time_weekend: '23:00',
    hero_image_file: null,
    venue_capacity_seated: '',
    venue_capacity_standing: '',
    venue_facilities: '',
    brochure_pdf_file: null,
    is_active: true,
    _method: 'post',
};

export default function BranchesIndex({ branches = [] }) {
    const [modalOpen, setModalOpen] = useState(false);
    const [editingBranch, setEditingBranch] = useState(null);

    const form = useForm(defaultFormState);

    const openCreate = () => {
        setEditingBranch(null);
        form.clearErrors();
        form.setData(defaultFormState);
        setModalOpen(true);
    };

    const openEdit = (branch) => {
        setEditingBranch(branch);
        form.clearErrors();
        form.setData({
            name: branch.name,
            slug: branch.slug,
            type: branch.type,
            address: branch.address,
            google_maps_url: branch.google_maps_url,
            whatsapp_number: branch.whatsapp_number,
            open_time_weekday: branch.open_time_weekday || '08:00',
            close_time_weekday: branch.close_time_weekday || '22:00',
            open_time_weekend: branch.open_time_weekend || '08:00',
            close_time_weekend: branch.close_time_weekend || '23:00',
            hero_image_file: null,
            venue_capacity_seated: branch.venue_capacity_seated ?? '',
            venue_capacity_standing: branch.venue_capacity_standing ?? '',
            venue_facilities: branch.venue_facilities || '',
            brochure_pdf_file: null,
            is_active: branch.is_active,
            _method: 'put',
        });
        setModalOpen(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const url = editingBranch ? `/admin/branches/${editingBranch.id}` : '/admin/branches';

        form.post(url, {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => {
                setModalOpen(false);
                setEditingBranch(null);
            },
        });
    };

    const handleDelete = (branch) => {
        if (!window.confirm(`Hapus cabang "${branch.name}"?`)) return;
        router.delete(`/admin/branches/${branch.id}`, { preserveScroll: true });
    };

    return (
        <AdminLayout
            title="Manajemen Cabang & Venue"
            subtitle="Edit jam operasional, nomor WhatsApp, alamat, foto utama, dan unggah PDF brosur venue"
            actions={
                <button
                    type="button"
                    onClick={openCreate}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-brand text-canvas hover:bg-[#b04e13] text-xs uppercase tracking-[0.12em] font-medium rounded-[2px] cursor-pointer"
                >
                    <Plus className="w-3.5 h-3.5" strokeWidth={1.75} />
                    <span>Tambah Cabang</span>
                </button>
            }
        >
            <div className="border border-hairline bg-canvas overflow-x-auto">
                <table className="w-full text-left text-xs">
                    <thead className="border-b border-hairline bg-surface text-[11px] uppercase tracking-[0.12em] text-muted">
                        <tr>
                            <th className="px-4 py-3 font-medium">Cabang / Venue</th>
                            <th className="px-4 py-3 font-medium">Tipe</th>
                            <th className="px-4 py-3 font-medium">Jam Hari Ini</th>
                            <th className="px-4 py-3 font-medium">WhatsApp</th>
                            <th className="px-4 py-3 font-medium">Brosur PDF</th>
                            <th className="px-4 py-3 font-medium text-right">Aksi</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-hairline">
                        {branches.map((branch) => (
                            <tr key={branch.id} className="hover:bg-surface/40">
                                <td className="px-4 py-3.5">
                                    <div className="flex items-center gap-3">
                                        {branch.hero_image ? (
                                            <img
                                                src={branch.hero_image}
                                                alt={branch.name}
                                                className="w-14 h-10 object-cover border border-hairline shrink-0"
                                            />
                                        ) : (
                                            <div className="w-14 h-10 bg-surface border border-hairline shrink-0" />
                                        )}
                                        <div>
                                            <p className="font-medium text-primary text-sm">
                                                {branch.name}
                                            </p>
                                            <p className="text-[11px] text-muted">
                                                /locations/{branch.slug}
                                                {!branch.is_active && ' · Nonaktif'}
                                            </p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-4 py-3.5 text-muted">
                                    {typeLabels[branch.type] || branch.type}
                                </td>
                                <td className="px-4 py-3.5">
                                    <p className="text-primary">{branch.today_hours}</p>
                                    <span
                                        className={`inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.1em] ${
                                            branch.is_open ? 'text-olive' : 'text-sold-out'
                                        }`}
                                    >
                                        <span
                                            className={`w-1.5 h-1.5 rounded-full ${
                                                branch.is_open ? 'bg-olive' : 'bg-sold-out'
                                            }`}
                                        />
                                        {branch.is_open ? 'Open Now' : 'Closed'}
                                    </span>
                                </td>
                                <td className="px-4 py-3.5 tabular-nums text-primary">
                                    +{branch.whatsapp_number}
                                </td>
                                <td className="px-4 py-3.5">
                                    {branch.brochure_pdf_url ? (
                                        <a
                                            href={branch.brochure_pdf_url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1 text-brand hover:underline"
                                        >
                                            <FileText className="w-3.5 h-3.5" strokeWidth={1.5} />
                                            <span>Lihat PDF</span>
                                        </a>
                                    ) : (
                                        <span className="text-muted/60">&mdash;</span>
                                    )}
                                </td>
                                <td className="px-4 py-3.5 text-right">
                                    <div className="inline-flex items-center gap-2">
                                        <button
                                            type="button"
                                            onClick={() => openEdit(branch)}
                                            aria-label={`Edit ${branch.name}`}
                                            className="p-1.5 border border-hairline hover:border-primary text-primary rounded-[2px] cursor-pointer"
                                        >
                                            <Pencil className="w-3.5 h-3.5" strokeWidth={1.5} />
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => handleDelete(branch)}
                                            aria-label={`Hapus ${branch.name}`}
                                            className="p-1.5 border border-hairline hover:border-brand text-muted hover:text-brand rounded-[2px] cursor-pointer"
                                        >
                                            <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {modalOpen && (
                <div
                    className="fixed inset-0 z-50 bg-[#1E1C1A]/60 flex items-center justify-center p-4"
                    onClick={() => setModalOpen(false)}
                >
                    <div
                        className="w-full max-w-2xl bg-canvas border border-primary max-h-[90vh] overflow-y-auto"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="px-6 py-4 border-b border-hairline bg-surface flex items-center justify-between sticky top-0 z-10">
                            <h2 className="font-serif text-xl text-primary">
                                {editingBranch ? `Edit ${editingBranch.name}` : 'Tambah Cabang / Venue'}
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
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                <div className="sm:col-span-2">
                                    <label className="block text-muted mb-1">Nama Cabang *</label>
                                    <input
                                        type="text"
                                        required
                                        value={form.data.name}
                                        onChange={(e) => form.setData('name', e.target.value)}
                                        className="w-full border border-hairline bg-surface/50 px-3 py-2 text-primary rounded-[2px]"
                                    />
                                    {form.errors.name && (
                                        <p className="mt-1 text-brand">{form.errors.name}</p>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-muted mb-1">Tipe *</label>
                                    <select
                                        value={form.data.type}
                                        onChange={(e) => form.setData('type', e.target.value)}
                                        className="w-full border border-hairline bg-surface/50 px-3 py-2 text-primary rounded-[2px]"
                                    >
                                        <option value="main">Cabang Utama</option>
                                        <option value="sub_brand">Sub-brand</option>
                                        <option value="venue">Event Venue</option>
                                    </select>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-muted mb-1">Slug URL</label>
                                    <input
                                        type="text"
                                        placeholder="otomatis dari nama"
                                        value={form.data.slug}
                                        onChange={(e) => form.setData('slug', e.target.value)}
                                        className="w-full border border-hairline bg-surface/50 px-3 py-2 text-primary rounded-[2px]"
                                    />
                                    {form.errors.slug && (
                                        <p className="mt-1 text-brand">{form.errors.slug}</p>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-muted mb-1">Nomor WhatsApp (628...) *</label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="628111900201"
                                        value={form.data.whatsapp_number}
                                        onChange={(e) => form.setData('whatsapp_number', e.target.value)}
                                        className="w-full border border-hairline bg-surface/50 px-3 py-2 text-primary rounded-[2px]"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-muted mb-1">Alamat Lengkap *</label>
                                <textarea
                                    rows={2}
                                    required
                                    value={form.data.address}
                                    onChange={(e) => form.setData('address', e.target.value)}
                                    className="w-full border border-hairline bg-surface/50 px-3 py-2 text-primary rounded-[2px]"
                                />
                            </div>

                            <div>
                                <label className="block text-muted mb-1">Tautan Google Maps *</label>
                                <input
                                    type="url"
                                    required
                                    value={form.data.google_maps_url}
                                    onChange={(e) => form.setData('google_maps_url', e.target.value)}
                                    className="w-full border border-hairline bg-surface/50 px-3 py-2 text-primary rounded-[2px]"
                                />
                                {form.errors.google_maps_url && (
                                    <p className="mt-1 text-brand">{form.errors.google_maps_url}</p>
                                )}
                            </div>

                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                <div>
                                    <label className="block text-muted mb-1">Buka Weekday</label>
                                    <input
                                        type="time"
                                        required
                                        value={form.data.open_time_weekday}
                                        onChange={(e) => form.setData('open_time_weekday', e.target.value)}
                                        className="w-full border border-hairline bg-surface/50 px-2.5 py-2 text-primary rounded-[2px]"
                                    />
                                </div>
                                <div>
                                    <label className="block text-muted mb-1">Tutup Weekday</label>
                                    <input
                                        type="time"
                                        required
                                        value={form.data.close_time_weekday}
                                        onChange={(e) => form.setData('close_time_weekday', e.target.value)}
                                        className="w-full border border-hairline bg-surface/50 px-2.5 py-2 text-primary rounded-[2px]"
                                    />
                                </div>
                                <div>
                                    <label className="block text-muted mb-1">Buka Weekend</label>
                                    <input
                                        type="time"
                                        required
                                        value={form.data.open_time_weekend}
                                        onChange={(e) => form.setData('open_time_weekend', e.target.value)}
                                        className="w-full border border-hairline bg-surface/50 px-2.5 py-2 text-primary rounded-[2px]"
                                    />
                                </div>
                                <div>
                                    <label className="block text-muted mb-1">Tutup Weekend</label>
                                    <input
                                        type="time"
                                        required
                                        value={form.data.close_time_weekend}
                                        onChange={(e) => form.setData('close_time_weekend', e.target.value)}
                                        className="w-full border border-hairline bg-surface/50 px-2.5 py-2 text-primary rounded-[2px]"
                                    />
                                </div>
                            </div>

                            <div className="pt-2 border-t border-hairline grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-muted mb-1">Kapasitas Duduk (Venue)</label>
                                    <input
                                        type="number"
                                        min="0"
                                        value={form.data.venue_capacity_seated}
                                        onChange={(e) =>
                                            form.setData('venue_capacity_seated', e.target.value)
                                        }
                                        className="w-full border border-hairline bg-surface/50 px-3 py-2 text-primary rounded-[2px]"
                                    />
                                </div>
                                <div>
                                    <label className="block text-muted mb-1">Kapasitas Berdiri (Venue)</label>
                                    <input
                                        type="number"
                                        min="0"
                                        value={form.data.venue_capacity_standing}
                                        onChange={(e) =>
                                            form.setData('venue_capacity_standing', e.target.value)
                                        }
                                        className="w-full border border-hairline bg-surface/50 px-3 py-2 text-primary rounded-[2px]"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-muted mb-1">
                                    Fasilitas (pisahkan dengan koma)
                                </label>
                                <input
                                    type="text"
                                    value={form.data.venue_facilities}
                                    onChange={(e) => form.setData('venue_facilities', e.target.value)}
                                    placeholder="Sound System, Mushola, Area Parkir & Valet"
                                    className="w-full border border-hairline bg-surface/50 px-3 py-2 text-primary rounded-[2px]"
                                />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-muted mb-1">Foto Utama Cabang</label>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={(e) =>
                                            form.setData('hero_image_file', e.target.files?.[0] ?? null)
                                        }
                                        className="w-full border border-hairline bg-surface/50 px-3 py-2 text-primary rounded-[2px]"
                                    />
                                </div>
                                <div>
                                    <label className="block text-muted mb-1">Brosur Paket Event (PDF)</label>
                                    <input
                                        type="file"
                                        accept="application/pdf"
                                        onChange={(e) =>
                                            form.setData('brochure_pdf_file', e.target.files?.[0] ?? null)
                                        }
                                        className="w-full border border-hairline bg-surface/50 px-3 py-2 text-primary rounded-[2px]"
                                    />
                                    {form.errors.brochure_pdf_file && (
                                        <p className="mt-1 text-brand">
                                            {form.errors.brochure_pdf_file}
                                        </p>
                                    )}
                                </div>
                            </div>

                            <label className="flex items-center gap-2 text-primary cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={form.data.is_active}
                                    onChange={(e) => form.setData('is_active', e.target.checked)}
                                    className="accent-brand"
                                />
                                <span>Tampilkan cabang ini di website publik</span>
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
                                    {form.processing ? 'Menyimpan...' : 'Simpan Cabang'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
}

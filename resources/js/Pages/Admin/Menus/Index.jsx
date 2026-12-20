import { useMemo, useState } from 'react';
import { router, useForm } from '@inertiajs/react';
import { Pencil, Plus, Search, Trash2, X } from 'lucide-react';
import AdminLayout from '@/Layouts/AdminLayout';
import AvailabilityToggle from '@/Components/Admin/AvailabilityToggle';

const tagOptions = [
    { value: 'none', label: 'Tanpa Tag' },
    { value: 'signature', label: 'Signature' },
    { value: 'spicy', label: 'Spicy' },
    { value: 'vegetarian', label: 'Vegetarian' },
    { value: 'new', label: 'New' },
];

export default function MenusIndex({
    isSuperAdmin = false,
    branches = [],
    selectedBranchId = 0,
    categories = [],
    branchMenus = [],
}) {
    const [categoryFilter, setCategoryFilter] = useState('all');
    const [search, setSearch] = useState('');
    const [modalOpen, setModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState(null);

    const form = useForm({
        category_id: categories[0]?.id ?? '',
        name: '',
        description: '',
        default_price: '',
        custom_price: '',
        tag: 'none',
        is_active: true,
        image: null,
        branch_ids: branches.map((b) => b.id),
        current_branch_id: selectedBranchId,
        _method: 'post',
    });

    const selectedBranch = branches.find((b) => Number(b.id) === Number(selectedBranchId));

    const handleSwitchBranch = (branchId) => {
        router.get(
            '/admin/menus',
            { branch_id: branchId },
            { preserveState: true, preserveScroll: true, replace: true },
        );
    };

    const filteredRows = useMemo(() => {
        const q = search.trim().toLowerCase();
        return branchMenus.filter((row) => {
            const matchCat =
                categoryFilter === 'all' || Number(row.category_id) === Number(categoryFilter);
            const matchSearch =
                !q ||
                row.name.toLowerCase().includes(q) ||
                (row.description && row.description.toLowerCase().includes(q));
            return matchCat && matchSearch;
        });
    }, [branchMenus, categoryFilter, search]);

    const openCreateModal = () => {
        setEditingItem(null);
        form.clearErrors();
        form.setData({
            category_id: categories[0]?.id ?? '',
            name: '',
            description: '',
            default_price: '',
            custom_price: '',
            tag: 'none',
            is_active: true,
            image: null,
            branch_ids: branches.map((b) => b.id),
            current_branch_id: selectedBranchId,
            _method: 'post',
        });
        setModalOpen(true);
    };

    const openEditModal = (row) => {
        setEditingItem(row);
        form.clearErrors();
        form.setData({
            category_id: row.category_id,
            name: row.name,
            description: row.description || '',
            default_price: row.default_price,
            custom_price: row.custom_price ?? '',
            tag: row.tag || 'none',
            is_active: row.is_active,
            image: null,
            branch_ids: row.assigned_branch_ids || branches.map((b) => b.id),
            current_branch_id: selectedBranchId,
            _method: 'put',
        });
        setModalOpen(true);
    };

    const toggleBranchAssignment = (id) => {
        const current = form.data.branch_ids || [];
        if (current.includes(id)) {
            form.setData(
                'branch_ids',
                current.filter((item) => item !== id),
            );
        } else {
            form.setData('branch_ids', [...current, id]);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const url = editingItem ? `/admin/menus/${editingItem.menu_id}` : '/admin/menus';

        form.post(url, {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => {
                setModalOpen(false);
                setEditingItem(null);
            },
        });
    };

    const handleDelete = (row) => {
        if (!window.confirm(`Hapus menu "${row.name}" dari seluruh cabang?`)) return;
        router.delete(`/admin/menus/${row.menu_id}`, { preserveScroll: true });
    };

    return (
        <AdminLayout
            title="Manajemen Menu & Stok"
            subtitle={
                selectedBranch
                    ? `Menampilkan ketersediaan & harga untuk ${selectedBranch.name}`
                    : 'Kelola menu dan status Sold Out'
            }
            actions={
                isSuperAdmin && (
                    <button
                        type="button"
                        onClick={openCreateModal}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-brand text-canvas hover:bg-[#b04e13] text-xs uppercase tracking-[0.12em] font-medium rounded-[2px] transition-colors cursor-pointer"
                    >
                        <Plus className="w-3.5 h-3.5" strokeWidth={1.75} />
                        <span>Tambah Menu</span>
                    </button>
                )
            }
        >
            {/* Branch Switcher (Super Admin) */}
            {isSuperAdmin && branches.length > 0 && (
                <div className="mb-6">
                    <p className="text-[11px] uppercase tracking-[0.14em] text-muted font-medium mb-2">
                        Filter Cabang (Toggle Sold Out &amp; Harga Cabang)
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                        {branches.map((branch) => {
                            const active = Number(branch.id) === Number(selectedBranchId);
                            return (
                                <button
                                    key={branch.id}
                                    type="button"
                                    onClick={() => handleSwitchBranch(branch.id)}
                                    className={`px-3.5 py-2 text-xs border rounded-[2px] transition-colors cursor-pointer ${
                                        active
                                            ? 'border-primary bg-primary text-canvas font-medium'
                                            : 'border-hairline bg-surface text-primary hover:border-primary'
                                    }`}
                                >
                                    {branch.name.replace('Walking Drums ', '')}
                                </button>
                            );
                        })}
                    </div>
                </div>
            )}

            {/* Category + Search Filter Bar */}
            <div className="mb-5 flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1">
                    <button
                        type="button"
                        onClick={() => setCategoryFilter('all')}
                        className={`px-3 py-1.5 text-xs rounded-[2px] cursor-pointer ${
                            categoryFilter === 'all'
                                ? 'bg-primary text-canvas font-medium'
                                : 'border border-hairline bg-surface text-muted hover:text-primary'
                        }`}
                    >
                        Semua ({branchMenus.length})
                    </button>
                    {categories.map((cat) => (
                        <button
                            key={cat.id}
                            type="button"
                            onClick={() => setCategoryFilter(cat.id)}
                            className={`px-3 py-1.5 text-xs rounded-[2px] cursor-pointer ${
                                Number(categoryFilter) === Number(cat.id)
                                    ? 'bg-primary text-canvas font-medium'
                                    : 'border border-hairline bg-surface text-muted hover:text-primary'
                            }`}
                        >
                            {cat.name}
                        </button>
                    ))}
                </div>

                <div className="relative w-full md:w-64">
                    <Search
                        className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                        strokeWidth={1.5}
                    />
                    <input
                        type="search"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Cari nama menu..."
                        className="w-full pl-9 pr-3 py-2 text-xs border border-hairline bg-surface text-primary rounded-[2px] focus:outline-none focus:border-primary"
                    />
                </div>
            </div>

            {/* Menu Table */}
            <div className="border border-hairline bg-canvas overflow-x-auto">
                <table className="w-full text-left text-xs">
                    <thead className="border-b border-hairline bg-surface text-[11px] uppercase tracking-[0.12em] text-muted">
                        <tr>
                            <th className="px-4 py-3 font-medium">Menu</th>
                            <th className="px-4 py-3 font-medium">Kategori</th>
                            <th className="px-4 py-3 font-medium">Tag</th>
                            <th className="px-4 py-3 font-medium text-right">Harga Cabang</th>
                            <th className="px-4 py-3 font-medium text-center">Ketersediaan (1-Klik)</th>
                            {isSuperAdmin && (
                                <th className="px-4 py-3 font-medium text-right">Aksi</th>
                            )}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-hairline">
                        {filteredRows.length === 0 ? (
                            <tr>
                                <td
                                    colSpan={isSuperAdmin ? 6 : 5}
                                    className="px-4 py-10 text-center text-muted"
                                >
                                    Belum ada item menu untuk filter ini.
                                </td>
                            </tr>
                        ) : (
                            filteredRows.map((row) => (
                                <tr key={row.id} className="hover:bg-surface/40">
                                    <td className="px-4 py-3.5">
                                        <div className="flex items-center gap-3">
                                            {row.image_url && (
                                                <img
                                                    src={row.image_url}
                                                    alt={row.name}
                                                    className="w-10 h-10 object-cover border border-hairline shrink-0"
                                                />
                                            )}
                                            <div>
                                                <p className="font-medium text-primary text-sm">
                                                    {row.name}
                                                </p>
                                                {row.description && (
                                                    <p className="text-[11px] text-muted line-clamp-1 max-w-xs">
                                                        {row.description}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-4 py-3.5 text-muted">{row.category_name}</td>
                                    <td className="px-4 py-3.5">
                                        {row.tag && row.tag !== 'none' ? (
                                            <span className="uppercase tracking-[0.1em] text-[10px] border border-hairline px-2 py-0.5 text-muted">
                                                {row.tag}
                                            </span>
                                        ) : (
                                            <span className="text-muted/60">&mdash;</span>
                                        )}
                                    </td>
                                    <td className="px-4 py-3.5 text-right tabular-nums">
                                        <p className="font-medium text-primary">
                                            Rp {Number(row.effective_price).toLocaleString('id-ID')}
                                        </p>
                                        {row.custom_price !== null && (
                                            <p className="text-[10px] text-brand">
                                                Custom (Default Rp{' '}
                                                {Number(row.default_price).toLocaleString('id-ID')})
                                            </p>
                                        )}
                                    </td>
                                    <td className="px-4 py-3.5 text-center">
                                        <AvailabilityToggle
                                            branchMenuId={row.id}
                                            isAvailable={row.is_available}
                                        />
                                    </td>
                                    {isSuperAdmin && (
                                        <td className="px-4 py-3.5 text-right">
                                            <div className="inline-flex items-center gap-2">
                                                <button
                                                    type="button"
                                                    onClick={() => openEditModal(row)}
                                                    aria-label={`Edit ${row.name}`}
                                                    className="p-1.5 border border-hairline hover:border-primary text-primary rounded-[2px] cursor-pointer"
                                                >
                                                    <Pencil className="w-3.5 h-3.5" strokeWidth={1.5} />
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => handleDelete(row)}
                                                    aria-label={`Hapus ${row.name}`}
                                                    className="p-1.5 border border-hairline hover:border-brand text-muted hover:text-brand rounded-[2px] cursor-pointer"
                                                >
                                                    <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                                                </button>
                                            </div>
                                        </td>
                                    )}
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* Create / Edit Modal (Super Admin) */}
            {modalOpen && isSuperAdmin && (
                <div
                    className="fixed inset-0 z-50 bg-[#1E1C1A]/60 flex items-center justify-center p-4"
                    onClick={() => setModalOpen(false)}
                >
                    <div
                        className="w-full max-w-lg bg-canvas border border-primary max-h-[90vh] overflow-y-auto"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="px-6 py-4 border-b border-hairline bg-surface flex items-center justify-between">
                            <h2 className="font-serif text-xl text-primary">
                                {editingItem ? 'Edit Menu' : 'Tambah Menu Baru'}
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
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-muted mb-1">Nama Menu *</label>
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
                                    <label className="block text-muted mb-1">Kategori *</label>
                                    <select
                                        required
                                        value={form.data.category_id}
                                        onChange={(e) => form.setData('category_id', e.target.value)}
                                        className="w-full border border-hairline bg-surface/50 px-3 py-2 text-primary rounded-[2px]"
                                    >
                                        {categories.map((cat) => (
                                            <option key={cat.id} value={cat.id}>
                                                {cat.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-muted mb-1">Deskripsi Singkat (1 baris)</label>
                                <input
                                    type="text"
                                    value={form.data.description}
                                    onChange={(e) => form.setData('description', e.target.value)}
                                    maxLength={255}
                                    className="w-full border border-hairline bg-surface/50 px-3 py-2 text-primary rounded-[2px]"
                                />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-muted mb-1">Harga Dasar (Rp) *</label>
                                    <input
                                        type="number"
                                        min="0"
                                        required
                                        value={form.data.default_price}
                                        onChange={(e) => form.setData('default_price', e.target.value)}
                                        className="w-full border border-hairline bg-surface/50 px-3 py-2 text-primary rounded-[2px]"
                                    />
                                </div>

                                <div>
                                    <label className="block text-muted mb-1">
                                        Harga Khusus {selectedBranch?.name.replace('Walking Drums ', '')}
                                    </label>
                                    <input
                                        type="number"
                                        min="0"
                                        placeholder="Kosongkan = default"
                                        value={form.data.custom_price}
                                        onChange={(e) => form.setData('custom_price', e.target.value)}
                                        className="w-full border border-hairline bg-surface/50 px-3 py-2 text-primary rounded-[2px]"
                                    />
                                </div>

                                <div>
                                    <label className="block text-muted mb-1">Tag Minimalis</label>
                                    <select
                                        value={form.data.tag}
                                        onChange={(e) => form.setData('tag', e.target.value)}
                                        className="w-full border border-hairline bg-surface/50 px-3 py-2 text-primary rounded-[2px]"
                                    >
                                        {tagOptions.map((opt) => (
                                            <option key={opt.value} value={opt.value}>
                                                {opt.label}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-muted mb-1">Foto Menu (Opsional)</label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => form.setData('image', e.target.files?.[0] ?? null)}
                                    className="w-full border border-hairline bg-surface/50 px-3 py-2 text-primary rounded-[2px]"
                                />
                                {form.errors.image && (
                                    <p className="mt-1 text-brand">{form.errors.image}</p>
                                )}
                            </div>

                            <div>
                                <label className="block text-muted mb-2">Tersedia di Cabang</label>
                                <div className="flex flex-wrap gap-2">
                                    {branches.map((branch) => {
                                        const checked = (form.data.branch_ids || []).includes(branch.id);
                                        return (
                                            <label
                                                key={branch.id}
                                                className={`inline-flex items-center gap-1.5 px-3 py-1.5 border rounded-[2px] cursor-pointer ${
                                                    checked
                                                        ? 'border-primary bg-surface text-primary font-medium'
                                                        : 'border-hairline text-muted'
                                                }`}
                                            >
                                                <input
                                                    type="checkbox"
                                                    checked={checked}
                                                    onChange={() => toggleBranchAssignment(branch.id)}
                                                    className="accent-brand"
                                                />
                                                <span>{branch.name.replace('Walking Drums ', '')}</span>
                                            </label>
                                        );
                                    })}
                                </div>
                            </div>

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
                                    {form.processing ? 'Menyimpan...' : 'Simpan Menu'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
}

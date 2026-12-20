import { useState } from 'react';
import { router, useForm } from '@inertiajs/react';
import { Pencil, Plus, Trash2, X } from 'lucide-react';
import AdminLayout from '@/Layouts/AdminLayout';

export default function CategoriesIndex({ categories = [] }) {
    const [editingId, setEditingId] = useState(null);

    const createForm = useForm({
        name: '',
        sort_order: categories.length + 1,
    });

    const editForm = useForm({
        name: '',
        sort_order: 0,
    });

    const handleCreate = (e) => {
        e.preventDefault();
        createForm.post('/admin/categories', {
            preserveScroll: true,
            onSuccess: () => {
                createForm.reset();
                createForm.setData('sort_order', categories.length + 2);
            },
        });
    };

    const startEdit = (cat) => {
        setEditingId(cat.id);
        editForm.clearErrors();
        editForm.setData({
            name: cat.name,
            sort_order: cat.sort_order,
        });
    };

    const handleUpdate = (e, id) => {
        e.preventDefault();
        editForm.put(`/admin/categories/${id}`, {
            preserveScroll: true,
            onSuccess: () => setEditingId(null),
        });
    };

    const handleDelete = (cat) => {
        if (!window.confirm(`Hapus kategori "${cat.name}"? Seluruh menu di dalamnya juga akan terhapus.`)) {
            return;
        }
        router.delete(`/admin/categories/${cat.id}`, { preserveScroll: true });
    };

    return (
        <AdminLayout
            title="Kategori Menu"
            subtitle="Atur kategori dan urutan tampil tab pada halaman Digital Menu"
        >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Create Form */}
                <form
                    onSubmit={handleCreate}
                    className="lg:col-span-4 border border-hairline bg-surface p-5 space-y-4 text-xs"
                >
                    <h2 className="font-serif text-lg text-primary">Tambah Kategori</h2>

                    <div>
                        <label className="block text-muted mb-1">Nama Kategori *</label>
                        <input
                            type="text"
                            required
                            placeholder="Contoh: Coffee"
                            value={createForm.data.name}
                            onChange={(e) => createForm.setData('name', e.target.value)}
                            className="w-full border border-hairline bg-canvas px-3 py-2 text-primary rounded-[2px]"
                        />
                        {createForm.errors.name && (
                            <p className="mt-1 text-brand">{createForm.errors.name}</p>
                        )}
                    </div>

                    <div>
                        <label className="block text-muted mb-1">Urutan Tampil (sort_order) *</label>
                        <input
                            type="number"
                            min="0"
                            required
                            value={createForm.data.sort_order}
                            onChange={(e) => createForm.setData('sort_order', e.target.value)}
                            className="w-full border border-hairline bg-canvas px-3 py-2 text-primary rounded-[2px]"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={createForm.processing}
                        className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 bg-brand text-canvas hover:bg-[#b04e13] uppercase tracking-[0.12em] font-medium rounded-[2px] cursor-pointer disabled:opacity-50"
                    >
                        <Plus className="w-3.5 h-3.5" strokeWidth={1.75} />
                        <span>Tambah Kategori</span>
                    </button>
                </form>

                {/* Category List */}
                <div className="lg:col-span-8 border border-hairline bg-canvas overflow-x-auto">
                    <table className="w-full text-left text-xs">
                        <thead className="border-b border-hairline bg-surface text-[11px] uppercase tracking-[0.12em] text-muted">
                            <tr>
                                <th className="px-4 py-3 font-medium">Urutan</th>
                                <th className="px-4 py-3 font-medium">Nama Kategori</th>
                                <th className="px-4 py-3 font-medium text-right">Jumlah Menu</th>
                                <th className="px-4 py-3 font-medium text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-hairline">
                            {categories.map((cat) => (
                                <tr key={cat.id} className="hover:bg-surface/40">
                                    {editingId === cat.id ? (
                                        <td colSpan={4} className="px-4 py-3 bg-surface/50">
                                            <form
                                                onSubmit={(e) => handleUpdate(e, cat.id)}
                                                className="flex flex-wrap items-center gap-3"
                                            >
                                                <input
                                                    type="number"
                                                    min="0"
                                                    required
                                                    value={editForm.data.sort_order}
                                                    onChange={(e) =>
                                                        editForm.setData('sort_order', e.target.value)
                                                    }
                                                    className="w-20 border border-hairline bg-canvas px-2.5 py-1.5 text-primary rounded-[2px]"
                                                />
                                                <input
                                                    type="text"
                                                    required
                                                    value={editForm.data.name}
                                                    onChange={(e) =>
                                                        editForm.setData('name', e.target.value)
                                                    }
                                                    className="flex-1 min-w-[160px] border border-hairline bg-canvas px-3 py-1.5 text-primary rounded-[2px]"
                                                />
                                                <button
                                                    type="submit"
                                                    disabled={editForm.processing}
                                                    className="px-3.5 py-1.5 bg-primary text-canvas rounded-[2px] cursor-pointer"
                                                >
                                                    Simpan
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => setEditingId(null)}
                                                    className="p-1.5 text-muted hover:text-primary cursor-pointer"
                                                >
                                                    <X className="w-4 h-4" strokeWidth={1.5} />
                                                </button>
                                            </form>
                                        </td>
                                    ) : (
                                        <>
                                            <td className="px-4 py-3.5 tabular-nums text-muted">
                                                #{cat.sort_order}
                                            </td>
                                            <td className="px-4 py-3.5 font-medium text-primary text-sm">
                                                {cat.name}
                                            </td>
                                            <td className="px-4 py-3.5 text-right tabular-nums text-muted">
                                                {cat.menus_count} item
                                            </td>
                                            <td className="px-4 py-3.5 text-right">
                                                <div className="inline-flex items-center gap-2">
                                                    <button
                                                        type="button"
                                                        onClick={() => startEdit(cat)}
                                                        aria-label={`Edit ${cat.name}`}
                                                        className="p-1.5 border border-hairline hover:border-primary text-primary rounded-[2px] cursor-pointer"
                                                    >
                                                        <Pencil className="w-3.5 h-3.5" strokeWidth={1.5} />
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() => handleDelete(cat)}
                                                        aria-label={`Hapus ${cat.name}`}
                                                        className="p-1.5 border border-hairline hover:border-brand text-muted hover:text-brand rounded-[2px] cursor-pointer"
                                                    >
                                                        <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                                                    </button>
                                                </div>
                                            </td>
                                        </>
                                    )}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </AdminLayout>
    );
}

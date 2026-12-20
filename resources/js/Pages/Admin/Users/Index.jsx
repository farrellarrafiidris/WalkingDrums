import { useState } from 'react';
import { router, useForm, usePage } from '@inertiajs/react';
import { Pencil, Plus, Trash2, X } from 'lucide-react';
import AdminLayout from '@/Layouts/AdminLayout';

export default function UsersIndex({ users = [], branches = [] }) {
    const { auth } = usePage().props;
    const [modalOpen, setModalOpen] = useState(false);
    const [editingUser, setEditingUser] = useState(null);

    const form = useForm({
        name: '',
        email: '',
        password: '',
        role: 'branch_admin',
        branch_id: branches[0]?.id ?? '',
    });

    const openCreate = () => {
        setEditingUser(null);
        form.clearErrors();
        form.setData({
            name: '',
            email: '',
            password: '',
            role: 'branch_admin',
            branch_id: branches[0]?.id ?? '',
        });
        setModalOpen(true);
    };

    const openEdit = (user) => {
        setEditingUser(user);
        form.clearErrors();
        form.setData({
            name: user.name,
            email: user.email,
            password: '',
            role: user.role,
            branch_id: user.branch_id ?? (branches[0]?.id ?? ''),
        });
        setModalOpen(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingUser) {
            form.put(`/admin/users/${editingUser.id}`, {
                preserveScroll: true,
                onSuccess: () => {
                    setModalOpen(false);
                    setEditingUser(null);
                },
            });
        } else {
            form.post('/admin/users', {
                preserveScroll: true,
                onSuccess: () => setModalOpen(false),
            });
        }
    };

    const handleDelete = (user) => {
        if (!window.confirm(`Hapus akun admin "${user.name}"?`)) return;
        router.delete(`/admin/users/${user.id}`, { preserveScroll: true });
    };

    return (
        <AdminLayout
            title="Manajemen User Admin"
            subtitle="Kelola akses Super Admin dan PIC Branch Admin per cabang"
            actions={
                <button
                    type="button"
                    onClick={openCreate}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-brand text-canvas hover:bg-[#b04e13] text-xs uppercase tracking-[0.12em] font-medium rounded-[2px] cursor-pointer"
                >
                    <Plus className="w-3.5 h-3.5" strokeWidth={1.75} />
                    <span>Tambah Admin</span>
                </button>
            }
        >
            <div className="border border-hairline bg-canvas overflow-x-auto">
                <table className="w-full text-left text-xs">
                    <thead className="border-b border-hairline bg-surface text-[11px] uppercase tracking-[0.12em] text-muted">
                        <tr>
                            <th className="px-4 py-3 font-medium">Nama</th>
                            <th className="px-4 py-3 font-medium">Email</th>
                            <th className="px-4 py-3 font-medium">Role</th>
                            <th className="px-4 py-3 font-medium">Cabang Ditugaskan</th>
                            <th className="px-4 py-3 font-medium text-right">Aksi</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-hairline">
                        {users.map((user) => (
                            <tr key={user.id} className="hover:bg-surface/40">
                                <td className="px-4 py-3.5 font-medium text-primary text-sm">
                                    {user.name}
                                    {auth?.user?.id === user.id && (
                                        <span className="ml-2 text-[10px] uppercase tracking-[0.1em] text-brand">
                                            (Anda)
                                        </span>
                                    )}
                                </td>
                                <td className="px-4 py-3.5 text-muted">{user.email}</td>
                                <td className="px-4 py-3.5">
                                    <span
                                        className={`inline-block px-2 py-0.5 text-[10px] uppercase tracking-[0.1em] border ${
                                            user.role === 'super_admin'
                                                ? 'border-brand text-brand'
                                                : 'border-hairline text-primary'
                                        }`}
                                    >
                                        {user.role === 'super_admin' ? 'Super Admin' : 'Branch Admin'}
                                    </span>
                                </td>
                                <td className="px-4 py-3.5 text-muted">
                                    {user.role === 'super_admin'
                                        ? 'Semua Cabang'
                                        : user.branch_name || '—'}
                                </td>
                                <td className="px-4 py-3.5 text-right">
                                    <div className="inline-flex items-center gap-2">
                                        <button
                                            type="button"
                                            onClick={() => openEdit(user)}
                                            aria-label={`Edit ${user.name}`}
                                            className="p-1.5 border border-hairline hover:border-primary text-primary rounded-[2px] cursor-pointer"
                                        >
                                            <Pencil className="w-3.5 h-3.5" strokeWidth={1.5} />
                                        </button>
                                        {auth?.user?.id !== user.id && (
                                            <button
                                                type="button"
                                                onClick={() => handleDelete(user)}
                                                aria-label={`Hapus ${user.name}`}
                                                className="p-1.5 border border-hairline hover:border-brand text-muted hover:text-brand rounded-[2px] cursor-pointer"
                                            >
                                                <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                                            </button>
                                        )}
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
                        className="w-full max-w-md bg-canvas border border-primary"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="px-6 py-4 border-b border-hairline bg-surface flex items-center justify-between">
                            <h2 className="font-serif text-xl text-primary">
                                {editingUser ? 'Edit User Admin' : 'Tambah User Admin'}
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
                                <label className="block text-muted mb-1">Nama *</label>
                                <input
                                    type="text"
                                    required
                                    value={form.data.name}
                                    onChange={(e) => form.setData('name', e.target.value)}
                                    className="w-full border border-hairline bg-surface/50 px-3 py-2 text-primary rounded-[2px]"
                                />
                            </div>

                            <div>
                                <label className="block text-muted mb-1">Email *</label>
                                <input
                                    type="email"
                                    required
                                    value={form.data.email}
                                    onChange={(e) => form.setData('email', e.target.value)}
                                    className="w-full border border-hairline bg-surface/50 px-3 py-2 text-primary rounded-[2px]"
                                />
                                {form.errors.email && (
                                    <p className="mt-1 text-brand">{form.errors.email}</p>
                                )}
                            </div>

                            <div>
                                <label className="block text-muted mb-1">
                                    Password {editingUser ? '(kosongkan jika tidak diubah)' : '*'}
                                </label>
                                <input
                                    type="password"
                                    required={!editingUser}
                                    value={form.data.password}
                                    onChange={(e) => form.setData('password', e.target.value)}
                                    className="w-full border border-hairline bg-surface/50 px-3 py-2 text-primary rounded-[2px]"
                                />
                                {form.errors.password && (
                                    <p className="mt-1 text-brand">{form.errors.password}</p>
                                )}
                            </div>

                            <div>
                                <label className="block text-muted mb-1">Role *</label>
                                <select
                                    value={form.data.role}
                                    onChange={(e) => form.setData('role', e.target.value)}
                                    className="w-full border border-hairline bg-surface/50 px-3 py-2 text-primary rounded-[2px]"
                                >
                                    <option value="branch_admin">Branch Admin (PIC Cabang)</option>
                                    <option value="super_admin">Super Admin (Pusat)</option>
                                </select>
                            </div>

                            {form.data.role === 'branch_admin' && (
                                <div>
                                    <label className="block text-muted mb-1">Cabang Ditugaskan *</label>
                                    <select
                                        required
                                        value={form.data.branch_id}
                                        onChange={(e) => form.setData('branch_id', e.target.value)}
                                        className="w-full border border-hairline bg-surface/50 px-3 py-2 text-primary rounded-[2px]"
                                    >
                                        {branches.map((branch) => (
                                            <option key={branch.id} value={branch.id}>
                                                {branch.name}
                                            </option>
                                        ))}
                                    </select>
                                    {form.errors.branch_id && (
                                        <p className="mt-1 text-brand">{form.errors.branch_id}</p>
                                    )}
                                </div>
                            )}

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
                                    {form.processing ? 'Menyimpan...' : 'Simpan User'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
}

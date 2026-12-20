import { useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

export default function Settings({ settings = {} }) {
    const { data, setData, put, processing, errors } = useForm({
        gofood_url: settings.gofood_url || '',
        grabfood_url: settings.grabfood_url || '',
        instagram_url: settings.instagram_url || '',
        contact_email: settings.contact_email || 'info@walkingdrums.id',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        put('/admin/settings', { preserveScroll: true });
    };

    return (
        <AdminLayout
            title="Site Settings"
            subtitle="Pengaturan tautan global GoFood, GrabFood, Instagram, dan email kontak"
        >
            <form
                onSubmit={handleSubmit}
                className="max-w-2xl border border-hairline bg-surface p-6 space-y-5 text-xs"
            >
                <div>
                    <label className="block text-muted mb-1.5">Tautan GoFood</label>
                    <input
                        type="url"
                        value={data.gofood_url}
                        onChange={(e) => setData('gofood_url', e.target.value)}
                        placeholder="https://gofood.co.id/..."
                        className="w-full border border-hairline bg-canvas px-3 py-2.5 text-sm text-primary rounded-[2px] focus:outline-none focus:border-primary"
                    />
                    {errors.gofood_url && (
                        <p className="mt-1 text-brand">{errors.gofood_url}</p>
                    )}
                </div>

                <div>
                    <label className="block text-muted mb-1.5">Tautan GrabFood</label>
                    <input
                        type="url"
                        value={data.grabfood_url}
                        onChange={(e) => setData('grabfood_url', e.target.value)}
                        placeholder="https://food.grab.com/..."
                        className="w-full border border-hairline bg-canvas px-3 py-2.5 text-sm text-primary rounded-[2px] focus:outline-none focus:border-primary"
                    />
                    {errors.grabfood_url && (
                        <p className="mt-1 text-brand">{errors.grabfood_url}</p>
                    )}
                </div>

                <div>
                    <label className="block text-muted mb-1.5">Tautan Instagram</label>
                    <input
                        type="url"
                        value={data.instagram_url}
                        onChange={(e) => setData('instagram_url', e.target.value)}
                        placeholder="https://instagram.com/walkingdrums"
                        className="w-full border border-hairline bg-canvas px-3 py-2.5 text-sm text-primary rounded-[2px] focus:outline-none focus:border-primary"
                    />
                    {errors.instagram_url && (
                        <p className="mt-1 text-brand">{errors.instagram_url}</p>
                    )}
                </div>

                <div>
                    <label className="block text-muted mb-1.5">Email Kontak Utama *</label>
                    <input
                        type="email"
                        required
                        value={data.contact_email}
                        onChange={(e) => setData('contact_email', e.target.value)}
                        className="w-full border border-hairline bg-canvas px-3 py-2.5 text-sm text-primary rounded-[2px] focus:outline-none focus:border-primary"
                    />
                    {errors.contact_email && (
                        <p className="mt-1 text-brand">{errors.contact_email}</p>
                    )}
                </div>

                <div className="pt-4 border-t border-hairline flex justify-end">
                    <button
                        type="submit"
                        disabled={processing}
                        className="px-6 py-2.5 bg-brand text-canvas hover:bg-[#b04e13] text-xs uppercase tracking-[0.14em] font-medium rounded-[2px] cursor-pointer disabled:opacity-50"
                    >
                        {processing ? 'Menyimpan...' : 'Simpan Pengaturan'}
                    </button>
                </div>
            </form>
        </AdminLayout>
    );
}

import { Head, Link, useForm } from '@inertiajs/react';

export default function Login() {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post('/admin/login');
    };

    return (
        <div className="min-h-screen bg-canvas flex flex-col items-center justify-center px-4 py-12">
            <Head title="Admin Login — Walking Drums" />

            <div className="w-full max-w-sm border border-hairline bg-surface p-7 sm:p-8">
                <p className="text-[11px] uppercase tracking-[0.18em] text-brand font-medium">
                    Internal CMS
                </p>
                <h1 className="mt-1 font-serif text-3xl text-primary">Walking Drums</h1>
                <p className="mt-1.5 text-xs text-muted">
                    Masuk sebagai Super Admin atau PIC Cabang.
                </p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    <div>
                        <label htmlFor="email" className="block text-xs text-muted mb-1.5">
                            Email
                        </label>
                        <input
                            id="email"
                            type="email"
                            autoComplete="email"
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            placeholder="admin@walkingdrums.id"
                            className="w-full border border-hairline bg-canvas px-3 py-2.5 text-sm text-primary rounded-[2px] focus:outline-none focus:border-primary"
                            required
                        />
                        {errors.email && (
                            <p className="mt-1 text-xs text-brand">{errors.email}</p>
                        )}
                    </div>

                    <div>
                        <label htmlFor="password" className="block text-xs text-muted mb-1.5">
                            Password
                        </label>
                        <input
                            id="password"
                            type="password"
                            autoComplete="current-password"
                            value={data.password}
                            onChange={(e) => setData('password', e.target.value)}
                            className="w-full border border-hairline bg-canvas px-3 py-2.5 text-sm text-primary rounded-[2px] focus:outline-none focus:border-primary"
                            required
                        />
                        {errors.password && (
                            <p className="mt-1 text-xs text-brand">{errors.password}</p>
                        )}
                    </div>

                    <label className="flex items-center gap-2 text-xs text-muted cursor-pointer">
                        <input
                            type="checkbox"
                            checked={data.remember}
                            onChange={(e) => setData('remember', e.target.checked)}
                            className="accent-brand"
                        />
                        <span>Ingat sesi login saya</span>
                    </label>

                    <button
                        type="submit"
                        disabled={processing}
                        className="w-full py-3 bg-brand text-canvas hover:bg-[#b04e13] text-xs uppercase tracking-[0.14em] font-medium rounded-[2px] transition-colors disabled:opacity-50 cursor-pointer"
                    >
                        {processing ? 'Memproses...' : 'Masuk Dashboard'}
                    </button>
                </form>

                <div className="mt-6 pt-4 border-t border-hairline text-center">
                    <Link href="/" className="text-xs text-muted hover:text-primary transition-colors">
                        &larr; Kembali ke Website Utama
                    </Link>
                </div>
            </div>
        </div>
    );
}

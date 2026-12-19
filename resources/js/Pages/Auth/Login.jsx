import { Head, useForm } from '@inertiajs/react';

export default function Login() {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post('/login');
    };

    return (
        <div className="min-h-screen bg-canvas flex items-center justify-center px-4">
            <Head title="Admin Login" />
            <div className="w-full max-w-sm border border-hairline bg-surface p-6">
                <h1 className="font-serif text-2xl text-primary">Walking Drums</h1>
                <p className="mt-1 text-xs text-muted">Masuk ke panel admin.</p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    <div>
                        <label htmlFor="email" className="block text-xs text-muted mb-1">
                            Email
                        </label>
                        <input
                            id="email"
                            type="email"
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            className="w-full border border-hairline bg-canvas px-3 py-2 text-sm rounded-[2px] focus:outline-none focus:border-primary"
                            required
                        />
                        {errors.email && (
                            <p className="mt-1 text-xs text-brand">{errors.email}</p>
                        )}
                    </div>

                    <div>
                        <label htmlFor="password" className="block text-xs text-muted mb-1">
                            Password
                        </label>
                        <input
                            id="password"
                            type="password"
                            value={data.password}
                            onChange={(e) => setData('password', e.target.value)}
                            className="w-full border border-hairline bg-canvas px-3 py-2 text-sm rounded-[2px] focus:outline-none focus:border-primary"
                            required
                        />
                        {errors.password && (
                            <p className="mt-1 text-xs text-brand">{errors.password}</p>
                        )}
                    </div>

                    <button
                        type="submit"
                        disabled={processing}
                        className="w-full py-2.5 bg-brand text-canvas text-sm rounded-[2px] hover:opacity-90 disabled:opacity-50 cursor-pointer"
                    >
                        {processing ? 'Memproses...' : 'Masuk'}
                    </button>
                </form>
            </div>
        </div>
    );
}

import { Head, usePage } from '@inertiajs/react';
import Sidebar from '@/Components/Admin/Sidebar';

export default function AdminLayout({ title, children }) {
    const { auth, flash } = usePage().props;

    return (
        <div className="min-h-screen flex bg-canvas text-primary">
            {title && <Head title={title} />}
            <Sidebar user={auth?.user} />
            <div className="flex-1 flex flex-col min-w-0">
                <header className="h-14 border-b border-hairline bg-surface px-6 flex items-center justify-between">
                    <h1 className="font-serif text-lg font-medium">{title || 'Admin'}</h1>
                    <span className="text-xs text-muted">{auth?.user?.email}</span>
                </header>
                <main className="flex-1 p-6">
                    {flash?.success && (
                        <div className="mb-4 border border-olive/30 bg-surface px-4 py-2 text-sm text-olive">
                            {flash.success}
                        </div>
                    )}
                    {flash?.error && (
                        <div className="mb-4 border border-brand/30 bg-surface px-4 py-2 text-sm text-brand">
                            {flash.error}
                        </div>
                    )}
                    {children}
                </main>
            </div>
        </div>
    );
}

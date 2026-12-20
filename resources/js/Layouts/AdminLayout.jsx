import { useState } from 'react';
import { Head, usePage } from '@inertiajs/react';
import { Menu } from 'lucide-react';
import Sidebar from '@/Components/Admin/Sidebar';

export default function AdminLayout({ title, subtitle, actions, children }) {
    const { auth, flash } = usePage().props;
    const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

    return (
        <div className="min-h-screen flex bg-canvas text-primary">
            {title && <Head title={`${title} — Admin`} />}

            <Sidebar
                user={auth?.user}
                mobileOpen={mobileSidebarOpen}
                onCloseMobile={() => setMobileSidebarOpen(false)}
            />

            <div className="flex-1 flex flex-col min-w-0">
                <header className="sticky top-0 z-20 h-16 border-b border-hairline bg-surface px-4 sm:px-6 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3 min-w-0">
                        <button
                            type="button"
                            onClick={() => setMobileSidebarOpen(true)}
                            aria-label="Buka navigasi admin"
                            className="lg:hidden p-1.5 -ml-1.5 text-primary hover:text-brand cursor-pointer"
                        >
                            <Menu className="w-5 h-5" strokeWidth={1.5} />
                        </button>
                        <div className="min-w-0">
                            <h1 className="font-serif text-lg sm:text-xl text-primary truncate">
                                {title || 'Admin'}
                            </h1>
                            {subtitle && (
                                <p className="text-[11px] text-muted truncate hidden sm:block">
                                    {subtitle}
                                </p>
                            )}
                        </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                        {actions}
                        <div className="hidden sm:block text-right">
                            <p className="text-xs font-medium text-primary leading-none">
                                {auth?.user?.name}
                            </p>
                            <p className="mt-1 text-[10px] uppercase tracking-[0.12em] text-muted leading-none">
                                {auth?.user?.role === 'super_admin'
                                    ? 'Super Admin'
                                    : auth?.user?.branch_name || 'Branch Admin'}
                            </p>
                        </div>
                    </div>
                </header>

                <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
                    {flash?.success && (
                        <div className="mb-5 border border-olive/40 bg-surface px-4 py-3 text-xs text-olive font-medium">
                            {flash.success}
                        </div>
                    )}
                    {flash?.error && (
                        <div className="mb-5 border border-brand/40 bg-surface px-4 py-3 text-xs text-brand font-medium">
                            {flash.error}
                        </div>
                    )}
                    {children}
                </main>
            </div>
        </div>
    );
}

import PublicLayout from '@/Layouts/PublicLayout';

export default function MenuIndex() {
    return (
        <PublicLayout title="Menu">
            <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
                <h1 className="font-serif text-3xl text-primary">Menu</h1>
                <p className="mt-2 text-sm text-muted">
                    Quick Branch Switcher, filter kategori, dan daftar menu per cabang akan ditampilkan di sini.
                </p>
            </section>
        </PublicLayout>
    );
}

import { Link } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';

export default function Home() {
    return (
        <PublicLayout title="Home">
            <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
                <p className="text-xs uppercase tracking-widest text-muted">
                    Walking Drums — Jakarta, Depok &amp; Surabaya
                </p>
                <h1 className="mt-3 font-serif text-4xl sm:text-5xl text-primary max-w-2xl leading-tight">
                    Kopi, makanan, dan ruang berkumpul di 6 lokasi.
                </h1>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                    <Link
                        href="/locations"
                        className="px-5 py-2.5 bg-brand text-canvas text-sm rounded-[2px] hover:opacity-90 transition-opacity"
                    >
                        Lihat Lokasi &amp; Jam Buka
                    </Link>
                    <Link
                        href="/menu"
                        className="px-5 py-2.5 border border-hairline bg-surface text-primary text-sm rounded-[2px] hover:border-primary transition-colors"
                    >
                        Buka Menu
                    </Link>
                </div>
            </section>
        </PublicLayout>
    );
}

import PublicLayout from '@/Layouts/PublicLayout';

export default function LocationShow({ slug }) {
    return (
        <PublicLayout title={`Location — ${slug}`}>
            <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
                <h1 className="font-serif text-3xl text-primary capitalize">{slug}</h1>
                <p className="mt-2 text-sm text-muted">
                    Detail alamat, jam buka, Google Maps, dan tombol reservasi WhatsApp cabang ini.
                </p>
            </section>
        </PublicLayout>
    );
}

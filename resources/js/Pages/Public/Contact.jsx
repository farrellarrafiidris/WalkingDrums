import PublicLayout from '@/Layouts/PublicLayout';

export default function Contact() {
    return (
        <PublicLayout title="Contact">
            <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
                <h1 className="font-serif text-3xl text-primary">Contact</h1>
                <p className="mt-2 text-sm text-muted">
                    Informasi kontak umum, tautan WhatsApp cabang, dan media sosial Walking Drums.
                </p>
            </section>
        </PublicLayout>
    );
}

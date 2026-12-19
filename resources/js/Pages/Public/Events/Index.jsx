import PublicLayout from '@/Layouts/PublicLayout';

export default function EventsIndex() {
    return (
        <PublicLayout title="Events & Venue">
            <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
                <h1 className="font-serif text-3xl text-primary">Events &amp; Venue</h1>
                <p className="mt-2 text-sm text-muted">
                    Informasi Hallf Courtyard, kapasitas venue, dan tautan unduh PDF brosur paket event.
                </p>
            </section>
        </PublicLayout>
    );
}

import PublicLayout from '@/Layouts/PublicLayout';

export default function LocationsIndex() {
    return (
        <PublicLayout title="Locations">
            <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
                <h1 className="font-serif text-3xl text-primary">Locations</h1>
                <p className="mt-2 text-sm text-muted">
                    Daftar cabang Walking Drums, Drumstairs, dan Hallf Courtyard akan ditampilkan di sini.
                </p>
            </section>
        </PublicLayout>
    );
}

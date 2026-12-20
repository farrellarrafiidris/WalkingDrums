import { Head } from '@inertiajs/react';
import Navbar from '@/Components/Public/Navbar';
import Footer from '@/Components/Public/Footer';

export default function PublicLayout({
    title,
    description,
    onOpenReservation,
    settings,
    jsonLd,
    children,
}) {
    return (
        <div className="min-h-screen flex flex-col bg-canvas text-primary selection:bg-brand selection:text-canvas">
            <Head title={title}>
                {description && <meta name="description" content={description} />}
                {jsonLd && (
                    <script
                        type="application/ld+json"
                        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
                    />
                )}
            </Head>
            <Navbar onOpenReservation={onOpenReservation} />
            <main className="flex-1">{children}</main>
            <Footer settings={settings} />
        </div>
    );
}

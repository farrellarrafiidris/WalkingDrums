import { Head } from '@inertiajs/react';
import Navbar from '@/Components/Public/Navbar';
import Footer from '@/Components/Public/Footer';

export default function PublicLayout({ title, children }) {
    return (
        <div className="min-h-screen flex flex-col bg-canvas text-primary">
            {title && <Head title={title} />}
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
        </div>
    );
}

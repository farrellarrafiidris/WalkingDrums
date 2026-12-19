import AdminLayout from '@/Layouts/AdminLayout';
import StatCard from '@/Components/Admin/StatCard';

export default function Dashboard() {
    return (
        <AdminLayout title="Dashboard">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard label="Klik WA Reservasi" value="0" note="30 hari terakhir" />
                <StatCard label="Klik WA Event" value="0" note="30 hari terakhir" />
                <StatCard label="Klik GoFood" value="0" note="30 hari terakhir" />
                <StatCard label="Klik GrabFood" value="0" note="30 hari terakhir" />
            </div>
        </AdminLayout>
    );
}

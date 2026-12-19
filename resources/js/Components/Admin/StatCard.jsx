export default function StatCard({ label, value, note }) {
    return (
        <div className="border border-hairline bg-surface p-4">
            <p className="text-xs uppercase tracking-wider text-muted">{label}</p>
            <p className="mt-2 font-serif text-2xl text-primary">{value}</p>
            {note && <p className="mt-1 text-xs text-muted">{note}</p>}
        </div>
    );
}

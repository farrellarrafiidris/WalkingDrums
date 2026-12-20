export default function StatCard({ label, value, note }) {
    return (
        <div className="border border-hairline bg-surface p-5">
            <p className="text-[11px] uppercase tracking-[0.14em] text-muted font-medium">
                {label}
            </p>
            <p className="mt-2 font-serif text-3xl text-primary tabular-nums">{value}</p>
            {note && <p className="mt-1.5 text-xs text-muted">{note}</p>}
        </div>
    );
}

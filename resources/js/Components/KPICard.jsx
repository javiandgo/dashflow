export default function KPICard({ title, value, icon: Icon, color = 'indigo', subtitle }) {
    const colorMap = {
        indigo: 'bg-indigo-50 text-indigo-600 ring-indigo-500/10',
        emerald: 'bg-emerald-50 text-emerald-600 ring-emerald-500/10',
        rose: 'bg-rose-50 text-rose-600 ring-rose-500/10',
        amber: 'bg-amber-50 text-amber-600 ring-amber-500/10',
        blue: 'bg-blue-50 text-blue-600 ring-blue-500/10',
        violet: 'bg-violet-50 text-violet-600 ring-violet-500/10',
        cyan: 'bg-cyan-50 text-cyan-600 ring-cyan-500/10',
        gray: 'bg-gray-50 text-gray-600 ring-gray-500/10',
    };

    return (
        <div className="flex items-center gap-x-4 rounded-xl bg-white px-6 py-5 ring-1 ring-gray-200 shadow-xs">
            {Icon && (
                <div className={`flex size-12 shrink-0 items-center justify-center rounded-lg ring-1 ${colorMap[color] || colorMap.indigo}`}>
                    <Icon className="size-6" />
                </div>
            )}
            <div>
                <p className="text-sm font-medium text-gray-500">{title}</p>
                <p className="text-2xl font-semibold text-gray-900">{value}</p>
                {subtitle && (
                    <p className="mt-0.5 text-xs text-gray-400">{subtitle}</p>
                )}
            </div>
        </div>
    );
}

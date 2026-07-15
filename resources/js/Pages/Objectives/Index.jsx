import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import Semaphore from '@/Components/Semaphore';
import { Target, Pencil, Trash2, TrendingUp } from 'lucide-react';
import EmptyState from '@/Components/EmptyState';
import useTranslation from '@/Hooks/useTranslation';

const currency = (v) =>
    v != null
        ? new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(v)
        : '—';

const formatValue = (obj) => {
    if (!obj) return '—';
    const metricTypes = ['ahorro', 'reduccion_deuda', 'patrimonio', 'clientes'];
    if (metricTypes.includes(obj.metric_type)) {
        return currency(obj.current_value ?? 0);
    }
    return obj.current_value ?? 0;
};

const formatTarget = (obj) => {
    if (!obj) return '—';
    const metricTypes = ['ahorro', 'reduccion_deuda', 'patrimonio', 'clientes'];
    if (metricTypes.includes(obj.metric_type)) {
        return currency(obj.target_value ?? 0);
    }
    return obj.target_value ?? 0;
};

export default function ObjectivesIndex({ objectives }) {
    const { t } = useTranslation();
    const hasObjectives = objectives?.length > 0;

    return (
        <AuthenticatedLayout
            header={<h2 className="text-xl font-semibold leading-tight text-gray-900">{t('Objetivos')}</h2>}
        >
            <Head title={t('Objetivos')} />

            {/* Header */}
            <div className="mb-6 flex items-center justify-between">
                <p className="text-sm text-gray-500">
                    {hasObjectives ? `${objectives.length} ${t('objetivo(s) configurado(s)')}` : t('Sin objetivos')}
                </p>
                <Link
                    href={route('objectives.create')}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-500 transition"
                >
                    <Target className="size-4" />
                    {t('Nuevo objetivo')}
                </Link>
            </div>

            {!hasObjectives ? (
                <EmptyState
                    title={t('Sin objetivos')}
                    description={t('Define tu primer objetivo financiero para empezar a hacer seguimiento.')}
                    action={
                        <Link
                            href={route('objectives.create')}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500 transition"
                        >
                            <Target className="size-4" />
                            {t('Nuevo objetivo')}
                        </Link>
                    }
                />
            ) : (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {objectives.map((obj) => {
                        const pct = obj.target_value > 0
                            ? Math.round((obj.current_value / obj.target_value) * 100)
                            : 0;
                        const progressPct = Math.min(pct, 100);
                        const barColor = pct >= (obj.green_threshold || 75)
                            ? 'bg-emerald-500'
                            : pct >= (obj.yellow_threshold || 50)
                                ? 'bg-amber-400'
                                : 'bg-rose-500';

                        return (
                            <div key={obj.id} className="rounded-xl bg-white p-5 ring-1 ring-gray-200 shadow-xs hover:shadow-md transition">
                                {/* Header */}
                                <div className="mb-3 flex items-start justify-between">
                                    <div className="flex items-center gap-2">
                                        <div className="flex size-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                                            <TrendingUp className="size-5" />
                                        </div>
                                        <div>
                                            <h3 className="text-sm font-semibold text-gray-900">{obj.name}</h3>
                                            <p className="text-xs text-gray-500 capitalize">{obj.metric_type?.replace(/_/g, ' ')}</p>
                                        </div>
                                    </div>
                                    <Semaphore
                                        value={pct}
                                        greenThreshold={obj.green_threshold || 75}
                                        yellowThreshold={obj.yellow_threshold || 50}
                                        size="lg"
                                    />
                                </div>

                                {/* Progress bar */}
                                <div className="mb-3">
                                    <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
                                        <span>{formatValue(obj)}</span>
                                        <span>{pct}%</span>
                                    </div>
                                    <div className="h-2 w-full overflow-hidden rounded-full bg-gray-100">
                                        <div
                                            className={`h-full rounded-full transition-all duration-500 ${barColor}`}
                                            style={{ width: `${progressPct}%` }}
                                        />
                                    </div>
                                    <p className="mt-1 text-xs text-gray-400">{t('Meta')}: {formatTarget(obj)}</p>
                                </div>

                                {/* Period */}
                                <p className="mb-3 text-xs text-gray-400">
                                    {obj.period_type || '—'} · {obj.start_date || '—'} → {obj.end_date || '—'}
                                </p>

                                {/* Actions */}
                                <div className="flex items-center gap-2 border-t border-gray-100 pt-3">
                                    <Link
                                        href={route('objectives.edit', obj.id)}
                                        className="rounded p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition"
                                    >
                                        <Pencil className="size-4" />
                                    </Link>
                                    <button
                                        onClick={() => {
                                            if (confirm(t('¿Eliminar este objetivo?'))) {
                                                router.delete(route('objectives.destroy', obj.id));
                                            }
                                        }}
                                        className="rounded p-1 text-gray-400 hover:bg-gray-100 hover:text-rose-600 transition"
                                    >
                                        <Trash2 className="size-4" />
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </AuthenticatedLayout>
    );
}

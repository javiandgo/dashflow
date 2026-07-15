import useTranslation from '@/Hooks/useTranslation';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import EmptyState from '@/Components/EmptyState';
import { Snowflake, Zap } from 'lucide-react';

const fmt = (v) =>
    v != null
        ? new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP' }).format(v)
        : '—';

function StrategyCard({ title, icon: Icon, iconBg, data, t }) {
    if (!data || !data.months) {
        return (
            <div className="rounded-xl bg-white p-6 ring-1 ring-gray-200 shadow-xs">
                <EmptyState title={`${t('Sin datos para')} ${title}`} description={t('No hay proyección disponible.')} />
            </div>
        );
    }

    return (
        <div className="rounded-xl bg-white p-6 ring-1 ring-gray-200 shadow-xs">
            <div className="mb-4 flex items-center gap-3">
                <div className={`flex size-10 items-center justify-center rounded-lg ${iconBg}`}>
                    <Icon className="size-5 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
            </div>

            <div className="mb-4 grid grid-cols-2 gap-4">
                <div className="rounded-lg bg-gray-50 p-3">
                    <p className="text-xs font-medium text-gray-500">{t('Meses totales')}</p>
                    <p className="text-xl font-bold text-gray-900">{data.total_months ?? data.months.length}</p>
                </div>
                <div className="rounded-lg bg-gray-50 p-3">
                    <p className="text-xs font-medium text-gray-500">{t('Intereses pagados')}</p>
                    <p className="text-xl font-bold text-gray-900">{fmt(data.total_interest)}</p>
                </div>
            </div>

            <h4 className="mb-2 text-sm font-semibold text-gray-700">{t('Proyección mensual')}</h4>
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200 text-sm">
                    <thead>
                        <tr>
                            <th className="px-3 py-2 text-left text-xs font-semibold uppercase text-gray-500">{t('Mes')}</th>
                            <th className="px-3 py-2 text-left text-xs font-semibold uppercase text-gray-500">{t('Pago')}</th>
                            <th className="px-3 py-2 text-left text-xs font-semibold uppercase text-gray-500">{t('Saldo restante')}</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {data.months.map((m, i) => (
                            <tr key={i} className="hover:bg-gray-50 transition">
                                <td className="px-3 py-2 text-gray-700">{m.month ?? i + 1}</td>
                                <td className="px-3 py-2 text-gray-700">{fmt(m.payment)}</td>
                                <td className="px-3 py-2 text-gray-700">{fmt(m.balance)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default function DebtStrategies({ strategies }) {
    const { t } = useTranslation();
    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-900">
                    {t('Estrategias de pago')}
                </h2>
            }
        >
            <Head title={t('Estrategias de pago')} />

            <p className="mb-6 text-sm text-gray-500">
                {t('Compara las estrategias')} <strong>{t('Bola de Nieve')}</strong> {t('(pagar deudas menores primero)')} y{' '}
                <strong>{t('Avalancha')}</strong> {t('(pagar deudas con mayor interés primero)')} {t('para elegir la más adecuada.')}
            </p>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <StrategyCard
                    title={t('Bola de Nieve')}
                    icon={Snowflake}
                    iconBg="bg-blue-500"
                    data={strategies?.snowball}
                    t={t}
                />
                <StrategyCard
                    title={t('Avalancha')}
                    icon={Zap}
                    iconBg="bg-orange-500"
                    data={strategies?.avalanche}
                    t={t}
                />
            </div>
        </AuthenticatedLayout>
    );
}

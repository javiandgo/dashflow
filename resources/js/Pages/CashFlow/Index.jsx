import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';
import { useMemo } from 'react';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Tooltip,
    Legend,
    Filler,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import ChartCard from '@/Components/ChartCard';
import PrimaryButton from '@/Components/PrimaryButton';
import InputLabel from '@/Components/InputLabel';
import useTranslation from '@/Hooks/useTranslation';
import { TrendingUp, TrendingDown } from 'lucide-react';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend, Filler);

const currency = (v) =>
    v != null
        ? new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(v)
        : '—';

export default function CashFlowIndex({ projections, assumptions }) {
    const { t } = useTranslation();
    const months = projections?.months || [];
    const hasData = months.length > 0;

    const { data, setData, put, processing } = useForm({
        assumptions: assumptions || {},
    });

    const saveAssumptions = (e) => {
        e.preventDefault();
        put(route('cash-flow.update-assumptions'), {
            preserveScroll: true,
        });
    };

    const chartData = useMemo(() => ({
        labels: months.map((m) => m.month),
        datasets: [
            {
                label: t('Saldo Final'),
                data: months.map((m) => m.final_balance),
                borderColor: 'rgb(99, 102, 241)',
                backgroundColor: 'rgba(99, 102, 241, 0.1)',
                fill: true,
                tension: 0.3,
                pointRadius: 4,
            },
        ],
    }), [months]);

    const lineOptions = {
        responsive: true,
        plugins: {
            legend: { display: false },
            tooltip: {
                callbacks: {
                    label: (ctx) => currency(ctx.parsed.y),
                },
            },
        },
        scales: {
            y: {
                beginAtZero: true,
                grid: { color: 'rgba(0,0,0,0.05)' },
                ticks: {
                    callback: (v) => currency(v),
                },
            },
            x: { grid: { display: false } },
        },
    };

    return (
        <AuthenticatedLayout
            header={<h2 className="text-xl font-semibold leading-tight text-gray-900">{t('Flujo de Caja')}</h2>}
        >
            <Head title={t('Flujo de Caja')} />

            {!hasData ? (
                <div className="rounded-xl bg-white p-12 text-center ring-1 ring-gray-200 shadow-xs">
                    <TrendingUp className="mx-auto mb-3 size-10 text-gray-300" />
                    <p className="text-sm text-gray-500">{t('No hay datos de proyección disponibles.')}</p>
                </div>
            ) : (
                <>
                    {/* Chart */}
                    <div className="mb-6">
                        <ChartCard title={t('Evolución del Saldo')}>
                            <div className="h-72">
                                <Line data={chartData} options={lineOptions} />
                            </div>
                        </ChartCard>
                    </div>

                    {/* Projection table */}
                    <div className="mb-6 overflow-x-auto rounded-xl bg-white ring-1 ring-gray-200 shadow-xs">
                        <table className="min-w-full divide-y divide-gray-200 text-sm">
                            <thead>
                                <tr className="bg-gray-50">
                                    <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">{t('Mes')}</th>
                                    <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-gray-500">{t('Saldo Inicial')}</th>
                                    <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-gray-500">{t('Ingresos')}</th>
                                    <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-gray-500">{t('Gastos')}</th>
                                    <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-gray-500">{t('Pago Deuda')}</th>
                                    <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-gray-500">{t('Pagos Extra')}</th>
                                    <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-gray-500">{t('Saldo Final')}</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {months.map((m, i) => {
                                    const isPositive = m.final_balance >= 0;
                                    return (
                                        <tr key={i} className="hover:bg-gray-50 transition">
                                            <td className="whitespace-nowrap px-4 py-3 font-medium text-gray-900">{m.month}</td>
                                            <td className="whitespace-nowrap px-4 py-3 text-right text-gray-700">{currency(m.initial_balance)}</td>
                                            <td className="whitespace-nowrap px-4 py-3 text-right text-emerald-600">{currency(m.income)}</td>
                                            <td className="whitespace-nowrap px-4 py-3 text-right text-rose-600">{currency(m.expenses)}</td>
                                            <td className="whitespace-nowrap px-4 py-3 text-right text-amber-600">{currency(m.debt_payment)}</td>
                                            <td className="whitespace-nowrap px-4 py-3 text-right text-amber-600">{currency(m.extra_payments)}</td>
                                            <td className={`whitespace-nowrap px-4 py-3 text-right font-semibold ${isPositive ? 'text-emerald-600' : 'text-rose-600'}`}>
                                                <span className="inline-flex items-center gap-1">
                                                    {isPositive ? <TrendingUp className="size-4" /> : <TrendingDown className="size-4" />}
                                                    {currency(m.final_balance)}
                                                </span>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>

                    {/* Assumptions */}
                    <div className="rounded-xl bg-white p-6 ring-1 ring-gray-200 shadow-xs">
                        <form onSubmit={saveAssumptions}>
                            <h3 className="mb-4 text-base font-semibold text-gray-900">{t('Supuestos')}</h3>
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                                {Object.entries(data.assumptions).map(([key, value]) => (
                                    <div key={key}>
                                        <InputLabel value={key.replace(/_/g, ' ')} />
                                        <input
                                            type="number"
                                            step="any"
                                            value={value}
                                            onChange={(e) =>
                                                setData('assumptions', {
                                                    ...data.assumptions,
                                                    [key]: e.target.value,
                                                })
                                            }
                                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 py-2.5"
                                        />
                                    </div>
                                ))}
                            </div>
                            <div className="mt-4">
                                <PrimaryButton disabled={processing}>
                                    {t('Guardar Supuestos')}
                                </PrimaryButton>
                            </div>
                        </form>
                    </div>
                </>
            )}
        </AuthenticatedLayout>
    );
}

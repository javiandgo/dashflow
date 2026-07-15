import useTranslation from '@/Hooks/useTranslation';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';
import { useState } from 'react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import MonthlySelector from '@/Components/MonthlySelector';
import KPICard from '@/Components/KPICard';
import ChartCard from '@/Components/ChartCard';
import EmptyState from '@/Components/EmptyState';
import {
    BarElement,
    CategoryScale,
    Chart as ChartJS,
    Legend,
    LinearScale,
    ArcElement,
    Tooltip,
} from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';
import {
    FileDown,
    Wallet,
    ArrowRightLeft,
    DollarSign,
    Landmark,
} from 'lucide-react';

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend);

const currency = (v) =>
    v != null
        ? new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(v)
        : '—';

const defaultBarOptions = {
    responsive: true,
    plugins: { legend: { display: false } },
    scales: {
        y: { beginAtZero: true, grid: { color: 'rgba(0,0,0,0.05)' } },
        x: { grid: { display: false } },
    },
};

const defaultDoughnutOptions = {
    responsive: true,
    plugins: {
        legend: { position: 'bottom' },
    },
};

export default function MonthlyReport({ reportData, selectedMonth }) {
    const { t } = useTranslation();
    const [month, setMonth] = useState(selectedMonth || format(new Date(), 'yyyy-MM'));

    const data = reportData || {};
    const hasData = data.income || data.expenses;

    const kpiConfig = [
        { key: 'income', title: t('Ingresos'), icon: Wallet, color: 'emerald' },
        { key: 'expenses', title: t('Gastos'), icon: ArrowRightLeft, color: 'rose' },
        { key: 'flow', title: t('Flujo Neto'), icon: DollarSign, color: 'blue' },
        { key: 'debt', title: t('Deuda Total'), icon: Landmark, color: 'amber' },
    ];

    const incomeExpenseData = {
        labels: data?.incomeExpense?.labels || [],
        datasets: [
            {
                label: t('Ingresos'),
                data: data?.incomeExpense?.income || [],
                backgroundColor: 'rgba(16, 185, 129, 0.7)',
                borderRadius: 6,
            },
            {
                label: t('Gastos'),
                data: data?.incomeExpense?.expenses || [],
                backgroundColor: 'rgba(239, 68, 68, 0.7)',
                borderRadius: 6,
            },
        ],
    };

    const expenseDistData = {
        labels: data?.expenseDistribution?.labels || [],
        datasets: [
            {
                data: data?.expenseDistribution?.values || [],
                backgroundColor: [
                    'rgba(99, 102, 241, 0.8)',
                    'rgba(16, 185, 129, 0.8)',
                    'rgba(245, 158, 11, 0.8)',
                    'rgba(239, 68, 68, 0.8)',
                    'rgba(139, 92, 246, 0.8)',
                    'rgba(6, 182, 212, 0.8)',
                ],
                borderWidth: 0,
            },
        ],
    };

    return (
        <AuthenticatedLayout
            header={<h2 className="text-xl font-semibold leading-tight text-gray-900">{t('Reporte Mensual')}</h2>}
        >
            <Head title={t('Reporte Mensual')} />

            {/* Header controls */}
            <div className="mb-6 flex items-center justify-between">
                <MonthlySelector selectedMonth={month} onChange={setMonth} />
                <a
                    href={route('reports.monthly.download', { month })}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-500 transition"
                >
                    <FileDown className="size-4" />
                    {t('Descargar PDF')}
                </a>
            </div>

            {!hasData ? (
                <EmptyState
                    title={t('Sin datos este mes')}
                    description={t('No hay movimientos registrados para el período seleccionado.')}
                />
            ) : (
                <>
                    {/* KPI Cards */}
                    <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {kpiConfig.map(({ key, title, icon, color }) => (
                            <KPICard
                                key={key}
                                title={title}
                                value={currency(data[key])}
                                icon={icon}
                                color={color}
                            />
                        ))}
                    </div>

                    {/* Charts */}
                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                        <ChartCard title={t('Ingresos vs Gastos')}>
                            <Bar data={incomeExpenseData} options={defaultBarOptions} />
                        </ChartCard>
                        <ChartCard title={t('Distribución de Gastos')}>
                            <Doughnut data={expenseDistData} options={defaultDoughnutOptions} />
                        </ChartCard>
                    </div>
                </>
            )}
        </AuthenticatedLayout>
    );
}

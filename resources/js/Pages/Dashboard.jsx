import useTranslation from '@/Hooks/useTranslation';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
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
    ArrowRightLeft,
    Landmark,
    PiggyBank,
    TrendingUp,
    Users,
    DollarSign,
    Wallet,
} from 'lucide-react';

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend);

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

export default function Dashboard({ kpiData, chartData }) {
    const { t } = useTranslation();
    const hasKpiData = kpiData && Object.values(kpiData).some((v) => v !== null && v !== 0);
    const hasChartData = chartData?.incomeExpense?.labels?.length > 0;
    const hasExpenseDist = chartData?.expenseDistribution?.labels?.length > 0;

    const kpiConfig = [
        { key: 'income', title: t('Ingresos'), icon: Wallet, color: 'emerald' },
        { key: 'expenses', title: t('Gastos'), icon: ArrowRightLeft, color: 'rose' },
        { key: 'flow', title: t('Flujo Neto'), icon: DollarSign, color: 'blue' },
        { key: 'debt', title: t('Deuda Total'), icon: Landmark, color: 'amber' },
        { key: 'netWorth', title: t('Patrimonio Neto'), icon: TrendingUp, color: 'violet' },
        { key: 'clients', title: t('Clientes'), icon: Users, color: 'cyan' },
        { key: 'mrr', title: t('MRR'), icon: PiggyBank, color: 'indigo' },
    ];

    const incomeExpenseData = {
        labels: chartData?.incomeExpense?.labels || [],
        datasets: [
            {
                label: t('Ingresos'),
                data: chartData?.incomeExpense?.income || [],
                backgroundColor: 'rgba(16, 185, 129, 0.7)',
                borderRadius: 6,
            },
            {
                label: t('Gastos'),
                data: chartData?.incomeExpense?.expenses || [],
                backgroundColor: 'rgba(239, 68, 68, 0.7)',
                borderRadius: 6,
            },
        ],
    };

    const expenseDistData = {
        labels: chartData?.expenseDistribution?.labels || [],
        datasets: [
            {
                data: chartData?.expenseDistribution?.values || [],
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
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-900">
                    {t('Dashboard')}
                </h2>
            }
        >
            <Head title={t('Dashboard')} />

            {/* KPI Cards */}
            <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {kpiConfig.map(({ key, title, icon, color }) => (
                    <KPICard
                        key={key}
                        title={title}
                        value={kpiData?.[key] ?? '—'}
                        icon={icon}
                        color={color}
                    />
                ))}
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <ChartCard title={t('Ingresos vs Gastos')}>
                    {hasChartData ? (
                        <Bar data={incomeExpenseData} options={defaultBarOptions} />
                    ) : (
                        <EmptyState
                            title={t('Sin datos mensuales')}
                            description={t('Aún no hay movimientos registrados para mostrar el comparativo.')}
                        />
                    )}
                </ChartCard>

                <ChartCard title={t('Distribución de Gastos')}>
                    {hasExpenseDist ? (
                        <Doughnut data={expenseDistData} options={defaultDoughnutOptions} />
                    ) : (
                        <EmptyState
                            title={t('Sin distribución de gastos')}
                            description={t('Registra movimientos con categorías para ver la distribución.')}
                        />
                    )}
                </ChartCard>
            </div>
        </AuthenticatedLayout>
    );
}

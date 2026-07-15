import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import DataTable from '@/Components/DataTable';
import KPICard from '@/Components/KPICard';
import EmptyState from '@/Components/EmptyState';
import useTranslation from '@/Hooks/useTranslation';
import { useState } from 'react';
import {
    Users,
    UserPlus,
    DollarSign,
    TrendingUp,
    Handshake,
    Pencil,
    Trash2,
    CheckCircle,
    XCircle,
} from 'lucide-react';

const currency = (v) =>
    v != null
        ? new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(v)
        : '—';

const statusColors = {
    prospecto: 'bg-gray-100 text-gray-700 ring-gray-300',
    cotizando: 'bg-blue-50 text-blue-700 ring-blue-300',
    negociacion: 'bg-amber-50 text-amber-700 ring-amber-300',
    cerrado: 'bg-emerald-50 text-emerald-700 ring-emerald-300',
    perdido: 'bg-rose-50 text-rose-700 ring-rose-300',
    activo: 'bg-emerald-50 text-emerald-700 ring-emerald-300',
    inactivo: 'bg-gray-100 text-gray-500 ring-gray-300',
};

export default function CrmIndex({ contacts }) {
    const { t } = useTranslation();
    const [tab, setTab] = useState('prospectos');
    const hasContacts = contacts?.length > 0;

    const prospects = contacts?.filter((c) => c.type === 'prospecto') || [];
    const clients = contacts?.filter((c) => c.type === 'cliente') || [];
    const displayContacts = tab === 'prospectos' ? prospects : clients;

    const totalProspects = prospects.length;
    const activeClients = clients.filter((c) => c.status === 'activo').length;
    const mrrTotal = clients.reduce((sum, c) => sum + (c.monthly_support || 0), 0);
    const pipelineValue = prospects.reduce((sum, c) => sum + (c.license_value || 0), 0);

    const columns = [
        { header: t('Nombre'), accessorKey: 'name' },
        {
            header: t('Tipo'),
            accessorKey: 'type',
            cell: ({ row }) => (
                <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ring-1 ${row.original.type === 'prospecto' ? 'bg-purple-50 text-purple-700 ring-purple-300' : 'bg-cyan-50 text-cyan-700 ring-cyan-300'}`}>
                    {row.original.type === 'prospecto' ? <UserPlus className="size-3" /> : <Handshake className="size-3" />}
                    {row.original.type === 'prospecto' ? t('Prospecto') : t('Cliente')}
                </span>
            ),
        },
        {
            header: t('Estado'),
            accessorKey: 'status',
            cell: ({ row }) => (
                <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ring-1 ${statusColors[row.original.status] || 'bg-gray-100 text-gray-600 ring-gray-300'}`}>
                    {row.original.status === 'activo' ? <CheckCircle className="size-3 mr-1" /> : row.original.status === 'inactivo' ? <XCircle className="size-3 mr-1" /> : null}
                    {t(row.original.status)}
                </span>
            ),
        },
        {
            header: t('Valor Licencia'),
            accessorKey: 'license_value',
            cell: ({ row }) => currency(row.original.license_value),
        },
        {
            header: t('Soporte Mensual'),
            accessorKey: 'monthly_support',
            cell: ({ row }) => currency(row.original.monthly_support),
        },
        {
            header: t('Próximo Seguimiento'),
            accessorKey: 'next_follow_up',
            cell: ({ row }) => row.original.next_follow_up || '—',
        },
        {
            header: t('Próxima Acción'),
            accessorKey: 'next_action',
            cell: ({ row }) => row.original.next_action || '—',
        },
        {
            header: t('Acciones'),
            cell: ({ row }) => (
                <div className="flex items-center gap-2">
                    <Link
                        href={route('crm.edit', row.original.id)}
                        className="rounded p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition"
                    >
                        <Pencil className="size-4" />
                    </Link>
                    <button
                        onClick={() => {
                            if (confirm(t('¿Eliminar este contacto?'))) {
                                router.delete(route('crm.destroy', row.original.id));
                            }
                        }}
                        className="rounded p-1 text-gray-400 hover:bg-gray-100 hover:text-rose-600 transition"
                    >
                        <Trash2 className="size-4" />
                    </button>
                </div>
            ),
        },
    ];

    return (
        <AuthenticatedLayout
            header={<h2 className="text-xl font-semibold leading-tight text-gray-900">{t('CRM')}</h2>}
        >
            <Head title={t('CRM')} />

            {/* Summary cards */}
            <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <KPICard title={t('Total Prospectos')} value={totalProspects} icon={UserPlus} color="purple" />
                <KPICard title={t('Clientes Activos')} value={activeClients} icon={Handshake} color="cyan" />
                <KPICard title={t('MRR Total')} value={currency(mrrTotal)} icon={DollarSign} color="emerald" />
                <KPICard title={t('Pipeline')} value={currency(pipelineValue)} icon={TrendingUp} color="indigo" />
            </div>

            {/* Tabs */}
            <div className="mb-6 flex items-center gap-4 border-b border-gray-200">
                <button
                    onClick={() => setTab('prospectos')}
                    className={`pb-3 text-sm font-medium transition border-b-2 ${tab === 'prospectos' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                >
                    {t('Prospectos')} ({prospects.length})
                </button>
                <button
                    onClick={() => setTab('clientes')}
                    className={`pb-3 text-sm font-medium transition border-b-2 ${tab === 'clientes' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                >
                    {t('Clientes')} ({clients.length})
                </button>
                <div className="ml-auto pb-3">
                    <Link
                        href={route('crm.create')}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-500 transition"
                    >
                        <UserPlus className="size-4" />
                        {t('Nuevo Contacto')}
                    </Link>
                </div>
            </div>

            {/* Table */}
            {hasContacts ? (
                <div className="rounded-xl bg-white ring-1 ring-gray-200 shadow-xs">
                    <DataTable columns={columns} data={displayContacts} />
                </div>
            ) : (
                <EmptyState
                    title={t('Sin contactos')}
                    description={t('Agrega tu primer prospecto o cliente para empezar.')}
                    action={
                        <Link
                            href={route('crm.create')}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500 transition"
                        >
                            <UserPlus className="size-4" />
                            {t('Nuevo Contacto')}
                        </Link>
                    }
                />
            )}
        </AuthenticatedLayout>
    );
}

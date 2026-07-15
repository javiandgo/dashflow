import { FileDown } from 'lucide-react';
import useTranslation from '@/Hooks/useTranslation';

export default function ChartCard({ title, children, onExport }) {
    const { t } = useTranslation();
    return (
        <div className="rounded-xl bg-white p-6 ring-1 ring-gray-200 shadow-xs">
            <div className="mb-4 flex items-center justify-between">
                <h3 className="text-base font-semibold text-gray-900">{title}</h3>
                {onExport && (
                    <button
                        onClick={onExport}
                        className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-gray-600 hover:bg-gray-100 transition"
                    >
                        <FileDown className="size-4" />
                        {t('Exportar')}
                    </button>
                )}
            </div>
            {children}
        </div>
    );
}

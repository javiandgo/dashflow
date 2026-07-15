import { ChevronLeft, ChevronRight } from 'lucide-react';
import { format, addMonths, subMonths } from 'date-fns';
import { es } from 'date-fns/locale';

export default function MonthlySelector({ selectedMonth, onChange }) {
    const date = new Date(selectedMonth || Date.now());

    const prev = () => onChange(format(subMonths(date, 1), 'yyyy-MM'));
    const next = () => onChange(format(addMonths(date, 1), 'yyyy-MM'));

    return (
        <div className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 ring-1 ring-gray-200 shadow-xs">
            <button
                onClick={prev}
                className="rounded p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition"
            >
                <ChevronLeft className="size-4" />
            </button>
            <span className="min-w-[140px] text-center text-sm font-medium text-gray-900">
                {format(date, 'MMMM yyyy', { locale: es })}
            </span>
            <button
                onClick={next}
                className="rounded p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition"
            >
                <ChevronRight className="size-4" />
            </button>
        </div>
    );
}

import { Link, usePage } from '@inertiajs/react';
import { useState, useRef, useEffect } from 'react';
import { Languages, ChevronDown } from 'lucide-react';

const LANGUAGES = [
    { code: 'es', label: 'Español' },
    { code: 'en', label: 'English' },
];

export default function LanguageSwitcher() {
    const { locale } = usePage().props;
    const [open, setOpen] = useState(false);
    const ref = useRef(null);

    useEffect(() => {
        const handler = (e) => {
            if (ref.current && !ref.current.contains(e.target)) setOpen(false);
        };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, []);

    const current = LANGUAGES.find((l) => l.code === locale) || LANGUAGES[0];

    return (
        <div className="relative" ref={ref}>
            <button
                onClick={() => setOpen(!open)}
                className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition"
            >
                <Languages className="size-4 shrink-0" />
                <span className="flex-1 text-left">{current.label}</span>
                <ChevronDown className={`size-3.5 transition ${open ? 'rotate-180' : ''}`} />
            </button>

            {open && (
                <div className="absolute bottom-full left-0 right-0 mb-1 rounded-lg border border-gray-200 bg-white py-1 shadow-lg">
                    {LANGUAGES.map((lang) => (
                        <Link
                            key={lang.code}
                            href={route('locale.update')}
                            method="post"
                            data={{ locale: lang.code }}
                            as="button"
                            className={`flex w-full items-center gap-2 px-3 py-1.5 text-sm transition ${
                                lang.code === locale
                                    ? 'bg-indigo-50 text-indigo-700 font-medium'
                                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                            }`}
                            onClick={() => setOpen(false)}
                        >
                            <span className="shrink-0 text-xs uppercase text-gray-400">{lang.code}</span>
                            {lang.label}
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}

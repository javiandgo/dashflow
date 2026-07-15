import { usePage } from '@inertiajs/react';

export default function useTranslation() {
    const { translations } = usePage().props;

    const t = (key, replacements = {}) => {
        let text = translations?.[key] ?? key;

        for (const [k, v] of Object.entries(replacements)) {
            text = text.replace(`:${k}`, v);
        }

        return text;
    };

    return { t };
}

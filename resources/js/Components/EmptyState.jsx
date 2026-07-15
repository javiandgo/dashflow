import { Inbox } from 'lucide-react';

export default function EmptyState({ title, description, action }) {
    return (
        <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="mb-4 flex size-16 items-center justify-center rounded-full bg-gray-100">
                <Inbox className="size-8 text-gray-400" />
            </div>
            <h3 className="text-base font-semibold text-gray-900">{title}</h3>
            {description && (
                <p className="mt-1 max-w-sm text-sm text-gray-500">{description}</p>
            )}
            {action && <div className="mt-4">{action}</div>}
        </div>
    );
}

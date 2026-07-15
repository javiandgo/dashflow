export default function Semaphore({
    value,
    greenThreshold = 75,
    yellowThreshold = 50,
    size = 'md',
}) {
    let color;
    if (value >= greenThreshold) {
        color = 'bg-emerald-500';
    } else if (value >= yellowThreshold) {
        color = 'bg-amber-400';
    } else {
        color = 'bg-rose-500';
    }

    const sizeMap = {
        sm: 'size-2',
        md: 'size-3',
        lg: 'size-4',
    };

    return (
        <span
            className={`inline-block rounded-full ${sizeMap[size] || sizeMap.md} ${color} ring-2 ring-white`}
            title={`${value}%`}
        />
    );
}

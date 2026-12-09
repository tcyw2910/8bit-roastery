interface StatBarProps {
    label: string;
    value: number;
    barColor?: string; 
}

export function StatBar({ label, value, barColor}: StatBarProps) {
    const clampedValue = Math.min(100, Math.max(0, value));

    return (
        <div className="w-full">
            <div className="flex justify-between text-lg">
                <span>{label}</span>
                <span>{clampedValue}/100</span>
            </div>

            <div className="w-full h-4 border-2 border-current bg-zinc-800/40 p-0.5">
                <div 
                    className={`h-full ${barColor}`} 
                    style={{ width: `${clampedValue}%` }}
                />
            </div>
        </div>
    )
}
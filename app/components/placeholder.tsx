import { ImagePlus } from "lucide-react";

export function Placeholder({
    label,
    className = '',
    src
}: {
    label: string;
    className?: string;
    src?: string;
}) {
    return (
        <div className={
            'relative overflow-hidden flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-teal-900/30 bg-gradient-to-br from-mint/25 to-lilac/30 text-teal-900/70 ' + className
        }>
            {src ? (
                <img
                    src={src}
                    alt={label}
                    className="absolute inset-0 h-full w-full object-cover"
                />
            ) : (
                <>
                    <ImagePlus size={34} strokeWidth={1.3} />
                    <span className="text-sm">{label}</span>
                </>
            )}
        </div>
    );
}
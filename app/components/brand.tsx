import Image from 'next/image';

export default function Brand() {
    return (
        <a href="#/" className="flex items-center gap-2">
            <Image
                src="/images/MAVI_Logo.png"
                alt="Mavi"
                width={180}
                height={60}
                className="h-12 w-auto object-contain"
                priority
            />
            <span className="text-xl font-bold">
                Mavi
            </span>
        </a>
    );
}
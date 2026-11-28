'use client';

import { useState } from 'react';
import { Heart, Phone, MessageCircle, MapPin, ArrowRight, X } from 'lucide-react';
import type { Owner, Pet } from '../data';

import { VaccineTable, fields } from './Dashboard';
import { Placeholder } from '../components/placeholder';
import Image from 'next/image';

function Brand() {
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

// Invitación flotante: enlace directo en escritorio y desplegable en móvil.
function ProjectInvitation() {
    const [expanded, setExpanded] = useState(false);
    const circle = 'flex flex-col items-center justify-center gap-2 rounded-full bg-lilac text-ink shadow-lg ring-1 ring-ink/10 text-center font-bold';

    return (
        <>
            {/* Escritorio: círculo completo, visible durante el scroll. */}
            <a
                href="#/"
                className={circle + ' fixed right-6 top-1/2 z-30 hidden h-48 w-48 -translate-y-1/2 p-6 transition-colors hover:bg-mint lg:flex'}
            >
                <span className="text-sm">¿TE INTERESA EL PROYECTO?</span>
                <span className="text-lg">CONOCE MÁS</span>
                <ArrowRight size={22} aria-hidden="true" />
            </a>

            {/* Móvil: solo una parte del círculo queda visible inicialmente. */}
            <div className="fixed bottom-6 right-0 z-30 lg:hidden">
                {!expanded ? (
                    <button
                        type="button"
                        aria-label="Mostrar información sobre el proyecto"
                        aria-expanded={false}
                        onClick={() => setExpanded(true)}
                        className={circle + ' h-24 w-24 translate-x-8 pr-8 text-xs'}
                    >
                        <span>Conoce<br />más</span>
                        <ArrowRight size={16} aria-hidden="true" />
                    </button>
                ) : (
                    <div className="relative mr-3">
                        <a
                            href="#/"
                            className={circle + ' h-44 w-44 p-5'}
                        >
                            <span className="text-xs">¿TE INTERESA EL PROYECTO?</span>
                            <span className="text-base">CONOCE MÁS</span>
                            <ArrowRight size={20} aria-hidden="true" />
                        </a>
                        <button
                            type="button"
                            aria-label="Cerrar invitación"
                            onClick={() => setExpanded(false)}
                            className="absolute right-0 top-0 rounded-full bg-white p-2 shadow-md"
                        >
                            <X size={18} />
                        </button>
                    </div>
                )}
            </div>
        </>
    );
}

export default function PublicPet({ owner, pet }: { owner: Owner; pet: Pet }) {
    const [open, setOpen] = useState(false);
    const [notice, setNotice] = useState('');
    const [busy, setBusy] = useState(false);

    function shareLocation() {
        if (!navigator.geolocation) {
            setNotice('Tu navegador no ofrece geolocalización.');
            return;
        }
        setBusy(true);
        navigator.geolocation.getCurrentPosition(
            p => {
                setBusy(false);
                setNotice(`Ubicación obtenida: ${p.coords.latitude.toFixed(5)}, ${p.coords.longitude.toFixed(5)}. Envío simulado; no se ha contactado al propietario.`);
            },
            () => {
                setBusy(false);
                setNotice('No se pudo obtener la ubicación. Revisa los permisos.');
            },
            { timeout: 10000 }
        );
    }

    return (
        <main className="min-h-screen bg-mint/10 lg:pr-60">
            <header className="mx-auto flex max-w-4xl items-center justify-between p-5">
                <Brand />
                <span className="text-xs font-semibold">PERFIL PÚBLICO · DEMO</span>
            </header>
            <div className="mx-auto max-w-4xl space-y-5 px-5 pb-28 lg:pb-12">
                {!pet.active ? (
                    <div className="panel">
                        <h1 className="text-2xl">Perfil temporalmente desactivado</h1>
                        <p className="mt-3">El propietario ha desactivado este código QR.</p>
                    </div>
                ) : (
                    <>
                        <section className="panel grid gap-6 md:grid-cols-2">
                            <Placeholder label={`Fotografía de ${pet.name}`} className="aspect-square" />
                            <div className="flex flex-col justify-center">
                                <p className="eyebrow">¡Gracias por encontrarme!</p>
                                <h1 className="my-3 text-5xl">Soy {pet.name}.</h1>
                                <p className="text-slate-600">{pet.species} · {pet.breed} · {pet.sex}</p>
                                <p className="my-5">{pet.description}</p>
                                <p className="mb-3 text-sm">Mi familia: {owner.name}</p>
                                <button className="btn" aria-expanded={open} onClick={() => setOpen(!open)}>
                                    <Heart size={18} /> Contactar a mi propietario
                                </button>
                                {open && (
                                    <div className="mt-3 grid gap-2">
                                        {[
                                            { label: 'Llamar por teléfono', Icon: Phone },
                                            { label: 'Abrir WhatsApp', Icon: MessageCircle },
                                            { label: 'Enviar SMS', Icon: MessageCircle }
                                        ].map(({ label, Icon }) => (
                                            <button className="secondary justify-start" key={label}
                                                onClick={() => setNotice(`${label}: acción simulada. Datos de modelo.`)}>
                                                <Icon size={18} />{label}
                                            </button>
                                        ))}
                                        <button className="secondary justify-start" disabled={busy} onClick={shareLocation}>
                                            <MapPin size={18} />{busy ? 'Obteniendo ubicación…' : 'Enviar mi ubicación'}
                                        </button>
                                    </div>
                                )}
                                {notice && <p role="status" className="mt-4 text-sm text-teal-800">{notice}</p>}
                            </div>
                        </section>
                        <section className="panel">
                            <h2 className="mb-5 text-xl">Información general</h2>
                            <dl className="grid gap-4 sm:grid-cols-2">
                                {fields.filter(([k]) => k !== 'emergency').map(([k, label]) => (
                                    <div key={k}>
                                        <dt className="text-xs text-slate-500">{label}</dt>
                                        <dd className="mt-1 text-sm">{String(pet[k])}</dd>
                                    </div>
                                ))}
                            </dl>
                        </section>
                        <section className="panel">
                            <h2 className="mb-5 text-xl">Ficha médica</h2>
                            <VaccineTable pet={pet} />
                        </section>
                    </>
                )}
            </div>
            <ProjectInvitation />
        </main>
    );
}

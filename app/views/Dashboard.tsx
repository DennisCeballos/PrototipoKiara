'use client';
import { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { PawPrint, ImagePlus, ArrowRight, UserRound, Home, Bell, Settings, LogOut, Stethoscope, ChevronLeft, X, ExternalLink, Copy, Plus, Eye, Power } from 'lucide-react';
import type { Owner, Pet, Vaccine } from '../data';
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

const blankVaccine: Vaccine = { name: '', date: '', next: '', clinic: '' };
export const fields: [
    keyof Pet,
    string
][] = [['name', 'Nombre'], ['species', 'Especie'], ['breed', 'Raza'], ['birth', 'Fecha de nacimiento'], ['sex', 'Sexo'], ['description', 'Descripción física'], ['food', 'Alimentación'], ['allergies', 'Alergias'], ['conditions', 'Enfermedades o condiciones importantes'], ['meds', 'Medicamentos'], ['emergency', 'Contacto de emergencia'], ['vet', 'Veterinario habitual']];

export function VaccineTable({ pet, editable, onChange }: {
    pet: Pet;
    editable?: boolean;
    onChange?: (v: Vaccine[]) => void;
}) {
    return <div className="space-y-4">
        <div className="overflow-x-auto rounded-xl border">
            <table className="w-full text-left text-sm">
                <thead className="bg-mint/20">
                    <tr>
                        {['Vacuna', 'Fecha', 'Próxima dosis', 'Veterinaria', ...(editable ? [''] : [])].map((x, i) => <th key={i} className="p-3">
                            {x}
                        </th>)}
                    </tr>
                </thead>
                <tbody>
                    {pet.vaccines.map((v, i) => <tr key={i} className="border-t">{(['name', 'date', 'next', 'clinic'] as const).map(k => <td key={k} className="p-3">
                            {editable ? <input aria-label={k} className="field min-w-24" type={k === 'date' || k === 'next' ? 'date' : 'text'} value={v[k]} onChange={e => onChange?.(pet.vaccines.map((row, j) => i === j ? { ...row, [k]: e.target.value } : row))}/> : v[k] || '—'}
                        </td>)}{editable && <td>
                            <button aria-label="Eliminar vacuna" onClick={() => onChange?.(pet.vaccines.filter((_, j) => j !== i))}>
                                <X size={16}/>
                            </button>
                        </td>}
                    </tr>)}
                </tbody>
            </table>
        </div>
        {editable && <button className="secondary" onClick={() => onChange?.([...pet.vaccines, { ...blankVaccine }])}>
            <Plus size={16}/> Agregar vacuna</button>}
    </div>;
}
export default function Dashboard({ owners, update }: {
    owners: Owner[];
    update: (o: Owner[]) => void;
}) {
    const [ownerId, setOwnerId] = useState('');
    const [petId, setPetId] = useState('');
    const [tab, setTab] = useState('general');
    const [draft, setDraft] = useState<Pet | null>(null);
    const [notice, setNotice] = useState('');
    const owner = owners.find(o => o.id === ownerId);
    const pet = owner?.pets.find(p => p.id === petId);
    function selectPet(p: Pet) {
        setPetId(p.id);
        setDraft(structuredClone(p));
        setTab('general');
        setNotice('');
    }
    function save(p: Pet) {
        update(owners.map(o => o.id === ownerId ? {
            ...o,
            pets: o.pets.map(x => x.id === p.id ? p : x)
        } : o));
        setDraft(p);
        setNotice('Cambios guardados en este navegador.');
    }
    // Selector de usuario de demostración
    if (!owner)
        return <main className="section">
        <Brand />
        <p className="eyebrow mt-16">Acceso de demostración</p>
        <h1 className="mt-3 text-4xl">¿Quién está ingresando?</h1>
        <p className="my-5 text-slate-600">Selecciona uno de los tres perfiles para conocer el servicio.</p>
        <div className="grid gap-5 md:grid-cols-3">
            {owners.map(o => <button key={o.id} className="panel text-left transition hover:border-teal-700 hover:bg-mint/10" onClick={() => { setOwnerId(o.id); setPetId(''); }}>
                <UserRound className="mb-5" size={32}/>
                <h2 className="text-xl">
                    {o.name}
                </h2>
                <p className="mt-2 text-sm text-slate-500">
                    {o.pets.length} mascotas</p>
                <span className="mt-5 flex items-center gap-2 font-semibold">Ingresar <ArrowRight size={16}/>
                </span>
            </button>)}
        </div>
    </main>;
    // Panel privado y detalle de mascotas
    return <div className="min-h-screen bg-[#f5f8f7] md:grid md:grid-cols-[225px_1fr]">
        <aside className="flex flex-col gap-5 border-r bg-white p-5 md:sticky md:top-0 md:h-screen">
            <Brand />
            <nav className="flex flex-wrap gap-2 md:flex-col">
                {[{ label: 'Inicio', Icon: Home }, { label: 'Mis mascotas', Icon: PawPrint }, { label: 'Recordatorios', Icon: Bell }, { label: 'Veterinarias', Icon: Stethoscope }, { label: 'Configuración', Icon: Settings }].map(({ label, Icon }) => <button key={label} disabled={label !== 'Mis mascotas'} onClick={() => { setPetId(''); setDraft(null); }} className={'flex items-center gap-3 rounded-xl p-3 text-left text-sm ' + (label === 'Mis mascotas' ? 'bg-mint/40 font-semibold' : 'text-slate-400 disabled:cursor-not-allowed')}>
                    <Icon size={19}/>
                    {label}
                </button>)}
            </nav>
            <button className="mt-auto flex items-center gap-3 p-3 text-sm" onClick={() => { setOwnerId(''); setPetId(''); setDraft(null); }}>
                <LogOut size={18}/> Cambiar usuario</button>
        </aside>
        <main className="min-w-0 p-5 md:p-9">
            <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="mt-2 text-3xl">
                        {pet ? 'Información de tu mascota' : `Hola, ${owner.name.split(' ')[0]}`}
                    </h1>
                </div>
                <div className="flex items-center gap-3 text-sm">
                    <span className="rounded-full bg-lilac/40 p-3">
                        <UserRound size={20}/>
                    </span>
                    {owner.name}
                </div>
            </header>
            {!pet || !draft ? <>
                <h2 className="mb-4 text-2xl">Mis mascotas</h2>
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {owner.pets.map(p => <button key={p.id} className="panel text-left hover:border-teal-700" onClick={() => selectPet(p)}>
                        <Placeholder label="Fotografía" className="aspect-square" src={p.imagen}
                        />
                        <h3 className="mt-4 text-xl">
                            {p.name}
                        </h3>
                        <p className="mt-1 text-sm text-slate-500">
                            {p.species} · {p.breed}
                        </p>
                        <p className="mt-3 text-xs font-semibold">
                            {p.active ? 'QR activo' : 'QR desactivado'}
                        </p>
                    </button>)}
                </div>
            </> : <>
                <button className="mb-5 flex items-center gap-2 text-sm" onClick={() => { setPetId(''); setDraft(null); }}>
                    <ChevronLeft size={18}/> Todas mis mascotas</button>
                <div className="grid items-start gap-6 xl:grid-cols-[1.4fr_1fr]">
                    <div className="panel">
                        <div className="mb-5 flex flex-wrap gap-2 border-b pb-3">
                            {[['general', 'Información general'], ['medical', 'Ficha médica'], ['qr', 'Código QR']].map(([id, label]) => <button key={id} className={'rounded-lg px-3 py-2 text-sm ' + (tab === id ? 'bg-mint/40 font-bold' : 'hover:bg-slate-50')} onClick={() => { setTab(id); setNotice(''); }}>
                                {label}
                            </button>)}
                        </div>
                        {tab === 'general' && <>
                            <div className="grid gap-4 sm:grid-cols-2">
                                {fields.map(([k, label]) => <label key={k} className="text-sm font-medium">
                                    {label}
                                    <input className="field mt-1" type={k === 'birth' ? 'date' : 'text'} value={String(draft[k])} onChange={e => setDraft({ ...draft, [k]: e.target.value })}/>
                                </label>)}
                                <div className="sm:col-span-2 rounded-xl bg-mint/[.15] p-4 text-sm">
                                    <p className="font-semibold">Información del propietario</p>
                                    <p>
                                        {owner.name} · {owner.email}
                                    </p>
                                    <p>
                                        {owner.phone}</p>
                                </div>
                            </div>
                            <button className="btn mt-5" onClick={() => save(draft)}>Guardar cambios</button>
                        </>}{tab === 'medical' && <>
                            <VaccineTable pet={draft} editable onChange={vaccines => setDraft({ ...draft, vaccines })}/>
                            <button className="btn mt-5" onClick={() => save(draft)}>Guardar ficha médica</button>
                        </>}{tab === 'qr' && <div className="space-y-5">
                            <div className="mx-auto flex w-fit rounded-xl border bg-white p-4">
                                <QRCodeSVG value={`${location.origin}${location.pathname}#/pet/${pet.id}`} size={160} marginSize={4}/>
                            </div>
                            <p className="text-center text-sm">Código único: <strong>
                                    {pet.id}
                                </strong>
                            </p>
                            <p className="rounded-lg bg-mint/20 p-3 text-sm">Estado: {pet.active ? 'Activo' : 'Desactivado temporalmente'}
                            </p>
                            <div className="flex flex-wrap gap-2">
                                <button className="secondary" onClick={() => save({ ...pet, active: !pet.active })}>
                                    <Power size={16}/>
                                    {pet.active ? 'Desactivar QR' : 'Reactivar QR'}
                                </button>
                                <a className="secondary" href={`#/pet/${pet.id}`}>
                                    <ExternalLink size={16}/> Ver perfil público</a>
                                <button className="secondary" onClick={async () => { try {
                    await navigator.clipboard.writeText(`${location.origin}${location.pathname}#/pet/${pet.id}`);
                    setNotice('Enlace copiado.');
                }
                catch {
                    setNotice('No se pudo copiar. Abre el perfil público y copia su URL.');
                } }}>
                                    <Copy size={16}/> Copiar enlace</button>
                            </div>
                            <h3 className="flex items-center gap-2">
                                <Eye size={18}/> Historial de consultas ({pet.visits.length})</h3>
                            <div className="divide-y rounded-lg border">
                                {pet.visits.map((v, i) => <p key={i} className="p-3 text-sm">
                                    {new Date(v).toLocaleString('es-PE')}
                                </p>)}
                            </div>
                        </div>}{notice && <p role="status" className="mt-4 text-sm text-teal-800">
                            {notice}
                        </p>}
                    </div>
                    <Placeholder label={`Fotografía de ${pet.name}`} className="aspect-[4/3]" src={pet.imagen}/>
                </div>
            </>}
        </main>
    </div>;
}

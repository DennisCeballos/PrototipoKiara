'use client';
import { useState } from 'react';
import { PawPrint, ImagePlus, ArrowRight, ShieldCheck, Menu, X } from 'lucide-react';
import { FORM_URL } from '../data';
import Image from 'next/image';

import { Placeholder } from '../components/placeholder';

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

function Invite() {
    return FORM_URL ? <a className="btn" href={FORM_URL} target="_blank" rel="noreferrer">Quiero registrarme <ArrowRight size={17}/></a> : <button className="btn" onClick={() => alert('Formulario pendiente de configurar. Define NEXT_PUBLIC_FORM_URL en .env.local.')}>Quiero registrarme <ArrowRight size={17}/></button>;
}
export default function Landing() {
    const [menu, setMenu] = useState(false);

    return <>
        <header className="sticky top-0 z-20 border-b border-teal-900/10 bg-white/95 backdrop-blur">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
                <Brand />
                <button className="md:hidden" aria-label="Menú" onClick={() => setMenu(!menu)}>
                    {menu ? <X /> : <Menu />}
                </button>
                <nav className={`${menu ? 'flex' : 'hidden'} absolute left-0 right-0 top-full flex-col gap-5 bg-white p-6 text-sm md:static md:flex md:flex-row md:items-center md:p-0`}>
                    {[['funciona', 'Cómo funciona'], ['planes', 'Planes'], ['preguntas', 'Preguntas frecuentes'], ['nosotros', 'Nosotros']].map(([id, label]) => <button key={id} onClick={() => { document.getElementById(id)?.scrollIntoView(); setMenu(false); }}>
                        {label}
                    </button>)}
                    <a className="secondary" href="#/demo">Acceder a la demo</a>
                </nav>
            </div>
        </header>
        <main>
            <section className="section grid items-center gap-10 md:grid-cols-2">
                <div>
                    <p className="eyebrow mb-5">Modelo de Autenticación y vínculo integro</p>
                    <h1 className="text-5xl leading-[1.08] md:text-6xl">Un pequeño QR.<br /> <span className="text-teal-700">Un gran camino a casa.</span></h1>
                    <p className="my-7 max-w-md text-lg leading-relaxed text-slate-600">Protege a quien siempre está a tu lado. Toda la información esencial de tu mascota, disponible con un simple escaneo.</p>
                    <div className="flex flex-wrap gap-3">
                        <Invite />
                    </div>
                </div>
                <Placeholder label="Imagen de mascota con accesorio QR" className="aspect-[5/4]" src="\images\Canelo QR.jpeg"/>
            </section>
            <section id="funciona" className="scroll-mt-24 bg-mint/[.15]">
                <div className="section">
                    <p className="eyebrow">Simple y seguro</p>
                    <h2 className="mt-3 text-4xl">¿Cómo funciona?</h2>
                    <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                        {['Adquiere un accesorio con QR', 'Registra a tu mascota', 'Vincula el código a su perfil', 'Alguien escanea el código', 'Consulta la información y contacta contigo'].map((s, i) => <article className="panel" key={s}>
                            <span className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-mint font-bold">0{i + 1}</span>
                            <h3 className="text-base">
                                {s}
                            </h3>
                        </article>)}
                    </div>
                </div>
            </section>
            <section id="planes" className="section scroll-mt-24">
                <p className="eyebrow">Planes y precios</p>
                <h2 className="mt-3 text-4xl">Tranquilidad todos los días</h2>
                <div className="panel mt-8 max-w-md border-mint">
                    <p className="font-semibold">Plan mensual</p>
                    <p className="my-5 text-4xl font-bold">S/ 9.90 <span className="text-base font-normal">/ mes</span></p>
                    <p className="mb-5 text-sm text-slate-500">Precio ilustrativo · accesorio no incluido</p>
                    {['Registro de solo 1 mascota', 'Perfil público con QR', 'Ficha médica y contactos', 'Historial de consultas', 'Control de activación del QR'].map(s => <p key={s} className="mb-3 flex gap-2">
                        <ShieldCheck size={20}/>
                        {s}
                    </p>)}
                    <div className="mt-6">
                        <Invite />
                    </div>
                </div>
            </section>
            <section id="preguntas" className="bg-lilac/[.15] scroll-mt-24">
                <div className="section">
                    <h2 className="text-4xl">Preguntas frecuentes</h2>
                    <div className="mt-8 space-y-3">
                        {[['¿Se necesita instalar una app?', 'No. El perfil público se abre en el navegador.'], ['¿Puedo actualizar los datos?', 'Sí, desde Mis Mascotas.'], ['¿Qué sucede si pierdo el accesorio?', 'Puedes desactivar temporalmente el perfil QR.'], ['¿Qué información se muestra?', 'Solo los datos públicos de la mascota y las opciones de contacto.']].map(([q, a]) => <details key={q} className="panel">
                            <summary className="cursor-pointer font-semibold">
                                {q}
                            </summary>
                            <p className="mt-3 text-slate-600">
                                {a}
                            </p>
                        </details>)}
                    </div>
                </div>
            </section>
            <section id="nosotros" className="section grid gap-8 md:grid-cols-2 scroll-mt-24">
                <Placeholder label="Imagen del equipo" className="min-h-80" src='\images\Perro QR.jpeg'/>
                <div>
                    <p className="eyebrow">Sobre nosotros</p>
                    <h2 className="my-4 text-4xl">Creemos en los reencuentros.</h2>
                    <p className="mb-6 leading-relaxed text-slate-600">Mavi nace para acercar a las mascotas a sus familias mediante tecnología sencilla y accesible.</p>
                    <Invite />
                </div>
            </section>
        </main>
        <footer className="border-t p-8">
            <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
                <Brand />
                <span className="text-sm text-slate-500">Proyecto demostrativo · Sin registro real</span>
            </div>
        </footer>
    </>;
}

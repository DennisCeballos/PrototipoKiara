'use client';

import { useEffect, useState } from 'react';
import { initialOwners } from './data';
import Image from 'next/image';

import Landing from './views/Landing';
import Dashboard from './views/Dashboard';
import PublicPet from './views/PublicPet';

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

export default function Page() {
    const [route, setRoute] = useState('/');
    const [owners, setOwners] = useState(initialOwners);
    const [ready, setReady] = useState(false);

    useEffect(() => {
        try {
            const saved = localStorage.getItem('mis-patitas-v1');
            if (saved) setOwners(JSON.parse(saved));
        } catch {}
        setReady(true);

        const read = () => {
            setRoute(location.hash.slice(1) || '/');
            window.scrollTo(0, 0);
        };
        read();
        window.addEventListener('hashchange', read);
        return () => window.removeEventListener('hashchange', read);
    }, []);

    useEffect(() => {
        if (ready) {
            try {
                localStorage.setItem('mis-patitas-v1', JSON.stringify(owners));
            } catch {}
        }
    }, [owners, ready]);

    useEffect(() => {
        if (!ready || !route.startsWith('/pet/')) return;
        const id = route.split('/')[2];
        setOwners(prev => prev.map(o => ({
            ...o,
            pets: o.pets.map(p => p.id === id && p.active
                ? { ...p, visits: [new Date().toISOString(), ...p.visits] }
                : p)
        })));
    }, [route, ready]);

    if (!ready) return <div className="p-8">Cargando demo…</div>;

    if (route === '/demo') {
        return <Dashboard owners={owners} update={setOwners} />;
    }

    if (route.startsWith('/pet/')) {
        const id = route.split('/')[2];
        const owner = owners.find(o => o.pets.some(p => p.id === id));
        const pet = owner?.pets.find(p => p.id === id);
        return owner && pet ? (
            <PublicPet key={id} owner={owner} pet={pet} />
        ) : (
            <main className="section">
                <Brand />
                <h1 className="mt-8 text-2xl">Mascota no encontrada</h1>
            </main>
        );
    }

    return <Landing />;
}

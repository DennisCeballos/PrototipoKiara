import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = {title:'Mis Patitas | Demo',description:'Una forma de volver a casa.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="es"><body>{children}</body></html>}

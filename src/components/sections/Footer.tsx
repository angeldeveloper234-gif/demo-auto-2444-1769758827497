import { motion } from "framer-motion";

export function Footer() {
    return (
        <footer className="bg-black text-white py-16 border-t border-white/10">
            <div className="container mx-auto px-4 text-center">
                <h2 className="text-3xl font-serif font-bold tracking-widest mb-4">
                    ZERON LEX
                </h2>
                <p className="text-zinc-500 text-sm mb-8">
                    Pachuca de Soto, Hgo. México.
                </p>
                <div className="flex justify-center gap-8 text-xs text-zinc-600 uppercase tracking-widest mb-12">
                    <a href="#" className="hover:text-[#D4AF37] transition-colors">Aviso de Privacidad</a>
                    <a href="#" className="hover:text-[#D4AF37] transition-colors">Términos Legales</a>
                </div>
                <p className="text-zinc-800 text-[10px] uppercase tracking-widest">
                    Designed by Intelligence.
                </p>
            </div>
        </footer>
    );
}
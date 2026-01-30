import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TextReveal } from "@/components/ui/TextReveal";
import { BookingModal } from "@/components/features/BookingModal";

export function Hero() {
    return (
        <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20 bg-[#050505] text-white">
            {/* Background Ambience */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-zinc-900/40 via-[#050505] to-[#050505] pointer-events-none" />
            <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] pointer-events-none mix-blend-overlay" />

            <div className="container px-4 md:px-6 relative z-10 flex flex-col items-center text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
                    className="mb-6"
                >
                    <span className="text-[#D4AF37] text-xs font-bold tracking-[0.3em] uppercase border-b border-[#D4AF37]/30 pb-2">
                        Defensa Legal de Alto Nivel
                    </span>
                </motion.div>

                <div className="max-w-4xl mx-auto mb-8">
                    <TextReveal 
                        as="h1" 
                        className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.9] justify-center text-white"
                    >
                        DEFENSA PENAL & ESTRATEGIA.
                    </TextReveal>
                </div>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4, ease: [0.25, 1, 0.5, 1] }}
                    className="max-w-xl text-lg text-zinc-400 mb-12 leading-relaxed font-light"
                >
                    Justicia, experiencia y acompañamiento legal honesto en Pachuca. 
                    Atención inmediata 24/7 para situaciones críticas.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="flex flex-col sm:flex-row gap-6 items-center"
                >
                    <BookingModal 
                        trigger={
                            <Button size="lg" className="bg-[#D4AF37] text-black hover:bg-[#b5952f] rounded-none px-8 min-w-[200px] font-semibold tracking-wide">
                                SOLICITAR DEFENSA
                            </Button>
                        }
                    />
                    <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/5 rounded-none px-8 min-w-[200px] tracking-wide">
                        Conocer Más <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                </motion.div>
            </div>
        </section>
    );
}
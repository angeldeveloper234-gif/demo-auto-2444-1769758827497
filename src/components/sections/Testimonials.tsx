import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
    {
        quote: "Su capacidad estratégica en el juicio oral fue determinante para mi libertad. Profesionalismo absoluto.",
        author: "Roberto M.",
        role: "Empresario",
    },
    {
        quote: "Resolvieron un conflicto familiar complejo con total discreción y eficiencia. Altamente recomendados.",
        author: "Ana Sofía L.",
        role: "Cliente Privado",
    },
    {
        quote: "La asesoría corporativa de Zeron Lex blindó nuestra operación contra riesgos legales críticos.",
        author: "Ing. Carlos D.",
        role: "Director General",
    },
];

export function Testimonials() {
    return (
        <section id="testimonials" className="py-32 bg-[#020202] text-white overflow-hidden">
            <div className="container mx-auto px-4">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-5xl font-bold text-center mb-24 tracking-tight"
                >
                    Testimonios
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((t, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.2 }}
                            className="relative p-10 bg-[#080808] border border-white/5"
                        >
                            <Quote className="absolute top-8 left-8 w-12 h-12 text-[#D4AF37] opacity-10" />
                            <p className="text-lg text-zinc-300 mb-8 leading-relaxed relative z-10 font-serif italic">
                                "{t.quote}"
                            </p>
                            <div className="border-t border-white/5 pt-6">
                                <div className="font-bold text-white tracking-wide">{t.author}</div>
                                <div className="text-xs text-[#D4AF37] uppercase tracking-widest mt-1">{t.role}</div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
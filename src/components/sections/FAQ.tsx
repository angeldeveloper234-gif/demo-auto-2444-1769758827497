import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
    {
        q: "¿Atienden casos urgentes las 24 horas?",
        a: "Sí. Entendemos que las situaciones penales no esperan. Contamos con una línea de emergencia disponible 24/7 para detenciones y situaciones críticas.",
    },
    {
        q: "¿Cuál es el costo de la primera consulta?",
        a: "Ofrecemos una evaluación inicial gratuita de 15 minutos para determinar la viabilidad de su caso y proponer una estrategia preliminar.",
    },
    {
        q: "¿Manejan casos fuera de Pachuca?",
        a: "Sí. Aunque nuestra base está en Hidalgo, tenemos capacidad operativa para representar casos federales y estatales en toda la región centro del país.",
    },
];

export function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <section id="faq" className="py-24 bg-[#050505] text-white px-4">
            <div className="container mx-auto max-w-3xl">
                <h2 className="text-3xl md:text-5xl font-bold text-center mb-16 tracking-tight">Preguntas Frecuentes</h2>

                <div className="space-y-4">
                    {faqs.map((faq, i) => (
                        <div key={i} className="border-b border-white/10 bg-transparent">
                            <button
                                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                                className="flex items-center justify-between w-full py-6 text-left hover:text-[#D4AF37] transition-colors"
                            >
                                <span className="text-lg font-medium pr-8 font-serif">{faq.q}</span>
                                {openIndex === i ? <Minus className="w-5 h-5 flex-shrink-0 text-[#D4AF37]" /> : <Plus className="w-5 h-5 flex-shrink-0 text-zinc-500" />}
                            </button>

                            <AnimatePresence>
                                {openIndex === i && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        className="overflow-hidden"
                                    >
                                        <div className="pb-6 text-zinc-400 leading-relaxed">
                                            {faq.a}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
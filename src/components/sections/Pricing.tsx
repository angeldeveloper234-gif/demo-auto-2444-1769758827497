import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BookingModal } from "@/components/features/BookingModal";

const plans = [
    {
        name: "Consulta Inicial",
        price: "$800",
        features: ["Análisis de Expediente", "Estrategia Preliminar", "Sesión de 45 Minutos", "Presencial o Virtual"],
    },
    {
        name: "Defensa Penal",
        price: "Retainer",
        featured: true,
        features: ["Disponibilidad 24/7", "Representación en Audiencias", "Defensa Integral", "Visitas al Centro de Reclusión"],
    },
    {
        name: "Iguala Mensual",
        price: "Corporativo",
        features: ["Blindaje Legal", "Revisión de Contratos", "Asesoría Ilimitada", "Gestión de Riesgos"],
    },
];

export function Pricing() {
    return (
        <section id="pricing" className="py-32 bg-[#080808] text-white relative overflow-hidden">
            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="text-center mb-20">
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 font-serif">Honorarios y Representación</h2>
                    <p className="text-zinc-400 font-light">Transparencia y compromiso desde el primer contacto.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {plans.map((plan, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className={`relative p-10 flex flex-col border transition-all duration-300 ${plan.featured
                                    ? "bg-[#0a0a0a] border-[#D4AF37] shadow-[0_0_30px_rgba(212,175,55,0.1)]"
                                    : "bg-[#0a0a0a] border-white/5 hover:border-white/10"
                                }`}
                        >
                            {plan.featured && (
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#D4AF37] text-black text-xs font-bold px-4 py-1 uppercase tracking-widest">
                                    Recomendado
                                </div>
                            )}

                            <h3 className="text-xl font-serif font-medium mb-2 text-zinc-300">{plan.name}</h3>
                            <div className="text-4xl font-serif font-bold mb-8 text-white">{plan.price}</div>

                            <ul className="space-y-5 mb-10 flex-1">
                                {plan.features.map((f, j) => (
                                    <li key={j} className="flex items-center gap-3 text-zinc-400 font-light text-sm">
                                        <Check className="w-4 h-4 text-[#D4AF37]" />
                                        {f}
                                    </li>
                                ))}
                            </ul>

                            <BookingModal 
                                trigger={
                                    <Button
                                        variant={plan.featured ? "primary" : "outline"}
                                        className={`w-full rounded-none ${plan.featured ? 'bg-[#D4AF37] text-black hover:bg-[#b5952f]' : 'border-zinc-800 hover:bg-zinc-900'}`}
                                    >
                                        Seleccionar
                                    </Button>
                                }
                            />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
import { motion } from "framer-motion";

const features = [
    {
        title: "Derecho Penal",
        desc: "Defensa estratégica en juicios orales y situaciones críticas.",
        numeral: "I",
        colSpan: "md:col-span-2"
    },
    {
        title: "Derecho Familiar",
        desc: "Resolución de conflictos patrimoniales y custodia con discreción absoluta.",
        numeral: "II",
        colSpan: "md:col-span-1"
    },
    {
        title: "Amparos",
        desc: "Protección federal contra actos de autoridad arbitrarios.",
        numeral: "III",
        colSpan: "md:col-span-1"
    },
    {
        title: "Corporativo",
        desc: "Blindaje jurídico para empresas y contratos de alto nivel.",
        numeral: "IV",
        colSpan: "md:col-span-2"
    }
];

export function Features() {
    return (
        <section id="features" className="py-32 bg-[#050505] text-white relative">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-20 border-l-2 border-[#D4AF37] pl-6"
                >
                    <h2 className="text-4xl md:text-6xl font-bold mb-4">Áreas de Práctica</h2>
                    <p className="text-zinc-500 max-w-xl text-lg">Especialización jurídica para resultados contundentes.</p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {features.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.8 }}
                            className={`group relative p-8 md:p-12 bg-[#0A0A0A] border border-white/5 hover:border-[#D4AF37]/50 transition-colors duration-500 ${item.colSpan}`}
                        >
                            <div className="absolute top-8 right-8 text-[#D4AF37]/20 font-serif text-6xl font-bold group-hover:text-[#D4AF37]/40 transition-colors">
                                {item.numeral}
                            </div>
                            <div className="relative z-10 mt-12">
                                <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-[#D4AF37] transition-colors">{item.title}</h3>
                                <p className="text-zinc-400 leading-relaxed">
                                    {item.desc}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
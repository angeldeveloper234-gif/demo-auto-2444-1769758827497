import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { MapPin, Phone, Mail } from "lucide-react";

const schema = z.object({
    name: z.string().min(2, "El nombre es requerido"),
    email: z.string().email("Email inválido"),
    message: z.string().min(10, "El mensaje debe ser detallado"),
});

type FormData = z.infer<typeof schema>;

export function Contact() {
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
        resolver: zodResolver(schema),
    });

    const onSubmit = async (data: FormData) => {
        console.log(data);
        await new Promise(resolve => setTimeout(resolve, 1000));
        alert("Mensaje enviado. Nos pondremos en contacto brevemente.");
    };

    return (
        <section id="contact" className="bg-[#050505] text-white border-t border-white/5">
            <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[800px]">
                {/* Map Side */}
                <div className="relative w-full h-[400px] lg:h-auto bg-zinc-900 grayscale invert">
                    <iframe 
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3747.174384560628!2d-98.7358!3d20.1234!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjDCsDA3JzI0LjIiTiA5OMKwNDQnMDguOSJX!5e0!3m2!1sen!2smx!4v1620000000000!5m2!1sen!2smx" 
                        width="100%" 
                        height="100%" 
                        style={{ border: 0, filter: 'grayscale(100%) invert(90%) contrast(120%)' }} 
                        allowFullScreen 
                        loading="lazy"
                    ></iframe>
                    <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black to-transparent pointer-events-none" />
                </div>

                {/* Form Side */}
                <div className="p-8 lg:p-24 flex flex-col justify-center">
                    <div className="mb-12">
                        <h2 className="text-4xl font-bold mb-6">Contacto</h2>
                        <div className="space-y-4 text-zinc-400">
                            <div className="flex items-center gap-4">
                                <MapPin className="text-[#D4AF37]" />
                                <span>Pachuca de Soto, Hidalgo.</span>
                            </div>
                            <div className="flex items-center gap-4">
                                <Phone className="text-[#D4AF37]" />
                                <span>+52 (771) 000-0000</span>
                            </div>
                            <div className="flex items-center gap-4">
                                <Mail className="text-[#D4AF37]" />
                                <span>contacto@zeronlex.com</span>
                            </div>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                        <div className="space-y-2">
                            <input
                                {...register("name")}
                                className={cn(
                                    "w-full bg-transparent border-b border-zinc-800 px-0 py-4 focus:outline-none focus:border-[#D4AF37] transition-colors text-lg placeholder:text-zinc-600",
                                    errors.name && "border-red-500"
                                )}
                                placeholder="Nombre Completo"
                            />
                            {errors.name && <span className="text-xs text-red-500">{errors.name.message}</span>}
                        </div>

                        <div className="space-y-2">
                            <input
                                {...register("email")}
                                className={cn(
                                    "w-full bg-transparent border-b border-zinc-800 px-0 py-4 focus:outline-none focus:border-[#D4AF37] transition-colors text-lg placeholder:text-zinc-600",
                                    errors.email && "border-red-500"
                                )}
                                placeholder="Correo Electrónico"
                            />
                            {errors.email && <span className="text-xs text-red-500">{errors.email.message}</span>}
                        </div>

                        <div className="space-y-2">
                            <textarea
                                {...register("message")}
                                rows={3}
                                className={cn(
                                    "w-full bg-transparent border-b border-zinc-800 px-0 py-4 focus:outline-none focus:border-[#D4AF37] transition-colors text-lg placeholder:text-zinc-600 resize-none",
                                    errors.message && "border-red-500"
                                )}
                                placeholder="Describa su situación legal..."
                            />
                            {errors.message && <span className="text-xs text-red-500">{errors.message.message}</span>}
                        </div>

                        <Button 
                            type="submit" 
                            className="w-full bg-[#D4AF37] text-black hover:bg-[#b5952f] rounded-none h-14 text-lg font-semibold tracking-wide"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? "Enviando..." : "ENVIAR MENSAJE"}
                        </Button>
                    </form>
                </div>
            </div>
        </section>
    );
}
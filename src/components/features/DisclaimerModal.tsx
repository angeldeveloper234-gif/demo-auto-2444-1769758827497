import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Scale } from "lucide-react";

const DISCLAIMER_TITLE = "Aviso Legal";
const DISCLAIMER_BODY = `
  La información contenida en este sitio web tiene fines únicamente informativos y no constituye asesoría legal.
  El uso de este sitio no establece una relación abogado-cliente. Para asesoría específica sobre su situación jurídica, 
  por favor contacte directamente a nuestro equipo.
`;

export function DisclaimerModal() {
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const hasSeen = sessionStorage.getItem("seen-disclaimer");
        if (!hasSeen) {
            setIsOpen(true);
        }
    }, []);

    const handleClose = () => {
        sessionStorage.setItem("seen-disclaimer", "true");
        setIsOpen(false);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm">
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        className="bg-[#0A0A0A] border border-[#D4AF37]/30 max-w-lg w-full p-8 shadow-2xl relative"
                    >
                        <div className="flex items-center gap-3 mb-6 text-[#D4AF37]">
                            <Scale className="w-6 h-6" />
                            <h3 className="text-xl font-bold font-serif">{DISCLAIMER_TITLE}</h3>
                        </div>

                        <p className="text-zinc-400 mb-8 leading-relaxed text-sm text-justify">
                            {DISCLAIMER_BODY}
                        </p>

                        <div className="flex justify-end">
                            <Button 
                                className="bg-[#D4AF37] text-black hover:bg-[#b5952f] rounded-none min-w-[120px]"
                                onClick={handleClose}
                            >
                                Entendido
                            </Button>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
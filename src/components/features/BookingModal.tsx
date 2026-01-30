import { motion, AnimatePresence } from "framer-motion";
import { X, Calendar } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const CALENDLY_URL = "https://calendly.com/"; // Placeholder
const MODAL_TITLE = "Agendar Asesoría Legal";

interface BookingModalProps {
    trigger?: React.ReactNode;
}

export function BookingModal({ trigger }: BookingModalProps) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <div onClick={() => setIsOpen(true)} className="inline-block">
                {trigger || (
                    <Button variant="primary" size="lg" className="rounded-full shadow-lg bg-[#002366] text-white hover:bg-[#001540]">
                        <Calendar className="w-4 h-4 mr-2" />
                        Agendar Cita
                    </Button>
                )}
            </div>

            <AnimatePresence>
                {isOpen && (
                    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsOpen(false)}
                            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                        />

                        <motion.div
                            initial={{ scale: 0.95, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.95, opacity: 0, y: 20 }}
                            className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col h-[85vh] sm:h-[800px]"
                        >
                            <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-gray-50">
                                <h3 className="font-semibold text-lg text-[#002366]">{MODAL_TITLE}</h3>
                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="p-2 hover:bg-gray-200 rounded-full transition-colors"
                                >
                                    <X className="w-5 h-5 text-gray-500" />
                                </button>
                            </div>

                            <div className="flex-1 w-full bg-white relative flex items-center justify-center">
                                <p className="text-gray-500">Calendly Integration Placeholder</p>
                                {/* 
                                    <iframe
                                        src={CALENDLY_URL}
                                        width="100%"
                                        height="100%"
                                        frameBorder="0"
                                        title="Scheduling Page"
                                        className="w-full h-full"
                                    />
                                */}
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </>
    );
}
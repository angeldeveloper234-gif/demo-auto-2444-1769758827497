import {
    Navbar,
    Hero,
    Features,
    Testimonials,
    FAQ,
    Contact,
    Footer
} from "@/components/sections";
import {
    WhatsAppFloat,
    DisclaimerModal,
    StickyCallBar,
    CustomCursor,
    AccessibilityMenu
} from "@/components/features";

function App() {
    return (
        <main className="bg-[#050505] text-white relative min-h-screen">
            <Navbar />
            <Hero />
            <Features />
            <Testimonials />
            <FAQ />
            <Contact />
            <Footer />

            {/* Floating Widgets */}
            <WhatsAppFloat />
            <StickyCallBar />
            <CustomCursor />
            <AccessibilityMenu />
            <DisclaimerModal />
        </main>
    );
}

export default App;
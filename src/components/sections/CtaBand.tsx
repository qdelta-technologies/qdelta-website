import { ArrowUpRight, MessageCircle } from "lucide-react";
import ChamferButton from "@/components/ui/ChamferButton";
import { WHATSAPP_URL } from "@/components/ui/WhatsAppButton";

/**
 * "Ready to start your project?" band. It sits after the Team section, when a visitor has seen the work, the quotes and the people,
 * and gives them a one-tap way to get in touch (the form below, or WhatsApp).
 */
export default function CtaBand() {
  return (
    <section aria-labelledby="cta-band-heading" className="relative px-4 py-10 sm:px-6 sm:py-14 md:px-8">
      <div
        className="relative mx-auto w-full max-w-6xl overflow-hidden border border-[#FAB406]/35 bg-[#0B0D12]"
        style={{ clipPath: "polygon(22px 0, calc(100% - 10px) 0, 100% 10px, 100% calc(100% - 22px), calc(100% - 22px) 100%, 10px 100%, 0 calc(100% - 10px), 0 22px)" }}
      >
        {/* soft gold glow and a thin gold line on top, in the style of the rest of the site */}
        <div aria-hidden="true" className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#FAB406]/15 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-28 right-0 h-72 w-96 rounded-full bg-[#FAB406]/10 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#FAB406]/80 to-transparent" />

        <div className="relative flex flex-col items-start gap-6 px-6 py-8 sm:px-10 sm:py-10 md:flex-row md:items-center md:justify-between md:gap-10">
          <div className="max-w-xl">
            <p className="font-epilogue text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FAB406]">Let’s build it together</p>
            <h2 id="cta-band-heading" className="mt-2 font-heading text-2xl font-bold leading-[1.15] tracking-tight text-white sm:text-3xl md:text-[34px]">
              Ready to start your <span className="text-[#FAB406]">project?</span>
            </h2>
            <p className="mt-2.5 font-epilogue text-sm leading-relaxed text-zinc-300 sm:text-[15px]">
              Tell us what you’re building and we’ll get back to you with the next steps.
            </p>
          </div>

          <div className="flex w-full flex-col gap-3 font-epilogue sm:w-auto sm:flex-row sm:items-center md:shrink-0">
            <ChamferButton href="#contact" variant="primary" className="w-full sm:w-auto">
              <span>Start Your Project</span>
              <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </ChamferButton>
            <ChamferButton href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" variant="outline" className="w-full sm:w-auto">
              <MessageCircle className="mr-2 h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </ChamferButton>
          </div>
        </div>
      </div>
    </section>
  );
}

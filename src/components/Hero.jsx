import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative flex items-center overflow-hidden bg-[#1a237e]" style={{ minHeight: "520px" }}>

      {/* Background: building image — very visible */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1600&auto=format&fit=crop&q=80"
          alt="City buildings"
          className="w-full h-full object-cover object-center"
        />
        {/* Light uniform blue overlay so buildings still show through clearly */}
        <div className="absolute inset-0 bg-[#1a237e]/70" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 md:px-16 pt-28 sm:pt-32 md:pt-36 pb-16 sm:pb-20 md:pb-24">
        {/* Full width on mobile, left ~50% on desktop */}
        <div className="w-full max-w-lg mx-auto md:mx-0 text-center md:text-left">

          {/* Badge */}
          <div className="inline-flex items-center gap-2 border border-white/30 bg-white/10 rounded-full px-4 py-1.5 mb-5 sm:mb-6">
            <span className="w-2 h-2 rounded-full bg-blue-300 shrink-0"></span>
            <span className="text-white/90 text-xs font-semibold">
              Trusted by 500+ Businesses
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white leading-[1.15] mb-4 sm:mb-5">
            Precision Accounting for{" "}
            <span className="text-blue-300">Growing Businesses</span>
          </h1>

          {/* Subheading */}
          <p className="text-white/70 text-sm md:text-base leading-relaxed mb-7 sm:mb-8 max-w-sm mx-auto md:mx-0">
            We handle the numbers so you can handle the business. Expert tax
            strategy, bookkeeping, and CFO services tailored to your goals.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 items-center md:items-start">
            <a
              href="#contact"
              className="w-full sm:w-auto inline-flex items-center justify-center bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold px-6 py-3 rounded transition-colors duration-200"
            >
              Schedule Consultation
            </a>
            <a
              href="#services"
              className="w-full sm:w-auto inline-flex items-center justify-center bg-transparent border border-white/50 hover:border-white text-white text-sm font-semibold px-6 py-3 rounded transition-colors duration-200"
            >
              View Services
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
import { FileText, TrendingUp, ShieldCheck, ArrowRight } from "lucide-react";
import servicesData from "../data/services.json";

const iconMap = {
  FileText,
  TrendingUp,
  ShieldCheck,
};

export default function Services() {
  return (
    <section id="services" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">

        {/* Section Header */}
        <div className="text-center mb-10 md:mb-16">
          <p className="text-blue-600 text-xs font-bold uppercase tracking-widest mb-3">
            Our Expertise
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
            Comprehensive Financial Solutions
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
            From daily bookkeeping to complex tax litigation, we provide a full
            spectrum of accounting services.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-8">
          {servicesData.map((service) => {
            const Icon = iconMap[service.icon];
            return (
              <div
                key={service.id}
                className="group border border-gray-100 rounded-xl p-6 md:p-8 hover:shadow-xl hover:border-blue-100 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center mb-5 group-hover:bg-blue-600 transition-colors duration-300">
                  {Icon && (
                    <Icon
                      size={22}
                      className="text-blue-600 group-hover:text-white transition-colors duration-300"
                    />
                  )}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-5">
                  {service.description}
                </p>
                <a
                  href={service.link}
                  className="inline-flex items-center gap-1.5 text-blue-600 text-sm font-semibold hover:gap-2.5 transition-all duration-200"
                >
                  Learn more
                  <ArrowRight size={14} />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
import { CheckCircle2 } from "lucide-react";
import statsData from "../data/stats.json";

const highlights = [
  "Certified Public Accountants",
  "24/7 Online Portal Access",
  "Dedicated Account Manager",
  "Transparent Flat-Fee Pricing",
];

export default function About() {
  return (
    <section id="about" className="py-16 md:py-24 bg-[#111827]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* Left Content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-5 leading-tight">
              Why Partner With FinExpert?
            </h2>
            <p className="text-gray-400 text-base leading-relaxed mb-8">
              We believe in proactive accounting. Instead of just reporting what
              happened, we help you plan for what's next. Our team of CPAs and
              financial advisors are dedicated to your success.
            </p>

            <ul className="flex flex-col gap-3">
              {highlights.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <CheckCircle2 size={18} className="text-green-400 shrink-0" />
                  <span className="text-gray-300 text-sm font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Stats Grid */}
          <div className="grid grid-cols-2 gap-4">
            {statsData.map((stat) => (
              <div
                key={stat.id}
                className="bg-[#1f2937] rounded-xl p-5 md:p-7 border border-white/5 hover:border-white/10 transition-colors duration-200"
              >
                <p className={`text-3xl md:text-4xl font-extrabold mb-2 ${stat.color}`}>
                  {stat.value}
                </p>
                <p className="text-gray-400 text-sm font-medium">{stat.label}</p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
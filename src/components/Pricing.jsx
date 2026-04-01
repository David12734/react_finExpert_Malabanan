import { CheckCircle2 } from "lucide-react";
import pricingData from "../data/pricing.json";

export default function Pricing() {
  return (
    <section id="pricing" className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">

        {/* Header */}
        <div className="text-center mb-10 md:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-gray-500 text-sm md:text-base">
            No hidden fees. Choose a plan that fits your business size.
          </p>
        </div>

        {/* Extra top padding so "Most Popular" badge isn't clipped */}
        <div className="pt-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {pricingData.map((plan) => (
            <div
              key={plan.id}
              className={`relative rounded-2xl p-6 md:p-8 border transition-all duration-300 ${
                plan.popular
                  ? "bg-white border-blue-200 shadow-2xl shadow-blue-100 lg:scale-105"
                  : "bg-white border-gray-200 hover:shadow-lg"
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap">
                  <span className="bg-blue-600 text-white text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full">
                    Most Popular
                  </span>
                </div>
              )}

              <h3 className="text-lg font-bold text-gray-700 mb-2">{plan.name}</h3>
              <div className="flex items-end gap-1 mb-6">
                <span className={`font-extrabold leading-none ${plan.price === "Custom" ? "text-4xl text-gray-900" : "text-5xl text-gray-900"}`}>
                  {plan.price}
                </span>
                {plan.period && (
                  <span className="text-gray-400 text-sm mb-1">{plan.period}</span>
                )}
              </div>

              <ul className="flex flex-col gap-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2.5">
                    <CheckCircle2 size={16} className="text-blue-500 shrink-0" />
                    <span className="text-gray-600 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3 rounded-lg font-semibold text-sm transition-colors duration-200 ${
                  plan.popular
                    ? "bg-blue-600 text-white hover:bg-blue-700"
                    : "bg-white text-gray-800 border border-gray-300 hover:border-blue-400 hover:text-blue-600"
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>

        </div>

      </div>
    </section>
  );
}
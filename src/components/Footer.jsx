import footerData from "../data/footer.json";

export default function Footer() {
  return (
    <footer className="bg-[#0f172a] pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col gap-8 md:grid md:grid-cols-4 md:gap-10 mb-12">

          {/* Brand — full width on mobile */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="3" y="1" width="10" height="13" rx="1.5" stroke="white" strokeWidth="1.5" fill="none"/>
                  <path d="M5 5h6M5 7.5h6M5 10h4" stroke="white" strokeWidth="1.2" strokeLinecap="round"/>
                  <rect x="9" y="10" width="6" height="6" rx="1" fill="white" fillOpacity="0.9"/>
                  <path d="M10.5 12.5l1 1 2-2" stroke="#2563eb" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <span className="text-white font-bold text-lg tracking-tight">
                FinExpert
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Professional accounting services you can trust. Helping businesses
              grow since 2008.
            </p>
          </div>

          {/* Links grid — 3 columns on mobile */}
          <div className="grid grid-cols-3 md:contents gap-6">

          {/* Services */}
          <div>
            <h4 className="text-white font-bold text-sm mb-4">Services</h4>
            <ul className="flex flex-col gap-2.5">
              {footerData.services.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="text-gray-400 text-sm hover:text-white transition-colors">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-bold text-sm mb-4">Company</h4>
            <ul className="flex flex-col gap-2.5">
              {footerData.company.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="text-gray-400 text-sm hover:text-white transition-colors">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white font-bold text-sm mb-4">Legal</h4>
            <ul className="flex flex-col gap-2.5">
              {footerData.legal.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="text-gray-400 text-sm hover:text-white transition-colors">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          </div>

        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 text-center">
          <p className="text-gray-500 text-xs">
            © 2026 FinExpert Accounting. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
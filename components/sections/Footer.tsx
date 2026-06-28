import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t border-[#e2e8f0] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid sm:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-7 h-7 bg-[#2563EB] rounded-lg flex items-center justify-center">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                  <rect x="1" y="9" width="14" height="5" rx="1.5" fill="white" />
                  <rect x="3" y="6" width="10" height="4" rx="1" fill="white" opacity="0.7" />
                  <circle cx="4" cy="13" r="1.5" fill="#2563EB" />
                  <circle cx="12" cy="13" r="1.5" fill="#2563EB" />
                </svg>
              </div>
              <span className="font-semibold text-[#0f172a] text-sm">
                Ajibola Sultan<span className="text-[#2563EB]">NG</span>
              </span>
            </div>
            <p className="text-xs text-[#64748b] leading-relaxed max-w-xs">
              Nigeria&apos;s trusted vehicle documentation and driver services provider.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold text-[#0f172a] uppercase tracking-wide mb-3">Services</p>
            <ul className="space-y-2">
              {[
                ['Vehicle Registration', '/apply?service=vehicle-registration'],
                ['Change of Ownership', '/apply?service=change-of-ownership'],
                ["Driver's License", '/apply?service=drivers-license-fresh'],
                ['Driving Training', '/apply?service=driving-training'],
              ].map(([label, href]) => (
                <li key={label}>
                  <Link href={href} className="text-xs text-[#64748b] hover:text-[#0f172a] transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold text-[#0f172a] uppercase tracking-wide mb-3">Quick Links</p>
            <ul className="space-y-2">
              {[
                ['Track Application', '/track'],
                ['Apply Online', '/apply'],
                ['FAQ', '/#faq'],
                ['Contact', '/#contact'],
              ].map(([label, href]) => (
                <li key={label}>
                  <Link href={href} className="text-xs text-[#64748b] hover:text-[#0f172a] transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-[#e2e8f0] pt-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-[#64748b]">
            © {new Date().getFullYear()} Ajibola Sultan. All rights reserved.
          </p>
          <p className="text-xs text-[#64748b]">Licensed Vehicle Documentation Services</p>
        </div>
      </div>
    </footer>
  );
}

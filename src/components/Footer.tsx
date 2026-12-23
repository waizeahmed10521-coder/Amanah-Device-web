import { AmanahLogo } from './AmanahLogo';
import { BUSINESS_INFO } from '../data/products';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#DCE4E0] bg-white dark:border-[#22332C] dark:bg-[#0D1512]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href="#top" className="inline-flex items-center gap-2.5">
              <AmanahLogo className="h-8 w-8 shrink-0" />
              <span className="font-display text-lg font-bold text-[#0E1B16] dark:text-[#EDF3F0]">
                {BUSINESS_INFO.name}
              </span>
            </a>
            <p className="mt-3 text-sm font-medium text-[#006B47] dark:text-[#1EA87A]">
              {BUSINESS_INFO.tagline}
            </p>
            <p className="font-bn mt-2 max-w-md text-sm leading-relaxed text-[#4A5D54] dark:text-[#9FB2A9]">
              {BUSINESS_INFO.bengaliMotto}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <h3 className="text-xs font-semibold text-[#0E1B16] dark:text-[#EDF3F0]">Catalog</h3>
              <ul className="mt-3 space-y-2.5 text-sm text-[#4A5D54] dark:text-[#9FB2A9]">
                <li>
                  <a href="#products" className="hover:text-[#006B47] dark:hover:text-[#1EA87A]">
                    Smart Lighting
                  </a>
                </li>
                <li>
                  <a href="#products" className="hover:text-[#006B47] dark:hover:text-[#1EA87A]">
                    Water Saving
                  </a>
                </li>
                <li>
                  <a href="#products" className="hover:text-[#006B47] dark:hover:text-[#1EA87A]">
                    Pump Control
                  </a>
                </li>
                <li>
                  <a href="#products" className="hover:text-[#006B47] dark:hover:text-[#1EA87A]">
                    Solar Power
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-[#0E1B16] dark:text-[#EDF3F0]">Company</h3>
              <ul className="mt-3 space-y-2.5 text-sm text-[#4A5D54] dark:text-[#9FB2A9]">
                <li>
                  <a href="#about" className="hover:text-[#006B47] dark:hover:text-[#1EA87A]">
                    Our Mission
                  </a>
                </li>
                <li>
                  <a href="#savings" className="hover:text-[#006B47] dark:hover:text-[#1EA87A]">
                    Savings Estimator
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-[#006B47] dark:hover:text-[#1EA87A]">
                    Direct Inquiry
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-xs font-semibold text-[#0E1B16] dark:text-[#EDF3F0]">
                Community
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm text-[#4A5D54] dark:text-[#9FB2A9]">
                <li>{BUSINESS_INFO.category}</li>
                <li>{BUSINESS_INFO.followers} Facebook followers</li>
                <li>Nationwide COD delivery</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#EDF1EF] pt-6 text-xs text-[#5B6E65] dark:border-[#1E2E27] dark:text-[#8FA39A] sm:flex-row sm:items-center">
          <p>© {year} {BUSINESS_INFO.name}. All rights reserved.</p>
          <p>Save energy · Save water · Save natural resources for the future generation</p>
        </div>
      </div>
    </footer>
  );
}

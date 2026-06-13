"use client";

import Link from "next/link";
import { Building2, Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark-blue border-t border-white/5" data-testid="footer">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-3 mb-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent text-white">
                <Building2 size={22} />
              </span>
              <span className="leading-tight">
                <span className="block text-xl font-bold text-white">AcuWall</span>
                <span className="block text-xs font-medium text-white/60">Kulcsrakész épületek</span>
              </span>
            </Link>
            <p className="text-light-gray text-sm leading-relaxed max-w-md mb-6">
              Könnyűszerkezetes szendvicspanel épületek generálkivitelezése az alapozástól
              a kulcsátadásig. Átlátható scope, ütemezett kivitelezés, dokumentált átadás.
            </p>
            <p className="text-accent font-medium italic">
              &quot;Egy felelős. Egy szerződés. Egy kész épület.&quot;
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Navigáció</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-light-gray hover:text-white transition-colors text-sm" data-testid="footer-link-home">
                  Főoldal
                </Link>
              </li>
              <li>
                <Link href="/termek" className="text-light-gray hover:text-white transition-colors text-sm" data-testid="footer-link-product">
                  Szolgáltatások
                </Link>
              </li>
              <li>
                <Link href="/ajanlatkeres" className="text-light-gray hover:text-white transition-colors text-sm" data-testid="footer-link-quote">
                  Ajánlatkérés
                </Link>
              </li>
              <li>
                <Link href="/kapcsolat" className="text-light-gray hover:text-white transition-colors text-sm" data-testid="footer-link-contact">
                  Kapcsolat
                </Link>
              </li>
              <li>
                <Link href="/munkavedelem" className="text-light-gray hover:text-white transition-colors text-sm" data-testid="footer-link-safety">
                  Megfelelőség
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Kapcsolat</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-accent flex-shrink-0" />
                <a
                  href="mailto:acuwall@acuwall.hu"
                  className="text-light-gray hover:text-white transition-colors text-sm"
                  data-testid="footer-email"
                >
                  acuwall@acuwall.hu
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-accent flex-shrink-0" />
                <a
                  href="tel:+36308305556"
                  className="text-light-gray hover:text-white transition-colors text-sm"
                  data-testid="footer-phone"
                >
                  +36 30 830 5556
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-accent flex-shrink-0 mt-0.5" />
                <span className="text-light-gray text-sm">
                  Országos kivitelezés<br />Magyarország
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-light-gray text-sm">
            © {currentYear} AcuWall. Minden jog fenntartva.
          </p>
          <p className="text-medium-gray text-xs">
            Kulcsrakész szendvicspanel épületek
          </p>
        </div>
      </div>
    </footer>
  );
}

import Link from "next/link";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Vision & Values", href: "/#vision-values" },
  { label: "About Us", href: "/about" },
  { label: "Leadership", href: "/about#leadership" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[#b54a0a] text-white">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <h2 className="font-black text-2xl mb-4">
              <span className="font-black">Webster</span>{" "}
              <span className="font-light">Inspection</span>
            </h2>
            <p className="text-xs text-white/80 leading-relaxed mb-6">
              Webster Inspection Services Limited — Indigenous Nigerian oil & gas servicing company incorporated in 2008.
            </p>
            <a
              href="/contact"
              className="inline-block border border-white text-white text-sm font-semibold px-7 py-2.5 rounded-full hover:bg-white hover:text-[#b54a0a] transition-all duration-300"
            >
              Contact Us
            </a>
          </div>

          {/* Port Harcourt HQ */}
          <div>
            <h4 className="font-bold text-sm mb-4">Head Office (Port Harcourt)</h4>
            <address className="not-italic text-sm text-white/80 leading-relaxed">
              No. 1 Opobo Crescent, G.R.A Phase I,<br />
              Port Harcourt, Rivers State, Nigeria
            </address>
          </div>

          {/* Abuja Base & Inquiries */}
          <div>
            <h4 className="font-bold text-sm mb-4">Abuja Base & Inquiries</h4>
            <address className="not-italic text-sm text-white/80 leading-relaxed mb-3">
              Obum Plaza Suite 23, Adetokumbo Ademola Crescent, Wuse II, Abuja, FCT
            </address>
            <p className="text-sm text-white/90 font-medium">+234-084811077</p>
            <p className="text-sm text-white/90 font-medium">+234-8033015459</p>
            <p className="text-sm text-white/90 font-medium mb-2">+234-8091153308</p>
            <a href="mailto:websterinspection@yahoo.com" className="text-sm text-white/90 underline hover:text-white">
              websterinspection@yahoo.com
            </a>
          </div>

          {/* Menu */}
          <div>
            <h4 className="font-bold text-sm mb-4">Menu</h4>
            <div className="flex flex-col gap-1.5 mb-6">
              {navLinks.map((l) => (
                <Link key={l.label} href={l.href} className="text-sm text-white/80 hover:text-white transition-colors">
                  {l.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 mt-12 pt-6 text-center text-xs text-white/60">
          © 2008 – {new Date().getFullYear()} by Webster Inspection Services Limited. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

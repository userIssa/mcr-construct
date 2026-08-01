import Image from "next/image";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Webster Inspection Services Limited",
  description: "Webster Inspection Services Limited is an indigenous Private Limited oil & gas servicing company incorporated in Nigeria on August 5, 2008. Headquartered in Port Harcourt with an operational base in Abuja.",
};

const stats = [
  { value: "2008", label: "Year of Incorporation" },
  { value: "2", label: "Operational Bases (PH & Abuja)" },
  { value: "100%", label: "Regulatory Compliance" },
  { value: "7", label: "Core Corporate Values" },
];

const leadershipTeam = [
  {
    role: "Country Manager",
    department: "Executive Management",
    desc: "Provides overarching strategic direction, regulatory compliance leadership, and client partnership management across Nigeria.",
  },
  {
    role: "Corporate Service Manager",
    department: "Corporate Services / Admin",
    desc: "Oversees business operations, corporate governance, human capital development, legal compliance, and Abuja office administration.",
  },
  {
    role: "Field Service Manager",
    department: "Field Operations & Coordination",
    desc: "Leads field service mobilization, NDT inspection crews, equipment logistics, and site testing execution.",
  },
  {
    role: "HSE QA/QC Manager",
    department: "Quality Assurance & Safety Control",
    desc: "Enforces ISO quality standards, NUPRC (DPR) safety guidelines, environmental protection policies, and field QA/QC supervision.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* ── PAGE HEADER ───────────────────────────────────────── */}
      <section className="pt-[68px] bg-[#b54a0a]">
        <div className="max-w-[1400px] mx-auto px-8 md:px-16 py-20 md:py-28">
          <p className="text-white/60 text-sm uppercase tracking-widest mb-3">Who We Are</p>
          <h1 className="font-black text-white text-5xl md:text-7xl leading-none">
            About Our Company
          </h1>
          <p className="text-white/80 text-base md:text-lg mt-5 max-w-xl">
            Indigenous Private Limited Oil & Gas Servicing Company • Incorporated August 5, 2008
          </p>
        </div>
      </section>

      {/* ── ABOUT DETAILS SECTION ────────────────────────────── */}
      <section className="grid grid-cols-1 md:grid-cols-2 bg-[#f2f2f2]">
        <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[500px] overflow-hidden">
          <Image
            src="/images/about-bg.png"
            alt="Webster Inspection team on site"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
        <div className="flex flex-col justify-center px-10 md:px-16 py-16 md:py-24">
          <h2 className="font-black text-4xl md:text-5xl text-black mb-6">
            Our History & Bases
          </h2>
          <div className="space-y-4 text-[15px] text-gray-600 leading-relaxed max-w-md">
            <p>
              Webster Inspection Services Limited is an indigenous Private Limited oil and gas servicing company, incorporated in Nigeria on the <strong>5th of August 2008</strong>.
            </p>
            <p>
              We are headquartered at <strong>No.1 Opobo Crescent, G.R.A. Phase I, Port Harcourt, Rivers State</strong>, with an additional operational base at <strong>Obum Plaza Suite 23, Adetokumbo Ademola Crescent, Wuse II, Abuja</strong>.
            </p>
            <p>
              We are committed to protecting and enhancing the environment through certified, qualified, and experienced personnel delivering quality services across the oil and gas industry. Guided by our vision and a commitment to corporate governance and best practices, our team maintains exceptional levels of competence through continuous training and development.
            </p>
          </div>
        </div>
      </section>

      {/* ── STATS ─────────────────────────────────────────────── */}
      <section className="bg-black text-white py-16 px-8 md:px-16">
        <div className="max-w-[1400px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="font-black text-5xl text-[#b54a0a] mb-2">{s.value}</p>
              <p className="text-xs md:text-sm text-white/70 uppercase tracking-widest">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── VISION & MISSION ─────────────────────────────────── */}
      <section className="bg-white px-8 md:px-16 py-20">
        <div className="max-w-[1400px] mx-auto">
          <h2 className="font-black text-4xl md:text-5xl text-black mb-12">
            Vision & Mission
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="border-t-2 border-[#b54a0a] pt-6">
              <span className="font-black text-4xl text-[#b54a0a]/30">OUR VISION</span>
              <h3 className="font-bold text-xl text-black mt-2 mb-3">Upstream & Downstream Excellence</h3>
              <p className="text-[15px] text-gray-600 leading-relaxed">
                To provide high-quality service to our customers in the downstream and upstream sectors of the oil and gas industry in Nigeria and beyond — using industry best practices, while remaining highly profitable and socially responsible.
              </p>
            </div>

            <div className="border-t-2 border-[#b54a0a] pt-6">
              <span className="font-black text-4xl text-[#b54a0a]/30">OUR MISSION</span>
              <h3 className="font-bold text-xl text-black mt-2 mb-3">Technical Leadership & Integrity</h3>
              <p className="text-[15px] text-gray-600 leading-relaxed">
                To be a world-class engineering service provider through technical leadership, consistency, integrity, and capacity building through a continual improvement approach.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── LEADERSHIP STRUCTURE ──────────────────────────────── */}
      <section id="leadership" className="bg-[#f2f2f2] px-8 md:px-16 py-20">
        <div className="max-w-[1400px] mx-auto">
          <h2 className="font-black text-4xl md:text-5xl text-black mb-12">
            Leadership & Structure
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {leadershipTeam.map((member) => (
              <div key={member.role} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#b54a0a] bg-[#b54a0a]/10 px-2 py-1 rounded inline-block mb-3">
                  {member.department}
                </span>
                <h3 className="font-bold text-base text-black mb-2">{member.role}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{member.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────── */}
      <section className="bg-[#b54a0a] px-8 md:px-16 py-20 text-center">
        <h2 className="font-black text-4xl md:text-5xl text-white mb-4">
          Contact Port Harcourt HQ / Abuja Base
        </h2>
        <p className="text-sm text-white/80 mb-8 max-w-md mx-auto">
          We are ready to support your oil and gas testing, calibration, and asset integrity needs.
        </p>
        <a
          href="tel:+2348033015459"
          className="inline-block bg-black text-white font-bold text-sm px-10 py-4 rounded-full hover:bg-[#222] transition-colors"
        >
          Call Now! +234 803 301 5459
        </a>
      </section>

      <Footer />
    </div>
  );
}

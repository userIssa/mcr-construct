"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

/* ── Scroll animation hook ─────────────────────────────────── */
function useInView(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

/* ── Data ──────────────────────────────────────────────────── */
const stats = [
  { value: "2008", label: "Year of\nIncorporation" },
  { value: "2",    label: "Operational\nBases (PH & Abuja)" },
  { value: "3",    label: "Core Service\nDisciplines" },
  { value: "100%", label: "Indigenous\nNigerian Enterprise" },
];

const coreValuesList = [
  "Teamwork", "Safety", "Respect", "Integrity", "Leadership", "Trust", "Creativity"
];

const serviceTiles = [
  { key: "tank", label: "Storage Tank &\nPipeline Testing" },
  { key: "calibration", label: "Storage Tank\nCalibration" },
  { key: "ndt", label: "Non-Destructive\nTesting (NDT)" },
  { key: "hydro", label: "Hydro Test &\nNitrogen Purging" },
  { key: "valve", label: "Valve Maintenance\n& Repair" },
  { key: "metering", label: "Flow Meter &\nMetering Validation" },
  { key: "instrumentation", label: "Instrumentation\nEngineering" },
  { key: "integrity", label: "Asset Integrity &\nCorrosion Control" },
];

const ServiceIcon = ({ type }: { type: string }) => {
  const cls = "w-8 h-8 text-[#b54a0a]";
  return (
    <svg className={cls} fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437l1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008z" />
    </svg>
  );
};

export default function Home() {
  const buildingAnim   = useInView();
  const aboutAnim      = useInView();
  const servicesAnim   = useInView();
  const visionAnim     = useInView();

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="relative w-full h-screen min-h-[580px] max-h-[860px] overflow-hidden pt-[68px]">
        <Image
          src="/images/hero.png"
          alt="Oil and gas industrial facility"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* overlay */}
        <div className="absolute inset-0 bg-black/35" />

        <div className="absolute inset-0 flex flex-col justify-end px-8 md:px-16 pb-20 md:pb-28">
          <h1 className="font-black text-white text-5xl md:text-7xl lg:text-8xl leading-[1.02] max-w-4xl drop-shadow-md">
            World-Class Inspection & Engineering Services
          </h1>
          <p className="text-white/90 text-lg md:text-xl font-medium mt-4 mb-8 drop-shadow-sm max-w-2xl">
            Delivering testing, calibration, engineering, and asset integrity solutions for the oil and gas industry since 2008.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/services"
              className="inline-flex items-center bg-white text-black text-sm font-semibold px-7 py-3 rounded-full hover:bg-[#f5f5f5] transition-colors shadow"
            >
              View Services
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center bg-transparent border border-white text-white text-sm font-semibold px-7 py-3 rounded-full hover:bg-white/10 transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* ── BUILDING / COMPANY SPOTLIGHT ────────────────────── */}
      <section className="bg-[#f0ede8] py-16 md:py-24 px-8 md:px-16">
        <div
          ref={buildingAnim.ref}
          className={`max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-start transition-all duration-700 ${buildingAnim.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <div>
            <p className="text-sm text-gray-500 font-medium mb-3 tracking-wide uppercase">
              Oil & Gas Servicing
            </p>
            <h2 className="text-4xl md:text-5xl font-black leading-tight text-[#b54a0a]">
              Webster Inspection Services Limited
            </h2>
          </div>
          <div className="flex flex-col gap-5">
            <p className="text-[15px] text-gray-600 leading-relaxed">
              Webster Inspection Services Limited is an indigenous Nigerian oil and gas servicing company, incorporated on the 5th of August 2008, delivering testing, calibration, engineering, and asset integrity solutions across the upstream, midstream, and downstream sectors.
            </p>
            <p className="text-[15px] text-gray-600 leading-relaxed">
              We are committed to protecting and enhancing the environment through certified, qualified, and experienced personnel delivering quality services while adhering to industry standards and regulatory guidelines.
            </p>
            <Link
              href="/about"
              className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-black border-b-2 border-[#b54a0a] pb-0.5 hover:text-[#b54a0a] transition-colors"
            >
              Learn More →
            </Link>
          </div>
        </div>
      </section>

      {/* ── SERVICE SPOTLIGHT DUAL CARDS ─────────────────────── */}
      <section className="bg-[#f0ede8]">
        {/* Testing & Calibration */}
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 border-t border-gray-200">
          <div className="flex flex-col justify-center px-8 md:px-16 py-14 md:py-20">
            <p className="text-xs text-gray-400 uppercase tracking-widest mb-2">Our Services</p>
            <h3 className="text-2xl font-bold text-black mb-5">Testing & Calibration</h3>
            <p className="text-[15px] text-gray-600 leading-relaxed mb-4">
              We offer comprehensive storage tank and pipeline integrity testing, tank calibration, Non-Destructive Testing (NDT), hydro testing, nitrogen purging, valve maintenance & repair, flow meter calibration, and metering system validation.
            </p>
            <p className="text-[15px] text-gray-600 leading-relaxed mb-7">
              Our certified inspectors use precision instruments to guarantee safety, operational continuity, and compliance with statutory regulations.
            </p>
            <Link
              href="/services"
              className="inline-flex w-fit items-center bg-black text-white text-sm font-semibold px-7 py-3 rounded-full hover:bg-[#333] transition-colors"
            >
              Read More
            </Link>
          </div>
          <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[480px] overflow-hidden">
            <Image
              src="/images/service-commercial.png"
              alt="Testing and calibration equipment"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>

        {/* Asset Integrity Management */}
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 border-t border-gray-200">
          <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[480px] overflow-hidden order-last md:order-first">
            <Image
              src="/images/service-residential.png"
              alt="Asset integrity and corrosion management"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div className="flex flex-col justify-center px-8 md:px-16 py-14 md:py-20">
            <p className="text-xs text-gray-400 uppercase tracking-widest mb-2">Our Services</p>
            <h3 className="text-2xl font-bold text-black mb-5">Asset Integrity Management</h3>
            <p className="text-[15px] text-gray-600 leading-relaxed mb-4">
              We specialize in leak repair & corrosion control, nitrogen purging, protective coating services, flange management (torque and hot bolting), and ongoing production operations support.
            </p>
            <p className="text-[15px] text-gray-600 leading-relaxed mb-7">
              Extending asset life cycles while minimizing downtime and protecting marine and terrestrial environments.
            </p>
            <Link
              href="/services"
              className="inline-flex w-fit items-center bg-black text-white text-sm font-semibold px-7 py-3 rounded-full hover:bg-[#333] transition-colors"
            >
              Read More
            </Link>
          </div>
        </div>
      </section>

      {/* ── ABOUT / STATS BAR ────────────────────────────────── */}
      <section className="relative overflow-hidden">
        <div className="relative">
          <Image
            src="/images/about-bg.png"
            alt="Webster Inspection team on site"
            width={1400}
            height={600}
            className="w-full object-cover h-[420px] md:h-[480px]"
          />
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute top-12 left-1/2 -translate-x-1/2 text-center text-white w-full px-6">
            <p className="font-bold text-xl md:text-2xl">Webster Inspection Services Limited</p>
            <p className="text-sm text-white/80 mt-1">Indigenous Oil & Gas Servicing • Incorporated August 5, 2008</p>
          </div>
        </div>

        {/* Stats bar */}
        <div className="grid grid-cols-2 md:grid-cols-4">
          {stats.map((s) => (
            <div
              key={s.value}
              className="bg-[#f0ede8] border-r border-b border-gray-200 last:border-r-0 px-8 py-8"
            >
              <p className="font-black text-5xl text-black mb-2">{s.value}</p>
              <p className="text-sm text-gray-500 whitespace-pre-line leading-relaxed">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── ABOUT OUR COMPANY TEXT ────────────────────────────── */}
      <section
        ref={aboutAnim.ref}
        className={`bg-[#dddad4] py-16 md:py-24 px-8 md:px-16 transition-all duration-700 ${aboutAnim.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      >
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          <div>
            <p className="text-xs text-gray-500 uppercase tracking-widest mb-3">Who We Are</p>
            <h2 className="text-4xl md:text-5xl font-black text-black leading-tight">
              About Our Company
            </h2>
          </div>
          <div>
            <p className="text-[15px] text-gray-700 leading-relaxed mb-4">
              Webster Inspection Services Limited is an indigenous Private Limited oil and gas servicing company, incorporated in Nigeria on the 5th of August 2008.
            </p>
            <p className="text-[15px] text-gray-700 leading-relaxed mb-4">
              We are headquartered at No.1 Opobo Crescent, G.R.A. Phase I, Port Harcourt, Rivers State, with an additional operational base at Obum Plaza Suite 23, Adetokumbo Ademola Crescent, Wuse II, Abuja.
            </p>
            <p className="text-[15px] text-gray-700 leading-relaxed mb-4">
              We are committed to protecting and enhancing the environment through certified, qualified, and experienced personnel delivering quality services across the oil and gas industry. Guided by our vision and a commitment to corporate governance and best practices, our team maintains exceptional levels of competence through continuous training and development.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#b54a0a] hover:underline mt-2"
            >
              Learn more about us →
            </Link>
          </div>
        </div>
      </section>

      {/* ── VISION & MISSION ─────────────────────────────────── */}
      <section id="vision-values" className="bg-[#f0ede8] py-16 md:py-24 px-8 md:px-16 border-t border-gray-200">
        <div
          ref={visionAnim.ref}
          className={`max-w-[1400px] mx-auto transition-all duration-700 ${visionAnim.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-12">
            <div className="bg-white p-10 rounded-2xl shadow-sm border border-gray-200">
              <p className="text-xs text-[#b54a0a] font-bold uppercase tracking-widest mb-2">Corporate Goal</p>
              <h3 className="text-3xl font-black text-black mb-4">Our Vision</h3>
              <p className="text-[15px] text-gray-600 leading-relaxed">
                To provide high-quality service to our customers in the downstream and upstream sectors of the oil and gas industry in Nigeria and beyond — using industry best practices, while remaining highly profitable and socially responsible.
              </p>
            </div>
            <div className="bg-white p-10 rounded-2xl shadow-sm border border-gray-200">
              <p className="text-xs text-[#b54a0a] font-bold uppercase tracking-widest mb-2">Corporate Purpose</p>
              <h3 className="text-3xl font-black text-black mb-4">Our Mission</h3>
              <p className="text-[15px] text-gray-600 leading-relaxed">
                To be a world-class engineering service provider through technical leadership, consistency, integrity, and capacity building through a continual improvement approach.
              </p>
            </div>
          </div>

          {/* Core Values badges */}
          <div className="bg-white p-8 rounded-2xl border border-gray-200">
            <h4 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-6">Our Core Values</h4>
            <div className="flex flex-wrap gap-3">
              {coreValuesList.map((val) => (
                <span
                  key={val}
                  className="bg-[#f0ede8] text-black font-semibold text-sm px-6 py-2.5 rounded-full border border-gray-200"
                >
                  ✓ {val}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── OUR SERVICES GRID ────────────────────────────────── */}
      <section className="bg-[#f0ede8] py-16 md:py-24 px-8 md:px-16 border-t border-gray-200">
        <div
          ref={servicesAnim.ref}
          className={`max-w-[1400px] mx-auto transition-all duration-700 ${servicesAnim.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-12">
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-widest mb-3">Our Services</p>
              <h2 className="text-4xl md:text-5xl font-black text-[#b54a0a] leading-tight">
                Comprehensive Oil & Gas<br />Technical Solutions
              </h2>
            </div>
            <div className="flex flex-col justify-end">
              <p className="text-[15px] text-gray-600 leading-relaxed">
                Delivering customer satisfaction through periodic reviews, innovative technologies, and adherence to industry standards, statutory requirements, and regulatory guidelines across upstream, midstream, and downstream sectors.
              </p>
            </div>
          </div>

          {/* 4×2 service tiles */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-gray-200">
            {serviceTiles.map((s) => (
              <Link
                key={s.key}
                href="/services"
                className="bg-[#f0ede8] hover:bg-[#e8e4de] transition-colors p-8 flex flex-col gap-5 group"
              >
                <ServiceIcon type={s.key} />
                <p className="font-semibold text-sm text-black leading-snug whitespace-pre-line">
                  {s.label}
                </p>
              </Link>
            ))}
          </div>

          <div className="mt-8 flex justify-end">
            <Link
              href="/services"
              className="inline-flex items-center bg-black text-white text-sm font-semibold px-7 py-3 rounded-full hover:bg-[#333] transition-colors"
            >
              Read Full Service List
            </Link>
          </div>
        </div>
      </section>

      {/* ── CONTACT CTA & FORM ──────────────────────────────── */}
      <section id="contact" className="bg-[#f0ede8] py-16 md:py-24 px-8 md:px-16 border-t border-gray-200">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-xs text-gray-500 uppercase tracking-widest mb-3">Get in Touch</p>
            <h2 className="text-4xl md:text-5xl font-black text-black leading-tight mb-4">
              Webster Inspection<br />Port Harcourt & Abuja
            </h2>
            <p className="text-[15px] text-gray-600 leading-relaxed mb-6">
              Reach our technical team at Headquarters (Port Harcourt) or Operational Base (Abuja) for your testing, calibration, and engineering requirements.
            </p>
            <div className="space-y-2 text-sm text-gray-700 font-mono mb-6">
              <p>📍 <strong>HQ:</strong> No. 1 Opobo Crescent, G.R.A Phase I, Port Harcourt, Rivers State</p>
              <p>📍 <strong>Abuja:</strong> Obum Plaza Suite 23, Adetokumbo Ademola Crescent, Wuse II, Abuja</p>
              <p>📞 <strong>Phone:</strong> +234-084811077 | +234-8033015459 | +234-8091153308</p>
              <p>✉ <strong>Email:</strong> websterinspection@yahoo.com</p>
            </div>
            <div className="flex flex-wrap gap-4">
              <a
                href="tel:+2348033015459"
                className="inline-flex items-center bg-[#b54a0a] text-white text-sm font-semibold px-7 py-3 rounded-full hover:bg-[#9a3e08] transition-colors"
              >
                Call +234 803 301 5459
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center border border-black text-black text-sm font-semibold px-7 py-3 rounded-full hover:bg-black hover:text-white transition-colors"
              >
                Contact Page
              </Link>
            </div>
          </div>

          {/* Contact form preview */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
            <h3 className="font-bold text-lg mb-5">Send Us a Message</h3>
            <form
              className="space-y-4"
              onSubmit={(e) => { e.preventDefault(); alert("Thanks! Webster Inspection Services will be in touch shortly."); }}
            >
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">
                    First Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Engr. Emmanuel"
                    className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#b54a0a] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">
                    Last Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Okafor"
                    className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#b54a0a] transition-colors"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">
                  Email *
                </label>
                <input
                  type="email"
                  required
                  placeholder="name@company.com"
                  className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#b54a0a] transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">
                  Message *
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Tell us about your testing, calibration, or asset integrity requirements..."
                  className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#b54a0a] transition-colors resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-[#b54a0a] text-white font-semibold text-sm py-3 rounded-full hover:bg-[#9a3e08] transition-colors"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

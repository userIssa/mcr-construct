import Image from "next/image";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services | Webster Inspection Services Limited",
  description: "Webster Inspection Services Limited provides certified Testing & Calibration, Instrumentation Engineering, and Asset Integrity Management for oil & gas facilities in Nigeria.",
};

const services = [
  {
    key: "testing-calibration",
    title: "Testing & Calibration Services",
    desc: "We provide comprehensive storage tank and pipeline integrity testing, storage tank calibration, Non-Destructive Testing (NDT), hydro test services, nitrogen purging, valve maintenance & repair, flow meter calibration, metering system validation, and process instrument services.",
    img: "/images/service-commercial.png",
  },
  {
    key: "asset-integrity",
    title: "Asset Integrity Management",
    desc: "Proactive leak repair & corrosion control, nitrogen purging, protective coating services, flange management (controlled torque and hot bolting), and ongoing production operations support to protect marine and terrestrial environments.",
    img: "/images/service-residential.png",
  },
  {
    key: "instrumentation",
    title: "Instrumentation Engineering",
    desc: "Industrial field instrumentation design, transmitter calibration, loop tuning, emergency shutdown valve testing, PLC/SCADA signal interfacing, and safety instrumented systems check.",
    img: null,
  },
];

const testingSubItems = [
  "Storage tank and pipeline integrity testing",
  "Storage tank calibration",
  "Non-Destructive Testing (NDT)",
  "Hydro test services",
  "Nitrogen purging services",
  "Valve maintenance & repair",
  "Flow meter calibration services",
  "Comprehensive metering system validation",
  "Laboratory & process instrument services",
];

const assetSubItems = [
  "Leak repair & corrosion control",
  "Nitrogen purging",
  "Coating services (corrosion management)",
  "Flange management (torque and hot bolting)",
  "Production operations support",
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Page header */}
      <section className="pt-[68px] bg-[#b54a0a]">
        <div className="max-w-[1400px] mx-auto px-8 md:px-16 py-20 md:py-28">
          <p className="text-white/60 text-sm uppercase tracking-widest mb-3">Capabilities</p>
          <h1 className="font-black text-white text-5xl md:text-7xl leading-none">
            Our Services
          </h1>
          <p className="text-white/80 text-base md:text-lg mt-5 max-w-xl">
            World-class testing, calibration, engineering, and asset integrity solutions for the oil and gas industry.
          </p>
        </div>
      </section>

      {/* Services list */}
      <section className="bg-[#f0ede8]">
        {/* Testing & Calibration */}
        <div className="border-b border-gray-200 bg-[#f0ede8]">
          <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2">
            <div className="px-8 md:px-16 py-14 md:py-20 flex flex-col justify-center">
              <h2 className="text-2xl md:text-3xl font-black text-black mb-4">Testing & Calibration</h2>
              <p className="text-[15px] text-gray-600 leading-relaxed mb-6">
                Deliver customer satisfaction through periodic reviews, innovative technologies, and adherence to industry standards, statutory requirements, and regulatory guidelines.
              </p>
              <div className="space-y-2 mb-8">
                {testingSubItems.map((item) => (
                  <p key={item} className="text-sm font-semibold text-gray-800 flex items-center gap-2">
                    <span className="text-[#b54a0a] font-bold">✓</span> {item}
                  </p>
                ))}
              </div>
              <Link
                href="/contact"
                className="inline-flex w-fit items-center bg-black text-white text-sm font-semibold px-7 py-3 rounded-full hover:bg-[#333] transition-colors"
              >
                Get a Quote
              </Link>
            </div>
            <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[420px] overflow-hidden">
              <Image src="/images/service-commercial.png" alt="Testing & calibration" fill className="object-cover" sizes="50vw" />
            </div>
          </div>
        </div>

        {/* Asset Integrity Management */}
        <div className="border-b border-gray-200 bg-[#e8e4de]">
          <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2">
            <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[420px] overflow-hidden order-last md:order-first">
              <Image src="/images/service-residential.png" alt="Asset integrity management" fill className="object-cover" sizes="50vw" />
            </div>
            <div className="px-8 md:px-16 py-14 md:py-20 flex flex-col justify-center">
              <h2 className="text-2xl md:text-3xl font-black text-black mb-4">Asset Integrity Management</h2>
              <p className="text-[15px] text-gray-600 leading-relaxed mb-6">
                Extending facility life cycles and protecting environmental ecosystems across upstream, midstream, and downstream sectors.
              </p>
              <div className="space-y-2 mb-8">
                {assetSubItems.map((item) => (
                  <p key={item} className="text-sm font-semibold text-gray-800 flex items-center gap-2">
                    <span className="text-[#b54a0a] font-bold">✓</span> {item}
                  </p>
                ))}
              </div>
              <Link
                href="/contact"
                className="inline-flex w-fit items-center bg-black text-white text-sm font-semibold px-7 py-3 rounded-full hover:bg-[#333] transition-colors"
              >
                Get a Quote
              </Link>
            </div>
          </div>
        </div>

        {/* Engineering */}
        <div className="border-b border-gray-200 bg-[#f0ede8]">
          <div className="max-w-[1400px] mx-auto px-8 md:px-16 py-14 md:py-20">
            <h2 className="text-2xl md:text-3xl font-black text-black mb-4">Engineering — Instrumentation</h2>
            <p className="text-[15px] text-gray-600 leading-relaxed max-w-2xl mb-6">
              Design, calibration, installation, loop testing, maintenance, and verification of industrial field instrumentation, control valves, transmitters, and automated safety systems.
            </p>
            <Link
              href="/contact"
              className="inline-flex w-fit items-center bg-black text-white text-sm font-semibold px-7 py-3 rounded-full hover:bg-[#333] transition-colors"
            >
              Get a Quote
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#b54a0a] px-8 md:px-16 py-16 text-center">
        <h2 className="font-black text-white text-4xl md:text-5xl mb-4">Request Service Inquiry</h2>
        <p className="text-white/80 text-base mb-8 max-w-md mx-auto">
          Contact our technical team at Port Harcourt HQ or Abuja Operational Base.
        </p>
        <a
          href="tel:+2348033015459"
          className="inline-flex items-center bg-white text-[#b54a0a] text-sm font-bold px-8 py-3.5 rounded-full hover:bg-[#f5f5f5] transition-colors"
        >
          Call Now! +234 803 301 5459
        </a>
      </section>

      <Footer />
    </div>
  );
}

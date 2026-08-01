import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Careers | MCR Construction",
  description: "Join the team at MCR Construction. Explore open career opportunities for engineers, project managers, superintendents, and skilled tradespeople.",
};

const positions = [
  {
    title: "Senior Project Manager - Commercial",
    location: "San Francisco, CA",
    type: "Full-time",
    department: "Project Operations",
    desc: "Oversee $20M+ commercial build developments from pre-construction through turnover. Minimum 8 years experience required.",
  },
  {
    title: "Site Superintendent",
    location: "Oakland, CA",
    type: "Full-time",
    department: "Field Management",
    desc: "Manage daily field logistics, subcontractor sequencing, material deliveries, and strict site safety compliance.",
  },
  {
    title: "Civil Structural Engineer",
    location: "San Jose, CA",
    type: "Full-time",
    department: "Engineering",
    desc: "Provide structural analysis and load design for bridge structures, retaining systems, and heavy foundations.",
  },
  {
    title: "Safety & Compliance Officer",
    location: "San Francisco, CA",
    type: "Full-time",
    department: "Environmental Health & Safety",
    desc: "Implement OSHA regulations, perform routine site audits, and run safety orientation programs across project sites.",
  },
];

export default function CareersPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Header */}
      <section className="pt-[68px] bg-[#b54a0a]">
        <div className="max-w-[1400px] mx-auto px-8 md:px-16 py-20 md:py-28">
          <p className="text-white/60 text-sm uppercase tracking-widest mb-3">Work With Us</p>
          <h1 className="font-black text-white text-5xl md:text-7xl leading-none">
            Careers at MCR
          </h1>
          <p className="text-white/80 text-base md:text-lg mt-5 max-w-xl">
            Build your future with a team that values safety, integrity, and operational excellence.
          </p>
        </div>
      </section>

      {/* Openings */}
      <section className="bg-[#f0ede8] py-16 md:py-24 px-8 md:px-16">
        <div className="max-w-[1400px] mx-auto">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-black text-black">Current Job Openings</h2>
            <p className="text-sm text-gray-600 mt-2">Explore available roles and apply to join our growing team.</p>
          </div>

          <div className="space-y-6">
            {positions.map((p) => (
              <div
                key={p.title}
                className="bg-white p-8 rounded-xl border border-gray-200 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-[#b54a0a] transition-colors"
              >
                <div className="max-w-2xl">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <span className="bg-[#f0ede8] text-[#b54a0a] font-semibold text-xs px-3 py-1 rounded-full">
                      {p.department}
                    </span>
                    <span className="text-xs text-gray-500 font-medium">{p.type}</span>
                    <span className="text-xs text-gray-500 font-medium">📍 {p.location}</span>
                  </div>
                  <h3 className="text-xl font-bold text-black mb-2">{p.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{p.desc}</p>
                </div>

                <a
                  href="/contact"
                  className="inline-flex w-fit items-center bg-[#b54a0a] text-white text-sm font-semibold px-6 py-2.5 rounded-full hover:bg-[#9a3e08] transition-colors shrink-0"
                >
                  Apply Now
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

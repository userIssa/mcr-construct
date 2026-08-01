import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | Webster Inspection Services Limited",
  description: "Contact Webster Inspection Services Limited at Port Harcourt Headquarters (No. 1 Opobo Crescent) or Abuja Operational Base (Suite 23 Obum Plaza). Phone: +234-8033015459.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Header */}
      <section className="pt-[68px] bg-[#b54a0a]">
        <div className="max-w-[1400px] mx-auto px-8 md:px-16 py-20 md:py-28">
          <p className="text-white/60 text-sm uppercase tracking-widest mb-3">Get in Touch</p>
          <h1 className="font-black text-white text-5xl md:text-7xl leading-none">
            Contact Us
          </h1>
          <p className="text-white/80 text-base md:text-lg mt-5 max-w-xl">
            Reach Webster Inspection Services Limited at Port Harcourt Headquarters or Abuja Operational Base.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="bg-[#f0ede8] py-16 md:py-24 px-8 md:px-16">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Details */}
          <div>
            <h2 className="text-3xl font-black text-black mb-6">Offices & Direct Lines</h2>

            <div className="space-y-8 text-gray-700">
              <div className="bg-white p-6 rounded-xl border border-gray-200">
                <h3 className="font-bold text-lg text-black mb-2">📍 Headquarters (Port Harcourt)</h3>
                <p className="text-sm leading-relaxed">
                  No. 1 Opobo Crescent, G.R.A Phase I,<br />
                  Port Harcourt, Rivers State, Nigeria
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl border border-gray-200">
                <h3 className="font-bold text-lg text-black mb-2">📍 Operational Base (Abuja)</h3>
                <p className="text-sm leading-relaxed">
                  Obum Plaza Suite 23, Adetokumbo Ademola Crescent,<br />
                  Wuse II, Abuja, FCT, Nigeria
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl border border-gray-200">
                <h3 className="font-bold text-lg text-black mb-2">📞 Direct Contact Lines & Email</h3>
                <p className="text-sm text-black font-semibold">+234-084811077</p>
                <p className="text-sm text-black font-semibold">+234-8033015459</p>
                <p className="text-sm text-black font-semibold mb-2">+234-8091153308</p>
                <p className="text-sm text-[#b54a0a] underline font-medium">websterinspection@yahoo.com</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white p-8 md:p-10 rounded-2xl shadow-sm border border-gray-200">
            <h2 className="text-2xl font-bold text-black mb-6">Send Us a Message</h2>
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                  Target Base
                </label>
                <select className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#b54a0a] transition-colors bg-white">
                  <option>Port Harcourt HQ (Rivers State)</option>
                  <option>Abuja Base (FCT)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">
                  Message *
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Describe your testing, calibration, NDT, or asset integrity requirements..."
                  className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#b54a0a] transition-colors resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-[#b54a0a] text-white font-semibold text-sm py-3.5 rounded-full hover:bg-[#9a3e08] transition-colors"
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

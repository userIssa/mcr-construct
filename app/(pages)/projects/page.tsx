import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects | MCR Construction",
  description: "Explore MCR Construction's portfolio of completed landmark projects across commercial, infrastructure, civil engineering, and residential sectors.",
};

const projectCategories = ["All", "Infrastructure", "Civil Engineering", "Commercial", "Residential"];

const projectList = [
  {
    id: 1,
    title: "Highway 101 Interchange",
    category: "Infrastructure",
    location: "San Francisco, CA",
    year: "2024",
    src: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80",
    desc: "Multi-level elevated highway interchange featuring seismic retrofit and high-capacity traffic flow engineering.",
  },
  {
    id: 2,
    title: "Bay Span Concrete Bridge",
    category: "Civil Engineering",
    location: "Oakland, CA",
    year: "2023",
    src: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80",
    desc: "Heavy civil engineering project erecting yellow gantry cranes and pre-cast concrete pillars across tidal waterways.",
  },
  {
    id: 3,
    title: "Metropolitan Financial Tower",
    category: "Commercial",
    location: "San Jose, CA",
    year: "2023",
    src: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80",
    desc: "32-story modern commercial tower built with glass facade cladding and energy-efficient building automation.",
  },
  {
    id: 4,
    title: "Central Rail Terminal",
    category: "Infrastructure",
    location: "Sacramento, CA",
    year: "2022",
    src: "https://images.unsplash.com/photo-1605152276897-4f618f831968?w=800&q=80",
    desc: "High-speed rail passenger platform construction including covered passenger terminals and electrified trackway.",
  },
  {
    id: 5,
    title: "Silicon Valley Innovation Campus",
    category: "Commercial",
    location: "Santa Clara, CA",
    year: "2024",
    src: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80",
    desc: "Multi-building tech campus with state-of-the-art laboratory spaces and sustainable green roofs.",
  },
  {
    id: 6,
    title: "Pacific Heights Luxury Estates",
    category: "Residential",
    location: "San Francisco, CA",
    year: "2024",
    src: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
    desc: "High-end custom residential construction featuring timber framing and panoramic ocean views.",
  },
];

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Header */}
      <section className="pt-[68px] bg-[#b54a0a]">
        <div className="max-w-[1400px] mx-auto px-8 md:px-16 py-20 md:py-28">
          <p className="text-white/60 text-sm uppercase tracking-widest mb-3">Portfolio</p>
          <h1 className="font-black text-white text-5xl md:text-7xl leading-none">
            Our Projects
          </h1>
          <p className="text-white/80 text-base md:text-lg mt-5 max-w-xl">
            A showcase of precision, engineering excellence, and reliability built since 1968.
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="bg-[#f0ede8] py-16 md:py-24 px-8 md:px-16">
        <div className="max-w-[1400px] mx-auto">
          {/* Category Pills */}
          <div className="flex flex-wrap gap-2 mb-12">
            {projectCategories.map((cat, i) => (
              <button
                key={cat}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-colors ${
                  i === 0
                    ? "bg-[#b54a0a] text-white"
                    : "bg-white text-gray-700 hover:bg-gray-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projectList.map((p) => (
              <div
                key={p.id}
                className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group flex flex-col"
              >
                <div className="relative h-64 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.src}
                    alt={p.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-4 right-4 bg-black/70 text-white text-xs font-semibold px-3 py-1 rounded-full backdrop-blur-sm">
                    {p.year}
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-semibold text-[#b54a0a] uppercase tracking-wider">
                      {p.category}
                    </span>
                    <h3 className="text-xl font-bold text-black mt-1 mb-2">{p.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{p.desc}</p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500 font-medium">
                    <span>📍 {p.location}</span>
                    <span className="text-[#b54a0a] group-hover:underline">View details →</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

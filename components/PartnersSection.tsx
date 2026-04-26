"use client";

const partners = [
    {
        name: "IIT Guwahati",
        short: "IITG",
        color: "bg-blue-600",
        description: "Premier engineering institution",
        programs: "12 Programs",
    },
    {
        name: "IIT Roorkee",
        short: "IITR",
        color: "bg-indigo-600",
        description: "Asia's oldest technical institute",
        programs: "8 Programs",
    },
    {
        name: "IIM Visakhapatnam",
        short: "IIMV",
        color: "bg-green-600",
        description: "Top-tier management institute",
        programs: "6 Programs",
    },
    {
        name: "SP Jain",
        short: "SPJ",
        color: "bg-orange-500",
        description: "Global business school",
        programs: "5 Programs",
    },
    {
        name: "XLRI Jamshedpur",
        short: "XLRI",
        color: "bg-red-600",
        description: "India's top HR & management school",
        programs: "4 Programs",
    },
    {
        name: "IIT Bombay",
        short: "IITB",
        color: "bg-purple-600",
        description: "World-class research university",
        programs: "9 Programs",
    },
];

const credentials = [
    {
        icon: <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>,
        title: "Real University Partnerships",
        description: "No self-certification. Every program carries the credential of a top-tier institution with real accreditation.",
    },
    {
        icon: <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>,
        title: "Co-Designed Curriculum",
        description: "Programs built jointly with faculty and industry leaders — ensuring academic rigor meets real-world demands.",
    },
    {
        icon: <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
        title: "Globally Recognized",
        description: "Certifications that are recognized by employers worldwide, boosting your team's credibility and confidence.",
    },
];

export default function PartnersSection() {
    return (
        <section id="partners" className="py-32 bg-warm">
            <div className="max-w-7xl mx-auto px-6">
                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <span className="inline-block bg-white border border-gray-200 text-green-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-6 shadow-sm">
                        Academic Partners
                    </span>
                    <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-5 font-outfit text-balance">
                        Backed by{" "}
                        <span className="text-green-600 relative">
                            India&apos;s finest
                            <svg className="absolute -bottom-1 left-0 w-full h-2 text-green-300 opacity-60" viewBox="0 0 100 20" preserveAspectRatio="none"><path d="M0,10 Q50,20 100,10" stroke="currentColor" strokeWidth="6" fill="none" /></svg>
                        </span>{" "}
                        institutions
                    </h2>
                    <p className="text-gray-500 text-lg md:text-xl font-medium text-balance">
                        Our programs are co-designed and certified by India&apos;s most
                        prestigious academic institutions and global technology leaders.
                        No fluff. No self-certification.
                    </p>
                </div>

                {/* Partner Logo Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-24">
                    {partners.map((partner, i) => (
                        <div
                            key={i}
                            className="group flex flex-col items-center text-center p-6 bg-white rounded-3xl border border-gray-100 hover:border-gray-200 shadow-sm hover:shadow-xl hover:shadow-gray-200/50 hover:-translate-y-1 transition-all duration-300 cursor-default"
                        >
                            <div
                                className={`w-16 h-16 ${partner.color} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-300 shadow-sm`}
                            >
                                <span className="text-white font-black text-lg font-outfit">
                                    {partner.short}
                                </span>
                            </div>

                            <h4 className="text-gray-900 font-bold text-sm mb-2 font-outfit">
                                {partner.name}
                            </h4>
                            <p className="text-gray-500 text-xs mb-4 leading-relaxed font-medium">
                                {partner.description}
                            </p>
                            <span className="mt-auto bg-gray-50 border border-gray-100 text-gray-600 text-[11px] font-semibold px-3 py-1 rounded-full">
                                {partner.programs}
                            </span>
                        </div>
                    ))}
                </div>

                {/* Divider */}
                <div className="flex items-center gap-6 mb-20 max-w-4xl mx-auto">
                    <div className="flex-1 h-px bg-gradient-to-r from-transparent to-gray-300" />
                    <span className="text-gray-400 text-sm font-semibold tracking-wide uppercase">
                        Why our credentials matter
                    </span>
                    <div className="flex-1 h-px bg-gradient-to-l from-transparent to-gray-300" />
                </div>

                {/* Credentials Row */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-8 mb-24 max-w-6xl mx-auto">
                    {credentials.map((item, i) => (
                        <div key={i} className="flex flex-col items-center text-center md:items-start md:text-left gap-4 group">
                            <div className="text-green-600 bg-green-100 p-4 rounded-2xl group-hover:-translate-y-1 transition-transform">
                                {item.icon}
                            </div>
                            <div>
                                <h4 className="text-gray-900 text-xl font-bold mb-3 font-outfit">{item.title}</h4>
                                <p className="text-gray-500 text-base leading-relaxed font-medium">
                                    {item.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Trust banner */}
                <div className="bg-white border border-gray-100 rounded-[2.5rem] p-10 lg:p-12 shadow-xl shadow-gray-100/50 flex flex-col lg:flex-row items-center gap-10">
                    {/* Left: big stat */}
                    <div className="text-center lg:text-left lg:border-r border-gray-100 lg:pr-12 flex-shrink-0">
                        <div className="text-6xl font-black text-gray-900 mb-2 font-outfit">500+</div>
                        <div className="text-gray-500 font-semibold uppercase tracking-wide text-sm">Enterprises trust us</div>
                    </div>

                    {/* Middle: stats row */}
                    <div className="flex flex-wrap justify-center lg:justify-start gap-8 lg:gap-12 flex-1">
                        {[
                            { value: "6+", label: "University Partners" },
                            { value: "50+", label: "Programs Available" },
                            { value: "96%", label: "Certification Rate" },
                            { value: "24hrs", label: "Consultant Response" },
                        ].map((stat, i) => (
                            <div key={i} className="text-center">
                                <div className="text-3xl font-bold text-blue-600 mb-1 font-outfit">
                                    {stat.value}
                                </div>
                                <div className="text-gray-500 text-sm font-medium">{stat.label}</div>
                            </div>
                        ))}
                    </div>

                    {/* Right: CTA */}
                    <a
                        href="#contact"
                        className="flex-shrink-0 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-4 rounded-xl transition-all active:scale-95 shadow-md shadow-blue-600/20 group"
                    >
                        View All Programs <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                    </a>
                </div>

            </div>
        </section>
    );
}
"use client";

const features = [
    {
        icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l9-5-9-5-9 5 9 5z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" /></svg>,
        title: "University-Backed Programs",
        description: "Access a library of programs co-created with IITs, IIMs, and global universities. Every course is rigorously structured for real-world applicability.",
        color: "bg-blue-50 border-blue-100",
        iconBg: "bg-blue-100 text-blue-600",
        span: "col-span-1 md:col-span-2 lg:col-span-2"
    },
    {
        icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>,
        title: "Real-Time Analytics",
        description: "Track completion rates, engagement scores, and ROI through a live dashboard.",
        color: "bg-white border-gray-100",
        iconBg: "bg-gray-50 text-gray-700",
        span: "col-span-1"
    },
    {
        icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>,
        title: "1:1 Live Mentorship",
        description: "Industry experts guide your team. Over 500 mentors across AI/ML and Leadership.",
        color: "bg-white border-gray-100",
        iconBg: "bg-gray-50 text-gray-700",
        span: "col-span-1"
    },
    {
        icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>,
        title: "Cohort-Based Learning",
        description: "Structured cohorts foster collaboration, accountability, and peer learning — driving completion rates above 94%.",
        color: "bg-white border-gray-100",
        iconBg: "bg-gray-50 text-gray-700",
        span: "col-span-1 md:col-span-2 lg:col-span-1"
    },
    {
        icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>,
        title: "Custom Curriculum",
        description: "Tailor programs entirely to your organization's skill gaps, tech stack, industry context, and strategic goals.",
        color: "bg-yellow-50/50 border-yellow-100",
        iconBg: "bg-yellow-100 text-yellow-700",
        span: "col-span-1 md:col-span-2 lg:col-span-2"
    },
    {
        icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" /></svg>,
        title: "Recognized Certifications",
        description: "Earn certifications from top-tier institutions that boost employee retention.",
        color: "bg-white border-gray-100",
        iconBg: "bg-gray-50 text-gray-700",
        span: "col-span-1"
    },
];

export default function FeaturesSection() {
    return (
        <section id="features" className="py-24 bg-warm relative">
            <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none"></div>
            
            <div className="max-w-7xl mx-auto px-6 relative z-10">
                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <span className="inline-block bg-white border border-gray-200 text-gray-600 shadow-sm text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
                        Platform Features
                    </span>
                    <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-5 font-outfit text-balance">
                        Everything your L&D team needs,{" "}
                        <span className="text-blue-600 relative whitespace-nowrap">
                            in one place
                            <svg className="absolute -bottom-2 left-0 w-full h-3 text-orange-400 opacity-60" viewBox="0 0 100 20" preserveAspectRatio="none"><path d="M0,10 Q50,20 100,10" stroke="currentColor" strokeWidth="4" fill="none" /></svg>
                        </span>
                    </h2>
                    <p className="text-gray-500 text-lg md:text-xl font-medium max-w-2xl mx-auto text-balance">
                        From curriculum design to analytics — Accredian Enterprise is the
                        operating system for ambitious learning organizations.
                    </p>
                </div>

                {/* Features Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                    {features.map((feature, i) => (
                        <div
                            key={i}
                            className={`group border rounded-3xl p-6 md:p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-gray-200/50 cursor-default ${feature.color} ${feature.span}`}
                        >
                            {/* Icon */}
                            <div
                                className={`w-14 h-14 ${feature.iconBg} rounded-2xl flex items-center justify-center mb-6 shadow-sm transition-transform group-hover:scale-110 group-hover:-rotate-3`}
                            >
                                {feature.icon}
                            </div>

                            {/* Title */}
                            <h3 className="text-gray-900 font-bold text-xl mb-3 font-outfit">
                                {feature.title}
                            </h3>

                            {/* Description */}
                            <p className="text-gray-500 text-base leading-relaxed font-medium">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Bottom CTA */}
                <div className="mt-16 text-center">
                    <a
                        href="#contact"
                        className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-4 rounded-xl transition-all active:scale-95 shadow-sm hover:shadow-md group"
                    >
                        See All Features
                        <span className="transition-transform group-hover:translate-x-1">→</span>
                    </a>
                </div>

            </div>
        </section>
    );
}
"use client";

import { useState } from "react";

const testimonials = [
    {
        quote: "Accredian Enterprise transformed how we think about talent development. Within 6 months, our data engineering team's velocity improved by 40%. The ROI is undeniable.",
        name: "Rajesh Kumar",
        role: "VP of Engineering",
        company: "TechCorp India",
        initial: "R",
        color: "from-blue-500 to-blue-700",
        rating: 5,
        metric: "40% productivity boost",
        metricColor: "text-blue-700 bg-blue-50 border-blue-100",
    },
    {
        quote: "The combination of IIT-quality curriculum and live mentorship is unlike anything else in the market. Our engineers are now capable of leading ML projects independently.",
        name: "Priya Sharma",
        role: "Head of L&D",
        company: "Infosys Digital",
        initial: "P",
        color: "from-purple-500 to-purple-700",
        rating: 5,
        metric: "ML-ready teams",
        metricColor: "text-purple-700 bg-purple-50 border-purple-100",
    },
    {
        quote: "We onboarded 300 managers across three geographies simultaneously. The enterprise dashboard made tracking trivially easy. Completion rates hit 96% — unprecedented for us.",
        name: "Amit Verma",
        role: "Chief People Officer",
        company: "GlobalTech Solutions",
        initial: "A",
        color: "from-green-500 to-green-700",
        rating: 5,
        metric: "96% completion rate",
        metricColor: "text-green-700 bg-green-50 border-green-100",
    },
];

function StarRating({ count }: { count: number }) {
    return (
        <div className="flex gap-1.5">
            {Array.from({ length: count }).map((_, i) => (
                <svg
                    key={i}
                    className="w-5 h-5 text-yellow-400 fill-yellow-400 drop-shadow-sm"
                    viewBox="0 0 20 20"
                >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
            ))}
        </div>
    );
}

export default function TestimonialsSection() {
    const [active, setActive] = useState(0);

    return (
        <section id="testimonials" className="py-32 bg-white relative">
            <div className="max-w-7xl mx-auto px-6">
                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <span className="inline-block bg-yellow-50 border border-yellow-100 text-yellow-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-6 shadow-sm">
                        Client Success Stories
                    </span>
                    <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-5 font-outfit text-balance">
                        Trusted by{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-orange-400">500+ enterprises</span>
                    </h2>
                    <p className="text-gray-500 text-lg md:text-xl font-medium text-balance">
                        Don&apos;t take our word for it. Here&apos;s what L&D leaders say after
                        partnering with Accredian Enterprise.
                    </p>
                </div>

                {/* Featured testimonial (active) */}
                <div className="bg-white rounded-[2.5rem] shadow-xl shadow-gray-200/50 border border-gray-100 p-10 md:p-14 mb-10 transition-all duration-500 relative overflow-hidden">
                    {/* Decorative abstract shape */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-yellow-50 to-transparent rounded-full blur-3xl opacity-60 -mr-20 -mt-20 pointer-events-none"></div>
                    
                    <div className="flex flex-col md:flex-row gap-12 items-start relative z-10">
                        {/* Left: quote */}
                        <div className="flex-1">
                            {/* Floating Quote icon SVG */}
                            <svg className="w-16 h-16 text-yellow-200 mb-6" fill="currentColor" viewBox="0 0 32 32">
                                <path d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.896 3.456-8.352 9.12-8.352 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z" />
                            </svg>
                            <p className="text-2xl md:text-3xl text-gray-800 font-medium leading-relaxed mb-8 font-outfit">
                                &quot;{testimonials[active].quote}&quot;
                            </p>
                            <StarRating count={testimonials[active].rating} />
                        </div>

                        {/* Right: person info */}
                        <div className="flex-shrink-0 flex flex-col items-center md:items-end gap-5 md:w-64 pt-4">
                            {/* Circular Gradient Avatar */}
                            <div className={`w-24 h-24 bg-gradient-to-br ${testimonials[active].color} rounded-full flex items-center justify-center text-white text-4xl font-black shadow-lg shadow-gray-200 ring-4 ring-white`}>
                                {testimonials[active].initial}
                            </div>

                            <div className="text-center md:text-right">
                                <div className="font-bold text-gray-900 text-xl font-outfit mb-1">
                                    {testimonials[active].name}
                                </div>
                                <div className="text-gray-500 font-medium mb-0.5">
                                    {testimonials[active].role}
                                </div>
                                <div className="text-gray-400 text-sm">
                                    {testimonials[active].company}
                                </div>
                            </div>

                            {/* Metric badge */}
                            <span className={`inline-flex items-center gap-1.5 text-sm font-semibold px-4 py-2 rounded-full border ${testimonials[active].metricColor} shadow-sm mt-2`}>
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
                                {testimonials[active].metric}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Selector cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
                    {testimonials.map((t, i) => (
                        <button
                            key={i}
                            onClick={() => setActive(i)}
                            className={`text-left p-6 rounded-[1.5rem] border transition-all duration-300 ${active === i
                                ? "border-blue-200 bg-blue-50 shadow-md ring-1 ring-blue-100 -translate-y-1"
                                : "border-gray-100 bg-white hover:border-gray-200 hover:shadow-sm hover:-translate-y-0.5"
                                }`}
                        >
                            <div className="flex items-center gap-4 mb-4">
                                <div className={`w-12 h-12 bg-gradient-to-br ${t.color} rounded-full flex items-center justify-center text-white font-bold text-lg shadow-sm`}>
                                    {t.initial}
                                </div>
                                <div>
                                    <div className="font-bold text-gray-900 font-outfit">
                                        {t.name}
                                    </div>
                                    <div className="text-gray-500 text-xs font-medium">{t.company}</div>
                                </div>
                            </div>
                            <p className="text-gray-600 text-sm leading-relaxed line-clamp-2 font-medium">{t.quote}</p>
                        </button>
                    ))}
                </div>

                {/* Bottom trust strip */}
                <div className="flex flex-wrap justify-center gap-10 py-10 border-t border-gray-100">
                    {[
                        { 
                            icon: <svg className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>, 
                            label: "4.9/5 average rating" 
                        },
                        { 
                            icon: <svg className="w-5 h-5 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>, 
                            label: "500+ enterprise clients" 
                        },
                        { 
                            icon: <svg className="w-5 h-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" /></svg>, 
                            label: "Teams across 20+ countries" 
                        },
                        { 
                            icon: <svg className="w-5 h-5 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>, 
                            label: "92% renewal rate" 
                        },
                    ].map((item, i) => (
                        <div key={i} className="flex items-center gap-2.5 text-gray-600 font-medium text-sm">
                            <span className="bg-gray-50 p-2 rounded-lg border border-gray-100">{item.icon}</span>
                            <span>{item.label}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
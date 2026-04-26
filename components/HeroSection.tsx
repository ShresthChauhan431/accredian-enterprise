"use client";

const stats = [
    { value: "500+", label: "Enterprises Trained" },
    { value: "94%", label: "Completion Rate" },
    { value: "500+", label: "Expert Mentors" },
    { value: "40%", label: "Avg Productivity Boost" },
];

export default function HeroSection() {
    return (
        <section className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-blue-800 bg-grain">
            {/* Background decoration */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-500 opacity-20 rounded-full blur-3xl animate-pulse-slow" />
                <div className="absolute bottom-0 -left-40 w-96 h-96 bg-indigo-500 opacity-20 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: "2s" }} />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600 opacity-10 rounded-full blur-3xl" />
                
                {/* Grid pattern */}
                <div
                    className="absolute inset-0 opacity-10"
                    style={{
                        backgroundImage:
                            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
                        backgroundSize: "60px 60px",
                    }}
                />
            </div>

            <div className="relative max-w-7xl mx-auto px-6 pt-40 pb-20 w-full">
                <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
                    
                    {/* Left Content */}
                    <div className="lg:col-span-7 text-center lg:text-left z-10">
                        {/* Badge */}
                        <div className="animate-fade-in-up opacity-0" style={{ animationFillMode: "forwards" }}>
                            <div className="inline-flex items-center gap-2 bg-blue-800/40 border border-blue-500/30 text-blue-100 text-sm font-medium px-4 py-2 rounded-full mb-8 backdrop-blur-md shadow-sm">
                                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                                India&apos;s Most Trusted Enterprise Learning
                            </div>
                        </div>

                        {/* Headline */}
                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-[1.1] mb-6 font-outfit text-balance animate-fade-in-up opacity-0" style={{ animationDelay: "100ms", animationFillMode: "forwards" }}>
                            Upskill Your{" "}
                            <span className="relative inline-block">
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-yellow-300">
                                    Workforce
                                </span>
                                <svg
                                    className="absolute -bottom-2 left-0 w-full"
                                    viewBox="0 0 300 12"
                                    fill="none"
                                >
                                    <path
                                        d="M2 10 Q75 2 150 8 Q225 14 298 6"
                                        stroke="#f97316"
                                        strokeWidth="4"
                                        strokeLinecap="round"
                                        fill="none"
                                    />
                                </svg>
                            </span>{" "}
                            at Scale
                        </h1>

                        {/* Subtext */}
                        <p className="text-lg md:text-xl text-blue-100/90 max-w-2xl mx-auto lg:mx-0 mb-10 leading-relaxed text-balance animate-fade-in-up opacity-0" style={{ animationDelay: "200ms", animationFillMode: "forwards" }}>
                            Partner with <strong className="text-white font-semibold">IITs, IIMs,</strong> and global universities
                            to upskill your teams with curated programs, live mentorship, and
                            real-time analytics that deliver measurable ROI.
                        </p>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-16 animate-fade-in-up opacity-0" style={{ animationDelay: "300ms", animationFillMode: "forwards" }}>
                            <a
                                href="#contact"
                                className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-4 rounded-xl text-lg transition-all active:scale-95 shadow-lg shadow-orange-500/20 hover:shadow-orange-500/40"
                            >
                                Get a Free Demo
                            </a>

                            <a
                                href="#features"
                                className="bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium px-8 py-4 rounded-xl text-lg transition-all backdrop-blur-md active:scale-95"
                            >
                                Explore Features →
                            </a>
                        </div>
                    </div>

                    {/* Right Visual / CSS Mockup */}
                    <div className="lg:col-span-5 hidden lg:block relative z-10 animate-fade-in opacity-0" style={{ animationDelay: "500ms", animationFillMode: "forwards" }}>
                        <div className="relative w-full max-w-md mx-auto aspect-[4/5]">
                            {/* Main floating glass panel */}
                            <div className="absolute inset-0 bg-white/10 border border-white/20 rounded-3xl backdrop-blur-md p-6 shadow-2xl animate-float">
                                <div className="flex items-center justify-between mb-8">
                                    <div className="w-32 h-6 bg-white/20 rounded-md"></div>
                                    <div className="w-10 h-10 bg-blue-500/30 rounded-full"></div>
                                </div>
                                <div className="space-y-4">
                                    {[1, 2, 3].map((i) => (
                                        <div key={i} className="w-full h-16 bg-white/5 rounded-xl border border-white/10 flex items-center px-4 gap-4">
                                            <div className="w-10 h-10 rounded-lg bg-orange-400/20"></div>
                                            <div className="flex-1 space-y-2">
                                                <div className="w-3/4 h-3 bg-white/20 rounded"></div>
                                                <div className="w-1/2 h-2 bg-white/10 rounded"></div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            
                            {/* Overlapping stat card 1 */}
                            <div className="absolute -left-12 top-1/4 bg-white border border-gray-100 rounded-2xl p-5 shadow-xl animate-float-delayed w-48 hidden xl:block">
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                                        <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                                    </div>
                                    <div className="text-xs font-semibold text-gray-500">Completion</div>
                                </div>
                                <div className="text-2xl font-bold font-outfit text-gray-900">94.8%</div>
                                <div className="text-xs text-green-600 mt-1 font-medium">+2.4% this month</div>
                            </div>

                            {/* Overlapping stat card 2 */}
                            <div className="absolute -right-8 bottom-1/4 bg-blue-900 border border-blue-700/50 rounded-2xl p-5 shadow-xl animate-float w-52 hidden xl:block" style={{ animationDelay: "1s" }}>
                                <div className="text-xs font-medium text-blue-300 mb-2">Active Learners</div>
                                <div className="flex items-end gap-2">
                                    <div className="text-3xl font-bold font-outfit text-white">12.5k</div>
                                    <div className="text-sm text-blue-200 mb-1">users</div>
                                </div>
                                {/* Mini chart */}
                                <div className="flex items-end gap-1.5 mt-4 h-8">
                                    {[30, 50, 40, 70, 60, 90].map((h, i) => (
                                        <div key={i} className="w-full bg-blue-500 rounded-t-sm" style={{ height: `${h}%` }}></div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                </div>

                {/* Stats Strip - moved below */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mt-20 animate-fade-in-up opacity-0" style={{ animationDelay: "400ms", animationFillMode: "forwards" }}>
                    {stats.map((stat, i) => (
                        <div
                            key={i}
                            className="bg-white/5 border border-white/10 rounded-2xl p-5 md:p-6 backdrop-blur-sm transition-transform hover:-translate-y-1"
                        >
                            <div className="text-3xl md:text-4xl font-extrabold text-white mb-2 font-outfit">
                                {stat.value}
                            </div>
                            <div className="text-blue-200 text-sm font-medium">{stat.label}</div>
                        </div>
                    ))}
                </div>

            </div>

            {/* Bottom wave */}
            <div className="absolute bottom-0 left-0 right-0 z-0">
                <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
                    <path d="M0 80 L0 40 Q360 0 720 40 Q1080 80 1440 40 L1440 80 Z" fill="white" />
                </svg>
            </div>
        </section>
    );
}
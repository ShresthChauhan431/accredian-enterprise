"use client";

const steps = [
    {
        number: "01",
        title: "Consult & Plan",
        description: "Our enterprise L&D consultants map your skill gaps, business goals, and team structure. Together we co-create a custom learning journey with the right academic partners.",
        icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" /></svg>,
        details: ["Skill gap assessment", "Goal alignment workshop", "Academic partner selection", "Custom curriculum design"],
    },
    {
        number: "02",
        title: "Onboard & Launch",
        description: "We handle everything — platform access, orientation sessions, mentor assignments, and cohort formation. Your team hits the ground running from Day 1.",
        icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>,
        details: ["Platform onboarding", "Mentor assignment", "Cohort formation", "Orientation sessions"],
    },
    {
        number: "03",
        title: "Track & Measure ROI",
        description: "Real-time analytics and monthly reviews keep progress measurable. Track completion rates, engagement scores, and business impact — all in your dashboard.",
        icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" /></svg>,
        details: ["Live analytics dashboard", "Monthly ROI reviews", "Completion tracking", "Impact reporting"],
    },
];

export default function HowItWorks() {
    return (
        <section id="how-it-works" className="py-24 bg-white relative overflow-hidden">
            <div className="absolute inset-0 bg-dots opacity-40 pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-24">
                    <span className="inline-block bg-orange-50 border border-orange-100 text-orange-600 text-sm font-semibold px-4 py-1.5 rounded-full mb-6 shadow-sm">
                        Implementation Journey
                    </span>
                    <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-5 font-outfit text-balance">
                        Up and running in{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-400">3 simple steps</span>
                    </h2>
                    <p className="text-gray-500 text-lg md:text-xl font-medium text-balance">
                        We handle the complexity so your teams can focus on learning.
                        From first call to measurable ROI in weeks, not months.
                    </p>
                </div>

                {/* Steps */}
                <div className="relative">
                    {/* Connector line (desktop only) */}
                    <div className="hidden lg:block absolute top-[120px] left-1/6 right-1/6 h-0.5 bg-gradient-to-r from-transparent via-gray-200 to-transparent" />

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8">
                        {steps.map((step, i) => (
                            <div key={i} className="relative flex flex-col group">
                                {/* Card */}
                                <div className="bg-white rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-gray-200/50 hover:-translate-y-2 transition-all duration-500 p-8 pt-10 h-full relative overflow-hidden">
                                    
                                    {/* Large typographic watermark */}
                                    <div className="absolute -top-4 -right-2 text-[120px] font-black text-gray-50 opacity-50 font-outfit leading-none select-none group-hover:scale-110 group-hover:text-blue-50 transition-all duration-500">
                                        {step.number}
                                    </div>

                                    {/* Icon */}
                                    <div className="relative z-10 w-12 h-12 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center mb-8 shadow-sm">
                                        {step.icon}
                                    </div>

                                    <h3 className="relative z-10 text-2xl font-bold text-gray-900 mb-4 font-outfit">
                                        {step.title}
                                    </h3>
                                    
                                    <p className="relative z-10 text-gray-500 text-base font-medium leading-relaxed mb-8">
                                        {step.description}
                                    </p>

                                    {/* Detail checklist */}
                                    <ul className="relative z-10 space-y-3 mt-auto">
                                        {step.details.map((detail, j) => (
                                            <li key={j} className="flex items-start gap-3 text-gray-700 text-sm font-medium">
                                                <div className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full bg-green-100 flex items-center justify-center">
                                                    <svg className="w-3.5 h-3.5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7"></path></svg>
                                                </div>
                                                <span>{detail}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
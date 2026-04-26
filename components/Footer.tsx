const footerLinks = {
    Platform: [
        { label: "Features", href: "#features" },
        { label: "How It Works", href: "#how-it-works" },
        { label: "Partners", href: "#partners" },
        { label: "Testimonials", href: "#testimonials" },
    ],
    Company: [
        { label: "About Accredian", href: "https://accredian.com" },
        { label: "Careers", href: "#" },
        { label: "Blog", href: "#" },
        { label: "Contact Us", href: "#" },
    ],
    Programs: [
        { label: "Data Science & AI", href: "#" },
        { label: "Product Management", href: "#" },
        { label: "Business Analytics", href: "#" },
        { label: "Leadership", href: "#" },
    ],
};

export default function Footer() {
    return (
        <footer className="bg-gray-950 text-gray-400 relative border-t border-gray-900">
            {/* Subtle grain texture */}
            <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>

            {/* Main footer */}
            <div className="max-w-7xl mx-auto px-6 py-20 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">

                    {/* Brand column */}
                    <div className="lg:col-span-5 pr-0 lg:pr-12">
                        <div className="flex items-center gap-2.5 mb-6">
                            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/20">
                                <span className="text-white font-black text-xl font-outfit">A</span>
                            </div>
                            <span className="text-white font-bold text-2xl font-outfit tracking-tight">
                                Accredian <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-500 font-medium">Enterprise</span>
                            </span>
                        </div>
                        <p className="text-sm leading-relaxed mb-8 text-gray-400 font-medium max-w-md">
                            India&apos;s most trusted enterprise learning platform. Partner with
                            IITs, IIMs, and global universities to upskill your teams at scale.
                        </p>
                        {/* Social icons */}
                        <div className="flex gap-4">
                            {[
                                { id: 'in', icon: <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg> },
                                { id: 'tw', icon: <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg> },
                                { id: 'yt', icon: <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/></svg> }
                            ].map((s) => (
                                <a
                                    key={s.id}
                                    href="#"
                                    className="w-10 h-10 bg-gray-900 border border-gray-800 hover:border-gray-700 hover:bg-blue-600 rounded-xl flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300 hover:-translate-y-1 shadow-sm"
                                >
                                    {s.icon}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Link columns */}
                    <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-8">
                        {Object.entries(footerLinks).map(([title, links]) => (
                            <div key={title}>
                                <h4 className="text-white font-bold mb-6 font-outfit tracking-wide">{title}</h4>
                                <ul className="space-y-4">
                                    {links.map((link) => (
                                        <li key={link.label}>
                                            <a
                                                href={link.href}
                                                className="inline-block text-sm font-medium hover:text-blue-400 transition-all duration-300 hover:translate-x-1"
                                            >
                                                {link.label}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>

                </div>
            </div>

            {/* Bottom bar */}
            <div className="border-t border-gray-900 bg-gray-950/50 relative z-10">
                <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-6 text-sm font-medium">
                    <p className="text-gray-500">© {new Date().getFullYear()} Accredian Enterprise. All rights reserved.</p>
                    <div className="flex flex-wrap justify-center gap-6 md:gap-8 text-gray-500">
                        <a href="#" className="hover:text-gray-300 transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-gray-300 transition-colors">Terms of Service</a>
                        <a href="#" className="hover:text-gray-300 transition-colors">Cookie Policy</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
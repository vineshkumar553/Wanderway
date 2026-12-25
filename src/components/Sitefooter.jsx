import { Link } from 'react-router-dom'

function Footer() {
    return (
        <footer className="overflow-hidden bg-text text-white">

            <div className="page-container">

                {/* Main Footer */}

                <div className="grid grid-cols-1 gap-14 border-t border-white/15 py-16 md:grid-cols-2 md:gap-12 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:py-20">

                    {/* Brand */}

                    <div className="max-w-sm">

                        <Link to="/" className="inline-block font-heading text-5xl tracking-tight text-white">
                            WanderWay<span className="text-primary-light">.</span>
                        </Link>

                        <p className="mt-6 max-w-xs text-sm leading-7 text-white/50">
                            Discover extraordinary places, embrace new experiences and find inspiration for your next adventure.
                        </p>

                        <div className="mt-8 flex items-center gap-3">

                            <a href="#" aria-label="Instagram" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-xs text-white/70 transition-all duration-300 hover:border-primary-light hover:bg-primary hover:text-white">
                                IG
                            </a>

                            <a href="#" aria-label="Facebook" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-xs text-white/70 transition-all duration-300 hover:border-primary-light hover:bg-primary hover:text-white">
                                FB
                            </a>

                            <a href="#" aria-label="Pinterest" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-xs text-white/70 transition-all duration-300 hover:border-primary-light hover:bg-primary hover:text-white">
                                PI
                            </a>

                        </div>

                    </div>

                    {/* Explore */}

                    <div>

                        <h3 className="mb-7 text-[10px] font-extrabold tracking-[0.2em] text-primary-light uppercase">
                            EXPLORE
                        </h3>

                        <ul className="space-y-4 text-sm text-white/55">

                            <li><Link to="/explore" className="transition-colors hover:text-white">Destinations</Link></li>
                            <li><a href="#" className="transition-colors hover:text-white">Experiences</a></li>
                            <li><a href="#" className="transition-colors hover:text-white">Travel Guides</a></li>
                            <li><a href="#" className="transition-colors hover:text-white">Discover More</a></li>

                        </ul>

                    </div>

                    {/* Company */}

                    <div>

                        <h3 className="mb-7 text-[10px] font-extrabold tracking-[0.2em] text-primary-light uppercase">
                            COMPANY
                        </h3>

                        <ul className="space-y-4 text-sm text-white/55">

                            <li><a href="#about" className="transition-colors hover:text-white">About Us</a></li>
                            <li><a href="#" className="transition-colors hover:text-white">Our Story</a></li>
                            <li><a href="#" className="transition-colors hover:text-white">Contact</a></li>

                        </ul>

                    </div>

                    {/* Inspiration */}

                    <div>

                        <h3 className="mb-7 text-[10px] font-extrabold tracking-[0.2em] text-primary-light uppercase">
                            GET INSPIRED
                        </h3>

                        <p className="max-w-xs text-sm leading-7 text-white/50">
                            Somewhere out there, a new experience is waiting for you.
                        </p>

                        <Link to="/explore" className="mt-6 inline-flex items-center gap-3 text-xs font-bold tracking-wide text-white transition-colors hover:text-primary-light">
                            FIND YOUR NEXT TRIP
                            <span>↗</span>
                        </Link>

                    </div>

                </div>

                {/* Bottom Bar */}

                <div className="flex flex-col gap-5 border-t border-white/15 py-7 sm:flex-row sm:items-center sm:justify-between">

                    <p className="text-[10px] tracking-wide text-white/40">
                        © {new Date().getFullYear()} WANDERWAY. ALL RIGHTS RESERVED.
                    </p>

                    <div className="flex items-center gap-6 text-[10px] tracking-wide text-white/40">

                        <a href="#" className="transition-colors hover:text-white">
                            PRIVACY
                        </a>

                        <a href="#" className="transition-colors hover:text-white">
                            TERMS
                        </a>

                        <button
                            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                            className="flex items-center gap-2 transition-colors hover:text-white"
                        >
                            BACK TO TOP
                            <span>↑</span>
                        </button>

                    </div>

                </div>

            </div>

        </footer>
    )
}

export default Footer
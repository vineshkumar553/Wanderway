import Navbar from "../components/Navbar"
import Footer from "../components/Sitefooter"
import destinations from "../data/destinations"
import DestinationCard from "../components/Destinationcard"
import { useState } from "react"

function Explore() {
    const [search, setSearch] = useState("")
    const [selectedCategory, setSelectedCategory] = useState("All")
    const [selectedRegion, setSelectedRegion] = useState("All")

    const filteredDestinations = destinations.filter((destination) => {
        const matchesSearch =
            destination.name.toLowerCase().includes(search.toLowerCase()) ||
            destination.country.toLowerCase().includes(search.toLowerCase())

        const matchesCategory =
            selectedCategory === "All" ||
            destination.category === selectedCategory

        const matchesRegion =
            selectedRegion === "All" ||
            destination.region === selectedRegion

        return matchesSearch && matchesCategory && matchesRegion
    })

    const categories = [
        "All",
        "Cultural",
        "City",
        "Coastal",
        "Mountain",
        "Nature",
        "Winter",
        "Arctic",
        "Adventure",
        "Desert",
        "Stargazing",
        "Marine"
    ]
    const regions = [
        "All",
        "Asia",
        "Europe",
        "Europe & Asia",
        "Africa",
        "North America",
        "South America",
        "Oceania"
    ]


    return (
        <>
            <Navbar />

            <main>
                <section className="relative isolate flex min-h-[min(860px,100svh)] flex-col overflow-hidden bg-[#E9E4DA] text-text">
                    <style>{`
                        @keyframes explore-reveal {
                            from { opacity: 0; transform: translateY(18px); }
                            to { opacity: 1; transform: translateY(0); }
                        }

                        @media (prefers-reduced-motion: no-preference) {
                            .explore-reveal {
                                animation: explore-reveal 850ms cubic-bezier(0.16, 1, 0.3, 1) both;
                            }
                            .explore-reveal-delay-1 { animation-delay: 120ms; }
                            .explore-reveal-delay-2 { animation-delay: 240ms; }
                            .explore-reveal-delay-3 { animation-delay: 360ms; }
                        }
                    `}</style>

                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_78%_28%,rgba(255,255,255,0.4),transparent_38%),linear-gradient(118deg,rgba(255,255,255,0.2),transparent_58%)]"
                    />
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-[8%] top-[12%] h-[min(58vw,620px)] w-[min(58vw,620px)] rounded-full border border-primary/[0.09] max-[600px]:-right-[33%] max-[600px]:top-[18%]"
                    />
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-[3%] top-[18%] h-[min(46vw,500px)] w-[min(46vw,500px)] rounded-full border border-primary/[0.07] max-[600px]:-right-[25%] max-[600px]:top-[23%]"
                    />
                    <span
                        aria-hidden="true"
                        className="pointer-events-none absolute right-[10%] top-[17%] select-none font-heading text-[clamp(10rem,27vw,24rem)] leading-none tracking-[-0.08em] text-primary/[0.045] max-[600px]:right-[4%] max-[600px]:top-[19%]"
                    >
                        01
                    </span>

                    <div className="page-container relative z-10 flex w-full flex-1 flex-col justify-between pb-7 pt-[118px] [--container-width:1320px] [--page-gutter:60px] max-[1023px]:[--page-gutter:35px] max-[600px]:[--page-gutter:21px] sm:pb-9 sm:pt-[130px] max-[600px]:pt-[108px]">
                        <div className="explore-reveal flex items-start justify-between gap-6">
                            <p className="flex items-center gap-3 font-body text-[9px] font-extrabold tracking-[0.22em] text-primary sm:gap-4 sm:text-[10px]">
                                <span className="h-[7px] w-[7px] rounded-full bg-accent" />
                                EXPLORE THE WORLD
                            </p>
                            <span className="hidden font-body text-[9px] font-semibold tracking-[0.16em] text-muted sm:block">
                                WANDERWAY JOURNAL&nbsp;&nbsp; / &nbsp;&nbsp;01
                            </span>
                        </div>

                        <div className="relative mt-auto grid grid-cols-12 items-end gap-y-9 pb-14 pt-20 sm:pb-20 sm:pt-24 lg:gap-x-8 lg:pb-24 max-[600px]:gap-y-8 max-[600px]:pb-10 max-[600px]:pt-16">
                            <h1 className="explore-reveal explore-reveal-delay-1 col-span-12 font-heading font-normal leading-[0.9] tracking-[-0.055em] text-primary lg:col-span-9 max-[600px]:tracking-[-0.045em]">
                                <span className="block text-[clamp(3.65rem,17vw,12.5rem)] max-[360px]:text-[clamp(3.35rem,16.5vw,4.2rem)]">
                                    Beyond
                                </span>
                                <span className="mt-5 block pl-[6vw] font-heading text-[clamp(2.35rem,10vw,7.8rem)] italic leading-[1.02] tracking-[-0.045em] sm:mt-5 sm:pl-[10vw] lg:pl-[8vw] max-[600px]:mt-4 max-[600px]:pl-[5vw]">
                                    the Ordinary.
                                </span>
                            </h1>

                            <div className="explore-reveal explore-reveal-delay-2 col-span-10 col-start-3 max-w-[310px] sm:col-span-7 sm:col-start-6 lg:col-span-3 lg:col-start-10 lg:mb-1 max-[600px]:col-span-10 max-[600px]:col-start-3">
                                <span className="mb-5 block h-px w-10 bg-accent/70 sm:mb-4" />
                                <p className="font-body text-xs leading-7 text-text/75 sm:text-[13px] sm:leading-7">
                                    A world of remarkable destinations, unforgettable experiences, and unexpected discoveries.
                                </p>
                            </div>

                        </div>

                        <div className="explore-reveal explore-reveal-delay-3 flex items-center justify-between border-t border-primary/20 pt-5 sm:pt-6">
                            <span className="whitespace-nowrap font-body text-[8px] font-semibold tracking-[0.16em] text-muted sm:text-[9px] sm:tracking-[0.2em]">
                                THERE IS MORE OUT THERE
                            </span>
                            <a
                                href="#destination-search"
                                className="group inline-flex shrink-0 items-center gap-3 whitespace-nowrap font-body text-[8px] font-extrabold tracking-[0.17em] text-primary transition-colors duration-300 hover:text-accent-dark sm:text-[9px] sm:tracking-[0.2em]"
                            >
                                SCROLL TO DISCOVER
                                <span className="text-sm transition-transform duration-300 group-hover:translate-y-1">
                                    ↓
                                </span>
                            </a>
                        </div>
                    </div>
                </section>

                <section
                    id="destination-search"
                    className="bg-[#F1EEE7] py-16 text-[#202C35] sm:py-20 lg:py-24"
                >
                    <div className="page-container [--container-width:1320px] [--page-gutter:60px] max-[1023px]:[--page-gutter:35px] max-[600px]:[--page-gutter:21px]">
                        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end lg:gap-12">
                            <div className="max-w-[520px]">
                                <p className="mb-4 font-body text-[9px] font-extrabold tracking-[0.2em] text-primary sm:text-[10px]">
                                    CURATED FOR THE CURIOUS
                                </p>
                                <h2 className="font-heading text-[clamp(2.7rem,5vw,4.4rem)] leading-[0.95] tracking-[-0.035em] text-text">
                                    Find Your Next Escape
                                </h2>
                                <p className="mt-4 max-w-[440px] font-body text-xs leading-6 text-muted sm:text-sm sm:leading-7">
                                    From sunlit coastlines to faraway city streets, find a place that feels like yours.
                                </p>
                            </div>

                            <div className="flex min-h-[60px] w-full items-center gap-4 border-b border-primary/30 bg-white/55 px-4 transition-colors duration-300 focus-within:border-primary lg:max-w-[480px] sm:px-5">
                                <svg
                                    aria-hidden="true"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    className="h-[19px] w-[19px] shrink-0 text-primary "
                                >
                                    <circle cx="10.8" cy="10.8" r="6.8" stroke="currentColor" strokeWidth="1.6" />
                                    <path d="m16 16 4.2 4.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                                </svg>
                                <input
                                    type="search"
                                    aria-label="Search destinations"
                                    placeholder="Where would you like to go?"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    className="h-full min-w-0 flex-1 bg-transparent py-4 font-body text-xs text-text outline-none placeholder:text-muted sm:text-sm"
                                />
                               
                            </div>
                        </div>

                        <div className="mt-9 flex flex-col gap-5 border-t border-primary/15 pt-5 sm:mt-11 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
                                {categories.map((category, index) => (
                                    <button
                                        key={category}
                                        type="button"
                                        aria-pressed={selectedCategory === category}
                                        onClick={() => setSelectedCategory(category)}
                                        className={`min-h-[39px] border px-4 font-body text-[10px] font-semibold transition-all duration-300 hover:-translate-y-0.5 sm:px-[18px] sm:text-[11px] ${selectedCategory === category
                                            ? 'border-primary bg-primary text-white'
                                            : 'border-primary/20 bg-white/35 text-muted hover:border-primary/50 hover:bg-white/70 hover:text-primary'
                                            }`}
                                    >
                                        {category}
                                    </button>
                                ))}
                            </div>

                            <div className="relative w-full sm:w-[210px]">
                                <select
                                    aria-label="Select a region"
                                    value={selectedRegion}
                                    onChange={(e) => setSelectedRegion(e.target.value)}
                                    className="min-h-[46px] w-full cursor-pointer appearance-none border border-primary/20 bg-white/50 px-4 pr-10 font-body text-[11px] font-semibold tracking-wide text-text outline-none transition-all duration-300 hover:border-primary/50 hover:bg-white/80 focus:border-primary focus:bg-white"
                                >
                                    {regions.map((region) => (
                                        <option key={region} value={region}>
                                            {region === "All" ? "All regions" : region}
                                        </option>
                                    ))}
                                </select>

                                <svg
                                    aria-hidden="true"
                                    viewBox="0 0 16 16"
                                    fill="none"
                                    className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-primary"
                                >
                                    <path
                                        d="m3.5 6 4.5 4 4.5-4"
                                        stroke="currentColor"
                                        strokeWidth="1.4"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            </div>
                        </div>
                    </div>
                </section>
                <section className="py-20 sm:py-24">
                    <div className="page-container">

                        <h2 className="mb-12 font-serif text-4xl text-[#202C35] sm:text-5xl">
                            Explore Destinations
                        </h2>

                        <div className="grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                            {filteredDestinations.length > 0 ? (
                                filteredDestinations.map((destination) => (
                                    <DestinationCard
                                        key={destination.id}
                                        destination={destination}
                                    />
                                ))
                            ) : (
                                <div className="col-span-full flex flex-col items-center justify-center py-20 text-center">
                                    <p className="mb-3 font-body text-[10px] font-bold uppercase tracking-[0.2em] text-primary">
                                        No Results
                                    </p>

                                    <h3 className="font-heading text-3xl text-text sm:text-4xl">
                                        No destinations found.
                                    </h3>

                                    <p className="mt-3 max-w-sm font-body text-sm leading-7 text-muted">
                                        Try adjusting your search or filters to discover something new.
                                    </p>
                                </div>
                            )}
                        </div>

                    </div>
                </section>
            </main>

            <Footer />
        </>
    )
}

export default Explore
import Navbar from "../components/Navbar"
import Footer from "../components/Sitefooter"
import destinations from "../data/destinations"
import DestinationCard from "../components/DestinationCard"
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
                <section className="relative isolate flex min-h-[min(860px,100svh)] flex-col overflow-hidden bg-background text-text">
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

                    <div className="page-container relative z-10 flex w-full flex-1 flex-col justify-between pb-7 pt-[118px] [--container-width:1320px] [--page-gutter:60px] max-[1023px]:[--page-gutter:35px] max-[600px]:[--page-gutter:21px] sm:pb-9 sm:pt-[130px]">
                        <div className="explore-reveal flex items-start justify-between gap-6">
                            <p className="flex items-center gap-3 font-body text-[9px] font-extrabold tracking-[0.22em] text-primary sm:gap-4 sm:text-[10px]">
                                <span className="h-[7px] w-[7px] rounded-full bg-accent" />
                                EXPLORE THE WORLD
                            </p>
                            <span className="hidden font-body text-[9px] font-semibold tracking-[0.16em] text-muted sm:block">
                                WANDERWAY JOURNAL&nbsp;&nbsp; / &nbsp;&nbsp;01
                            </span>
                        </div>

                        <div className="relative mt-auto grid grid-cols-12 items-end gap-y-9 pb-14 pt-20 sm:pb-20 sm:pt-24 lg:gap-x-8 lg:pb-24 max-[600px]:mt-0 max-[600px]:gap-y-10 max-[600px]:pb-9 max-[600px]:pt-8">
                            <h1 className="explore-reveal explore-reveal-delay-1 col-span-12 font-heading font-normal leading-[0.8] tracking-[-0.065em] text-primary lg:col-span-9 max-[600px]:leading-[0.9]">
                                <span className="block text-[clamp(4rem,14.7vw,12.5rem)]">
                                    Beyond
                                </span>
                                <span className="mt-4 block pl-[7vw] font-heading text-[clamp(2.5rem,9.3vw,7.8rem)] italic leading-[0.92] tracking-[-0.055em] sm:mt-5 sm:pl-[10vw] lg:pl-[8vw] max-[600px]:mt-5 max-[600px]:leading-[1]">
                                    the Ordinary.
                                </span>
                            </h1>

                            <div className="explore-reveal explore-reveal-delay-2 col-span-10 col-start-3 max-w-[310px] sm:col-span-7 sm:col-start-6 lg:col-span-3 lg:col-start-10 lg:mb-1">
                                <span className="mb-4 block h-px w-10 bg-accent/70 max-[600px]:mb-5" />
                                <p className="font-body text-xs leading-6 text-text/75 sm:text-[13px] sm:leading-7 max-[600px]:leading-7">
                                    A world of remarkable destinations, unforgettable experiences, and unexpected discoveries.
                                </p>
                            </div>

                        </div>

                        <div className="explore-reveal explore-reveal-delay-3 flex items-center justify-between border-t border-primary/20 pt-5 sm:pt-6 max-[600px]:pt-6">
                            <span className="font-body text-[8px] font-semibold tracking-[0.16em] text-muted sm:text-[9px] sm:tracking-[0.2em]">
                                THERE IS MORE OUT THERE
                            </span>
                            <a
                                href="#destination-search"
                                className="group inline-flex items-center gap-3 font-body text-[8px] font-extrabold tracking-[0.17em] text-primary transition-colors duration-300 hover:text-accent-dark sm:text-[9px] sm:tracking-[0.2em]"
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
                    className="bg-background-secondary py-16 text-text sm:py-20 lg:py-24"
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

                            <div className="flex min-h-[60px] w-full items-center gap-4 border-b border-primary/30 bg-background/80 px-4 transition-colors duration-300 focus-within:border-primary lg:max-w-[480px] sm:px-5">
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
                                            : 'border-primary/20 bg-background/70 text-muted hover:border-primary/50 hover:bg-background hover:text-primary'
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
                                    className="min-h-[46px] w-full cursor-pointer appearance-none border border-primary/20 bg-background/80 px-4 pr-10 font-body text-[11px] font-semibold tracking-wide text-text outline-none transition-all duration-300 hover:border-primary/50 hover:bg-background focus:border-primary focus:bg-background"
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

                        <h2 className="mb-12 font-serif text-4xl text-text sm:text-5xl">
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

                <section className="relative isolate flex min-h-[620px] items-center overflow-hidden bg-[#315C75] py-20 text-background sm:min-h-[680px] sm:py-24">
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_78%_22%,rgba(155,187,201,0.2),transparent_42%),linear-gradient(135deg,rgba(38,73,94,0.55),transparent_58%,rgba(38,73,94,0.3))]"
                    />
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-[17rem] top-1/2 -z-10 h-[42rem] w-[42rem] -translate-y-1/2 rounded-full border border-background/10 sm:-right-[9rem]"
                    />
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-[12rem] top-1/2 -z-10 h-[32rem] w-[32rem] -translate-y-1/2 rounded-full border border-background/[0.07] sm:-right-[4rem]"
                    />

                    <div className="page-container relative z-10 [--container-width:1320px] [--page-gutter:60px] max-[1023px]:[--page-gutter:35px] max-[600px]:[--page-gutter:21px]">
                        <div className="mb-12 flex items-center gap-4 border-b border-background/20 pb-5 sm:mb-16 sm:pb-6">
                            <span className="h-[7px] w-[7px] rounded-full bg-[#9BBBC9]" />
                            <p className="font-body text-[9px] font-extrabold tracking-[0.22em] text-background/80 sm:text-[10px]">
                                READY FOR YOUR NEXT ADVENTURE?
                            </p>
                            <span className="ml-auto hidden font-body text-[9px] font-semibold tracking-[0.18em] text-background/45 sm:block">
                                WANDERWAY JOURNAL&nbsp;&nbsp; / &nbsp;&nbsp;02
                            </span>
                        </div>

                        <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-8">
                            <h2 className="max-w-[950px] font-heading text-[clamp(3.6rem,10vw,9rem)] leading-[0.88] tracking-[-0.055em] text-background lg:col-span-9">
                                <span className="block">Somewhere New</span>
                                <span className="mt-2 block pl-[8vw] italic text-[#D8E4E6] sm:mt-4 sm:pl-[10vw] lg:pl-[8vw]">
                                    Is Calling.
                                </span>
                            </h2>

                            <div className="max-w-[360px] lg:col-span-3 lg:col-start-10 lg:mb-2">
                                <span className="mb-5 block h-px w-10 bg-[#9BBBC9]" />
                                <p className="font-body text-[13px] leading-7 text-background/75 sm:text-sm sm:leading-8">
                                    The world is full of places waiting to be discovered. Find the destination that speaks to you and start imagining your next journey.
                                </p>
                            </div>
                        </div>

                        <div className="mt-12 flex flex-col items-start gap-8 border-t border-background/20 pt-6 sm:mt-16 sm:flex-row sm:items-center sm:justify-between sm:pt-7">
                            <a
                                href="#destination-search"
                                className="group inline-flex min-h-[52px] items-center gap-5 rounded-full border border-background/70 px-6 py-3 font-body text-[10px] font-extrabold tracking-[0.14em] text-background transition-all duration-300 hover:-translate-y-0.5 hover:border-background hover:bg-background hover:text-primary motion-reduce:transition-none sm:min-h-[56px] sm:px-7 sm:text-[11px]"
                            >
                                <span>EXPLORE THE WORLD AGAIN</span>
                                <span className="text-base transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none">
                                    →
                                </span>
                            </a>
                            <span className="font-body text-[8px] font-semibold tracking-[0.2em] text-background/45 sm:text-[9px]">
                                FOLLOW WHAT CALLS YOU
                            </span>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </>
    )
}

export default Explore
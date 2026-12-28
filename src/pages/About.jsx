import Navbar from "../components/Navbar"
import Footer from "../components/Sitefooter"
import { Link } from "react-router-dom"

function About() {
    return (
        <>
            <Navbar />

            <main>
                <section
                    aria-labelledby="about-hero-title"
                    className="relative isolate flex min-h-[min(900px,100svh)] flex-col overflow-hidden bg-background pt-[68px] text-text md:pt-[76px]"
                >
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-[9rem] top-[5%] select-none font-heading text-[clamp(16rem,34vw,32rem)] leading-none tracking-[-0.09em] text-primary/[0.035] max-[600px]:-right-[5rem] max-[600px]:top-[9%]"
                    >
                        02
                    </div>
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-[18%] left-1/2 top-[12%] hidden w-px bg-primary/[0.045] lg:block"
                    />

                    <div className="page-container relative z-10 flex w-full flex-1 flex-col justify-between pb-6 pt-[46px] [--container-width:1320px] [--page-gutter:60px] max-[1023px]:[--page-gutter:35px] max-[600px]:[--page-gutter:21px] sm:pb-8 sm:pt-[52px]">
                        <div className="flex items-start justify-between gap-6">
                            <p className="flex items-center gap-3 font-body text-[8px] font-extrabold tracking-[0.2em] text-primary sm:gap-5 sm:text-[9px] sm:tracking-[0.25em]">
                                <span className="h-px w-7 bg-primary/50 sm:w-10" />
                                THE STORY BEHIND WANDERWAY
                            </p>
                            <span className="hidden font-body text-[8px] font-bold tracking-[0.18em] text-muted sm:block sm:text-[9px] sm:tracking-[0.2em]">
                                WANDERWAY JOURNAL&nbsp;&nbsp; / &nbsp;&nbsp;02
                            </span>
                        </div>

                        <div className="mt-auto grid grid-cols-12 items-end gap-y-8 pb-8 pt-14 sm:gap-y-10 sm:pb-12 sm:pt-16 lg:gap-x-8 lg:pb-14 lg:pt-12">
                            <h1
                                id="about-hero-title"
                                aria-label="A Different Way to See the World"
                                className="col-span-12 font-heading text-[clamp(4rem,11.5vw,10.25rem)] font-normal leading-[0.82] tracking-[-0.065em] text-primary max-[600px]:text-[clamp(3.1rem,13.3vw,5.1rem)] max-[600px]:leading-[0.88]"
                            >
                                <span className="hidden min-[601px]:block">A Different Way</span>
                                <span className="hidden pl-[12vw] min-[601px]:block">
                                    to See <em className="font-normal text-accent-dark">the World</em>
                                </span>
                                <span aria-hidden="true" className="block min-[601px]:hidden">A Different</span>
                                <span aria-hidden="true" className="block pl-[8vw] min-[601px]:hidden">Way to See</span>
                                <span aria-hidden="true" className="block pl-[18vw] italic text-accent-dark min-[601px]:hidden">the World</span>
                            </h1>

                            <div className="col-span-10 col-start-2 max-w-[360px] sm:col-span-8 sm:col-start-3 lg:col-span-4 lg:col-start-1 lg:mb-8">
                                <span className="mb-5 block h-px w-10 bg-primary/45 sm:mb-6" />
                                <p className="font-body text-[12px] leading-7 text-text/75 sm:text-[13px] sm:leading-8">
                                    We believe every journey begins with curiosity. WanderWay brings destinations, inspiration, and thoughtful trip planning together to help you discover the world beyond the ordinary.
                                </p>
                            </div>

                            <figure className="relative col-span-12 sm:col-span-10 sm:col-start-2 lg:col-span-7 lg:col-start-6">
                                <div className="relative border border-primary/25 p-2 sm:p-3">
                                    <img
                                        src="/images/home/amalfi.jpg"
                                        alt="A sunlit coastal village above the Mediterranean Sea on the Amalfi Coast"
                                        loading="eager"
                                        fetchPriority="high"
                                        className="aspect-[1.75] w-full object-cover object-center"
                                    />
                                    <span className="absolute left-2 top-2 flex items-center gap-2 bg-background/95 px-3 py-2 font-body text-[7px] font-extrabold tracking-[0.16em] text-primary sm:left-3 sm:top-3 sm:px-4 sm:text-[8px]">
                                        <span className="h-[5px] w-[5px] rounded-full bg-accent" />
                                        ITALY&nbsp; / &nbsp;40° 37′ N
                                    </span>
                                </div>
                                <figcaption className="mt-3 flex items-center justify-between gap-4 font-body text-[7px] font-bold tracking-[0.14em] text-muted sm:mt-4 sm:text-[8px] sm:tracking-[0.18em]">
                                    <span>THE MEDITERRANEAN, THROUGH A DIFFERENT LENS</span>
                                    <span className="shrink-0 text-primary">01 — 03</span>
                                </figcaption>
                                <span
                                    aria-hidden="true"
                                    className="pointer-events-none absolute -bottom-3 -right-3 h-14 w-14 border-b border-r border-primary/40 sm:-bottom-4 sm:-right-4 sm:h-20 sm:w-20"
                                />
                            </figure>
                        </div>

                        <div className="flex items-center justify-between border-t border-primary/20 pt-4 sm:pt-5">
                            <div className="flex items-center gap-2 font-body text-[7px] font-bold tracking-[0.12em] text-muted sm:gap-3 sm:text-[9px] sm:tracking-[0.2em]">
                                <span className="text-primary">40°37′ N</span>
                                <span className="h-3 w-px bg-primary/30" />
                                <span>14°36′ E</span>
                            </div>
                            <span className="font-body text-[7px] font-bold tracking-[0.12em] text-muted sm:text-[9px] sm:tracking-[0.2em]">
                                CURIOUS BY NATURE · OPEN TO EVERYWHERE
                            </span>
                        </div>
                    </div>
                </section>

                <section
                    aria-labelledby="about-story-title"
                    className="relative isolate overflow-hidden bg-[#101923] py-20 text-background sm:py-24 lg:py-32"
                >
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-32 top-12 -z-10 h-[34rem] w-[34rem] rounded-full border border-primary-light/[0.08] sm:-right-20"
                    />
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-20 top-24 -z-10 h-[26rem] w-[26rem] rounded-full border border-primary-light/[0.06] sm:-right-8"
                    />
                    <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -bottom-24 left-[38%] -z-10 select-none font-heading text-[clamp(18rem,36vw,34rem)] leading-none tracking-[-0.09em] text-white/[0.025]"
                    >
                        02
                    </span>

                    <div className="page-container relative z-10 [--container-width:1320px] [--page-gutter:60px] max-[1023px]:[--page-gutter:35px] max-[600px]:[--page-gutter:21px]">
                        <div className="mb-12 flex items-center justify-between gap-6 border-b border-white/15 pb-5 sm:mb-16 sm:pb-6">
                            <p className="flex items-center gap-3 font-body text-[8px] font-extrabold tracking-[0.2em] text-primary-light sm:gap-4 sm:text-[10px] sm:tracking-[0.22em]">
                                <span className="h-px w-7 bg-primary-light/70 sm:w-10" />
                                THE STORY BEHIND THE JOURNEY
                            </p>
                            <span className="hidden font-body text-[9px] font-semibold tracking-[0.18em] text-white/40 sm:block">
                                WANDERWAY JOURNAL&nbsp;&nbsp; / &nbsp;&nbsp;02
                            </span>
                        </div>

                        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
                            <div className="lg:col-span-7">
                                <h2
                                    id="about-story-title"
                                    className="font-heading text-[clamp(3.7rem,8vw,7.6rem)] leading-[0.84] tracking-[-0.06em] text-background sm:text-[clamp(4.5rem,7.6vw,7.6rem)]"
                                >
                                    <span className="block">A World of</span>
                                    <span className="block">Possibilities,</span>
                                    <span className="mt-3 block text-[clamp(3.2rem,6.1vw,6.1rem)] italic leading-[0.9] text-primary-light max-[600px]:text-[clamp(2.45rem,9vw,3.2rem)] sm:mt-4">
                                        One Place to Begin
                                    </span>
                                </h2>

                                <div className="mt-10 max-w-[610px] sm:mt-14 lg:mt-16">
                                    <p className="max-w-[530px] font-body text-[14px] leading-7 text-background/85 sm:text-base sm:leading-8">
                                        WanderWay was created around a simple idea: discovering the world should feel as inspiring as travelling through it.
                                    </p>

                                    <div className="mt-8 grid gap-6 border-t border-white/15 pt-6 sm:mt-10 sm:grid-cols-[54px_1fr] sm:gap-7 sm:pt-8">
                                        <span className="font-body text-[9px] font-extrabold tracking-[0.18em] text-primary-light">
                                            01&nbsp; / &nbsp;02
                                        </span>
                                        <div>
                                            <p className="font-body text-[12px] leading-7 text-white/60 sm:text-[13px] sm:leading-8">
                                                From finding remarkable destinations to shaping thoughtful travel plans, we bring the early stages of a journey together in one place. Our goal is to make exploring possibilities easier, more enjoyable, and more meaningful.
                                            </p>
                                            <p className="mt-7 font-heading text-[clamp(1.8rem,3.2vw,2.8rem)] italic leading-[1.05] text-background sm:mt-9">
                                                Because every great journey begins long before the first step.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <figure className="relative lg:col-span-5 lg:col-start-8 lg:mt-8">
                                <div className="relative border border-primary-light/25 p-2 sm:p-3">
                                    <img
                                        src="/images/destinations/dolomites.jpg"
                                        alt="Dramatic mountain peaks rising above an alpine landscape in the Dolomites"
                                        loading="lazy"
                                        className="aspect-[4/3] w-full object-cover object-center sm:aspect-[4/3] lg:aspect-[0.78]"
                                    />
                                    <div
                                        aria-hidden="true"
                                        className="pointer-events-none absolute inset-2 bg-gradient-to-t from-[#101923]/75 via-transparent to-[#101923]/10 sm:inset-3"
                                    />
                                    <span className="absolute bottom-5 left-5 flex items-center gap-2 font-body text-[8px] font-extrabold tracking-[0.17em] text-background sm:bottom-7 sm:left-7 sm:text-[9px]">
                                        <span className="h-[5px] w-[5px] rounded-full bg-primary-light" />
                                        DOLOMITES&nbsp; / &nbsp;46° 24′ N
                                    </span>
                                    <span
                                        aria-hidden="true"
                                        className="absolute -bottom-3 -right-3 h-14 w-14 border-b border-r border-primary-light/55 sm:-bottom-4 sm:-right-4 sm:h-20 sm:w-20"
                                    />
                                </div>
                                <figcaption className="mt-4 flex items-center justify-between gap-4 font-body text-[7px] font-bold tracking-[0.14em] text-white/45 sm:mt-5 sm:text-[8px] sm:tracking-[0.18em]">
                                    <span>THE WORLD, WAITING TO BE FOUND</span>
                                    <span className="shrink-0 text-primary-light">02 — 03</span>
                                </figcaption>
                            </figure>
                        </div>
                    </div>
                </section>

                <section
                    aria-labelledby="about-philosophy-title"
                    className="relative overflow-hidden bg-background-secondary py-20 text-text sm:py-24 lg:py-32"
                >
                    <div className="page-container [--container-width:1320px] [--page-gutter:60px] max-[1023px]:[--page-gutter:35px] max-[600px]:[--page-gutter:21px]">
                        <div className="mb-12 flex items-center justify-between gap-6 border-b border-primary/20 pb-5 sm:mb-16 sm:pb-6">
                            <p className="flex items-center gap-3 font-body text-[8px] font-extrabold tracking-[0.2em] text-primary sm:gap-4 sm:text-[10px] sm:tracking-[0.22em]">
                                <span className="h-px w-7 bg-primary/60 sm:w-10" />
                                WHAT WE BELIEVE IN
                            </p>
                            <span className="hidden font-body text-[9px] font-semibold tracking-[0.18em] text-muted sm:block">
                                WANDERWAY JOURNAL&nbsp;&nbsp; / &nbsp;&nbsp;03
                            </span>
                        </div>

                        <div className="grid items-end gap-8 lg:grid-cols-12 lg:gap-10">
                            <h2
                                id="about-philosophy-title"
                                className="max-w-[800px] font-heading text-[clamp(3.5rem,8vw,7.3rem)] leading-[0.85] tracking-[-0.06em] text-primary lg:col-span-8 sm:text-[clamp(4.5rem,7.6vw,7.3rem)]"
                            >
                                <span className="block">The Way We See</span>
                                <span className="block pl-[10vw] italic text-accent-dark sm:pl-[8vw]">
                                    the World
                                </span>
                            </h2>
                            <p className="max-w-[430px] font-body text-[13px] leading-7 text-text/75 sm:text-sm sm:leading-8 lg:col-span-4 lg:col-start-9 lg:mb-2">
                                Travel is more than reaching a destination. It's about curiosity, meaningful experiences, and the stories we collect along the way.
                            </p>
                        </div>

                        <div className="mt-14 border-b border-primary/20 sm:mt-20 lg:mt-24">
                            <article className="group grid grid-cols-12 gap-x-4 gap-y-3 border-t border-primary/20 py-7 transition-colors duration-300 sm:gap-x-6 sm:py-9 lg:gap-x-8 lg:py-11">
                                <span aria-hidden="true" className="col-span-2 row-span-2 font-heading text-[clamp(3.5rem,7vw,6.5rem)] leading-[0.8] tracking-[-0.07em] text-primary/35 transition-colors duration-300 group-hover:text-primary/70 motion-reduce:transition-none">
                                    01
                                </span>
                                <h3 className="col-span-10 font-heading text-[clamp(2rem,4vw,3.8rem)] leading-[0.95] tracking-[-0.035em] text-text transition-transform duration-300 group-hover:translate-x-1 group-hover:text-primary motion-reduce:transition-none lg:col-span-4 lg:col-start-3">
                                    Discover Beyond the Ordinary
                                </h3>
                                <p className="col-span-10 col-start-3 max-w-[500px] font-body text-[12px] leading-7 text-muted sm:text-[13px] sm:leading-8 lg:col-span-5 lg:col-start-8 lg:self-center">
                                    Go beyond familiar places and discover destinations that inspire curiosity. There is always something extraordinary waiting beyond the obvious.
                                </p>
                            </article>

                            <article className="group grid grid-cols-12 gap-x-4 gap-y-3 border-t border-primary/20 py-7 transition-colors duration-300 sm:gap-x-6 sm:py-9 lg:gap-x-8 lg:py-11">
                                <span aria-hidden="true" className="col-span-2 row-span-2 font-heading text-[clamp(3.5rem,7vw,6.5rem)] leading-[0.8] tracking-[-0.07em] text-primary/35 transition-colors duration-300 group-hover:text-primary/70 motion-reduce:transition-none">
                                    02
                                </span>
                                <h3 className="col-span-10 font-heading text-[clamp(2rem,4vw,3.8rem)] leading-[0.95] tracking-[-0.035em] text-text transition-transform duration-300 group-hover:translate-x-1 group-hover:text-primary motion-reduce:transition-none lg:col-span-4 lg:col-start-3">
                                    Travel With Intention
                                </h3>
                                <p className="col-span-10 col-start-3 max-w-[500px] font-body text-[12px] leading-7 text-muted sm:text-[13px] sm:leading-8 lg:col-span-5 lg:col-start-8 lg:self-center">
                                    Thoughtful planning makes every journey more meaningful. Discover places and experiences that align with the way you want to travel.
                                </p>
                            </article>

                            <article className="group grid grid-cols-12 gap-x-4 gap-y-3 border-t border-primary/20 py-7 transition-colors duration-300 sm:gap-x-6 sm:py-9 lg:gap-x-8 lg:py-11">
                                <span aria-hidden="true" className="col-span-2 row-span-2 font-heading text-[clamp(3.5rem,7vw,6.5rem)] leading-[0.8] tracking-[-0.07em] text-primary/35 transition-colors duration-300 group-hover:text-primary/70 motion-reduce:transition-none">
                                    03
                                </span>
                                <h3 className="col-span-10 font-heading text-[clamp(2rem,4vw,3.8rem)] leading-[0.95] tracking-[-0.035em] text-text transition-transform duration-300 group-hover:translate-x-1 group-hover:text-primary motion-reduce:transition-none lg:col-span-4 lg:col-start-3">
                                    Every Journey Matters
                                </h3>
                                <p className="col-span-10 col-start-3 max-w-[500px] font-body text-[12px] leading-7 text-muted sm:text-[13px] sm:leading-8 lg:col-span-5 lg:col-start-8 lg:self-center">
                                    Every destination has a story, and every traveller has a different way of experiencing it. We believe every journey deserves to be meaningful.
                                </p>
                            </article>
                        </div>
                    </div>
                </section>

                <section
                    aria-labelledby="about-closing-title"
                    className="relative isolate overflow-hidden bg-primary py-20 text-background sm:py-24 lg:py-32"
                >
                    <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-8 top-[12%] -z-10 select-none font-heading text-[clamp(18rem,36vw,34rem)] leading-none tracking-[-0.09em] text-background/[0.045] sm:right-[4%]"
                    >
                        04
                    </span>

                    <div className="page-container relative z-10 [--container-width:1320px] [--page-gutter:60px] max-[1023px]:[--page-gutter:35px] max-[600px]:[--page-gutter:21px]">
                        <div className="flex items-center justify-between gap-6 border-b border-background/20 pb-5 sm:pb-6">
                            <p className="flex items-center gap-3 font-body text-[8px] font-extrabold tracking-[0.2em] text-background sm:gap-4 sm:text-[10px] sm:tracking-[0.22em]">
                                <span className="h-px w-7 bg-background/70 sm:w-10" />
                                YOUR NEXT CHAPTER BEGINS HERE
                            </p>
                            <span className="hidden font-body text-[9px] font-semibold tracking-[0.18em] text-background/55 sm:block">
                                WANDERWAY JOURNAL&nbsp;&nbsp; / &nbsp;&nbsp;04
                            </span>
                        </div>

                        <div className="mx-auto flex max-w-[1080px] flex-col items-center py-16 text-center sm:py-20 lg:py-24">
                            <h2
                                id="about-closing-title"
                                className="font-heading text-[clamp(3.3rem,8.8vw,8.4rem)] leading-[0.86] tracking-[-0.06em] text-background"
                            >
                                <span className="block">The World Is Waiting</span>
                                <span className="mt-2 block italic sm:mt-3">to Be Discovered</span>
                            </h2>

                            <p className="mt-7 max-w-[590px] font-body text-[12px] leading-7 text-background/75 sm:mt-9 sm:text-sm sm:leading-8">
                                From remarkable destinations to unforgettable possibilities, there's always somewhere new to explore. Let your next journey begin with WanderWay.
                            </p>

                            <Link
                                to="/explore"
                                className="group mt-8 inline-flex min-h-[54px] items-center gap-5 rounded-full border border-background/85 bg-background py-2 pl-6 pr-2 font-body text-[10px] font-extrabold tracking-[0.12em] text-primary transition-all duration-300 hover:-translate-y-0.5 hover:border-background hover:bg-accent-dark hover:text-background focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-background motion-reduce:transition-none sm:mt-10 sm:min-h-[60px] sm:pl-7 sm:text-xs"
                            >
                                Explore Destinations
                                <span
                                    aria-hidden="true"
                                    className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-lg leading-none text-background transition-all duration-300 group-hover:bg-background group-hover:text-primary motion-reduce:transition-none sm:h-11 sm:w-11"
                                >
                                    →
                                </span>
                            </Link>
                        </div>

                        <div className="flex items-center justify-between border-t border-background/20 pt-4 sm:pt-5">
                            <span className="font-body text-[7px] font-bold tracking-[0.15em] text-background/60 sm:text-[9px] sm:tracking-[0.2em]">
                                FOLLOW WHAT CALLS YOU
                            </span>
                            <span className="font-body text-[7px] font-bold tracking-[0.15em] text-background/60 sm:text-[9px] sm:tracking-[0.2em]">
                                THE JOURNEY CONTINUES&nbsp; →
                            </span>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </>
    )
}

export default About
import Navbar from "../components/Navbar"
import Footer from "../components/Sitefooter"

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
            </main>

            <Footer />
        </>
    )
}

export default About
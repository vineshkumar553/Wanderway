import Navbar from "../components/Navbar"
import Footer from "../components/Sitefooter"

const heroContainerClasses = "page-container [--container-width:1320px] [--page-gutter:60px] max-[1023px]:[--page-gutter:35px] max-[600px]:[--page-gutter:21px]"

function Home() {
    return (
        <>
            <Navbar />

            <main>
                {/* Hero Section */}

                <section className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#F1EEE7] pt-[90px] text-[#202C35] md:pt-[100px]">

                    <style>{`
        @keyframes beyond-reveal {
            from {
                opacity: 0;
                transform: translateY(35px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        @media (prefers-reduced-motion: no-preference) {
            .beyond-reveal {
                animation: beyond-reveal 1000ms cubic-bezier(0.16, 1, 0.3, 1) both;
            }

            .beyond-delay-1 { animation-delay: 150ms; }
            .beyond-delay-2 { animation-delay: 300ms; }
            .beyond-delay-3 { animation-delay: 450ms; }
        }
    `}</style>

                    {/* Background Details */}

                    <div aria-hidden="true" className="pointer-events-none absolute inset-0">

                        <div
                            className="absolute inset-0 opacity-[0.06] md:opacity-[0.12]"
                            style={{
                                backgroundImage: "linear-gradient(to right, #315C75 1px, transparent 1px), linear-gradient(to bottom, #315C75 1px, transparent 1px)",
                                backgroundSize: "90px 90px"
                            }}
                        />

                        <div className="absolute left-1/2 top-0 hidden h-full w-px bg-primary/[0.08] md:block" />

                        <div className="absolute right-[8%] top-[20%] hidden h-40 w-40 rounded-full border border-primary/[0.12] md:block" />

                        <div className="absolute right-[11%] top-[24%] hidden h-28 w-28 rounded-full border border-primary/[0.12] md:block" />

                    </div>

                    {/* Top Editorial Information */}

                    <div className="relative z-10">

                        <div className={`${heroContainerClasses} flex items-center justify-between`}>

                            <span className="text-[8px] font-bold tracking-[0.16em] text-muted sm:text-[9px] sm:tracking-[0.2em]">
                                01 / EXPLORE THE UNKNOWN
                            </span>

                        </div>

                    </div>

                    {/* Main Hero Content */}

                    <div className={`${heroContainerClasses} relative z-10 my-auto py-16 md:py-20`}>

                        <div className="beyond-reveal mb-7 flex flex-col items-start gap-2 sm:mb-8 sm:flex-row sm:items-center sm:gap-5">

                            <span className="text-[8px] font-extrabold tracking-[0.2em] text-primary sm:text-[9px] sm:tracking-[0.25em]">
                                THE WORLD DOESN'T END
                            </span>

                            <span className="hidden h-px w-12 bg-primary/40 sm:block" />

                            <span className="text-[8px] font-extrabold tracking-[0.2em] text-muted sm:text-[9px] sm:tracking-[0.25em]">
                                WHERE THE MAP DOES
                            </span>

                        </div>

                        <div className="relative">

                            <h1 className="beyond-reveal beyond-delay-1 select-none whitespace-nowrap font-heading text-[clamp(4.5rem,18vw,17rem)] font-normal leading-[0.8] tracking-[-0.075em] text-primary sm:text-[clamp(6rem,18vw,17rem)] md:leading-[0.72]">
                                BEYOND
                            </h1>

                            <span className="pointer-events-none absolute -right-1 top-[-30px] hidden font-body text-[9px] font-bold tracking-[0.2em] text-muted md:block">
                                KEEP WANDERING ↗
                            </span>

                        </div>

                        {/* Supporting Content */}

                        <div className="beyond-reveal beyond-delay-2 mt-10 flex flex-col justify-between gap-10 sm:mt-12 md:mt-16 md:flex-row md:items-end">

                            <div className="max-w-sm">

                                <p className="text-xs leading-6 text-muted sm:text-sm sm:leading-7 md:text-base md:leading-8">
                                    Find extraordinary destinations, follow your curiosity and discover experiences beyond the ordinary.
                                </p>

                                <a
                                    href="#explore"
                                    className="group mt-6 inline-flex items-center gap-4 border-b border-primary pb-3 text-[10px] font-extrabold tracking-[0.08em] text-primary transition-all duration-300 hover:gap-8 sm:mt-8 sm:text-xs"
                                >
                                    EXPLORE DESTINATIONS

                                    <span className="text-lg transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                                        ↗
                                    </span>

                                </a>

                            </div>

                            <div className="beyond-reveal beyond-delay-3 flex items-end justify-between gap-5 md:gap-14">

                                <div>

                                    <span className="block text-[8px] font-bold tracking-[0.16em] text-muted sm:text-[9px] sm:tracking-[0.2em]">
                                        YOUR NEXT ADVENTURE
                                    </span>

                                    <p className="mt-2 font-heading text-xl italic text-primary sm:mt-3 sm:text-2xl md:text-3xl">
                                        Starts somewhere.
                                    </p>

                                </div>

                                <span className="hidden text-[9px] font-bold tracking-[0.2em] text-muted sm:block">
                                    NO LIMITS · JUST POSSIBILITIES
                                </span>

                            </div>

                        </div>

                    </div>

                    {/* Bottom Information Bar */}

                    <div className="relative z-10 pb-5 sm:pb-6">

                        <div className={`${heroContainerClasses} flex items-center justify-between border-t border-primary/20 pt-4 sm:pt-5`}>

                            <div className="flex items-center gap-2 text-[8px] font-bold tracking-[0.12em] text-muted sm:gap-3 sm:text-[10px] sm:tracking-[0.2em]">

                                <span className="text-primary">24°51' N</span>

                                <span className="h-3 w-px bg-primary/30" />

                                <span>67°00' E</span>

                            </div>

                            <a
                                href="#explore"
                                className="group flex items-center gap-2 text-[8px] font-bold tracking-[0.12em] text-muted transition-colors duration-300 hover:text-primary sm:gap-3 sm:text-[10px] sm:tracking-[0.2em]"
                            >
                                SCROLL TO EXPLORE

                                <span className="transition-transform duration-300 group-hover:translate-y-1">
                                    ↓
                                </span>

                            </a>

                        </div>

                    </div>

                </section>

                {/* Featured Destinations */}

                <section id="explore" className="bg-text py-24 md:py-32">
                    <div className="page-container">

                        <div className="mb-14 flex flex-col gap-5 md:mb-16 md:flex-row md:items-end md:justify-between">

                            <div>
                                <p className="mb-5 text-xs font-bold tracking-[0.2em] text-primary-light uppercase">
                                    CURATED DESTINATIONS
                                </p>

                                <h2 className="max-w-xl font-heading text-5xl leading-[1.05] text-white md:text-7xl">
                                    Places that stay with you.
                                </h2>
                            </div>

                            <p className="max-w-sm text-sm leading-7 text-white/60 md:text-base">
                                From breathtaking coastlines to timeless cities, discover places that inspire unforgettable journeys.
                            </p>

                        </div>

                        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">

                            {/* Amalfi Coast */}

                            <article className="group">

                                <a href="#" className="block overflow-hidden rounded-xl">
                                    <div className="relative aspect-[4/5] overflow-hidden bg-white/5">

                                        <img
                                            src="/images/home/amalfi.jpg"
                                            alt="Amalfi Coast"
                                            loading="lazy"
                                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                                        />

                                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10" />

                                        <span className="absolute left-5 top-5 rounded-full border border-white/30 bg-black/20 px-4 py-2 text-[10px] font-semibold tracking-[0.15em] text-white backdrop-blur-md">
                                            ITALY
                                        </span>

                                    </div>
                                </a>

                                <div className="flex items-center justify-between pt-6">

                                    <div>
                                        <h3 className="font-heading text-3xl text-white">
                                            Amalfi Coast
                                        </h3>

                                        <p className="mt-2 text-sm text-white/50">
                                            Coastal beauty & timeless charm
                                        </p>
                                    </div>

                                    <a
                                        href="#"
                                        aria-label="Explore Amalfi Coast"
                                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 text-white transition-all duration-300 group-hover:border-primary group-hover:bg-primary"
                                    >
                                        ↗
                                    </a>

                                </div>

                            </article>

                            {/* Kyoto */}

                            <article className="group">

                                <a href="#" className="block overflow-hidden rounded-xl">
                                    <div className="relative aspect-[4/5] overflow-hidden bg-white/5">

                                        <img
                                            src="/images/home/kyoto.jpg"
                                            alt="Kyoto"
                                            loading="lazy"
                                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                                        />

                                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10" />

                                        <span className="absolute left-5 top-5 rounded-full border border-white/30 bg-black/20 px-4 py-2 text-[10px] font-semibold tracking-[0.15em] text-white backdrop-blur-md">
                                            JAPAN
                                        </span>

                                    </div>
                                </a>

                                <div className="flex items-center justify-between pt-6">

                                    <div>
                                        <h3 className="font-heading text-3xl text-white">
                                            Kyoto
                                        </h3>

                                        <p className="mt-2 text-sm text-white/50">
                                            Ancient traditions & quiet beauty
                                        </p>
                                    </div>

                                    <a
                                        href="#"
                                        aria-label="Explore Kyoto"
                                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 text-white transition-all duration-300 group-hover:border-primary group-hover:bg-primary"
                                    >
                                        ↗
                                    </a>

                                </div>

                            </article>

                            {/* Cappadocia */}

                            <article className="group">

                                <a href="#" className="block overflow-hidden rounded-xl">
                                    <div className="relative aspect-[4/5] overflow-hidden bg-white/5">

                                        <img
                                            src="/images/home/cappadocia.jpg"
                                            alt="Cappadocia"
                                            loading="lazy"
                                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                                        />

                                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10" />

                                        <span className="absolute left-5 top-5 rounded-full border border-white/30 bg-black/20 px-4 py-2 text-[10px] font-semibold tracking-[0.15em] text-white backdrop-blur-md">
                                            TÜRKIYE
                                        </span>

                                    </div>
                                </a>

                                <div className="flex items-center justify-between pt-6">

                                    <div>
                                        <h3 className="font-heading text-3xl text-white">
                                            Cappadocia
                                        </h3>

                                        <p className="mt-2 text-sm text-white/50">
                                            Otherworldly landscapes & adventure
                                        </p>
                                    </div>

                                    <a
                                        href="#"
                                        aria-label="Explore Cappadocia"
                                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 text-white transition-all duration-300 group-hover:border-primary group-hover:bg-primary"
                                    >
                                        ↗
                                    </a>

                                </div>

                            </article>

                        </div>

                        <div className="mt-16 flex flex-col gap-6 border-t border-white/15 pt-8 sm:flex-row sm:items-center sm:justify-between">

                            <p className="text-xs font-semibold tracking-[0.15em] text-white/50">
                                YOUR NEXT ADVENTURE STARTS HERE.
                            </p>

                            <a
                                href="#"
                                className="group flex items-center gap-3 text-sm font-semibold text-white transition-colors hover:text-primary-light"
                            >
                                Discover all destinations

                                <span className="transition-transform duration-300 group-hover:translate-x-1">
                                    ↗
                                </span>
                            </a>

                        </div>

                    </div>
                </section>

                {/* Why WanderWay */}

                <section id="about" className="relative overflow-hidden bg-primary py-24 text-white md:py-32">

                    <div aria-hidden="true" className="pointer-events-none absolute right-8 top-20 hidden font-heading text-[360px] leading-none text-white/[0.035] lg:block">
                        W
                    </div>

                    <div className="page-container relative">

                        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">

                            <div className="lg:col-span-5">
                                <span className="mb-7 flex items-center gap-3 text-[10px] font-extrabold tracking-[4px] text-white/70">
                                    <span className="h-[7px] w-[7px] rounded-full bg-accent shadow-[0_0_12px_#C7F464]" />
                                    WHY WANDERWAY
                                </span>

                                <h2 className="max-w-xl text-6xl leading-[0.98] md:text-7xl xl:text-8xl">
                                    Travel, with a little more <span className="italic text-accent">meaning.</span>
                                </h2>

                                <p className="mt-8 max-w-md text-sm leading-7 text-white/70 md:text-base">
                                    The best journeys start with a feeling, not a checklist. We bring the places,
                                    stories and small details together so you can find the trip that feels like yours.
                                </p>

                                <span className="mt-10 inline-flex items-center gap-3 border-t border-white/25 pt-4 text-[10px] font-bold tracking-[2px] text-white/60">
                                    <span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent" />
                                    MADE FOR THE WAY YOU WANT TO GO
                                </span>
                            </div>

                            <div aria-hidden="true" className="group relative mx-auto flex aspect-square w-full max-w-[420px] items-center justify-center lg:col-span-7">
                                <span className="absolute inset-[8%] rounded-full border border-white/20 transition-transform duration-700 group-hover:scale-[0.96]" />
                                <span className="absolute inset-[20%] rounded-full border border-white/15 transition-transform duration-700 group-hover:scale-105" />
                                <span className="absolute inset-[32%] rounded-full border border-white/10" />
                                <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-white/10" />
                                <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-white/10" />
                                <span className="relative flex flex-col items-center text-center">
                                    <span className="font-heading text-8xl leading-none text-accent transition-transform duration-500 group-hover:scale-105">01</span>
                                    <span className="mt-4 text-[9px] font-extrabold tracking-[3px] text-white/65">A WORLD, MORE PERSONAL</span>
                                </span>
                                <span className="absolute right-[8%] top-[20%] h-2 w-2 rounded-full bg-accent" />
                                <span className="absolute bottom-[18%] left-[14%] text-[9px] font-bold tracking-[2px] text-white/45">GO BEYOND THE FAMILIAR</span>
                            </div>

                        </div>

                        <div className="mt-16 border-y border-white/20 md:mt-24">

                            <article className="group grid grid-cols-[42px_1fr] gap-x-4 border-b border-white/20 py-6 transition-colors duration-300 hover:border-accent/70 sm:grid-cols-[64px_1fr] sm:gap-x-6 md:py-8">
                                <span className="pt-1 font-heading text-3xl leading-none text-accent/80 transition-colors duration-300 group-hover:text-accent sm:text-4xl">01</span>
                                <div>
                                    <div className="flex items-center justify-between gap-4">
                                        <h3 className="font-heading text-3xl leading-tight transition-transform duration-300 group-hover:translate-x-1 sm:text-4xl md:text-5xl">
                                            A point of view, not a pile of options.
                                        </h3>
                                        <span aria-hidden="true" className="shrink-0 text-accent opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">↗</span>
                                    </div>
                                    <p className="mt-2 max-w-2xl text-xs leading-6 text-white/65 sm:text-sm">
                                        Thoughtfully chosen places make it easier to find somewhere that speaks to you.
                                    </p>
                                </div>
                            </article>

                            <article className="group grid grid-cols-[42px_1fr] gap-x-4 border-b border-white/20 py-6 transition-colors duration-300 hover:border-accent/70 sm:grid-cols-[64px_1fr] sm:gap-x-6 md:py-8">
                                <span className="pt-1 font-heading text-3xl leading-none text-accent/80 transition-colors duration-300 group-hover:text-accent sm:text-4xl">02</span>
                                <div>
                                    <div className="flex items-center justify-between gap-4">
                                        <h3 className="font-heading text-3xl leading-tight transition-transform duration-300 group-hover:translate-x-1 sm:text-4xl md:text-5xl">
                                            The details that bring a place to life.
                                        </h3>
                                        <span aria-hidden="true" className="shrink-0 text-accent opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">↗</span>
                                    </div>
                                    <p className="mt-2 max-w-2xl text-xs leading-6 text-white/65 sm:text-sm">
                                        Go beyond the postcard with ideas rooted in local character and a sense of discovery.
                                    </p>
                                </div>
                            </article>

                            <article className="group grid grid-cols-[42px_1fr] gap-x-4 py-6 transition-colors duration-300 sm:grid-cols-[64px_1fr] sm:gap-x-6 md:py-8">
                                <span className="pt-1 font-heading text-3xl leading-none text-accent/80 transition-colors duration-300 group-hover:text-accent sm:text-4xl">03</span>
                                <div>
                                    <div className="flex items-center justify-between gap-4">
                                        <h3 className="font-heading text-3xl leading-tight transition-transform duration-300 group-hover:translate-x-1 sm:text-4xl md:text-5xl">
                                            Your journey, on your terms.
                                        </h3>
                                        <span aria-hidden="true" className="shrink-0 text-accent opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">↗</span>
                                    </div>
                                    <p className="mt-2 max-w-2xl text-xs leading-6 text-white/65 sm:text-sm">
                                        Follow a spark, take the scenic route and make room for the unexpected.
                                    </p>
                                </div>
                            </article>

                        </div>

                    </div>

                </section>

                {/* How It Works */}

                <section id="plan" className="bg-background py-24 md:py-32">

                    <div className="page-container">

                        <div className="mb-14 grid gap-6 md:mb-20 md:grid-cols-[1fr_auto] md:items-end">

                            <div>
                                <span className="mb-5 flex items-center gap-3 text-[10px] font-extrabold tracking-[4px] text-primary">
                                    <span className="h-[7px] w-[7px] rounded-full bg-accent" />
                                    HOW IT WORKS
                                </span>
                                <h2 className="max-w-2xl text-5xl leading-[1.02] text-text md:text-6xl">
                                    From first thought to <span className="italic text-primary">faraway.</span>
                                </h2>
                            </div>

                            <p className="max-w-sm text-sm leading-7 text-muted md:pb-1">
                                A little inspiration goes a long way. Find a place, follow what moves you, and shape a trip that feels entirely your own.
                            </p>

                        </div>

                        <div className="relative grid gap-10 before:absolute before:bottom-6 before:left-[19px] before:top-5 before:w-px before:bg-border before:content-[''] md:grid-cols-3 md:gap-10 md:before:bottom-auto md:before:left-[16.666%] md:before:right-[16.666%] md:before:top-5 md:before:h-px md:before:w-auto">

                            <article className="group relative pl-14 md:pl-0">
                                <div className="relative z-10 mb-6 flex items-center gap-4 md:mb-10 md:justify-center">
                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-border bg-background font-heading text-xl leading-none text-primary transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-accent group-hover:bg-accent group-hover:text-text motion-reduce:transition-none">
                                        01
                                    </span>
                                    <span className="text-[9px] font-extrabold tracking-[2px] text-muted md:absolute md:left-[calc(50%+28px)] md:top-1/2 md:-translate-y-1/2 md:whitespace-nowrap">DISCOVER</span>
                                </div>
                                <h3 className="font-heading text-4xl leading-none text-text transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none md:text-5xl">Find your place.</h3>
                                <p className="mt-4 max-w-sm text-sm leading-7 text-muted">
                                    Start with a destination that catches your eye, or a feeling you want to find.
                                </p>
                                <a href="#explore" className="mt-7 inline-flex items-center gap-2 text-xs font-extrabold text-primary transition-colors hover:text-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
                                    Browse destinations
                                    <span aria-hidden="true" className="text-accent transition-transform duration-300 group-hover:translate-x-1">→</span>
                                </a>
                            </article>

                            <article className="group relative pl-14 md:pl-0">
                                <div className="relative z-10 mb-6 flex items-center gap-4 md:mb-10 md:justify-center">
                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-border bg-background font-heading text-xl leading-none text-primary transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-accent group-hover:bg-accent group-hover:text-text motion-reduce:transition-none">
                                        02
                                    </span>
                                    <span className="text-[9px] font-extrabold tracking-[2px] text-muted md:absolute md:left-[calc(50%+28px)] md:top-1/2 md:-translate-y-1/2 md:whitespace-nowrap">EXPLORE</span>
                                </div>
                                <h3 className="font-heading text-4xl leading-none text-text transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none md:text-5xl">Follow a feeling.</h3>
                                <p className="mt-4 max-w-sm text-sm leading-7 text-muted">
                                    Discover experiences and local stories that make the journey more than a pin on a map.
                                </p>
                                <a href="#experiences" className="mt-7 inline-flex items-center gap-2 text-xs font-extrabold text-primary transition-colors hover:text-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
                                    Explore experiences
                                    <span aria-hidden="true" className="text-accent transition-transform duration-300 group-hover:translate-x-1">→</span>
                                </a>
                            </article>

                            <article className="group relative pl-14 md:pl-0">
                                <div className="relative z-10 mb-6 flex items-center gap-4 md:mb-10 md:justify-center">
                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-border bg-background font-heading text-xl leading-none text-primary transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-accent group-hover:bg-accent group-hover:text-text motion-reduce:transition-none">
                                        03
                                    </span>
                                    <span className="text-[9px] font-extrabold tracking-[2px] text-muted md:absolute md:left-[calc(50%+28px)] md:top-1/2 md:-translate-y-1/2 md:whitespace-nowrap">MAKE IT YOURS</span>
                                </div>
                                <h3 className="font-heading text-4xl leading-none text-text transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none md:text-5xl">Make it yours.</h3>
                                <p className="mt-4 max-w-sm text-sm leading-7 text-muted">
                                    Gather inspiration, set your own pace and leave a little space for the unexpected.
                                </p>
                                <a href="#explore" className="mt-7 inline-flex items-center gap-2 text-xs font-extrabold text-primary transition-colors hover:text-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
                                    Find your inspiration
                                    <span aria-hidden="true" className="text-accent transition-transform duration-300 group-hover:translate-x-1">→</span>
                                </a>
                            </article>

                        </div>

                    </div>

                </section>

                {/* Travel Experiences */}

                <section id="experiences" className="relative overflow-hidden bg-text py-24 text-white md:py-32">

                    <div aria-hidden="true" className="pointer-events-none absolute right-[8%] top-24 hidden h-80 w-80 rotate-45 border border-white/[0.05] lg:block">
                        <span className="absolute inset-8 border border-white/[0.04]" />
                    </div>

                    <div className="page-container relative">

                        <div className="mb-12 grid gap-8 md:mb-16 md:grid-cols-12 md:items-end">

                            <div className="md:col-span-8">
                                <span className="mb-5 flex items-center gap-3 text-[10px] font-extrabold tracking-[4px] text-white/60">
                                    <span className="h-[7px] w-[7px] rounded-full bg-accent" />
                                    FOUR WAYS TO WANDER
                                </span>
                                <h2 className="max-w-4xl text-5xl leading-[0.98] md:text-7xl xl:text-8xl">
                                    A world of ways to <span className="italic text-accent">wander.</span>
                                </h2>
                            </div>

                            <div className="md:col-span-3 md:col-start-10 md:pb-2">
                                <p className="max-w-sm text-sm leading-7 text-white/60">
                                    Not a checklist. A starting point. Choose the rhythm that feels like yours.
                                </p>
                                <span className="mt-5 block text-[9px] font-bold tracking-[2px] text-white/40">01 — 04&nbsp;&nbsp; / &nbsp;&nbsp;CHOOSE YOUR OWN WAY</span>
                            </div>

                        </div>

                        <div className="border-y border-white/20">

                            <a href="#explore" aria-label="Explore mountain escapes" className="group grid grid-cols-[42px_1fr_40px] items-center gap-x-4 border-b border-white/20 py-7 transition-colors duration-300 hover:bg-white/[0.025] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:grid-cols-[58px_1fr_48px] md:grid-cols-[88px_minmax(0,1.25fr)_minmax(200px,0.8fr)_64px] md:gap-8 md:py-9">
                                <span className="font-heading text-3xl leading-none text-accent/80 transition-transform duration-300 group-hover:-translate-y-1 group-hover:text-accent sm:text-4xl md:text-5xl">01</span>
                                <div>
                                    <span className="mb-2 block text-[9px] font-extrabold tracking-[2px] text-accent">HIGHER GROUND</span>
                                    <h3 className="font-heading text-4xl leading-[0.95] transition-colors duration-300 group-hover:text-accent sm:text-5xl md:text-6xl">Mountain escapes</h3>
                                    <p className="mt-3 max-w-sm text-xs leading-6 text-white/55 md:hidden">High-altitude air. Quiet trails. A slower kind of wonder.</p>
                                </div>
                                <p className="hidden max-w-xs text-sm leading-7 text-white/55 md:block">High-altitude air. Quiet trails. A slower kind of wonder.</p>
                                <span aria-hidden="true" className="relative ml-auto block h-10 w-10 transition-transform duration-500 group-hover:-translate-y-1 md:ml-0">
                                    <span className="absolute bottom-1 left-1 h-7 w-7 rotate-45 border-l border-t border-accent" />
                                    <span className="absolute bottom-1 right-0 h-5 w-5 rotate-45 border-l border-t border-white/45" />
                                </span>
                            </a>

                            <a href="#explore" aria-label="Explore coastal adventures" className="group grid grid-cols-[42px_1fr_40px] items-center gap-x-4 border-b border-white/20 py-7 transition-colors duration-300 hover:bg-white/[0.025] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:grid-cols-[58px_1fr_48px] md:grid-cols-[88px_minmax(0,1.25fr)_minmax(200px,0.8fr)_64px] md:gap-8 md:py-9">
                                <span className="font-heading text-3xl leading-none text-primary-light transition-transform duration-300 group-hover:-translate-y-1 group-hover:text-accent sm:text-4xl md:text-5xl">02</span>
                                <div>
                                    <span className="mb-2 block text-[9px] font-extrabold tracking-[2px] text-primary-light">SALT IN THE AIR</span>
                                    <h3 className="font-heading text-4xl italic leading-[0.95] transition-colors duration-300 group-hover:text-accent sm:text-5xl md:text-6xl">Coastal adventures</h3>
                                    <p className="mt-3 max-w-sm text-xs leading-6 text-white/55 md:hidden">Salt on the breeze and nowhere else you need to be.</p>
                                </div>
                                <p className="hidden max-w-xs text-sm leading-7 text-white/55 md:block">Salt on the breeze and nowhere else you need to be.</p>
                                <span aria-hidden="true" className="ml-auto flex w-10 flex-col gap-[5px] transition-transform duration-500 group-hover:translate-x-1 md:ml-0">
                                    <span className="h-px w-10 bg-primary-light" />
                                    <span className="h-px w-7 bg-primary-light/70" />
                                    <span className="h-px w-4 bg-primary-light/40" />
                                </span>
                            </a>

                            <a href="#explore" aria-label="Explore cultural journeys" className="group grid grid-cols-[42px_1fr_40px] items-center gap-x-4 border-b border-white/20 py-7 transition-colors duration-300 hover:bg-white/[0.025] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:grid-cols-[58px_1fr_48px] md:grid-cols-[88px_minmax(0,1.25fr)_minmax(200px,0.8fr)_64px] md:gap-8 md:py-9">
                                <span className="font-heading text-3xl leading-none text-white/50 transition-transform duration-300 group-hover:-translate-y-1 group-hover:text-accent sm:text-4xl md:text-5xl">03</span>
                                <div>
                                    <span className="mb-2 block text-[9px] font-extrabold tracking-[2px] text-white/50">ROOTED IN PLACE</span>
                                    <h3 className="font-heading text-4xl leading-[0.95] transition-colors duration-300 group-hover:text-accent sm:text-5xl md:text-6xl">Cultural journeys</h3>
                                    <p className="mt-3 max-w-sm text-xs leading-6 text-white/55 md:hidden">Local rituals, old streets, and stories carried forward.</p>
                                </div>
                                <p className="hidden max-w-xs text-sm leading-7 text-white/55 md:block">Local rituals, old streets, and stories carried forward.</p>
                                <span aria-hidden="true" className="relative ml-auto flex h-10 w-10 items-center justify-center transition-transform duration-500 group-hover:rotate-6 md:ml-0">
                                    <span className="absolute inset-1 border border-white/50 transition-colors duration-300 group-hover:border-accent" />
                                    <span className="h-3 w-3 border border-accent/80" />
                                </span>
                            </a>

                            <a href="#explore" aria-label="Explore outdoor adventures" className="group grid grid-cols-[42px_1fr_40px] items-center gap-x-4 py-7 transition-colors duration-300 hover:bg-white/[0.025] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:grid-cols-[58px_1fr_48px] md:grid-cols-[88px_minmax(0,1.25fr)_minmax(200px,0.8fr)_64px] md:gap-8 md:py-9">
                                <span className="font-heading text-3xl leading-none text-accent/80 transition-transform duration-300 group-hover:-translate-y-1 group-hover:text-accent sm:text-4xl md:text-5xl">04</span>
                                <div>
                                    <span className="mb-2 block text-[9px] font-extrabold tracking-[2px] text-accent/80">TAKE THE LONG WAY</span>
                                    <h3 className="font-heading text-4xl leading-[0.95] transition-colors duration-300 group-hover:text-accent sm:text-5xl md:text-6xl">Outdoor exploration</h3>
                                    <p className="mt-3 max-w-sm text-xs leading-6 text-white/55 md:hidden">Take the path that leads past the edge of the map.</p>
                                </div>
                                <p className="hidden max-w-xs text-sm leading-7 text-white/55 md:block">Take the path that leads past the edge of the map.</p>
                                <span aria-hidden="true" className="relative ml-auto block h-10 w-10 rotate-45 border border-accent/70 transition-transform duration-500 group-hover:rotate-[55deg] md:ml-0">
                                    <span className="absolute inset-2 border border-white/40" />
                                </span>
                            </a>

                        </div>

                    </div>

                </section>

                {/* Final CTA */}

                <section className="relative overflow-hidden bg-[#F1EEE7] py-24 md:py-36">

                    <div className="page-container relative">

                        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none">
                            <span className="font-heading text-[220px] md:text-[340px] leading-none text-primary/[0.035]">
                                02
                            </span>
                        </div>

                        <div className="relative flex flex-col items-center text-center">

                            <p className="mb-8 text-[10px] md:text-xs font-bold tracking-[0.3em] text-primary uppercase">
                                THE WORLD IS YOURS
                            </p>

                            <h2 className="max-w-4xl font-heading text-5xl leading-[1.05] font-normal text-text sm:text-6xl md:text-7xl lg:text-[88px]">
                                Where will you go
                                <span className="block italic text-primary">
                                    next?
                                </span>
                            </h2>

                            <p className="mt-8 max-w-lg text-sm leading-7 text-muted md:text-base md:leading-8">
                                The world is full of extraordinary places. Find your next destination and make memories that last a lifetime.
                            </p>

                            <a
                                href="#explore"
                                className="group mt-10 inline-flex items-center gap-5 rounded-full bg-primary px-8 py-4 text-sm font-bold text-white transition-all duration-300 hover:bg-text hover:-translate-y-1"
                            >
                                <span>Explore Destinations</span>

                                <span className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                                    ↗
                                </span>

                            </a>

                        </div>

                        <div className="relative mt-24 flex flex-col items-center justify-between gap-4 border-t border-primary/20 pt-6 sm:flex-row">

                            <span className="text-[9px] font-bold tracking-[0.25em] text-primary/70">
                                DISCOVER MORE
                            </span>

                            <span className="text-[9px] font-bold tracking-[0.2em] text-primary/70">
                                WANDERWAY · EXPLORE BEYOND
                            </span>

                        </div>

                    </div>

                </section>

            </main>

            <Footer />
        </>
    )
}

export default Home
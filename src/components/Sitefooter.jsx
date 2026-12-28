import { Link } from "react-router-dom"

function Footer() {
    const currentYear = new Date().getFullYear()

    return (
        <footer className="overflow-hidden bg-[#263F4D] text-background">
            <div className="page-container [--container-width:1320px] [--page-gutter:60px] max-[1023px]:[--page-gutter:35px] max-[600px]:[--page-gutter:21px]">
                <div className="flex items-center justify-between gap-5 border-b border-background/15 py-3 sm:py-4">
                    <p className="flex items-center gap-3 font-body text-[7px] font-extrabold tracking-[0.18em] text-background/60 sm:gap-4 sm:text-[9px] sm:tracking-[0.22em]">
                        <span aria-hidden="true" className="h-px w-6 bg-background/35 sm:w-9" />
                        WANDERWAY&nbsp; / &nbsp;FIELD NOTES
                    </p>
                    <span className="font-body text-[7px] font-bold tracking-[0.14em] text-background/40 sm:text-[9px] sm:tracking-[0.18em]">
                        DESTINATIONS · JOURNEYS · DISCOVERY
                    </span>
                </div>

                <div className="border-b border-background/15 py-8 sm:py-9 lg:py-12">
                    <Link
                        to="/"
                        aria-label="WanderWay home"
                        className="block w-fit max-w-full font-heading text-[clamp(3.2rem,12.2vw,10.6rem)] leading-[0.78] tracking-[-0.075em] text-background transition-colors duration-300 hover:text-background/85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-background max-[400px]:text-[clamp(2.56rem,11.2vw,3.2rem)] sm:text-[clamp(4.8rem,11.2vw,10.6rem)] motion-reduce:transition-none"
                    >
                        WANDER<span className="italic text-background/85">WAY</span>
                    </Link>
                </div>

                <div className="grid gap-8 py-7 sm:py-8 lg:grid-cols-12 lg:gap-7 lg:py-9">
                    <div className="lg:col-span-4">
                        <p className="font-body text-[8px] font-extrabold tracking-[0.2em] text-background/55 sm:text-[9px]">
                            A WORLD TO GET LOST IN
                        </p>
                        <p className="mt-3 max-w-[390px] font-heading text-[clamp(1.5rem,2.2vw,1.9rem)] leading-[1.1] text-background/90">
                            Discover remarkable destinations. Shape a journey that feels like your own.
                        </p>
                    </div>

                    <nav aria-label="Footer navigation" className="lg:col-span-7 lg:col-start-6">
                        <ul className="grid grid-cols-2 border-t border-background/15 sm:grid-cols-5">
                            <li className="border-b border-background/15">
                                <Link
                                    to="/"
                                    className="group block py-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-background sm:py-4"
                                >
                                    <span className="block font-body text-[8px] font-bold tracking-[0.12em] text-background/45">01</span>
                                    <span className="mt-1.5 inline-block font-heading text-[17px] text-background/80 transition-colors duration-200 group-hover:text-background group-focus-visible:text-background motion-reduce:transition-none">Home</span>
                                </Link>
                            </li>
                            <li className="border-b border-background/15">
                                <Link
                                    to="/explore"
                                    className="group block py-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-background sm:py-4"
                                >
                                    <span className="block font-body text-[8px] font-bold tracking-[0.12em] text-background/45">02</span>
                                    <span className="mt-1.5 inline-block font-heading text-[17px] text-background/80 transition-colors duration-200 group-hover:text-background group-focus-visible:text-background motion-reduce:transition-none">Explore</span>
                                </Link>
                            </li>
                            <li className="border-b border-background/15">
                                <Link
                                    to="/plan-trip"
                                    className="group block py-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-background sm:py-4"
                                >
                                    <span className="block font-body text-[8px] font-bold tracking-[0.12em] text-background/45">03</span>
                                    <span className="mt-1.5 inline-block font-heading text-[17px] text-background/80 transition-colors duration-200 group-hover:text-background group-focus-visible:text-background motion-reduce:transition-none">Plan a Trip</span>
                                </Link>
                            </li>
                            <li className="border-b border-background/15">
                                <Link
                                    to="/about"
                                    className="group block py-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-background sm:py-4"
                                >
                                    <span className="block font-body text-[8px] font-bold tracking-[0.12em] text-background/45">04</span>
                                    <span className="mt-1.5 inline-block font-heading text-[17px] text-background/80 transition-colors duration-200 group-hover:text-background group-focus-visible:text-background motion-reduce:transition-none">About</span>
                                </Link>
                            </li>
                            <li className="border-b border-background/15">
                                <Link
                                    to="/contact"
                                    className="group block py-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-background sm:py-4"
                                >
                                    <span className="block font-body text-[8px] font-bold tracking-[0.12em] text-background/45">05</span>
                                    <span className="mt-1.5 inline-block font-heading text-[17px] text-background/80 transition-colors duration-200 group-hover:text-background group-focus-visible:text-background motion-reduce:transition-none">Contact</span>
                                </Link>
                            </li>
                        </ul>
                    </nav>
                </div>

                <div className="flex flex-col gap-2 border-t border-background/15 py-3 font-body text-[7px] font-bold tracking-[0.12em] text-background/45 sm:flex-row sm:items-center sm:justify-between sm:gap-5 sm:py-4 sm:text-[8px] sm:tracking-[0.16em]">
                    <p>© {currentYear} WANDERWAY. ALL RIGHTS RESERVED.</p>
                    <p>THE JOURNEY IS YOURS TO MAKE.</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer

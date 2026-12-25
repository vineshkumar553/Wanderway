import Navbar from "../components/Navbar"
import Footer from "../components/Sitefooter"

function PlanTrip() {
    return (
        <>
            <Navbar />

            <main>
                <style>{`
                    .plan-hero {
                        position: relative;
                        min-height: min(840px, 100svh);
                        overflow: hidden;
                        background: #e9e4da;
                        color: #202c35;
                    }

                    .plan-hero::before {
                        position: absolute;
                        inset: 0;
                        pointer-events: none;
                        background: linear-gradient(90deg, transparent calc(50% - 1px), rgba(49, 92, 117, 0.045) 50%, transparent calc(50% + 1px));
                        content: "";
                    }

                    .plan-hero-inner {
                        position: relative;
                        display: grid;
                        grid-template-columns: minmax(0, 1.15fr) minmax(300px, 0.75fr);
                        align-items: center;
                        gap: clamp(48px, 7vw, 112px);
                        width: min(100% - 120px, 1320px);
                        min-height: min(840px, 100svh);
                        margin-inline: auto;
                        padding-block: 124px 64px;
                    }

                    .plan-copy {
                        position: relative;
                        z-index: 1;
                        padding-block: 20px;
                    }

                    .plan-eyebrow {
                        display: flex;
                        align-items: center;
                        gap: 13px;
                        margin-bottom: clamp(27px, 3vw, 42px);
                        color: #315c75;
                        font: 800 10px/1.2 'Manrope', sans-serif;
                        letter-spacing: 2.4px;
                    }

                    .plan-eyebrow::before {
                        width: 30px;
                        height: 1px;
                        background: #315c75;
                        content: "";
                    }

                    .plan-title {
                        max-width: 760px;
                        font: 400 clamp(66px, 7.6vw, 112px)/0.88 'Instrument Serif', serif;
                        letter-spacing: -0.055em;
                    }

                    .plan-title span {
                        display: block;
                        white-space: nowrap;
                    }

                    .plan-title .plan-title-last {
                        color: #315c75;
                        font-style: italic;
                    }

                    .plan-description {
                        max-width: 420px;
                        margin-top: clamp(25px, 3vw, 38px);
                        color: #52616a;
                        font: 500 14px/1.9 'Manrope', sans-serif;
                    }

                    .plan-cta {
                        display: inline-flex;
                        min-height: 58px;
                        align-items: center;
                        justify-content: space-between;
                        gap: 24px;
                        margin-top: 32px;
                        padding: 7px 8px 7px 22px;
                        border: 1px solid #315c75;
                        border-radius: 999px;
                        background: #315c75;
                        color: #f1eee7;
                        font: 800 10px/1 'Manrope', sans-serif;
                        letter-spacing: 1.25px;
                        transition: background 180ms ease, transform 180ms ease;
                    }

                    .plan-cta:hover {
                        transform: translateY(-2px);
                        background: #26495e;
                    }

                    .plan-cta:focus-visible {
                        outline: 2px solid #202c35;
                        outline-offset: 4px;
                    }

                    .plan-cta-arrow {
                        display: grid;
                        width: 40px;
                        height: 40px;
                        place-items: center;
                        border-radius: 50%;
                        background: #f1eee7;
                        color: #315c75;
                        font: 500 19px/1 'Manrope', sans-serif;
                        transition: transform 180ms ease;
                    }

                    .plan-cta:hover .plan-cta-arrow {
                        transform: translateX(2px);
                    }

                    .plan-journal {
                        position: relative;
                        display: grid;
                        grid-template-rows: auto auto minmax(80px, 1fr) auto auto;
                        align-content: stretch;
                        gap: 18px;
                        min-height: 490px;
                        overflow: hidden;
                        padding: 29px 30px 25px;
                        border: 1px solid rgba(49, 92, 117, 0.3);
                        background: #f1eee7;
                        color: #202c35;
                    }

                    .plan-journal-heading,
                    .plan-journal-footer {
                        position: relative;
                        z-index: 1;
                        display: flex;
                        align-items: center;
                        justify-content: space-between;
                        gap: 16px;
                        font: 800 8px/1.5 'Manrope', sans-serif;
                        letter-spacing: 1.55px;
                    }

                    .plan-journal-heading span:last-child {
                        color: #315c75;
                    }

                    .plan-journal-title {
                        position: relative;
                        z-index: 1;
                        font: 400 clamp(60px, 6.1vw, 78px)/0.79 'Instrument Serif', serif;
                        letter-spacing: -0.055em;
                    }

                    .plan-journal-title span {
                        display: block;
                        white-space: nowrap;
                    }

                    .plan-journal-title span:last-child {
                        color: #315c75;
                        font-style: italic;
                    }

                    .plan-route {
                        align-self: stretch;
                        width: 100%;
                        min-height: 94px;
                        overflow: visible;
                    }

                    .plan-route path {
                        fill: none;
                        stroke: rgba(49, 92, 117, 0.56);
                        stroke-width: 1.35;
                        vector-effect: non-scaling-stroke;
                    }

                    .plan-route-marker {
                        fill: #f1eee7;
                        stroke: #315c75;
                        stroke-width: 1.5;
                        vector-effect: non-scaling-stroke;
                    }

                    .plan-route-center {
                        fill: #315c75;
                    }

                    .plan-journal-stops {
                        display: grid;
                        grid-template-columns: repeat(3, minmax(0, 1fr));
                        gap: 8px;
                        margin-top: -6px;
                    }

                    .plan-journal-stop {
                        display: flex;
                        flex-direction: column;
                        gap: 3px;
                        color: #315c75;
                        font: 700 8px/1.35 'Manrope', sans-serif;
                        letter-spacing: 0.85px;
                    }

                    .plan-journal-stop strong {
                        color: #202c35;
                        font-size: 8px;
                        letter-spacing: 0.7px;
                    }

                    .plan-journal-footer {
                        justify-content: flex-start;
                        padding-top: 12px;
                        border-top: 1px solid rgba(49, 92, 117, 0.32);
                        color: #315c75;
                        font-size: 8px;
                        letter-spacing: 1.6px;
                    }

                    @media (min-width: 1440px) {
                        .plan-hero-inner {
                            width: min(100% - 160px, 1320px);
                        }
                    }

                    @media (max-width: 900px) {
                        .plan-hero-inner {
                            grid-template-columns: minmax(0, 1.1fr) minmax(245px, 0.8fr);
                            gap: 36px;
                            width: calc(100% - 70px);
                        }

                        .plan-title {
                            font-size: clamp(60px, 8.3vw, 82px);
                        }

                        .plan-journal {
                            min-height: 410px;
                            padding: 25px 23px 22px;
                            gap: 16px;
                        }

                        .plan-journal-title {
                            font-size: clamp(50px, 7.3vw, 66px);
                        }
                    }

                    @media (max-width: 650px) {
                        .plan-hero {
                            min-height: 0;
                        }

                        .plan-hero::before {
                            background: linear-gradient(180deg, transparent 0, transparent 68%, rgba(49, 92, 117, 0.06) 68.1%, transparent 68.2%);
                        }

                        .plan-hero-inner {
                            grid-template-columns: minmax(0, 1fr);
                            gap: 38px;
                            width: calc(100% - 42px);
                            min-height: 0;
                            padding-block: 125px 42px;
                        }

                        .plan-copy {
                            padding-block: 0;
                        }

                        .plan-eyebrow {
                            margin-bottom: 27px;
                            font-size: 9px;
                            letter-spacing: 2px;
                        }

                        .plan-title {
                            font-size: clamp(58px, 13.2vw, 82px);
                            line-height: 0.91;
                        }

                        .plan-description {
                            max-width: 390px;
                            margin-top: 23px;
                            font-size: 13px;
                            line-height: 1.85;
                        }

                        .plan-cta {
                            min-height: 55px;
                            gap: 18px;
                            margin-top: 25px;
                            padding-left: 19px;
                            font-size: 9px;
                        }

                        .plan-cta-arrow {
                            width: 39px;
                            height: 39px;
                        }

                        .plan-journal {
                            min-height: 330px;
                            padding: 22px 21px 19px;
                            gap: 14px;
                        }

                        .plan-journal-title {
                            font-size: clamp(62px, 17.5vw, 76px);
                        }

                        .plan-route {
                            min-height: 78px;
                        }

                        .plan-journal-stops {
                            gap: 5px;
                        }

                        .plan-journal-stop,
                        .plan-journal-stop strong {
                            font-size: 7px;
                            letter-spacing: 0.45px;
                        }

                    }

                    @media (prefers-reduced-motion: reduce) {
                        .plan-cta,
                        .plan-cta-arrow {
                            transition: none;
                        }
                    }
                `}</style>
                <section className="plan-hero" id="plan" aria-labelledby="plan-title">
                    <div className="plan-hero-inner">
                        <div className="plan-copy">
                            <p className="plan-eyebrow">THE ART OF TRAVEL</p>
                            <h1 className="plan-title" id="plan-title">
                                <span>Every Journey</span>
                                <span>Begins With</span>
                                <span className="plan-title-last">a Dream.</span>
                            </h1>
                            <p className="plan-description">
                                Your next adventure deserves more than an ordinary plan. Discover your possibilities, shape your experiences, and create a journey that is uniquely yours.
                            </p>
                            <a className="plan-cta" href="#plan">
                                <span>BEGIN YOUR JOURNEY <span aria-hidden="true">→</span></span>
                                <span className="plan-cta-arrow" aria-hidden="true">↗</span>
                            </a>
                        </div>

                        <aside className="plan-journal" aria-label="A three-part journey journal">
                            <div className="plan-journal-heading">
                                <span>THE JOURNEY JOURNAL</span>
                                <span>NO. 01</span>
                            </div>
                            <h2 className="plan-journal-title">
                                <span>Take the</span>
                                <span>long way.</span>
                            </h2>
                            <svg className="plan-route" viewBox="0 0 320 110" preserveAspectRatio="none" aria-hidden="true">
                                <path d="M 13 83 C 63 83, 75 29, 160 48 S 252 92, 307 23" />
                                <circle className="plan-route-marker" cx="13" cy="83" r="5.5" />
                                <circle className="plan-route-center" cx="13" cy="83" r="1.8" />
                                <circle className="plan-route-marker" cx="160" cy="48" r="5.5" />
                                <circle className="plan-route-center" cx="160" cy="48" r="1.8" />
                                <circle className="plan-route-marker" cx="307" cy="23" r="5.5" />
                                <circle className="plan-route-center" cx="307" cy="23" r="1.8" />
                            </svg>
                            <div className="plan-journal-stops">
                                <p className="plan-journal-stop"><span>01 —</span><strong>DISCOVER</strong></p>
                                <p className="plan-journal-stop"><span>02 —</span><strong>WANDER</strong></p>
                                <p className="plan-journal-stop"><span>03 —</span><strong>REMEMBER</strong></p>
                            </div>
                            <div className="plan-journal-footer">
                                <span>A JOURNEY OF YOUR OWN</span>
                            </div>
                        </aside>
                    </div>
                </section>
            </main>

            <Footer />
        </>
    )
}

export default PlanTrip
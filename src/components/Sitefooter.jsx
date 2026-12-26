import { Link } from 'react-router-dom'

function Footer() {
    return (
        <footer className="ww-night-footer">
            <style>{`
                .ww-night-footer {
                    overflow: hidden;
                    background: #132633;
                    color: var(--color-background);
                }

                .ww-night-footer-inner {
                    width: min(calc(100% - 120px), 1280px);
                    margin-inline: auto;
                }

                .ww-night-footer-topline {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 18px;
                    padding-block: 18px;
                    border-bottom: 1px solid rgba(241, 238, 231, 0.2);
                    color: rgba(241, 238, 231, 0.58);
                    font: 800 8px/1.5 'Manrope', sans-serif;
                    letter-spacing: 1.8px;
                }

                .ww-night-footer-main {
                    display: grid;
                    grid-template-columns: minmax(0, 1.18fr) minmax(0, 0.82fr);
                    gap: clamp(56px, 10vw, 144px);
                    padding-block: 52px 58px;
                }

                .ww-night-brand {
                    min-width: 0;
                }

                .ww-night-wordmark {
                    display: inline-flex;
                    align-items: baseline;
                    gap: 5px;
                    color: var(--color-background);
                    font: 400 clamp(68px, 7.8vw, 112px)/0.78 'Instrument Serif', serif;
                    letter-spacing: -0.07em;
                    white-space: nowrap;
                }

                .ww-night-wordmark-accent {
                    color: #9bbbc9;
                    font: italic 400 0.68em/0.9 'Instrument Serif', serif;
                    letter-spacing: -0.035em;
                }

                .ww-night-wordmark:focus-visible,
                .ww-night-nav-link:focus-visible,
                .ww-night-footer-top:focus-visible {
                    outline: 2px solid #9bbbc9;
                    outline-offset: 5px;
                }

                .ww-night-brand-line {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    margin-top: 22px;
                }

                .ww-night-brand-rule {
                    width: 28px;
                    height: 1px;
                    flex: 0 0 auto;
                    background: #9bbbc9;
                }

                .ww-night-brand-statement {
                    max-width: 300px;
                    color: rgba(241, 238, 231, 0.73);
                    font: 400 20px/1.25 'Instrument Serif', serif;
                }

                .ww-night-brand-note {
                    max-width: 290px;
                    margin-top: 13px;
                    padding-left: 40px;
                    color: rgba(241, 238, 231, 0.5);
                    font: 500 9px/1.8 'Manrope', sans-serif;
                }

                .ww-night-section-label {
                    margin-bottom: 17px;
                    color: #9bbbc9;
                    font: 800 8px/1.5 'Manrope', sans-serif;
                    letter-spacing: 1.8px;
                }

                .ww-night-nav {
                    padding: 0;
                    margin: 0;
                    list-style: none;
                    border-top: 1px solid rgba(241, 238, 231, 0.2);
                }

                .ww-night-nav li {
                    border-bottom: 1px solid rgba(241, 238, 231, 0.16);
                }

                .ww-night-nav-link {
                    display: grid;
                    grid-template-columns: 29px minmax(0, 1fr) 16px;
                    min-height: 43px;
                    align-items: center;
                    gap: 8px;
                    color: rgba(241, 238, 231, 0.77);
                    transition: color 180ms ease;
                }

                .ww-night-nav-link:hover {
                    color: #ffffff;
                }

                .ww-night-nav-number {
                    color: rgba(155, 187, 201, 0.74);
                    font: 700 8px/1.5 'Manrope', sans-serif;
                    letter-spacing: 0.8px;
                }

                .ww-night-nav-name {
                    font: 400 20px/1.1 'Instrument Serif', serif;
                }

                .ww-night-nav-arrow {
                    color: #9bbbc9;
                    font: 500 11px/1 'Manrope', sans-serif;
                    opacity: 0;
                    transform: translate(-3px, 3px);
                    transition: opacity 180ms ease, transform 180ms ease;
                }

                .ww-night-nav-link:hover .ww-night-nav-arrow {
                    opacity: 1;
                    transform: translate(0, 0);
                }

                .ww-night-footer-bottom {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 20px;
                    min-height: 62px;
                    border-top: 1px solid rgba(241, 238, 231, 0.2);
                    color: rgba(241, 238, 231, 0.48);
                    font: 700 8px/1.5 'Manrope', sans-serif;
                    letter-spacing: 1.1px;
                }

                .ww-night-footer-bottom-note {
                    color: rgba(241, 238, 231, 0.42);
                    text-align: center;
                }

                .ww-night-footer-top {
                    display: inline-flex;
                    align-items: center;
                    gap: 9px;
                    padding: 7px 0 7px 10px;
                    border: 0;
                    background: transparent;
                    color: rgba(241, 238, 231, 0.7);
                    font: inherit;
                    letter-spacing: inherit;
                    transition: color 180ms ease;
                }

                .ww-night-footer-top:hover {
                    color: var(--color-background);
                }

                .ww-night-footer-top span {
                    color: #9bbbc9;
                    font-size: 13px;
                }

                @media (max-width: 900px) {
                    .ww-night-footer-inner {
                        width: calc(100% - 70px);
                    }

                    .ww-night-footer-main {
                        grid-template-columns: minmax(0, 1fr);
                        gap: 38px;
                    }

                    .ww-night-wordmark {
                        font-size: clamp(90px, 15vw, 132px);
                    }

                    .ww-night-brand-statement {
                        max-width: 420px;
                    }
                }

                @media (max-width: 600px) {
                    .ww-night-footer-inner {
                        width: calc(100% - 42px);
                    }

                    .ww-night-footer-topline {
                        padding-block: 16px;
                        font-size: 7px;
                        letter-spacing: 1px;
                    }

                    .ww-night-footer-topline span:last-child {
                        text-align: right;
                    }

                    .ww-night-footer-main {
                        grid-template-columns: minmax(0, 1fr);
                        gap: 35px;
                        padding-block: 35px 38px;
                    }

                    .ww-night-wordmark {
                        font-size: clamp(66px, 17vw, 96px);
                    }

                    .ww-night-brand-line {
                        margin-top: 17px;
                    }

                    .ww-night-brand-statement {
                        font-size: 19px;
                    }

                    .ww-night-brand-note {
                        margin-top: 10px;
                    }

                    .ww-night-section-label {
                        margin-bottom: 12px;
                    }

                    .ww-night-nav-link {
                        min-height: 43px;
                    }

                    .ww-night-nav-name {
                        font-size: 21px;
                    }

                    .ww-night-nav-arrow {
                        opacity: 1;
                        transform: none;
                    }

                    .ww-night-footer-bottom {
                        min-height: 68px;
                        flex-wrap: wrap;
                        gap: 5px 14px;
                        padding-block: 13px;
                        font-size: 7px;
                        letter-spacing: 0.7px;
                    }

                    .ww-night-footer-bottom-note {
                        order: 1;
                        width: 100%;
                        text-align: left;
                    }
                }

                @media (max-width: 360px) {
                    .ww-night-wordmark {
                        font-size: 62px;
                    }

                    .ww-night-nav-name {
                        font-size: 19px;
                    }
                }

                @media (prefers-reduced-motion: reduce) {
                    .ww-night-nav-link,
                    .ww-night-nav-arrow,
                    .ww-night-footer-top {
                        transition: none;
                    }
                }
            `}</style>

            <div className="ww-night-footer-inner">
                <div className="ww-night-footer-topline">
                    <span>WANDERWAY / THE TRAVEL JOURNAL</span>
                    <span>GO A LITTLE FURTHER</span>
                </div>

                <div className="ww-night-footer-main">
                    <div className="ww-night-brand">
                        <Link to="/" className="ww-night-wordmark" aria-label="WanderWay home">
                            <span>Wander</span><span className="ww-night-wordmark-accent">Way.</span>
                        </Link>
                        <div className="ww-night-brand-line">
                            <span className="ww-night-brand-rule" aria-hidden="true" />
                            <p className="ww-night-brand-statement">For the curious, and the faraway.</p>
                        </div>
                        <p className="ww-night-brand-note">
                            Find your own pace. Leave room for the unexpected.
                        </p>
                    </div>

                    <nav aria-label="Footer navigation">
                        <p className="ww-night-section-label">EXPLORE WANDERWAY</p>
                        <ul className="ww-night-nav">
                            <li>
                                <Link to="/" className="ww-night-nav-link">
                                    <span className="ww-night-nav-number">01</span>
                                    <span className="ww-night-nav-name">Home</span>
                                    <span className="ww-night-nav-arrow" aria-hidden="true">↗</span>
                                </Link>
                            </li>
                            <li>
                                <Link to="/explore" className="ww-night-nav-link">
                                    <span className="ww-night-nav-number">02</span>
                                    <span className="ww-night-nav-name">Explore</span>
                                    <span className="ww-night-nav-arrow" aria-hidden="true">↗</span>
                                </Link>
                            </li>
                            <li>
                                <Link to="/plan-trip" className="ww-night-nav-link">
                                    <span className="ww-night-nav-number">03</span>
                                    <span className="ww-night-nav-name">Plan a Trip</span>
                                    <span className="ww-night-nav-arrow" aria-hidden="true">↗</span>
                                </Link>
                            </li>
                            <li>
                                <Link to="/about" className="ww-night-nav-link">
                                    <span className="ww-night-nav-number">04</span>
                                    <span className="ww-night-nav-name">About</span>
                                    <span className="ww-night-nav-arrow" aria-hidden="true">↗</span>
                                </Link>
                            </li>
                            <li>
                                <Link to="/contact" className="ww-night-nav-link">
                                    <span className="ww-night-nav-number">05</span>
                                    <span className="ww-night-nav-name">Contact</span>
                                    <span className="ww-night-nav-arrow" aria-hidden="true">↗</span>
                                </Link>
                            </li>
                        </ul>
                    </nav>

                </div>

                <div className="ww-night-footer-bottom">
                    <p>© {new Date().getFullYear()} WANDERWAY. ALL RIGHTS RESERVED.</p>
                    <p className="ww-night-footer-bottom-note">A JOURNEY OF YOUR OWN.</p>
                    <button
                        type="button"
                        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                        className="ww-night-footer-top"
                    >
                        BACK TO TOP <span aria-hidden="true">↑</span>
                    </button>
                </div>
            </div>
        </footer>
    )
}

export default Footer

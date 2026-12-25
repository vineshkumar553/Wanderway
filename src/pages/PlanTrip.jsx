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

                    .trip-destination {
                        padding-block: 104px 88px;
                        background: #203b4b;
                        color: #f1eee7;
                    }

                    .trip-details {
                        padding-block: 102px 90px;
                        background: #f1eee7;
                        color: #202c35;
                    }

                    .trip-shell {
                        width: min(calc(100% - 120px), 1200px);
                        margin-inline: auto;
                    }

                    .trip-section-heading {
                        display: flex;
                        align-items: flex-end;
                        justify-content: space-between;
                        gap: clamp(36px, 6vw, 88px);
                        margin-bottom: 48px;
                    }

                    .trip-step-label {
                        margin-bottom: 19px;
                        color: #abc0c8;
                        font: 800 9px/1.3 'Manrope', sans-serif;
                        letter-spacing: 2px;
                    }

                    .trip-details .trip-step-label {
                        color: #315c75;
                    }

                    .trip-section-title {
                        max-width: 760px;
                        font: 400 clamp(52px, 6.1vw, 82px)/0.94 'Instrument Serif', serif;
                        letter-spacing: -0.045em;
                    }

                    .trip-section-description {
                        max-width: 355px;
                        padding-bottom: 5px;
                        color: rgba(241, 238, 231, 0.72);
                        font: 500 13px/1.9 'Manrope', sans-serif;
                    }

                    .trip-details .trip-section-description {
                        color: #687780;
                    }

                    .destination-layout {
                        display: grid;
                        grid-template-columns: minmax(0, 1.08fr) minmax(300px, 0.92fr);
                        align-items: stretch;
                        gap: clamp(36px, 6vw, 82px);
                    }

                    .destination-search-label {
                        display: block;
                        margin-bottom: 12px;
                        color: rgba(241, 238, 231, 0.64);
                        font: 800 8px/1.4 'Manrope', sans-serif;
                        letter-spacing: 1.8px;
                    }

                    .destination-search {
                        display: flex;
                        min-height: 64px;
                        align-items: center;
                        gap: 14px;
                        padding-inline: 19px;
                        border: 1px solid rgba(241, 238, 231, 0.28);
                        background: rgba(241, 238, 231, 0.055);
                        transition: border-color 180ms ease, background 180ms ease;
                    }

                    .destination-search:focus-within {
                        border-color: rgba(241, 238, 231, 0.65);
                        background: rgba(241, 238, 231, 0.08);
                    }

                    .destination-search svg {
                        width: 19px;
                        height: 19px;
                        flex: 0 0 auto;
                        color: #d7e0df;
                    }

                    .destination-search input {
                        width: 100%;
                        min-width: 0;
                        border: 0;
                        outline: 0;
                        background: transparent;
                        color: #f1eee7;
                        font: 500 13px/1.5 'Manrope', sans-serif;
                    }

                    .destination-search input::placeholder {
                        color: rgba(241, 238, 231, 0.58);
                    }

                    .destination-results-label {
                        display: block;
                        padding: 19px 0 8px;
                        color: rgba(241, 238, 231, 0.52);
                        font: 800 8px/1.4 'Manrope', sans-serif;
                        letter-spacing: 1.6px;
                    }

                    .destination-results {
                        border-top: 1px solid rgba(241, 238, 231, 0.2);
                    }

                    .destination-option {
                        display: flex;
                        width: 100%;
                        min-height: 55px;
                        align-items: center;
                        justify-content: space-between;
                        gap: 16px;
                        padding: 8px 13px;
                        border: 0;
                        border-bottom: 1px solid rgba(241, 238, 231, 0.16);
                        background: transparent;
                        color: #f1eee7;
                        text-align: left;
                        transition: background 180ms ease, border-color 180ms ease;
                    }

                    .destination-option:hover,
                    .destination-option[aria-pressed="true"] {
                        background: rgba(241, 238, 231, 0.07);
                    }

                    .destination-option-copy {
                        display: flex;
                        min-width: 0;
                        align-items: baseline;
                        justify-content: space-between;
                        gap: 12px;
                    }

                    .destination-option-name {
                        font: 500 13px/1.5 'Manrope', sans-serif;
                    }

                    .destination-option-country {
                        color: rgba(241, 238, 231, 0.58);
                        font: 500 10px/1.5 'Manrope', sans-serif;
                    }

                    .destination-option-check {
                        display: grid;
                        width: 22px;
                        height: 22px;
                        flex: 0 0 auto;
                        place-items: center;
                        border: 1px solid rgba(241, 238, 231, 0.38);
                        border-radius: 50%;
                        color: #203b4b;
                        font: 700 12px/1 'Manrope', sans-serif;
                    }

                    .destination-option[aria-pressed="true"] .destination-option-check {
                        border-color: #f1eee7;
                        background: #f1eee7;
                    }

                    .destination-preview {
                        display: flex;
                        min-height: 100%;
                        flex-direction: column;
                        justify-content: space-between;
                        padding: 30px 32px 26px;
                        border: 1px solid rgba(241, 238, 231, 0.25);
                        background: rgba(241, 238, 231, 0.045);
                    }

                    .destination-preview-top {
                        display: flex;
                        align-items: center;
                        justify-content: space-between;
                        gap: 16px;
                        color: rgba(241, 238, 231, 0.62);
                        font: 800 8px/1.5 'Manrope', sans-serif;
                        letter-spacing: 1.7px;
                    }

                    .destination-preview-status {
                        display: inline-flex;
                        align-items: center;
                        gap: 7px;
                        color: #d9e3df;
                        font-size: 7px;
                    }

                    .destination-preview-status::before {
                        width: 5px;
                        height: 5px;
                        border-radius: 50%;
                        background: #c4d6ca;
                        content: "";
                    }

                    .destination-preview-place {
                        margin-top: 48px;
                        font: 400 clamp(54px, 6vw, 76px)/0.9 'Instrument Serif', serif;
                        letter-spacing: -0.045em;
                    }

                    .destination-preview-country {
                        margin-top: 12px;
                        color: rgba(241, 238, 231, 0.7);
                        font: 700 9px/1.5 'Manrope', sans-serif;
                        letter-spacing: 1.9px;
                        text-transform: uppercase;
                    }

                    .destination-preview-bottom {
                        display: flex;
                        align-items: center;
                        justify-content: space-between;
                        gap: 16px;
                        margin-top: 52px;
                        padding-top: 16px;
                        border-top: 1px solid rgba(241, 238, 231, 0.23);
                    }

                    .destination-preview-note {
                        color: rgba(241, 238, 231, 0.62);
                        font: 700 8px/1.5 'Manrope', sans-serif;
                        letter-spacing: 1.15px;
                    }

                    .destination-change {
                        flex: 0 0 auto;
                        border: 0;
                        background: transparent;
                        color: #f1eee7;
                        font: 700 9px/1.5 'Manrope', sans-serif;
                        text-decoration: underline;
                        text-decoration-color: rgba(241, 238, 231, 0.45);
                        text-underline-offset: 4px;
                        cursor: pointer;
                    }

                    .planner-actions {
                        display: flex;
                        align-items: center;
                        justify-content: space-between;
                        gap: 20px;
                        margin-top: 36px;
                        padding-top: 22px;
                        border-top: 1px solid rgba(241, 238, 231, 0.22);
                    }

                    .planner-button {
                        display: inline-flex;
                        min-height: 50px;
                        align-items: center;
                        justify-content: center;
                        gap: 22px;
                        padding: 0 21px;
                        border: 1px solid transparent;
                        border-radius: 999px;
                        font: 800 9px/1 'Manrope', sans-serif;
                        letter-spacing: 1.25px;
                        transition: background 180ms ease, color 180ms ease, border-color 180ms ease, transform 180ms ease;
                    }

                    .planner-button:hover {
                        transform: translateY(-1px);
                    }

                    .planner-button-light {
                        background: #f1eee7;
                        color: #203b4b;
                    }

                    .planner-button-light:hover {
                        background: #ffffff;
                    }

                    .planner-button-dark {
                        background: #315c75;
                        color: #f1eee7;
                    }

                    .planner-button-dark:hover {
                        background: #26495e;
                    }

                    .trip-details .planner-actions {
                        margin-top: 18px;
                        border-color: rgba(49, 92, 117, 0.22);
                    }

                    .planner-button-back {
                        border-color: rgba(49, 92, 117, 0.34);
                        background: transparent;
                        color: #315c75;
                    }

                    .planner-button-back:hover {
                        background: rgba(49, 92, 117, 0.06);
                    }

                    .trip-preference-grid {
                        display: grid;
                        grid-template-columns: repeat(2, minmax(0, 1fr));
                        column-gap: clamp(34px, 6vw, 82px);
                    }

                    .trip-preference-group {
                        padding: 24px 0 28px;
                        border-top: 1px solid rgba(49, 92, 117, 0.24);
                    }

                    .trip-preference-title {
                        color: #315c75;
                        font: 800 9px/1.5 'Manrope', sans-serif;
                        letter-spacing: 1.8px;
                    }

                    .trip-preference-question {
                        margin-top: 8px;
                        color: #202c35;
                        font: 600 13px/1.7 'Manrope', sans-serif;
                    }

                    .trip-option-list {
                        display: grid;
                        grid-template-columns: repeat(2, minmax(0, 1fr));
                        gap: 9px;
                        margin-top: 17px;
                    }

                    .trip-option-list-budget {
                        grid-template-columns: repeat(3, minmax(0, 1fr));
                    }

                    .trip-option {
                        display: flex;
                        min-height: 45px;
                        align-items: center;
                        justify-content: center;
                        padding: 8px 10px;
                        border: 1px solid #d7dcd8;
                        background: rgba(255, 255, 255, 0.34);
                        color: #3e4d54;
                        font: 600 10px/1.35 'Manrope', sans-serif;
                        text-align: center;
                        transition: border-color 180ms ease, background 180ms ease, color 180ms ease;
                    }

                    .trip-option:hover {
                        border-color: rgba(49, 92, 117, 0.58);
                        background: rgba(255, 255, 255, 0.72);
                    }

                    .trip-option.is-selected,
                    .trip-option[aria-pressed="true"] {
                        border-color: #315c75;
                        background: #315c75;
                        color: #f1eee7;
                    }

                    .trip-option:focus-visible,
                    .destination-option:focus-visible,
                    .destination-change:focus-visible,
                    .planner-button:focus-visible {
                        outline: 2px solid #9bbbc9;
                        outline-offset: 3px;
                    }

                    @media (max-width: 900px) {
                        .trip-shell {
                            width: calc(100% - 70px);
                        }

                        .trip-section-heading {
                            gap: 32px;
                        }

                        .trip-section-title {
                            font-size: clamp(50px, 6.8vw, 68px);
                        }

                        .destination-layout {
                            grid-template-columns: minmax(0, 1fr) minmax(270px, 0.9fr);
                            gap: 32px;
                        }

                        .destination-preview {
                            padding-inline: 24px;
                        }

                        .destination-preview-place {
                            font-size: clamp(52px, 7vw, 64px);
                        }
                    }

                    @media (max-width: 650px) {
                        .trip-destination,
                        .trip-details {
                            padding-block: 72px 64px;
                        }

                        .trip-shell {
                            width: calc(100% - 42px);
                        }

                        .trip-section-heading {
                            flex-direction: column;
                            align-items: flex-start;
                            gap: 17px;
                            margin-bottom: 32px;
                        }

                        .trip-step-label {
                            margin-bottom: 15px;
                            font-size: 8px;
                        }

                        .trip-section-title {
                            font-size: clamp(50px, 12.5vw, 66px);
                            line-height: 0.96;
                        }

                        .trip-section-description {
                            max-width: 440px;
                            font-size: 12px;
                        }

                        .destination-layout {
                            grid-template-columns: minmax(0, 1fr);
                            gap: 22px;
                        }

                        .destination-search {
                            min-height: 58px;
                            padding-inline: 15px;
                        }

                        .destination-option {
                            min-height: 53px;
                            padding-inline: 10px;
                        }

                        .destination-option-copy {
                            gap: 8px;
                        }

                        .destination-option-name {
                            font-size: 12px;
                        }

                        .destination-option-country {
                            font-size: 9px;
                        }

                        .destination-preview {
                            min-height: 250px;
                            padding: 24px 23px 21px;
                        }

                        .destination-preview-place {
                            margin-top: 36px;
                            font-size: clamp(56px, 15vw, 70px);
                        }

                        .destination-preview-bottom {
                            margin-top: 36px;
                        }

                        .planner-actions {
                            margin-top: 27px;
                            padding-top: 18px;
                        }

                        .planner-button {
                            min-height: 48px;
                            gap: 14px;
                            padding-inline: 17px;
                            font-size: 8px;
                        }

                        .trip-preference-grid {
                            grid-template-columns: minmax(0, 1fr);
                        }

                        .trip-preference-group {
                            padding-block: 21px 24px;
                        }

                        .trip-option-list {
                            gap: 8px;
                            margin-top: 14px;
                        }

                        .trip-option-list-budget {
                            grid-template-columns: repeat(2, minmax(0, 1fr));
                        }
                    }

                    @media (prefers-reduced-motion: reduce) {
                        .plan-cta,
                        .plan-cta-arrow,
                        .destination-search,
                        .planner-button,
                        .trip-option,
                        .destination-option {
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

                <section className="trip-destination" aria-labelledby="destination-heading">
                    <div className="trip-shell">
                        <div className="trip-section-heading">
                            <div>
                                <p className="trip-step-label">STEP 01 — DESTINATION</p>
                                <h2 className="trip-section-title" id="destination-heading">
                                    Where Would You Like to Go?
                                </h2>
                            </div>
                            <p className="trip-section-description">
                                Every unforgettable journey begins with a destination. Find the place that speaks to your sense of adventure.
                            </p>
                        </div>

                        <div className="destination-layout">
                            <div>
                                <label className="destination-search-label" htmlFor="destination-search">
                                    SEARCH THE WORLD
                                </label>
                                <div className="destination-search">
                                    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                                        <circle cx="10.8" cy="10.8" r="6.8" stroke="currentColor" strokeWidth="1.5" />
                                        <path d="m16 16 4.2 4.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                                    </svg>
                                    <input id="destination-search" type="search" placeholder="Search destinations..." />
                                </div>
                                <span className="destination-results-label">A FEW PLACES TO BEGIN</span>
                                <div className="destination-results" aria-label="Sample destination results">
                                    <button className="destination-option" type="button" aria-pressed="true">
                                        <span className="destination-option-copy">
                                            <span className="destination-option-name">Kyoto</span>
                                            <span className="destination-option-country">Japan</span>
                                        </span>
                                        <span className="destination-option-check" aria-hidden="true">✓</span>
                                    </button>
                                    <button className="destination-option" type="button" aria-pressed="false">
                                        <span className="destination-option-copy">
                                            <span className="destination-option-name">Istanbul</span>
                                            <span className="destination-option-country">Turkey</span>
                                        </span>
                                        <span className="destination-option-check" aria-hidden="true" />
                                    </button>
                                    <button className="destination-option" type="button" aria-pressed="false">
                                        <span className="destination-option-copy">
                                            <span className="destination-option-name">Swiss Alps</span>
                                            <span className="destination-option-country">Switzerland</span>
                                        </span>
                                        <span className="destination-option-check" aria-hidden="true" />
                                    </button>
                                    <button className="destination-option" type="button" aria-pressed="false">
                                        <span className="destination-option-copy">
                                            <span className="destination-option-name">Bali</span>
                                            <span className="destination-option-country">Indonesia</span>
                                        </span>
                                        <span className="destination-option-check" aria-hidden="true" />
                                    </button>
                                </div>
                            </div>

                            <aside className="destination-preview" aria-label="Selected destination preview">
                                <div className="destination-preview-top">
                                    <span>YOUR SELECTION</span>
                                    <span className="destination-preview-status">SELECTED</span>
                                </div>
                                <div>
                                    <h3 className="destination-preview-place">Kyoto</h3>
                                    <p className="destination-preview-country">Japan</p>
                                </div>
                                <div className="destination-preview-bottom">
                                    <span className="destination-preview-note">A PLACE TO BEGIN</span>
                                    <button className="destination-change" type="button">Change destination</button>
                                </div>
                            </aside>
                        </div>

                        <div className="planner-actions">
                            <span />
                            <button className="planner-button planner-button-light" type="button">
                                CONTINUE <span aria-hidden="true">→</span>
                            </button>
                        </div>
                    </div>
                </section>

                <section className="trip-details" aria-labelledby="trip-details-heading">
                    <div className="trip-shell">
                        <div className="trip-section-heading">
                            <div>
                                <p className="trip-step-label">STEP 02 — YOUR TRAVEL STYLE</p>
                                <h2 className="trip-section-title" id="trip-details-heading">
                                    Let&apos;s Shape Your Journey.
                                </h2>
                            </div>
                            <p className="trip-section-description">
                                A few thoughtful choices will help us understand what kind of experience you&apos;re looking for.
                            </p>
                        </div>

                        <div className="trip-preference-grid">
                            <section className="trip-preference-group" aria-labelledby="duration-heading">
                                <h3 className="trip-preference-title" id="duration-heading">TRIP DURATION</h3>
                                <p className="trip-preference-question">How long are you planning to travel?</p>
                                <div className="trip-option-list">
                                    <button className="trip-option" type="button">3–5 Days</button>
                                    <button className="trip-option" type="button">1 Week</button>
                                    <button className="trip-option" type="button">2 Weeks</button>
                                    <button className="trip-option" type="button">3+ Weeks</button>
                                </div>
                            </section>

                            <section className="trip-preference-group" aria-labelledby="companions-heading">
                                <h3 className="trip-preference-title" id="companions-heading">TRAVEL COMPANIONS</h3>
                                <p className="trip-preference-question">Who&apos;s travelling with you?</p>
                                <div className="trip-option-list">
                                    <button className="trip-option" type="button">Solo</button>
                                    <button className="trip-option" type="button">Couple</button>
                                    <button className="trip-option" type="button">Friends</button>
                                    <button className="trip-option" type="button">Family</button>
                                </div>
                            </section>

                            <section className="trip-preference-group" aria-labelledby="season-heading">
                                <h3 className="trip-preference-title" id="season-heading">PREFERRED SEASON</h3>
                                <p className="trip-preference-question">When are you planning to travel?</p>
                                <div className="trip-option-list">
                                    <button className="trip-option" type="button">Spring</button>
                                    <button className="trip-option" type="button">Summer</button>
                                    <button className="trip-option" type="button">Autumn</button>
                                    <button className="trip-option" type="button">Winter</button>
                                </div>
                            </section>

                            <section className="trip-preference-group" aria-labelledby="budget-heading">
                                <h3 className="trip-preference-title" id="budget-heading">BUDGET PREFERENCE</h3>
                                <p className="trip-preference-question">What&apos;s your travel budget preference?</p>
                                <div className="trip-option-list trip-option-list-budget">
                                    <button className="trip-option" type="button">Budget-Friendly</button>
                                    <button className="trip-option" type="button">Moderate</button>
                                    <button className="trip-option" type="button">Premium</button>
                                </div>
                            </section>
                        </div>

                        <div className="planner-actions">
                            <button className="planner-button planner-button-back" type="button">
                                <span aria-hidden="true">←</span> BACK
                            </button>
                            <button className="planner-button planner-button-dark" type="button">
                                CONTINUE <span aria-hidden="true">→</span>
                            </button>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </>
    )
}

export default PlanTrip
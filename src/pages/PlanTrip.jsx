import { Link } from "react-router-dom"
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
                        background: var(--color-background);
                        color: var(--color-text);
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
                        outline: 2px solid var(--color-text);
                        outline-offset: 4px;
                    }

                    .plan-cta-arrow {
                        display: grid;
                        width: 40px;
                        height: 40px;
                        place-items: center;
                        border-radius: 50%;
                        background: var(--color-background);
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
                        background: var(--color-background-secondary);
                        color: var(--color-text);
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
                        color: var(--color-text);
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
                        background: var(--color-background-secondary);
                        color: var(--color-text);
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
                        border-color: var(--color-background);
                        background: var(--color-background);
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
                        background: var(--color-background);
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
                        color: var(--color-text);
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
                        border: 1px solid var(--color-border);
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

                    .travel-preferences {
                        padding-block: 100px 84px;
                        background: #192f3a;
                        color: #f1eee7;
                    }

                    .travel-preferences-intro {
                        display: grid;
                        grid-template-columns: 78px minmax(0, 1.2fr) minmax(210px, 0.8fr);
                        align-items: end;
                        gap: 26px;
                        margin-bottom: 48px;
                    }

                    .travel-preferences-index {
                        padding-bottom: 5px;
                        color: rgba(155, 187, 201, 0.42);
                        font: italic 400 clamp(70px, 8vw, 104px)/0.8 'Instrument Serif', serif;
                        letter-spacing: -0.07em;
                    }

                    .travel-preferences-eyebrow {
                        margin-bottom: 17px;
                        color: #abc0c8;
                        font: 800 9px/1.4 'Manrope', sans-serif;
                        letter-spacing: 2px;
                    }

                    .travel-preferences-heading {
                        max-width: 700px;
                        font: 400 clamp(54px, 6vw, 80px)/0.94 'Instrument Serif', serif;
                        letter-spacing: -0.045em;
                    }

                    .travel-preferences-description {
                        max-width: 355px;
                        margin-bottom: 4px;
                        padding-left: 23px;
                        border-left: 1px solid rgba(241, 238, 231, 0.24);
                        color: rgba(241, 238, 231, 0.68);
                        font: 500 12px/1.95 'Manrope', sans-serif;
                    }

                    .travel-style-grid {
                        display: grid;
                        grid-template-columns: repeat(2, minmax(0, 1fr));
                        gap: 14px;
                    }

                    .travel-style-card {
                        display: flex;
                        min-height: 204px;
                        flex-direction: column;
                        align-items: stretch;
                        padding: 24px 26px 22px;
                        border: 1px solid rgba(241, 238, 231, 0.19);
                        background: rgba(241, 238, 231, 0.035);
                        color: #f1eee7;
                        text-align: left;
                        transition: transform 180ms ease, border-color 180ms ease, background 180ms ease, color 180ms ease;
                    }

                    .travel-style-card:hover {
                        transform: translateY(-2px);
                        border-color: rgba(241, 238, 231, 0.44);
                        background: rgba(241, 238, 231, 0.075);
                    }

                    .travel-style-card-top {
                        display: flex;
                        align-items: center;
                        justify-content: space-between;
                    }

                    .travel-style-number {
                        color: rgba(241, 238, 231, 0.55);
                        font: 700 9px/1.4 'Manrope', sans-serif;
                        letter-spacing: 1.6px;
                    }

                    .travel-style-indicator {
                        display: grid;
                        width: 20px;
                        height: 20px;
                        place-items: center;
                        border: 1px solid rgba(241, 238, 231, 0.44);
                        border-radius: 50%;
                        transition: border-color 180ms ease, background 180ms ease;
                    }

                    .travel-style-indicator::after {
                        width: 6px;
                        height: 6px;
                        border-radius: 50%;
                        background: transparent;
                        content: "";
                        transition: background 180ms ease;
                    }

                    .travel-style-title {
                        display: block;
                        margin-top: 29px;
                        font: 400 35px/1 'Instrument Serif', serif;
                        letter-spacing: -0.025em;
                    }

                    .travel-style-description {
                        display: block;
                        max-width: 455px;
                        margin-top: 10px;
                        color: rgba(241, 238, 231, 0.68);
                        font: 500 11px/1.75 'Manrope', sans-serif;
                    }

                    .travel-style-card.is-selected,
                    .travel-style-card[aria-pressed="true"] {
                        border-color: var(--color-background);
                        background: var(--color-background);
                        color: #203b4b;
                    }

                    .travel-style-card.is-selected .travel-style-number,
                    .travel-style-card[aria-pressed="true"] .travel-style-number {
                        color: #617985;
                    }

                    .travel-style-card.is-selected .travel-style-description,
                    .travel-style-card[aria-pressed="true"] .travel-style-description {
                        color: #586970;
                    }

                    .travel-style-card.is-selected .travel-style-indicator,
                    .travel-style-card[aria-pressed="true"] .travel-style-indicator {
                        border-color: #315c75;
                    }

                    .travel-style-card.is-selected .travel-style-indicator::after,
                    .travel-style-card[aria-pressed="true"] .travel-style-indicator::after {
                        background: #315c75;
                    }

                    .travel-style-card:focus-visible,
                    .travel-preferences-button:focus-visible {
                        outline: 2px solid #9bbbc9;
                        outline-offset: 3px;
                    }

                    .travel-preferences-actions {
                        margin-top: 31px;
                        border-color: rgba(241, 238, 231, 0.22);
                    }

                    .travel-preferences-back {
                        border-color: rgba(241, 238, 231, 0.34);
                        background: transparent;
                        color: #f1eee7;
                    }

                    .travel-preferences-back:hover {
                        background: rgba(241, 238, 231, 0.07);
                    }

                    @media (max-width: 900px) {
                        .travel-preferences {
                            padding-block: 84px 72px;
                        }

                        .travel-preferences-intro {
                            grid-template-columns: 68px minmax(0, 1.15fr) minmax(200px, 0.85fr);
                            gap: 24px;
                            margin-bottom: 38px;
                        }

                        .travel-preferences-index {
                            font-size: clamp(68px, 9vw, 86px);
                        }

                        .travel-preferences-heading {
                            font-size: clamp(48px, 6.4vw, 62px);
                        }

                        .travel-style-grid {
                            gap: 11px;
                        }

                        .travel-style-card {
                            min-height: 198px;
                            padding: 22px 21px 20px;
                        }

                        .travel-style-title {
                            font-size: 32px;
                        }
                    }

                    @media (max-width: 650px) {
                        .travel-preferences {
                            padding-block: 72px 62px;
                        }

                        .travel-preferences-intro {
                            grid-template-columns: 48px minmax(0, 1fr);
                            align-items: start;
                            gap: 13px;
                            margin-bottom: 31px;
                        }

                        .travel-preferences-index {
                            padding-top: 2px;
                            font-size: 59px;
                        }

                        .travel-preferences-eyebrow {
                            margin-bottom: 14px;
                            font-size: 8px;
                            letter-spacing: 1.6px;
                        }

                        .travel-preferences-heading {
                            font-size: clamp(46px, 11vw, 60px);
                            line-height: 0.97;
                        }

                        .travel-preferences-description {
                            grid-column: 2;
                            max-width: 440px;
                            margin: 0;
                            padding: 0;
                            border: 0;
                            font-size: 11px;
                            line-height: 1.85;
                        }

                        .travel-style-grid {
                            grid-template-columns: minmax(0, 1fr);
                            gap: 10px;
                        }

                        .travel-style-card {
                            min-height: 174px;
                            padding: 20px 19px 18px;
                        }

                        .travel-style-title {
                            margin-top: 23px;
                            font-size: 31px;
                        }

                        .travel-style-description {
                            margin-top: 8px;
                            font-size: 10px;
                            line-height: 1.7;
                        }

                        .travel-preferences-actions {
                            margin-top: 26px;
                        }
                    }

                    .trip-review {
                        padding-block: 104px 92px;
                        background: var(--color-background-secondary);
                        color: var(--color-text);
                    }

                    .trip-review .trip-shell,
                    .suggested-itinerary .trip-shell {
                        width: min(calc(100% - 120px), 1200px);
                    }

                    .trip-review-intro {
                        display: flex;
                        align-items: flex-end;
                        justify-content: space-between;
                        gap: 38px;
                        margin-bottom: 52px;
                    }

                    .trip-review-eyebrow,
                    .itinerary-eyebrow {
                        margin-bottom: 18px;
                        font: 800 9px/1.4 'Manrope', sans-serif;
                        letter-spacing: 2px;
                    }

                    .trip-review-eyebrow {
                        color: #315c75;
                    }

                    .trip-review-heading,
                    .itinerary-heading {
                        font: 400 clamp(54px, 6.3vw, 82px)/0.94 'Instrument Serif', serif;
                        letter-spacing: -0.045em;
                    }

                    .trip-review-description,
                    .itinerary-description {
                        max-width: 370px;
                        font: 500 12px/1.9 'Manrope', sans-serif;
                    }

                    .trip-review-description {
                        padding: 0 0 5px 22px;
                        border-left: 1px solid rgba(49, 92, 117, 0.3);
                        color: #687780;
                    }

                    .trip-review-destination {
                        display: grid;
                        grid-template-columns: minmax(0, 1fr) auto;
                        align-items: end;
                        gap: 24px;
                        padding: 31px 0 32px;
                        border-top: 1px solid rgba(49, 92, 117, 0.3);
                        border-bottom: 1px solid rgba(49, 92, 117, 0.3);
                    }

                    .trip-review-label,
                    .trip-review-note {
                        color: #64757d;
                        font: 800 8px/1.5 'Manrope', sans-serif;
                        letter-spacing: 1.8px;
                    }

                    .trip-review-destination-name {
                        margin-top: 9px;
                        color: #315c75;
                        font: 400 clamp(60px, 8vw, 102px)/0.9 'Instrument Serif', serif;
                        letter-spacing: -0.05em;
                    }

                    .trip-review-country {
                        margin-top: 9px;
                        color: #52616a;
                        font: 700 9px/1.5 'Manrope', sans-serif;
                        letter-spacing: 2px;
                        text-transform: uppercase;
                    }

                    .trip-review-note {
                        padding-bottom: 8px;
                        text-align: right;
                    }

                    .trip-review-grid {
                        display: grid;
                        grid-template-columns: repeat(5, minmax(0, 1fr));
                    }

                    .trip-review-item {
                        min-width: 0;
                        padding: 24px 18px 26px;
                        border-right: 1px solid rgba(49, 92, 117, 0.2);
                    }

                    .trip-review-item:first-child {
                        padding-left: 0;
                    }

                    .trip-review-item:last-child {
                        padding-right: 0;
                        border-right: 0;
                    }

                    .trip-review-value {
                        display: block;
                        margin-top: 11px;
                        color: var(--color-text);
                        font: 400 clamp(23px, 2.5vw, 32px)/1.1 'Instrument Serif', serif;
                        overflow-wrap: anywhere;
                    }

                    .trip-review-actions {
                        margin-top: 15px;
                        border-color: rgba(49, 92, 117, 0.24);
                    }

                    .trip-review-back {
                        border-color: rgba(49, 92, 117, 0.35);
                        background: transparent;
                        color: #315c75;
                    }

                    .trip-review-back:hover {
                        background: rgba(49, 92, 117, 0.07);
                    }

                    .trip-review-generate {
                        min-height: 54px;
                        padding-inline: 25px;
                        background: #315c75;
                        color: #f1eee7;
                    }

                    .trip-review-generate:hover {
                        background: #26495e;
                    }

                    .trip-review .planner-button:focus-visible,
                    .itinerary-day:focus-visible {
                        outline: 2px solid #315c75;
                        outline-offset: 4px;
                    }

                    .suggested-itinerary {
                        padding-block: 106px 112px;
                        background: #203b4b;
                        color: #f1eee7;
                    }

                    .itinerary-intro {
                        display: grid;
                        grid-template-columns: minmax(0, 1.2fr) minmax(240px, 0.8fr);
                        align-items: end;
                        gap: 44px;
                        margin-bottom: 56px;
                    }

                    .itinerary-eyebrow {
                        color: #abc0c8;
                    }

                    .itinerary-heading {
                        max-width: 720px;
                    }

                    .itinerary-description {
                        max-width: 355px;
                        margin-bottom: 4px;
                        padding-left: 22px;
                        border-left: 1px solid rgba(241, 238, 231, 0.28);
                        color: rgba(241, 238, 231, 0.68);
                    }

                    .itinerary-route {
                        display: flex;
                        align-items: center;
                        justify-content: space-between;
                        gap: 18px;
                        margin-bottom: 22px;
                        padding-bottom: 15px;
                        border-bottom: 1px solid rgba(241, 238, 231, 0.22);
                        color: rgba(241, 238, 231, 0.67);
                        font: 800 8px/1.5 'Manrope', sans-serif;
                        letter-spacing: 1.7px;
                    }

                    .itinerary-route strong {
                        color: #f1eee7;
                    }

                    .itinerary-day {
                        position: relative;
                        display: grid;
                        grid-template-columns: 122px minmax(0, 1fr);
                        gap: 0 34px;
                        padding: 27px 0 30px;
                        border-bottom: 1px solid rgba(241, 238, 231, 0.2);
                    }

                    .itinerary-day-index {
                        position: relative;
                        display: flex;
                        align-items: flex-start;
                        gap: 13px;
                        color: #abc0c8;
                        font: 400 46px/0.9 'Instrument Serif', serif;
                        letter-spacing: -0.045em;
                    }

                    .itinerary-day-index::after {
                        position: absolute;
                        top: 49px;
                        bottom: -58px;
                        left: 18px;
                        width: 1px;
                        background: rgba(241, 238, 231, 0.23);
                        content: "";
                    }

                    .itinerary-day:last-child .itinerary-day-index::after {
                        display: none;
                    }

                    .itinerary-day-content {
                        min-width: 0;
                    }

                    .itinerary-day-title {
                        font: 400 clamp(30px, 3.5vw, 42px)/1.05 'Instrument Serif', serif;
                        letter-spacing: -0.025em;
                    }

                    .itinerary-day-description {
                        max-width: 690px;
                        margin-top: 8px;
                        color: rgba(241, 238, 231, 0.67);
                        font: 500 11px/1.8 'Manrope', sans-serif;
                    }

                    .itinerary-activities {
                        display: grid;
                        grid-template-columns: repeat(3, minmax(0, 1fr));
                        gap: 18px;
                        margin-top: 22px;
                    }

                    .itinerary-activity {
                        min-width: 0;
                        padding-top: 10px;
                        border-top: 1px solid rgba(241, 238, 231, 0.24);
                    }

                    .itinerary-activity-time {
                        display: block;
                        margin-bottom: 5px;
                        color: #abc0c8;
                        font: 800 7px/1.5 'Manrope', sans-serif;
                        letter-spacing: 1.5px;
                        text-transform: uppercase;
                    }

                    .itinerary-activity-name {
                        color: #f1eee7;
                        font: 500 10px/1.65 'Manrope', sans-serif;
                    }

                    .itinerary-day-featured {
                        margin-inline: -20px;
                        padding-inline: 20px;
                        border: 1px solid rgba(241, 238, 231, 0.26);
                        background: rgba(241, 238, 231, 0.055);
                    }

                    .itinerary-day-featured .itinerary-day-index {
                        color: #f1eee7;
                    }

                    .itinerary-day-featured .itinerary-day-index::before {
                        position: absolute;
                        top: -10px;
                        left: -20px;
                        width: 2px;
                        height: calc(100% + 20px);
                        background: #abc0c8;
                        content: "";
                    }

                    .itinerary-day-featured .itinerary-day-index::after {
                        left: 18px;
                    }

                    @media (max-width: 900px) {
                        .trip-review .trip-shell,
                        .suggested-itinerary .trip-shell {
                            width: calc(100% - 70px);
                        }

                        .trip-review {
                            padding-block: 84px 74px;
                        }

                        .trip-review-intro {
                            gap: 28px;
                            margin-bottom: 40px;
                        }

                        .trip-review-heading,
                        .itinerary-heading {
                            font-size: clamp(50px, 7vw, 68px);
                        }

                        .trip-review-item {
                            padding-inline: 13px;
                        }

                        .trip-review-value {
                            font-size: clamp(21px, 2.8vw, 27px);
                        }

                        .suggested-itinerary {
                            padding-block: 86px 92px;
                        }

                        .itinerary-intro {
                            gap: 30px;
                            margin-bottom: 43px;
                        }

                        .itinerary-day {
                            grid-template-columns: 94px minmax(0, 1fr);
                            column-gap: 22px;
                        }
                    }

                    @media (max-width: 650px) {
                        .trip-review .trip-shell,
                        .suggested-itinerary .trip-shell {
                            width: calc(100% - 42px);
                        }

                        .trip-review {
                            padding-block: 72px 64px;
                        }

                        .trip-review-intro {
                            display: block;
                            margin-bottom: 32px;
                        }

                        .trip-review-eyebrow,
                        .itinerary-eyebrow {
                            margin-bottom: 14px;
                            font-size: 8px;
                            letter-spacing: 1.6px;
                        }

                        .trip-review-heading,
                        .itinerary-heading {
                            font-size: clamp(47px, 11.5vw, 62px);
                            line-height: 0.98;
                        }

                        .trip-review-description {
                            max-width: 440px;
                            margin-top: 19px;
                            padding: 0;
                            border: 0;
                            font-size: 11px;
                        }

                        .trip-review-destination {
                            grid-template-columns: minmax(0, 1fr);
                            align-items: start;
                            gap: 16px;
                            padding-block: 24px;
                        }

                        .trip-review-destination-name {
                            font-size: clamp(64px, 16vw, 86px);
                        }

                        .trip-review-note {
                            padding: 0;
                            text-align: left;
                        }

                        .trip-review-grid {
                            grid-template-columns: repeat(2, minmax(0, 1fr));
                        }

                        .trip-review-item,
                        .trip-review-item:first-child,
                        .trip-review-item:last-child {
                            padding: 19px 12px 20px 0;
                            border-right: 1px solid rgba(49, 92, 117, 0.2);
                            border-bottom: 1px solid rgba(49, 92, 117, 0.2);
                        }

                        .trip-review-item:nth-child(2n) {
                            padding-right: 0;
                            padding-left: 16px;
                            border-right: 0;
                        }

                        .trip-review-item:nth-last-child(-n + 2) {
                            border-bottom: 0;
                        }

                        .trip-review-value {
                            font-size: 27px;
                        }

                        .trip-review-actions {
                            align-items: stretch;
                            margin-top: 22px;
                        }

                        .trip-review-actions .planner-button {
                            min-height: 48px;
                            gap: 10px;
                            padding-inline: 14px;
                            font-size: 8px;
                            letter-spacing: 0.8px;
                        }

                        .suggested-itinerary {
                            padding-block: 74px 78px;
                        }

                        .itinerary-intro {
                            grid-template-columns: minmax(0, 1fr);
                            gap: 18px;
                            margin-bottom: 37px;
                        }

                        .itinerary-description {
                            max-width: 440px;
                            padding: 0;
                            border: 0;
                            font-size: 11px;
                        }

                        .itinerary-route {
                            margin-bottom: 10px;
                            font-size: 7px;
                            letter-spacing: 1.1px;
                        }

                        .itinerary-day,
                        .itinerary-day-featured {
                            grid-template-columns: 54px minmax(0, 1fr);
                            gap: 0 15px;
                            margin-inline: 0;
                            padding: 23px 0 24px;
                        }

                        .itinerary-day-featured {
                            padding-inline: 12px;
                        }

                        .itinerary-day-index {
                            font-size: 34px;
                        }

                        .itinerary-day-index::after {
                            top: 38px;
                            bottom: -51px;
                            left: 13px;
                        }

                        .itinerary-day-featured .itinerary-day-index::before {
                            top: -9px;
                            left: -12px;
                            height: calc(100% + 18px);
                        }

                        .itinerary-day-featured .itinerary-day-index::after {
                            left: 13px;
                        }

                        .itinerary-day-title {
                            font-size: clamp(28px, 7vw, 36px);
                        }

                        .itinerary-day-description {
                            font-size: 10px;
                        }

                        .itinerary-activities {
                            grid-template-columns: minmax(0, 1fr);
                            gap: 0;
                            margin-top: 16px;
                        }

                        .itinerary-activity {
                            display: grid;
                            grid-template-columns: 78px minmax(0, 1fr);
                            gap: 8px;
                            padding-block: 8px;
                        }

                        .itinerary-activity-time {
                            margin: 1px 0 0;
                        }
                    }

                    .trip-epilogue {
                        padding-block: clamp(78px, 9vw, 124px);
                        background: var(--color-background);
                        color: var(--color-text);
                    }

                    .trip-epilogue-inner {
                        width: min(calc(100% - 120px), 1200px);
                        margin-inline: auto;
                    }

                    .trip-epilogue-topline,
                    .trip-epilogue-footline {
                        display: flex;
                        align-items: center;
                        justify-content: space-between;
                        gap: 18px;
                        font: 800 8px/1.5 'Manrope', sans-serif;
                        letter-spacing: 1.8px;
                    }

                    .trip-epilogue-topline {
                        padding-bottom: 17px;
                        border-bottom: 1px solid rgba(49, 92, 117, 0.24);
                        color: rgba(32, 44, 53, 0.62);
                    }

                    .trip-epilogue-layout {
                        display: grid;
                        grid-template-columns: minmax(150px, 0.42fr) minmax(0, 1.58fr);
                        align-items: center;
                        gap: clamp(42px, 8vw, 112px);
                        padding-block: clamp(43px, 6vw, 76px);
                    }

                    .trip-epilogue-mark {
                        color: rgba(49, 92, 117, 0.14);
                        font: italic 400 clamp(150px, 22vw, 275px)/0.68 'Instrument Serif', serif;
                        letter-spacing: -0.09em;
                    }

                    .trip-epilogue-copy {
                        max-width: 800px;
                    }

                    .trip-epilogue-eyebrow {
                        margin-bottom: 19px;
                        color: var(--color-primary);
                        font: 800 9px/1.5 'Manrope', sans-serif;
                        letter-spacing: 2px;
                    }

                    .trip-epilogue-heading {
                        max-width: 800px;
                        font: 400 clamp(58px, 7.8vw, 100px)/0.9 'Instrument Serif', serif;
                        letter-spacing: -0.05em;
                    }

                    .trip-epilogue-heading em {
                        color: var(--color-primary);
                        font-weight: 400;
                    }

                    .trip-epilogue-description {
                        max-width: 470px;
                        margin-top: 23px;
                        color: #687780;
                        font: 500 12px/1.9 'Manrope', sans-serif;
                    }

                    .trip-epilogue-link {
                        display: inline-flex;
                        min-height: 54px;
                        align-items: center;
                        justify-content: space-between;
                        gap: 30px;
                        margin-top: 31px;
                        padding: 7px 8px 7px 20px;
                        border: 1px solid var(--color-primary);
                        background: var(--color-primary);
                        color: var(--color-background);
                        font: 800 9px/1 'Manrope', sans-serif;
                        letter-spacing: 1.35px;
                        transition: color 180ms ease, background 180ms ease, border-color 180ms ease;
                    }

                    .trip-epilogue-link:hover {
                        border-color: var(--color-accent-dark);
                        background: var(--color-accent-dark);
                        color: var(--color-background);
                    }

                    .trip-epilogue-link:focus-visible {
                        outline: 2px solid var(--color-primary);
                        outline-offset: 4px;
                    }

                    .trip-epilogue-arrow {
                        display: grid;
                        width: 36px;
                        height: 36px;
                        place-items: center;
                        border: 1px solid rgba(241, 238, 231, 0.55);
                        border-radius: 50%;
                        font: 500 17px/1 'Manrope', sans-serif;
                        transition: transform 180ms ease, border-color 180ms ease;
                    }

                    .trip-epilogue-link:hover .trip-epilogue-arrow {
                        transform: translate(2px, -2px);
                        border-color: rgba(241, 238, 231, 0.75);
                    }

                    .trip-epilogue-footline {
                        padding-top: 17px;
                        border-top: 1px solid rgba(49, 92, 117, 0.24);
                        color: rgba(32, 44, 53, 0.55);
                    }

                    @media (max-width: 900px) {
                        .trip-epilogue-inner {
                            width: calc(100% - 70px);
                        }

                        .trip-epilogue-layout {
                            grid-template-columns: minmax(120px, 0.38fr) minmax(0, 1.62fr);
                            gap: 34px;
                        }
                    }

                    @media (max-width: 650px) {
                        .trip-epilogue {
                            padding-block: 72px;
                        }

                        .trip-epilogue-inner {
                            width: calc(100% - 42px);
                        }

                        .trip-epilogue-topline,
                        .trip-epilogue-footline {
                            font-size: 7px;
                            letter-spacing: 1.1px;
                        }

                        .trip-epilogue-layout {
                            grid-template-columns: minmax(0, 1fr);
                            gap: 18px;
                            padding-block: 36px 39px;
                        }

                        .trip-epilogue-mark {
                            font-size: 114px;
                            line-height: 0.72;
                        }

                        .trip-epilogue-eyebrow {
                            margin-bottom: 15px;
                            font-size: 8px;
                            letter-spacing: 1.6px;
                        }

                        .trip-epilogue-heading {
                            font-size: clamp(54px, 12.4vw, 70px);
                            line-height: 0.94;
                        }

                        .trip-epilogue-description {
                            margin-top: 17px;
                            font-size: 11px;
                        }

                        .trip-epilogue-link {
                            min-height: 50px;
                            gap: 18px;
                            margin-top: 23px;
                            padding-left: 15px;
                            font-size: 8px;
                            letter-spacing: 1px;
                        }

                        .trip-epilogue-footline span:last-child {
                            text-align: right;
                        }
                    }

                    @media (prefers-reduced-motion: reduce) {
                        .travel-style-card,
                        .travel-style-indicator,
                        .travel-style-indicator::after {
                            transition: none;
                        }
                    }

                    @media (prefers-reduced-motion: reduce) {
                        .plan-cta,
                        .plan-cta-arrow,
                        .destination-search,
                        .planner-button,
                        .trip-option,
                        .destination-option,
                        .trip-epilogue-link,
                        .trip-epilogue-arrow {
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

                <section className="travel-preferences" aria-labelledby="travel-preferences-heading">
                    <div className="trip-shell">
                        <div className="travel-preferences-intro">
                            <span className="travel-preferences-index" aria-hidden="true">03</span>
                            <div>
                                <p className="travel-preferences-eyebrow">STEP 03 — YOUR TRAVEL STYLE</p>
                                <h2 className="travel-preferences-heading" id="travel-preferences-heading">
                                    What Kind of Journey Do You Imagine?
                                </h2>
                            </div>
                            <p className="travel-preferences-description">
                                Every journey has its own rhythm. Choose the travel style that feels right for you, and let us shape an experience around the way you love to explore.
                            </p>
                        </div>

                        <div className="travel-style-grid" role="group" aria-label="Choose one travel style">
                            <button className="travel-style-card" type="button" aria-pressed="false">
                                <span className="travel-style-card-top">
                                    <span className="travel-style-number">01</span>
                                    <span className="travel-style-indicator" aria-hidden="true" />
                                </span>
                                <span className="travel-style-title">Slow &amp; Relaxed</span>
                                <span className="travel-style-description">
                                    Peaceful experiences, flexible schedules, quiet places and time to simply enjoy the journey.
                                </span>
                            </button>
                            <button className="travel-style-card" type="button" aria-pressed="false">
                                <span className="travel-style-card-top">
                                    <span className="travel-style-number">02</span>
                                    <span className="travel-style-indicator" aria-hidden="true" />
                                </span>
                                <span className="travel-style-title">Explore &amp; Discover</span>
                                <span className="travel-style-description">
                                    Famous attractions, cultural experiences, local highlights and discovering everything a destination has to offer.
                                </span>
                            </button>
                            <button className="travel-style-card" type="button" aria-pressed="false">
                                <span className="travel-style-card-top">
                                    <span className="travel-style-number">03</span>
                                    <span className="travel-style-indicator" aria-hidden="true" />
                                </span>
                                <span className="travel-style-title">Adventure Seeker</span>
                                <span className="travel-style-description">
                                    Outdoor exploration, exciting experiences, nature trails and adventurous activities.
                                </span>
                            </button>
                            <button className="travel-style-card" type="button" aria-pressed="false">
                                <span className="travel-style-card-top">
                                    <span className="travel-style-number">04</span>
                                    <span className="travel-style-indicator" aria-hidden="true" />
                                </span>
                                <span className="travel-style-title">Luxury Escape</span>
                                <span className="travel-style-description">
                                    Exceptional comfort, refined experiences, beautiful stays and a more luxurious way to travel.
                                </span>
                            </button>
                        </div>

                        <div className="planner-actions travel-preferences-actions">
                            <button className="planner-button travel-preferences-button travel-preferences-back" type="button">
                                <span aria-hidden="true">←</span> BACK
                            </button>
                            <button className="planner-button planner-button-light travel-preferences-button" type="button">
                                CONTINUE <span aria-hidden="true">→</span>
                            </button>
                        </div>
                    </div>
                </section>

                <section className="trip-review" aria-labelledby="trip-review-heading">
                    <div className="trip-shell">
                        <div className="trip-review-intro">
                            <div>
                                <p className="trip-review-eyebrow">STEP 04 — YOUR JOURNEY AT A GLANCE</p>
                                <h2 className="trip-review-heading" id="trip-review-heading">
                                    Your Journey, Beautifully Planned.
                                </h2>
                            </div>
                            <p className="trip-review-description">
                                Take a final look at your travel preferences before discovering the journey we&apos;ve put together for you.
                            </p>
                        </div>

                        <div className="trip-review-destination">
                            <div>
                                <p className="trip-review-label">DESTINATION</p>
                                <p className="trip-review-destination-name">Kyoto</p>
                                <p className="trip-review-country">Japan</p>
                            </div>
                            <p className="trip-review-note">A JOURNEY IN SEVEN CHAPTERS</p>
                        </div>

                        <div className="trip-review-grid" aria-label="Your trip preferences">
                            <div className="trip-review-item">
                                <p className="trip-review-label">TRIP DURATION</p>
                                <span className="trip-review-value">1 Week</span>
                            </div>
                            <div className="trip-review-item">
                                <p className="trip-review-label">TRAVEL COMPANIONS</p>
                                <span className="trip-review-value">Friends</span>
                            </div>
                            <div className="trip-review-item">
                                <p className="trip-review-label">PREFERRED SEASON</p>
                                <span className="trip-review-value">Spring</span>
                            </div>
                            <div className="trip-review-item">
                                <p className="trip-review-label">BUDGET PREFERENCE</p>
                                <span className="trip-review-value">Moderate</span>
                            </div>
                            <div className="trip-review-item">
                                <p className="trip-review-label">TRAVEL STYLE</p>
                                <span className="trip-review-value">Slow &amp; Relaxed</span>
                            </div>
                        </div>

                        <div className="planner-actions trip-review-actions">
                            <button className="planner-button trip-review-back" type="button">
                                <span aria-hidden="true">←</span> BACK / EDIT PREFERENCES
                            </button>
                            <button className="planner-button trip-review-generate" type="button">
                                GENERATE MY TRIP <span aria-hidden="true">→</span>
                            </button>
                        </div>
                    </div>
                </section>

                <section className="suggested-itinerary" aria-labelledby="itinerary-heading">
                    <div className="trip-shell">
                        <div className="itinerary-intro">
                            <div>
                                <p className="itinerary-eyebrow">YOUR JOURNEY AWAITS</p>
                                <h2 className="itinerary-heading" id="itinerary-heading">
                                    A Journey Worth Remembering.
                                </h2>
                            </div>
                            <p className="itinerary-description">
                                A thoughtfully arranged itinerary designed around your destination and the way you love to travel.
                            </p>
                        </div>

                        <div className="itinerary-route" aria-label="Seven days in Kyoto, Japan">
                            <span><strong>KYOTO</strong> — JAPAN</span>
                            <span>SEVEN DAYS, AT YOUR OWN PACE</span>
                        </div>

                        <div className="itinerary-days">
                            <article className="itinerary-day itinerary-day-featured" aria-labelledby="itinerary-day-01">
                                <span className="itinerary-day-index" aria-hidden="true">01</span>
                                <div className="itinerary-day-content">
                                    <h3 className="itinerary-day-title" id="itinerary-day-01">Arrival &amp; City Exploration</h3>
                                    <p className="itinerary-day-description">Ease into Kyoto with a gentle first day, getting your bearings among lantern-lit lanes and the city&apos;s quiet charms.</p>
                                    <ul className="itinerary-activities">
                                        <li className="itinerary-activity"><span className="itinerary-activity-time">Morning</span><span className="itinerary-activity-name">Arrive and settle into your machiya stay</span></li>
                                        <li className="itinerary-activity"><span className="itinerary-activity-time">Afternoon</span><span className="itinerary-activity-name">Wander the historic streets of Gion</span></li>
                                        <li className="itinerary-activity"><span className="itinerary-activity-time">Evening</span><span className="itinerary-activity-name">A first taste of Kyoto at Pontocho Alley</span></li>
                                    </ul>
                                </div>
                            </article>

                            <article className="itinerary-day" aria-labelledby="itinerary-day-02">
                                <span className="itinerary-day-index" aria-hidden="true">02</span>
                                <div className="itinerary-day-content">
                                    <h3 className="itinerary-day-title" id="itinerary-day-02">Cultural Experiences</h3>
                                    <p className="itinerary-day-description">Discover the rituals and artistry that give Kyoto its distinctive spirit, with time to take it all in.</p>
                                    <ul className="itinerary-activities">
                                        <li className="itinerary-activity"><span className="itinerary-activity-time">Morning</span><span className="itinerary-activity-name">Join a traditional tea ceremony</span></li>
                                        <li className="itinerary-activity"><span className="itinerary-activity-time">Afternoon</span><span className="itinerary-activity-name">Explore the Kyoto National Museum</span></li>
                                        <li className="itinerary-activity"><span className="itinerary-activity-time">Evening</span><span className="itinerary-activity-name">Listen for stories in Gion&apos;s old quarter</span></li>
                                    </ul>
                                </div>
                            </article>

                            <article className="itinerary-day" aria-labelledby="itinerary-day-03">
                                <span className="itinerary-day-index" aria-hidden="true">03</span>
                                <div className="itinerary-day-content">
                                    <h3 className="itinerary-day-title" id="itinerary-day-03">Temples &amp; Gardens</h3>
                                    <p className="itinerary-day-description">A slower day among moss gardens, temple paths and the thoughtful beauty of Kyoto&apos;s sacred spaces.</p>
                                    <ul className="itinerary-activities">
                                        <li className="itinerary-activity"><span className="itinerary-activity-time">Morning</span><span className="itinerary-activity-name">Walk the garden paths of Nanzen-ji</span></li>
                                        <li className="itinerary-activity"><span className="itinerary-activity-time">Afternoon</span><span className="itinerary-activity-name">Find a quiet corner at Honen-in Temple</span></li>
                                        <li className="itinerary-activity"><span className="itinerary-activity-time">Evening</span><span className="itinerary-activity-name">Watch the light fade along the Philosopher&apos;s Path</span></li>
                                    </ul>
                                </div>
                            </article>

                            <article className="itinerary-day" aria-labelledby="itinerary-day-04">
                                <span className="itinerary-day-index" aria-hidden="true">04</span>
                                <div className="itinerary-day-content">
                                    <h3 className="itinerary-day-title" id="itinerary-day-04">Local Food Exploration</h3>
                                    <p className="itinerary-day-description">Follow the seasons through Kyoto&apos;s kitchens, from market stalls to a carefully prepared evening meal.</p>
                                    <ul className="itinerary-activities">
                                        <li className="itinerary-activity"><span className="itinerary-activity-time">Morning</span><span className="itinerary-activity-name">Sample breakfast specialties at Nishiki Market</span></li>
                                        <li className="itinerary-activity"><span className="itinerary-activity-time">Afternoon</span><span className="itinerary-activity-name">Pause for matcha and wagashi sweets</span></li>
                                        <li className="itinerary-activity"><span className="itinerary-activity-time">Evening</span><span className="itinerary-activity-name">Share a seasonal kaiseki dinner</span></li>
                                    </ul>
                                </div>
                            </article>

                            <article className="itinerary-day" aria-labelledby="itinerary-day-05">
                                <span className="itinerary-day-index" aria-hidden="true">05</span>
                                <div className="itinerary-day-content">
                                    <h3 className="itinerary-day-title" id="itinerary-day-05">Nature &amp; Photography</h3>
                                    <p className="itinerary-day-description">Trade city streets for river paths and mountain air, leaving plenty of room for unhurried moments.</p>
                                    <ul className="itinerary-activities">
                                        <li className="itinerary-activity"><span className="itinerary-activity-time">Morning</span><span className="itinerary-activity-name">Explore the Arashiyama bamboo grove early</span></li>
                                        <li className="itinerary-activity"><span className="itinerary-activity-time">Afternoon</span><span className="itinerary-activity-name">Follow the Katsura River at an easy pace</span></li>
                                        <li className="itinerary-activity"><span className="itinerary-activity-time">Evening</span><span className="itinerary-activity-name">Photograph the hills in the soft evening light</span></li>
                                    </ul>
                                </div>
                            </article>

                            <article className="itinerary-day" aria-labelledby="itinerary-day-06">
                                <span className="itinerary-day-index" aria-hidden="true">06</span>
                                <div className="itinerary-day-content">
                                    <h3 className="itinerary-day-title" id="itinerary-day-06">Local Markets &amp; Shopping</h3>
                                    <p className="itinerary-day-description">Meet the makers and bring home something meaningful, from hand-thrown ceramics to beautifully wrapped tea.</p>
                                    <ul className="itinerary-activities">
                                        <li className="itinerary-activity"><span className="itinerary-activity-time">Morning</span><span className="itinerary-activity-name">Browse the stalls at To-ji temple market</span></li>
                                        <li className="itinerary-activity"><span className="itinerary-activity-time">Afternoon</span><span className="itinerary-activity-name">Discover independent studios in Teramachi</span></li>
                                        <li className="itinerary-activity"><span className="itinerary-activity-time">Evening</span><span className="itinerary-activity-name">Choose a keepsake along Shijo Street</span></li>
                                    </ul>
                                </div>
                            </article>

                            <article className="itinerary-day" aria-labelledby="itinerary-day-07">
                                <span className="itinerary-day-index" aria-hidden="true">07</span>
                                <div className="itinerary-day-content">
                                    <h3 className="itinerary-day-title" id="itinerary-day-07">Relaxation &amp; Departure</h3>
                                    <p className="itinerary-day-description">Make space for one last quiet morning before carrying the feeling of Kyoto with you on the way home.</p>
                                    <ul className="itinerary-activities">
                                        <li className="itinerary-activity"><span className="itinerary-activity-time">Morning</span><span className="itinerary-activity-name">Enjoy a slow breakfast and final stroll</span></li>
                                        <li className="itinerary-activity"><span className="itinerary-activity-time">Afternoon</span><span className="itinerary-activity-name">Collect your bags and depart at an easy pace</span></li>
                                    </ul>
                                </div>
                            </article>
                        </div>
                    </div>
                </section>

                <section className="trip-epilogue" aria-labelledby="trip-epilogue-heading">
                    <div className="trip-epilogue-inner">
                        <div className="trip-epilogue-topline">
                            <span>WANDERWAY — THE JOURNEY JOURNAL</span>
                            <span>05 / THE OPEN ROAD</span>
                        </div>

                        <div className="trip-epilogue-layout">
                            <span className="trip-epilogue-mark" aria-hidden="true">A</span>
                            <div className="trip-epilogue-copy">
                                <p className="trip-epilogue-eyebrow">THE WANDERWAY STORY</p>
                                <h2 className="trip-epilogue-heading" id="trip-epilogue-heading">
                                    Travel is richer when we <em>leave room for wonder</em>
                                </h2>
                                <p className="trip-epilogue-description">
                                    WanderWay began with a simple belief: travel feels richer when we slow down, follow our curiosity, and make room for the unexpected. Discover the story and philosophy behind our way of travelling
                                </p>
                                <Link className="trip-epilogue-link" to="/about">
                                    <span>Discover Our Story</span>
                                    <span className="trip-epilogue-arrow" aria-hidden="true">→</span>
                                </Link>
                            </div>
                        </div>

                        <div className="trip-epilogue-footline">
                            <span>GO WITH CURIOSITY</span>
                            <span>COME BACK WITH A STORY</span>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </>
    )
}

export default PlanTrip
"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import "../styles/layout/PageLoader.scss";

const STEP_DURATION = 1400;
const CHEMICAL_COUNT = 4;

export default function PageLoader() {
    const loaderRef = useRef<HTMLDivElement>(null);
    const [activeChemicalCount, setActiveChemicalCount] = useState(0);
    const [splashKey, setSplashKey] = useState(0);
    const [visible, setVisible] = useState(true);

    useLayoutEffect(() => {
        document.body.classList.add("page-loading");
        const loader = loaderRef.current;
        if (!loader) return;

        const previousOverflow = document.documentElement.style.overflow;
        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
        ).matches;
        const stepDuration = reducedMotion ? 0 : STEP_DURATION;
        const totalDuration = stepDuration * CHEMICAL_COUNT;
        const timers: ReturnType<typeof setTimeout>[] = [];
        let sequenceComplete = false;
        let pageLoaded = document.readyState === "complete";

        document.documentElement.style.overflow = "hidden";
        loader.style.setProperty("--total", `${totalDuration}ms`);

        const closeIfReady = () => {
            if (!sequenceComplete || !pageLoaded) return;

            loader.classList.add("is-hidden");
            document.documentElement.style.overflow = previousOverflow;
            timers.push(setTimeout(() => {
                document.body.classList.remove("page-loading");
                setVisible(false);
            }, 700));
        };

        const onLoad = () => {
            pageLoaded = true;
            closeIfReady();
        };

        if (!pageLoaded) window.addEventListener("load", onLoad);

        timers.push(
            setTimeout(() => {
                loader.classList.add("is-running", "is-filling");
                setActiveChemicalCount(1);
                setSplashKey((key) => key + 1);

                for (let index = 1; index < CHEMICAL_COUNT; index += 1) {
                    timers.push(
                        setTimeout(() => {
                            setActiveChemicalCount(index + 1);
                            setSplashKey((key) => key + 1);
                        }, stepDuration * index),
                    );
                }

                timers.push(
                    setTimeout(() => {
                        sequenceComplete = true;
                        timers.push(setTimeout(closeIfReady, 700));
                    }, totalDuration),
                );
            }, reducedMotion ? 0 : 300),
        );

        return () => {
            window.removeEventListener("load", onLoad);
            timers.forEach(clearTimeout);
            document.body.classList.remove("page-loading");
            document.documentElement.style.overflow = previousOverflow;
        };
    }, []);

    if (!visible) return null;

    return (
        <div aria-live="polite" className="page-loader" ref={loaderRef} role="status">
            <Image
                alt="PSR Chemicals"
                className="page-loader__logo"
                height={84}
                priority
                src="/images/logo.png"
                width={126}
            />

            <div className="page-loader__stage">
                <svg aria-hidden="true" viewBox="255 745 660 645">
                    <defs>
                        <clipPath id="loader-flask-clip">
                            <path d="M528 901V1015L412 1245Q403 1275 425 1292Q435 1302 455 1302H715Q745 1302 758 1288Q770 1270 757 1245L641 1015V901Z" />
                        </clipPath>
                        <linearGradient id="loader-liquid" x1="0" x2="0" y1="0" y2="1">
                            <stop offset="0" stopColor="#5f9680" />
                            <stop offset=".3" stopColor="#437f6c" />
                            <stop offset=".8" stopColor="#264e41" />
                            <stop offset="1" stopColor="#264e41" />
                        </linearGradient>
                        <linearGradient
                            gradientUnits="userSpaceOnUse"
                            id="loader-glass"
                            x1="405"
                            x2="580"
                            y1="0"
                            y2="0"
                        >
                            <stop offset="0" stopColor="#e4ece8" stopOpacity=".95" />
                            <stop offset=".35" stopColor="#e4ece8" stopOpacity=".6" />
                            <stop offset=".7" stopColor="#e4ece8" stopOpacity=".2" />
                            <stop offset="1" stopColor="#e4ece8" stopOpacity="0" />
                        </linearGradient>
                        <linearGradient id="loader-neck" x1="0" x2="1" y1="0" y2="0">
                            <stop offset="0" stopColor="#f1f1ee" />
                            <stop offset=".5" stopColor="#fdfdfc" />
                            <stop offset="1" stopColor="#f1f1ee" />
                        </linearGradient>
                    </defs>

                    <circle className="page-loader__ring" cx="585" cy="1128" r="255" />

                    <g className={`page-loader__chemical${activeChemicalCount >= 1 ? " is-active" : ""}`}>
                        <path className="page-loader__link" d="M360 968L524 1028" pathLength="1" />
                        <g className="page-loader__orb"><circle cx="316" cy="944" r="50" /><text x="316" y="954">HCl</text></g>
                    </g>
                    <g className={`page-loader__chemical${activeChemicalCount >= 2 ? " is-active" : ""}`}>
                        <path className="page-loader__link" d="M812 950L650 1025" pathLength="1" />
                        <g className="page-loader__orb"><circle cx="854" cy="923" r="50" /><text x="854" y="933">NaOH</text></g>
                    </g>
                    <g className={`page-loader__chemical${activeChemicalCount >= 3 ? " is-active" : ""}`}>
                        <path className="page-loader__link" d="M381 1214L440 1206" pathLength="1" />
                        <g className="page-loader__orb"><circle cx="330" cy="1227" r="50" /><text x="330" y="1237">FeCl<tspan dy="6" fontSize="17">3</tspan></text></g>
                    </g>
                    <g className={`page-loader__chemical${activeChemicalCount >= 4 ? " is-active" : ""}`}>
                        <path className="page-loader__link" d="M790 1214L735 1207" pathLength="1" />
                        <g className="page-loader__orb"><circle cx="840" cy="1220" r="50" /><text x="840" y="1230">H<tspan dy="6" fontSize="17">2</tspan><tspan dy="-6">O</tspan><tspan dy="6" fontSize="17">2</tspan></text></g>
                    </g>

                    <path d="M567 753H603L599 822L585 848L571 822Z" fill="#fff" stroke="#444" strokeLinejoin="round" strokeWidth="5" />
                    <path className="page-loader__drop" d="M585 937c-8 12-11 19-11 25a11 11 0 0022 0c0-6-3-13-11-25z" />

                    <path d="M528 901V1015L412 1245Q403 1275 425 1292Q435 1302 455 1302H715Q745 1302 758 1288Q770 1270 757 1245L641 1015V901Z" fill="url(#loader-neck)" />
                    <g clipPath="url(#loader-flask-clip)">
                        <g className="page-loader__liquid">
                            <rect fill="url(#loader-liquid)" height="420" width="420" x="380" y="1310" />
                            <rect fill="#9cc3ae" fillOpacity=".28" height="50" width="420" x="380" y="1310" />
                        </g>
                        <circle className="page-loader__splash" cx="585" cy="1130" key={splashKey} r="26" />
                        <circle className="page-loader__bubble" cx="515" cy="1260" r="8" />
                        <circle className="page-loader__bubble page-loader__bubble--two" cx="600" cy="1270" r="9" />
                        <circle className="page-loader__bubble page-loader__bubble--three" cx="660" cy="1255" r="7" />
                        <circle className="page-loader__bubble page-loader__bubble--four" cx="560" cy="1275" r="6" />
                        <circle className="page-loader__bubble page-loader__bubble--five" cx="635" cy="1268" r="8" />
                        <rect fill="url(#loader-glass)" height="284" width="190" x="400" y="1020" />
                        <path d="M458 1240L542 1036" stroke="#fff" strokeLinecap="round" strokeOpacity=".6" strokeWidth="9" />
                        <g stroke="#1b3a30" strokeLinecap="round" strokeOpacity=".6" strokeWidth="3.5">
                            <path d="M556 1091H597M556 1148H591M556 1205H604" />
                        </g>
                    </g>
                    <path d="M512 901H658" stroke="#444" strokeLinecap="round" strokeWidth="6" />
                    <path d="M528 901V1015L412 1245Q403 1275 425 1292Q435 1302 455 1302H715Q745 1302 758 1288Q770 1270 757 1245L641 1015V901" fill="none" stroke="#444" strokeLinejoin="round" strokeWidth="6" />
                </svg>
            </div>

            <h2 className="page-loader__title">Preparing Chemical Solutions...</h2>
            <p className="page-loader__caption">Acids · Alkalis · Water Treatment · Speciality</p>
            <div aria-hidden="true" className="page-loader__progress"><span /></div>
        </div>
    );
}
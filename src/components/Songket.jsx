import { useId } from "react";

// Pita motif songket: pucuk rebung dan belah ketupat. Yang bergeser SVG utuhnya, bukan isinya, supaya ringan di HP
export function SongketBand({ className = "", flip = false }) {
    const id = useId();

    return (
        <>
            <div className={`h-20 w-full overflow-hidden ${className}`} aria-hidden="true">
                <svg className="geser-pita -ml-10 block h-20 w-[calc(100%+40px)] max-w-none">
                    <defs>
                        <pattern
                            id={id}
                            width="40"
                            height="80"
                            patternUnits="userSpaceOnUse"
                            patternTransform={flip ? "translate(0 80) scale(1 -1)" : undefined}
                        >
                            <g fill="none" stroke="currentColor" strokeWidth="1.2">
                                <path d="M0 1.5h40M0 5.5h40M0 33.5h40M0 37.5h40" />
                                <path d="M20 8l12 11.5L20 31 8 19.5z" />
                                <path d="M0 8l12 11.5L0 31M40 8L28 19.5 40 31" opacity=".6" />
                                <path d="M1 40l19 39 19-39M7 40l13 27 13-27M13 40l7 15 7-15" />
                            </g>
                            <g fill="currentColor">
                                <path d="M20 13.5l6 6-6 6-6-6z" />
                                <path d="M0 15l4.5 4.5L0 24zM40 15l-4.5 4.5L40 24zM17 40h6l-3 7z" />
                                <path d="M0 62l3 5-3 5zM40 62l-3 5 3 5z" />
                            </g>
                        </pattern>
                    </defs>
                    <rect width="100%" height="80" fill={`url(#${id})`} />
                </svg>
            </div>
        </>
    );
}

// Pita lengkung seperti tirai, dengan jumbai emas di tiap lengkungan
export function SongketLengkung({ className = "", flip = false }) {
    const id = useId();

    return (
        <>
            <svg className={`block h-16 w-full ${flip ? "-scale-y-100" : ""} ${className}`} aria-hidden="true">
                <defs>
                    <pattern id={id} width="56" height="64" patternUnits="userSpaceOnUse">
                        <path d="M0 0H56V24C56 24 46 42 28 42C10 42 0 24 0 24Z" fill="var(--color-minang)" />
                        <g fill="none" stroke="currentColor">
                            <path d="M0 24C0 24 10 42 28 42C46 42 56 24 56 24" strokeWidth="1.6" />
                            <path d="M0 18C0 18 10 35 28 35C46 35 56 18 56 18" strokeWidth=".8" opacity=".6" />
                            <path d="M0 4h56" strokeWidth="1" />
                            <path d="M28 42v7" strokeWidth="1" />
                        </g>
                        <g fill="currentColor">
                            <path d="M28 12l5 5-5 5-5-5z" />
                            <path d="M28 49l4 5-4 7-4-7z" />
                            <circle cx="0" cy="25" r="2.4" />
                            <circle cx="56" cy="25" r="2.4" />
                        </g>
                    </pattern>
                </defs>
                <rect width="100%" height="64" fill={`url(#${id})`} />
            </svg>
        </>
    );
}

// Latar motif bunga songket
export function SongketField({ className = "" }) {
    const id = useId();

    return (
        <>
            <svg className={`pointer-events-none absolute inset-0 size-full ${className}`} aria-hidden="true">
                <defs>
                    <pattern id={id} width="72" height="72" patternUnits="userSpaceOnUse">
                        <path d="M36 1l35 35-35 35L1 36z" fill="none" stroke="currentColor" strokeWidth="1" />
                        <g fill="currentColor">
                            {[0, 90, 180, 270].map((angle) => (
                                <g key={angle} transform={`rotate(${angle} 36 36)`}>
                                    <path d="M36 33l4-7-4-9-4 9z" />
                                    <path d="M38 34l7-2.5 2-6.5-6.5 2z" />
                                </g>
                            ))}
                            <path d="M0-4l4 4-4 4-4-4zM72-4l4 4-4 4-4-4zM0 68l4 4-4 4-4-4zM72 68l4 4-4 4-4-4z" />
                        </g>
                    </pattern>
                </defs>
                <rect width="100%" height="100%" fill={`url(#${id})`} />
            </svg>
        </>
    );
}

// Bintang bersudut dengan inisial mempelai
export function Medallion({ children, className = "" }) {
    return (
        <>
            <div className={`relative grid place-items-center ${className}`}>
                <svg viewBox="0 0 200 200" className="putar absolute inset-0 size-full" fill="var(--medali, #4b0f19)" stroke="var(--medali-garis, #d3a955)" strokeWidth="2" aria-hidden="true">
                    <path d="M100 4l28 28h40v40l28 28-28 28v40h-40l-28 28-28-28H32v-40L4 100l28-28V32h40z" />
                    <path d="M100 18l22 22h36v36l24 24-24 24v36h-36l-22 22-22-22H42v-36l-24-24 24-24V40h36z" strokeWidth="1" />
                    <circle cx="100" cy="100" r="50" strokeWidth="1" />
                </svg>
                <svg viewBox="0 0 200 200" className="absolute inset-0 size-full" fill="var(--medali-garis, #d3a955)" aria-hidden="true">
                    {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
                        <path key={angle} transform={`rotate(${angle} 100 100)`} d="M100 28l5 8-5 8-5-8z" />
                    ))}
                </svg>
                <div className="relative">{children}</div>
            </div>
        </>
    );
}

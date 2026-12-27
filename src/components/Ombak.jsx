// Ombak berlapis yang terus bergerak, dipakai sebagai pemisah antar bagian
export default function Ombak({ warna, className = "" }) {
    return (
        <>
            <div aria-hidden="true" className={`pointer-events-none relative h-16 overflow-hidden ${className}`}>
                {warna.map((isi, index) => (
                    <svg
                        key={isi}
                        viewBox="0 0 800 64"
                        preserveAspectRatio="none"
                        className="jalan absolute bottom-0 h-full w-[200%]"
                        style={{ animationDuration: `${10 + index * 5}s`, animationDirection: index % 2 ? "reverse" : "normal" }}
                    >
                        <path d={`M0 ${22 + index * 10}Q100 ${4 + index * 10} 200 ${22 + index * 10}T400 ${22 + index * 10}T600 ${22 + index * 10}T800 ${22 + index * 10}V64H0Z`} fill={isi} />
                    </svg>
                ))}
            </div>
        </>
    );
}

import { useEffect, useState } from "react";

// Panel samping di laptop: pemandangan besar dan menu untuk lompat ke tiap bagian undangan.
// scene menerima id bagian yang sedang dibaca, supaya pemandangannya bisa ikut berganti.
export default function DesktopPanel({ menu, scene: Scene, className = "", navClass = "", buttonClass = "", activeClass = "" }) {
    const [active, setActive] = useState(menu[0].id);

    // Menandai bagian yang sedang ada di tengah layar
    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            const terlihat = entries.find((entry) => entry.isIntersecting);

            if (terlihat) {
                setActive(terlihat.target.id);
            }
        }, { rootMargin: "-50% 0px -50% 0px" });

        menu.forEach((item) => observer.observe(document.getElementById(item.id)));

        return () => observer.disconnect();
    }, [menu]);

    // Lompat ke bagian yang dipilih
    function handleMenu(id) {
        document.getElementById(id).scrollIntoView();
    }

    return (
        <>
            <aside className={`@container sticky top-0 isolate hidden h-svh overflow-hidden lg:block ${className}`}>
                <Scene active={active} />

                <nav aria-label="Bagian undangan" className={`absolute z-10 flex ${navClass}`}>
                    {menu.map((item) => (
                        <button
                            key={item.id}
                            type="button"
                            onClick={() => handleMenu(item.id)}
                            aria-current={active === item.id ? "true" : undefined}
                            className={`cursor-pointer transition-all duration-500 ${buttonClass} ${active === item.id ? activeClass : "opacity-70 hover:opacity-100"}`}
                        >
                            {item.nama}
                        </button>
                    ))}
                </nav>
            </aside>
        </>
    );
}

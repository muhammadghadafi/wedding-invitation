import { MotionConfig } from "motion/react";
import { lazy, Suspense } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router";

// Tiap halaman dimuat hanya saat dibuka, supaya undangan cepat tampil
const Home = lazy(() => import("./views/Home"));
const Adat = lazy(() => import("./views/Adat"));
const Bintang = lazy(() => import("./views/Bintang"));
const Chat = lazy(() => import("./views/Chat"));
const Desktop = lazy(() => import("./views/Desktop"));
const Dongeng = lazy(() => import("./views/Dongeng"));
const Floral = lazy(() => import("./views/Floral"));
const Game = lazy(() => import("./views/Game"));
const Jawa = lazy(() => import("./views/Jawa"));
const Minimalis = lazy(() => import("./views/Minimalis"));
const Pantai = lazy(() => import("./views/Pantai"));
const Photobooth = lazy(() => import("./views/Photobooth"));
const Story = lazy(() => import("./views/Story"));

// Pesanan customer: satu pasangan, dua versi
const VersiPria = lazy(() => import("./views/VersiPria"));
const VersiWanita = lazy(() => import("./views/VersiWanita"));

function App() {
    return (
        <>
            <MotionConfig reducedMotion="user">
                <BrowserRouter>
                    <Suspense fallback={<p className="grid h-svh place-items-center">Memuat undangan...</p>}>
                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/adat" element={<Adat />} />
                            <Route path="/floral" element={<Floral />} />
                            <Route path="/minimalis" element={<Minimalis />} />
                            <Route path="/jawa" element={<Jawa />} />
                            <Route path="/bintang" element={<Bintang />} />
                            <Route path="/pantai" element={<Pantai />} />
                            <Route path="/chat" element={<Chat />} />
                            <Route path="/desktop" element={<Desktop />} />
                            <Route path="/game" element={<Game />} />
                            <Route path="/photobooth" element={<Photobooth />} />
                            <Route path="/dongeng" element={<Dongeng />} />
                            <Route path="/story" element={<Story />} />
                            <Route path="/wanita" element={<VersiWanita />} />
                            <Route path="/pria" element={<VersiPria />} />
                            <Route path="*" element={<Navigate to="/" replace />} />
                        </Routes>
                    </Suspense>
                </BrowserRouter>
            </MotionConfig>
        </>
    );
}

export default App;

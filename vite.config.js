import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
    plugins: [react(), tailwindcss()],
    build: {
        // Halaman undangan pesanan punya file HTML sendiri supaya preview WhatsApp-nya berbeda
        rollupOptions: {
            input: {
                main: "index.html",
                wanita: "wanita.html",
                pria: "pria.html"
            }
        }
    }
});

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// ⚠️ Remplace mobilites-bas-carbone par le nom exact de ton dépôt GitHub.
// "base" sert uniquement pour GitHub Pages (au build) ; en local on garde "/".
export default defineConfig(({ command }) => ({
  base: command === "build" ? "/mobilites-bas-carbone-test/" : "/",
  plugins: [react()],
}));
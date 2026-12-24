import localFont from "next/font/local";

// Source Sans Pro, the brand face, self-hosted from /fonts.
export const sourceSans = localFont({
  src: [
    { path: "../../fonts/source-sans-pro-v21-latin-ext_latin-regular.woff2", weight: "400", style: "normal" },
    { path: "../../fonts/source-sans-pro-v21-latin-ext_latin-italic.woff2", weight: "400", style: "italic" },
    { path: "../../fonts/source-sans-pro-v21-latin-ext_latin-600.woff2", weight: "600", style: "normal" },
    { path: "../../fonts/source-sans-pro-v21-latin-ext_latin-700.woff2", weight: "700", style: "normal" },
    { path: "../../fonts/source-sans-pro-v21-latin-ext_latin-900.woff2", weight: "900", style: "normal" },
  ],
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
  variable: "--font-source-sans",
});

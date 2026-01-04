/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/**/*.{js,ts,jsx,tsx,mdx}", // Add this just in case you use a /src folder
    ],
    theme: {
        extend: {
            fontFamily: {
                figtree: ["var(--font-figtree)", "sans-serif"],
                josefin: ["var(--font-josefin)", "sans-serif"],
            },
        },
    },
    plugins: [],
};
/** @type {import('tailwindcss').Config} */
export default {
    // IMPORTANTE: Debe apuntar a src/**/*.{astro,html,...}
    content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                earth: '#d97706', // Amber-600 inspired, warm earthy tone
            },
        },
    },
    plugins: [],
}
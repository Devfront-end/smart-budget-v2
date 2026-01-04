/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                // Palette from migration guide
                primary: {
                    500: '#4F46E5', // Indigo vibrant
                    600: '#4338CA',
                },
                secondary: {
                    500: '#7C3AED', // Violet profond
                },
                success: '#10B981', // Emerald
                danger: '#F43F5E', // Rose
                dark: {
                    DEFAULT: '#111827',
                    card: '#1F2937',
                },
                light: {
                    DEFAULT: '#F3F4F6',
                }
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            }
        },
    },
    plugins: [],
}

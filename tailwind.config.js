/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
            keyframes: {
                'pulse-glow': {
                    '0%, 100%': {
                        filter: 'drop-shadow(0 0 5px rgba(255, 255, 255, 0.9)) drop-shadow(0 0 15px rgba(0, 200, 255, 0.8)) drop-shadow(0 0 30px rgba(0, 100, 255, 0.6))',
                        transform: 'scale(1)',
                    },
                    '50%': {
                        filter: 'drop-shadow(0 0 8px rgba(255, 255, 255, 1)) drop-shadow(0 0 25px rgba(0, 220, 255, 0.9)) drop-shadow(0 0 50px rgba(0, 100, 255, 0.7))',
                        transform: 'scale(1.02)',
                    },
                },
            },
            animation: {
                'pulse-glow': 'pulse-glow 3s infinite ease-in-out',
            },
        },
    },
    plugins: [],
}

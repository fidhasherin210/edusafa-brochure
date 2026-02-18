/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#2563EB", // Example blue
        secondary: "#1E40AF",
        neutral: "#F3F4F6",
        "text-gray": "#4B5563",
      },
      fontFamily: {
        body: ['"Baloo Chettan 2"', 'cursive'],
        heading: ['"Baloo Chettan 2"', 'cursive'],
        chilanka: ['"Baloo Chettan 2"', 'cursive'],
        english: ['Inter', 'sans-serif'],
        malayalam: ['Manjari', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-in forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        }
      }
    },
  },
  plugins: [],
}

import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

export default {
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
        './resources/js/**/*.jsx',
    ],

    theme: {
        extend: {
            fontFamily: {
                'sans': ['Poppins', 'sans-serif'],
                'serif': ['Playfair Display', 'serif'],
            },
            colors: {
                'maleda-blue': '#003366',
                'maleda-green': '#10B981',
                'maleda-orange': '#F97316',
                'milk-white': '#FFFFFF',
            },
            animation: {
                'milk-drop': 'drop 4s ease-in-out infinite',
                'cow-bounce': 'bounce 2s infinite',
                'fade-in': 'fadeIn 1s ease-in',
            },
            keyframes: {
                drop: {
                    '0%': { transform: 'translateY(-100px)', opacity: '0' },
                    '50%': { transform: 'translateY(50vh)', opacity: '0.8' },
                    '100%': { transform: 'translateY(100vh)', opacity: '0' },
                },
                fadeIn: {
                    '0%': { opacity: '0', transform: 'translateY(20px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
            },
        },
    },

    plugins: [forms],
};

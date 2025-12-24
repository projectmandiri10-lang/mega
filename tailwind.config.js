export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: { 
    extend: {
      fontFamily: {
        'heading': ['"Space Grotesk"', 'sans-serif'],
        'body': ['"Source Sans 3"', 'sans-serif'],
      },
      colors: {
        'tech-blue': {
          DEFAULT: '#1560BD',
          light: '#2D68C4',
          dark: '#11509D',
        },
        'cyber-cyan': {
          DEFAULT: '#00D9FF',
          light: '#4AE5FF',
          dark: '#008B8B',
        },
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s ease-in-out infinite',
        'gradient': 'gradient 8s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
      backgroundSize: {
        '300%': '300%',
      },
    } 
  },
  plugins: [],
}
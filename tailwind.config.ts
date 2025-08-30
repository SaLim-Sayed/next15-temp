import type { Config } from 'tailwindcss';

 
const config: Config = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primaryColor: {
          900: '#643F2E',
        },
        secondaryColor: {
          900: '#020066',
        },
      },

       
    },
  },
  plugins: [],
};
export default config;

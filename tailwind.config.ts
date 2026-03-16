import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        'silvernote-bg': '#121212',
        'silvernote-bg2': '#1E1E1E',
        'silvernote-text': '#fff',
        'silvernote-primary': '#F28C28',
        'silvernote-primary-hover': '#d8710a',
      }
    }
  },
  plugins: []
}

export default config

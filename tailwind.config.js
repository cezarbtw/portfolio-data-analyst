/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: 'var(--bg)',
        surface: 'var(--surface)',
        'surface-hover': 'var(--surface-hover)',
        'surface-raised': 'var(--surface-raised)',
        line: 'var(--line)',
        ink: 'var(--ink)',
        muted: 'var(--muted)',
        accent: 'var(--accent)',
        'accent-solid': 'var(--accent-solid)',
        'accent-subtle': 'var(--accent-subtle)',
        signal: 'var(--signal)',
      },
      fontFamily: {
        display: ['var(--display)'],
        sans: ['var(--sans)'],
        body: ['var(--sans)'],
        mono: ['var(--mono)'],
      },
      borderRadius: {
        DEFAULT: 'var(--radius-sm)',
        card: 'var(--radius-card)',
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-card)',
      },
      transitionTimingFunction: {
        'ui-out': 'var(--ease-out)',
        'ui-in-out': 'var(--ease-in-out)',
      },
      transitionDuration: {
        fast: 'var(--duration-fast)',
        ui: 'var(--duration-ui)',
        reveal: 'var(--duration-reveal)',
      },
      maxWidth: {
        content: '880px',
        container: '1200px',
        prose: '62ch',
      },
    },
  },
  plugins: [],
}

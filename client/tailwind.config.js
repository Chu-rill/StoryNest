/** @type {import('tailwindcss').Config} */

// Colours are CSS variables (see src/index.css) so one class serves both the
// daytime paper and the paper at night.
const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;
// Solid form for places that cannot take an alpha placeholder (prose variables).
const solid = (name) => `rgb(var(--${name}))`;

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        paper: token('paper'), // page ground: newsprint
        sheet: token('sheet'), // raised surfaces: inputs, menus, dialogs
        ink: {
          DEFAULT: token('ink'), // headlines, body text
          2: token('ink-2'), // secondary text
          3: token('ink-3'), // metadata, captions
        },
        rule: {
          DEFAULT: token('rule'), // strong column rules
          soft: token('rule-soft'), // dividers between rows
        },
        press: {
          DEFAULT: token('press'), // the spot ink as a field: masthead, flags
          fg: token('press-fg'), // the spot ink as text: links, accents
          on: token('press-on'), // text set on a press field
        },
        // Fixed inks for things printed on the green band: they do not flip at night.
        band: '#1F5C4A', // the masthead's green field, same day and night
        newsprint: '#F4F3EE',
        blackink: '#161616',
        danger: {
          DEFAULT: token('danger'),
          tint: token('danger-tint'),
        },
      },
      fontFamily: {
        news: ['"Archivo Variable"', 'Archivo', '"Archivo Condensed Fallback"', 'Arial Narrow', 'sans-serif'],
        serif: ['"Source Serif 4 Variable"', '"Source Serif 4"', '"Source Serif Fallback"', 'Georgia', 'serif'],
        sans: ['"Archivo Variable"', 'Archivo', '"Archivo Fallback"', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        // Type roles. Headlines step by size; small roles step by job, and each
        // carries the line height its face and length need.
        folio: ['0.75rem', { lineHeight: '1.25' }], // running heads, flags, overlines in forms
        label: ['0.8125rem', { lineHeight: '1.2' }], // buttons, field labels, nav
        meta: ['0.875rem', { lineHeight: '1.45' }], // bylines, dates, counts, hints
        ui: ['0.9375rem', { lineHeight: '1.5' }], // interface sentences, action rows
        section: ['1.0625rem', { lineHeight: '1' }], // the section index
        summary: ['1.0625rem', { lineHeight: '1.6' }], // serif summaries in rows, responses, bios
        lede: ['1.125rem', { lineHeight: '1.55' }], // serif page ledes
        dek: ['1.25rem', { lineHeight: '1.5' }], // the lead's summary and the article dek
        'head-sm': ['1.375rem', { lineHeight: '1.08' }],
        'head-md': ['1.875rem', { lineHeight: '1.02' }],
        'head-lg': ['clamp(2.25rem, 0.9rem + 4.4vw, 4.75rem)', { lineHeight: '0.94' }],
        nameplate: ['clamp(3rem, 1.5rem + 6.5vw, 7rem)', { lineHeight: '0.82' }],
      },
      typography: ({ theme }) => ({
        DEFAULT: {
          css: {
            maxWidth: '65ch',
            '--tw-prose-body': solid('ink'),
            '--tw-prose-headings': solid('ink'),
            '--tw-prose-lead': solid('ink-2'),
            '--tw-prose-links': solid('press-fg'),
            '--tw-prose-bold': solid('ink'),
            '--tw-prose-counters': solid('ink-3'),
            '--tw-prose-bullets': solid('ink-3'),
            '--tw-prose-hr': solid('rule-soft'),
            '--tw-prose-quotes': solid('ink'),
            '--tw-prose-quote-borders': solid('press'),
            '--tw-prose-captions': solid('ink-3'),
            '--tw-prose-code': solid('ink'),
            // code blocks are set as a black slug, matching the highlight.js dark theme
            '--tw-prose-pre-code': '#F4F3EE',
            '--tw-prose-pre-bg': '#161616',
            '--tw-prose-th-borders': solid('rule'),
            '--tw-prose-td-borders': solid('rule-soft'),
            fontFamily: theme('fontFamily.serif').join(', '),
            fontSize: '1.1875rem',
            lineHeight: '1.65',
            'h1, h2, h3, h4': {
              fontFamily: theme('fontFamily.news').join(', '),
              fontStretch: '75%',
              fontWeight: '800',
              letterSpacing: '-0.01em',
            },
            a: { textUnderlineOffset: '3px' },
            'code::before': { content: 'none' },
            'code::after': { content: 'none' },
            pre: { borderRadius: '0' },
            blockquote: { fontStyle: 'normal', borderLeftWidth: '3px' },
            'h2': { fontSize: '1.75em', lineHeight: '1.1' },
            'h3': { fontSize: '1.35em', lineHeight: '1.15' },
          },
        },
      }),
    },
  },
  plugins: [require('@tailwindcss/typography')],
};

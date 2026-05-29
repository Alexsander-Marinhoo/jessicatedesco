import forms from '@tailwindcss/forms';
import containerQueries from '@tailwindcss/container-queries';

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "secondary": "#54651e",
        "on-primary-fixed-variant": "#4b472b",
        "on-secondary-fixed-variant": "#3d4c05",
        "tertiary-fixed": "#e4e4cc",
        "primary-container": "#b2ac88",
        "on-primary-fixed": "#1f1c04",
        "on-secondary-fixed": "#161e00",
        "surface": "#fbf9f8",
        "surface-container-low": "#f6f3f2",
        "inverse-primary": "#cec7a2",
        "tertiary-container": "#acad96",
        "error-container": "#ffdad6",
        "on-tertiary": "#ffffff",
        "on-primary-container": "#444024",
        "tertiary": "#5e604d",
        "primary": "#635f40",
        "primary-fixed-dim": "#cec7a2",
        "inverse-surface": "#303030",
        "secondary-fixed-dim": "#bbcf7c",
        "surface-tint": "#635f40",
        "surface-bright": "#fbf9f8",
        "surface-variant": "#e4e2e1",
        "on-error": "#ffffff",
        "on-secondary-container": "#5a6b24",
        "surface-container": "#f0eded",
        "on-primary": "#ffffff",
        "on-secondary": "#ffffff",
        "on-tertiary-fixed-variant": "#474836",
        "on-surface": "#1b1c1c",
        "error": "#ba1a1a",
        "surface-container-highest": "#e4e2e1",
        "on-surface-variant": "#49473d",
        "background": "#fbf9f8",
        "on-background": "#1b1c1c",
        "secondary-container": "#d7ec95",
        "on-tertiary-container": "#3f412f",
        "on-tertiary-fixed": "#1b1d0e",
        "on-error-container": "#93000a",
        "tertiary-fixed-dim": "#c8c8b0",
        "inverse-on-surface": "#f3f0f0",
        "primary-fixed": "#eae3bc",
        "outline-variant": "#cbc6b9",
        "surface-dim": "#dcd9d9",
        "surface-container-high": "#eae8e7",
        "surface-container-lowest": "#ffffff",
        "outline": "#7a776c",
        "secondary-fixed": "#d7ec95"
      },
      borderRadius: {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "full": "9999px"
      },
      spacing: {
        "stack-md": "1.5rem",
        "stack-lg": "3rem",
        "margin-page": "max(1.25rem, 3vw)",
        "gutter": "1.5rem",
        "stack-sm": "0.5rem",
        "section-gap": "2.5rem"
      },
      fontFamily: {
        "headline-md": ["Playfair Display"],
        "label-md": ["Inter"],
        "headline-sm": ["Playfair Display"],
        "headline-xl": ["Playfair Display"],
        "body-md": ["Inter"],
        "headline-lg-mobile": ["Playfair Display"],
        "headline-lg": ["Playfair Display"],
        "body-lg": ["Inter"]
      },
      fontSize: {
        "headline-md": ["32px", { "lineHeight": "1.3", "fontWeight": "600" }],
        "label-md": ["14px", { "lineHeight": "1.2", "letterSpacing": "0.05em", "fontWeight": "600" }],
        "headline-sm": ["24px", { "lineHeight": "1.4", "fontWeight": "600" }],
        "headline-xl": ["64px", { "lineHeight": "1.1", "letterSpacing": "-0.02em", "fontWeight": "700" }],
        "body-md": ["16px", { "lineHeight": "1.6", "fontWeight": "400" }],
        "headline-lg-mobile": ["36px", { "lineHeight": "1.2", "fontWeight": "600" }],
        "headline-lg": ["48px", { "lineHeight": "1.2", "fontWeight": "600" }],
        "body-lg": ["18px", { "lineHeight": "1.6", "fontWeight": "400" }]
      }
    },
  },
  plugins: [
    forms,
    containerQueries,
  ],
};

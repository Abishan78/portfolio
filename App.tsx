@import "tailwindcss";
@import url('https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@400;700;900&family=JetBrains+Mono&display=swap');

@theme {
  --font-display: "Anton", sans-serif;
  --font-sans: "Inter", sans-serif;
  --font-mono: "JetBrains Mono", monospace;

  --color-brand-red: #FF0000;
  --color-brand-black: #000000;
  --color-brand-white: #FFFFFF;

  --animate-marquee: marquee 20s linear infinite;

  @keyframes marquee {
    0% { transform: translateX(0); }
    100% { transform: translateX(-50%); }
  }
}

@layer base {
  body {
    @apply bg-brand-white text-brand-black font-sans selection:bg-brand-red selection:text-brand-white;
  }
}

.brutalist-border {
  @apply border-2 border-brand-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)];
}

.brutalist-card-hover {
  @apply transition-all duration-200 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_rgba(255,0,0,1)];
}

.marquee-container {
  @apply overflow-hidden whitespace-nowrap bg-brand-black text-brand-white py-2;
}

.marquee-content {
  @apply inline-block animate-marquee;
}

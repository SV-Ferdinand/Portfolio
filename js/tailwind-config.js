    (function configureTailwind() {
      const cfg = {
        theme: {
          extend: {
            colors: {
              ivory: '#F9F7F2',
              linen: '#F1EDE4',
              paper: '#FFFFFF',
              ink: '#151412',
              gold: '#B88E35',
              golddark: '#876217',
              goldtint: '#F5EDD8',
              slatewarm: '#4D4942',
              muted: '#6E685E',
              rule: '#DCD5C7',
              rulestrong: '#BFB6A4',
            },
            fontFamily: {
              sans: ['"Space Grotesk"', 'system-ui', '-apple-system', 'sans-serif'],
              serif: ['"Instrument Serif"', 'Georgia', 'serif'],
              mono: ['"Space Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
            },
            maxWidth: {
              sheet: '1080px',
            },
          },
        },
      };
      if (typeof window.tailwind !== 'undefined') {
        window.tailwind.config = cfg;
      } else {
        window.addEventListener('DOMContentLoaded', function () {
          if (typeof window.tailwind !== 'undefined') window.tailwind.config = cfg;
        });
      }
    })();
  

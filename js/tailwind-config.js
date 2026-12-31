        /* Tailwind CSS v3 configuration inspired by the rtrvr.ai Docs palette.
         * Palette values are visual approximations, not official brand tokens.
         * Mirrors rtrvr-ai-tailwind-config-reference.pdf.
         * Preflight is off: rtrvr.css supplies the reset and the shared rules.
         */
        tailwind.config = {
            corePlugins: { preflight: false },
            theme: {
                extend: {
                    colors: {
                        canvas: "#F7F4EC",
                        paper: "#FFFDF7",
                        ink: "#171717",
                        muted: "#686868",
                        sky: "#8FD3F4",
                        lime: "#D6F05A",
                        mint: "#8FE0B5",
                        yellow: "#FFD84D",
                        coral: "#FF806B",
                        pink: "#F3A6C7",
                    },
                    fontFamily: {
                        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
                        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
                    },
                    maxWidth: {
                        content: "72rem",
                    },
                    spacing: {
                        gutter: "clamp(1.25rem, 5vw, 3.5rem)",
                        section: "clamp(4rem, 8vw, 7rem)",
                        card: "clamp(1.25rem, 3vw, 2rem)",
                    },
                    borderRadius: {
                        control: "0.75rem",
                        card: "0.125rem",
                    },
                    boxShadow: {
                        lime: "5px 5px 0 #D6F05A",
                        sky: "5px 5px 0 #8FD3F4",
                    },
                    lineHeight: {
                        heading: "0.96",
                        body: "1.55",
                    },
                    letterSpacing: {
                        display: "-0.055em",
                    },
                    animation: {
                        'scan': 'scan 2s linear infinite',
                    },
                    keyframes: {
                        scan: {
                            '0%': { transform: 'translateY(-100%)' },
                            '100%': { transform: 'translateY(100%)' }
                        }
                    }
                }
            }
        };

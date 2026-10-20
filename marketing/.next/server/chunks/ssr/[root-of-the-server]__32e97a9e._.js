module.exports = [
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[project]/marketing/src/lib/gsap.ts [app-ssr] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

/* GSAP plugin registration — import this once at the app root */ __turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$marketing$2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/marketing/node_modules/gsap/index.js [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$marketing$2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/marketing/node_modules/gsap/ScrollTrigger.js [app-ssr] (ecmascript)");
;
;
if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
;
;
}),
"[project]/marketing/src/lib/constants.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/** Global constants */ __turbopack_context__.s([
    "BREAKPOINTS",
    ()=>BREAKPOINTS,
    "CANDLE_COUNT_DESKTOP",
    ()=>CANDLE_COUNT_DESKTOP,
    "CANDLE_COUNT_MOBILE",
    ()=>CANDLE_COUNT_MOBILE,
    "CANDLE_INTERVAL_MS",
    ()=>CANDLE_INTERVAL_MS,
    "CANDLE_INTRO_DURATION",
    ()=>CANDLE_INTRO_DURATION,
    "CANDLE_START_PRICE",
    ()=>CANDLE_START_PRICE,
    "HEADER_HEIGHT",
    ()=>HEADER_HEIGHT,
    "HEADER_HEIGHT_SCROLLED",
    ()=>HEADER_HEIGHT_SCROLLED,
    "HIDE_THRESHOLD",
    ()=>HIDE_THRESHOLD,
    "LENIS_LERP",
    ()=>LENIS_LERP,
    "LENIS_WHEEL_MULTIPLIER",
    ()=>LENIS_WHEEL_MULTIPLIER,
    "PARTICLE_COUNT_HIGH",
    ()=>PARTICLE_COUNT_HIGH,
    "PARTICLE_COUNT_MEDIUM",
    ()=>PARTICLE_COUNT_MEDIUM,
    "SCROLL_THRESHOLD",
    ()=>SCROLL_THRESHOLD,
    "SITE_NAME",
    ()=>SITE_NAME,
    "SITE_TAGLINE",
    ()=>SITE_TAGLINE,
    "SITE_URL",
    ()=>SITE_URL
]);
const SITE_NAME = 'APEXCORE';
const SITE_TAGLINE = 'The next-generation exchange for everyone.';
const SITE_URL = 'https://apexcore.exchange';
const HEADER_HEIGHT = 76;
const HEADER_HEIGHT_SCROLLED = 64;
const SCROLL_THRESHOLD = 40;
const HIDE_THRESHOLD = 300;
const LENIS_LERP = 0.085;
const LENIS_WHEEL_MULTIPLIER = 1;
const PARTICLE_COUNT_HIGH = 4000;
const PARTICLE_COUNT_MEDIUM = 1500;
const CANDLE_COUNT_DESKTOP = 52;
const CANDLE_COUNT_MOBILE = 24;
const CANDLE_INTERVAL_MS = 650;
const CANDLE_START_PRICE = 1248;
const CANDLE_INTRO_DURATION = 2.6; // seconds
const BREAKPOINTS = {
    sm: 640,
    md: 768,
    lg: 1024,
    xl: 1280,
    '2xl': 1536
};
}),
"[project]/marketing/src/lib/utils.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "clamp",
    ()=>clamp,
    "cn",
    ()=>cn,
    "formatCurrency",
    ()=>formatCurrency,
    "formatNumber",
    ()=>formatNumber,
    "isBrowser",
    ()=>isBrowser,
    "lerp",
    ()=>lerp,
    "prefersReducedMotion",
    ()=>prefersReducedMotion
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$marketing$2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/marketing/node_modules/clsx/dist/clsx.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$marketing$2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/marketing/node_modules/tailwind-merge/dist/bundle-mjs.mjs [app-ssr] (ecmascript)");
;
;
function cn(...inputs) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$marketing$2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["twMerge"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$marketing$2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["clsx"])(inputs));
}
function formatNumber(value, locale = 'en-US') {
    return new Intl.NumberFormat(locale).format(value);
}
function formatCurrency(value, currency = 'USD', locale = 'en-US') {
    return new Intl.NumberFormat(locale, {
        style: 'currency',
        currency,
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(value);
}
function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
}
function lerp(start, end, factor) {
    return start + (end - start) * factor;
}
const isBrowser = "undefined" !== 'undefined';
function prefersReducedMotion() {
    if ("TURBOPACK compile-time truthy", 1) return false;
    //TURBOPACK unreachable
    ;
}
}),
"[project]/marketing/src/hooks/useLenis.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getLenis",
    ()=>getLenis,
    "useLenis",
    ()=>useLenis
]);
/* ═══════════════════════════════════════════════════
   Lenis Smooth Scroll Hook
   Syncs Lenis → GSAP ticker → ScrollTrigger
   ═══════════════════════════════════════════════════ */ var __TURBOPACK__imported__module__$5b$project$5d2f$marketing$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/marketing/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$marketing$2f$node_modules$2f$lenis$2f$dist$2f$lenis$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/marketing/node_modules/lenis/dist/lenis.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$marketing$2f$src$2f$lib$2f$gsap$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/marketing/src/lib/gsap.ts [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$marketing$2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/marketing/node_modules/gsap/index.js [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$marketing$2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/marketing/node_modules/gsap/ScrollTrigger.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$marketing$2f$src$2f$lib$2f$constants$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/marketing/src/lib/constants.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$marketing$2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/marketing/src/lib/utils.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
let globalLenis = null;
function getLenis() {
    return globalLenis;
}
function useLenis() {
    const lenisRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$marketing$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$marketing$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        // Skip smooth scroll when reduced motion is preferred
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$marketing$2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["prefersReducedMotion"])()) return;
        const lenis = new __TURBOPACK__imported__module__$5b$project$5d2f$marketing$2f$node_modules$2f$lenis$2f$dist$2f$lenis$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"]({
            lerp: __TURBOPACK__imported__module__$5b$project$5d2f$marketing$2f$src$2f$lib$2f$constants$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LENIS_LERP"],
            wheelMultiplier: __TURBOPACK__imported__module__$5b$project$5d2f$marketing$2f$src$2f$lib$2f$constants$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LENIS_WHEEL_MULTIPLIER"],
            touchMultiplier: 1,
            infinite: false
        });
        lenisRef.current = lenis;
        globalLenis = lenis;
        // Sync Lenis scroll position to ScrollTrigger on every frame
        lenis.on('scroll', __TURBOPACK__imported__module__$5b$project$5d2f$marketing$2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ScrollTrigger"].update);
        // Drive Lenis from GSAP's ticker for a single unified animation loop
        __TURBOPACK__imported__module__$5b$project$5d2f$marketing$2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["gsap"].ticker.add((time)=>{
            lenis.raf(time * 1000);
        });
        // Prevent Lenis from using its own rAF loop
        __TURBOPACK__imported__module__$5b$project$5d2f$marketing$2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["gsap"].ticker.lagSmoothing(0);
        return ()=>{
            lenis.destroy();
            lenisRef.current = null;
            globalLenis = null;
        };
    }, []);
    return lenisRef;
}
}),
"[project]/marketing/src/components/providers/SmoothScrollProvider.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>SmoothScrollProvider
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$marketing$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/marketing/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$marketing$2f$src$2f$hooks$2f$useLenis$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/marketing/src/hooks/useLenis.ts [app-ssr] (ecmascript)");
'use client';
;
;
function SmoothScrollProvider({ children }) {
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$marketing$2f$src$2f$hooks$2f$useLenis$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useLenis"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$marketing$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$marketing$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: children
    }, void 0, false);
}
}),
"[project]/marketing/src/store/ui.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/* ═══════════════════════════════════════════════════════════
   Zustand UI Store — theme, menu, performance tier, language
   ═══════════════════════════════════════════════════════════ */ __turbopack_context__.s([
    "useUIStore",
    ()=>useUIStore
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$marketing$2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/marketing/node_modules/zustand/esm/react.mjs [app-ssr] (ecmascript)");
;
const useUIStore = (0, __TURBOPACK__imported__module__$5b$project$5d2f$marketing$2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["create"])((set)=>({
        /* Theme — initialized from localStorage in the provider */ theme: 'dark',
        setTheme: (theme)=>{
            set({
                theme
            });
            if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
            ;
        },
        toggleTheme: ()=>set((state)=>{
                const next = state.theme === 'dark' ? 'light' : 'dark';
                if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
                ;
                return {
                    theme: next
                };
            }),
        /* Mobile menu */ isMobileMenuOpen: false,
        setMobileMenuOpen: (open)=>set({
                isMobileMenuOpen: open
            }),
        /* Mega menu */ activeMegaMenu: null,
        setActiveMegaMenu: (id)=>set({
                activeMegaMenu: id
            }),
        /* Command palette */ isCommandPaletteOpen: false,
        setCommandPaletteOpen: (open)=>set({
                isCommandPaletteOpen: open
            }),
        /* Performance */ performanceTier: 'high',
        setPerformanceTier: (tier)=>set({
                performanceTier: tier
            }),
        /* Language */ language: 'en',
        setLanguage: (lang)=>set({
                language: lang
            }),
        /* Preloader */ isPreloaderDone: false,
        setPreloaderDone: (done)=>set({
                isPreloaderDone: done
            })
    }));
}),
"[project]/marketing/src/components/providers/ThemeProvider.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ThemeProvider
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$marketing$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/marketing/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
/* ═══════════════════════════════════════════════════
   Theme Provider
   Reads saved theme from localStorage, syncs to HTML class
   ═══════════════════════════════════════════════════ */ var __TURBOPACK__imported__module__$5b$project$5d2f$marketing$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/marketing/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$marketing$2f$src$2f$store$2f$ui$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/marketing/src/store/ui.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
function ThemeProvider({ children }) {
    const setTheme = (0, __TURBOPACK__imported__module__$5b$project$5d2f$marketing$2f$src$2f$store$2f$ui$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useUIStore"])((s)=>s.setTheme);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$marketing$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        // Check localStorage first, then OS preference
        const saved = localStorage.getItem('apexcore-theme');
        if (saved === 'light' || saved === 'dark') {
            setTheme(saved);
        } else if (window.matchMedia('(prefers-color-scheme: light)').matches) {
            setTheme('light');
        } else {
            setTheme('dark');
        }
    }, [
        setTheme
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$marketing$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$marketing$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: children
    }, void 0, false);
}
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/dynamic-access-async-storage.external.js [external] (next/dist/server/app-render/dynamic-access-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/dynamic-access-async-storage.external.js", () => require("next/dist/server/app-render/dynamic-access-async-storage.external.js"));

module.exports = mod;
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__32e97a9e._.js.map
module.exports = [
"[project]/marketing/src/hooks/useReducedMotion.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useReducedMotion",
    ()=>useReducedMotion
]);
/* ═══════════════════════════════════════════════════
   useReducedMotion — reactively tracks the OS setting
   ═══════════════════════════════════════════════════ */ var __TURBOPACK__imported__module__$5b$project$5d2f$marketing$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/marketing/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
'use client';
;
function useReducedMotion() {
    const [reduced, setReduced] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$marketing$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$marketing$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
        setReduced(mql.matches);
        const handler = (e)=>setReduced(e.matches);
        mql.addEventListener('change', handler);
        return ()=>mql.removeEventListener('change', handler);
    }, []);
    return reduced;
}
}),
"[project]/marketing/src/components/hero/CandlestickHeroChart.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>CandlestickHeroChart
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$marketing$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/marketing/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$marketing$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/marketing/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$marketing$2f$src$2f$hooks$2f$useReducedMotion$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/marketing/src/hooks/useReducedMotion.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
function CandlestickHeroChart() {
    const canvasRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$marketing$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const containerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$marketing$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const prefersReducedMotion = (0, __TURBOPACK__imported__module__$5b$project$5d2f$marketing$2f$src$2f$hooks$2f$useReducedMotion$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useReducedMotion"])();
    const [currentPrice, setCurrentPrice] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$marketing$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('1,248.60');
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$marketing$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const canvas = canvasRef.current;
        const container = containerRef.current;
        if (!canvas || !container) return;
        const ctx = canvas.getContext('2d', {
            alpha: true
        });
        if (!ctx) return;
        let animationId;
        let width = 0;
        let height = 0;
        // Responsive candle count: 18 on desktop, 12 on mobile (clean & spaced like in mockup)
        const isMobile = window.innerWidth < 768;
        const candleCount = isMobile ? 14 : 22;
        const candles = [];
        let price = 1240;
        // Generate clean candles with gentle upward trend
        for(let i = 0; i < candleCount + 4; i++){
            const open = price;
            const delta = (Math.random() - 0.45) * 6;
            const close = open + delta;
            const high = Math.max(open, close) + Math.random() * 4 + 1;
            const low = Math.min(open, close) - Math.random() * 4 - 1;
            candles.push({
                open,
                close,
                high,
                low,
                isBullish: close >= open
            });
            price = close;
        }
        const latest = candles[candles.length - 1];
        setCurrentPrice(latest.close.toLocaleString('en-US', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }));
        const resize = ()=>{
            const rect = container.getBoundingClientRect();
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            width = rect.width;
            height = rect.height;
            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            ctx.setTransform(1, 0, 0, 1, 0, 0);
            ctx.scale(dpr, dpr);
        };
        resize();
        window.addEventListener('resize', resize, {
            passive: true
        });
        let scrollX = 0;
        let lastTime = performance.now();
        const speed = 20; // pixels per second — silky smooth gentle glide
        const draw = (now)=>{
            const delta = Math.min((now - lastTime) / 1000, 0.1);
            lastTime = now;
            if (!prefersReducedMotion) {
                scrollX += speed * delta;
            }
            ctx.clearRect(0, 0, width, height);
            const spacing = width / candleCount;
            const candleWidth = Math.max(spacing * 0.48, 12);
            // Recycle candles when they scroll off-screen to the left
            if (scrollX >= spacing) {
                scrollX -= spacing;
                const prev = candles[candles.length - 1];
                const open = prev.close;
                const change = (Math.random() - 0.45) * 6;
                const close = open + change;
                const high = Math.max(open, close) + Math.random() * 4 + 1;
                const low = Math.min(open, close) - Math.random() * 4 - 1;
                candles.push({
                    open,
                    close,
                    high,
                    low,
                    isBullish: close >= open
                });
                candles.shift();
                setCurrentPrice(close.toLocaleString('en-US', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                }));
            }
            // Min/max price for scaling strictly within lower 65% of canvas
            let minP = Infinity;
            let maxP = -Infinity;
            for (const c of candles){
                if (c.low < minP) minP = c.low;
                if (c.high > maxP) maxP = c.high;
            }
            const pad = (maxP - minP) * 0.3 || 8;
            const effectiveMin = minP - pad;
            const effectiveMax = maxP + pad;
            // Restrict candle vertical range to lower 65% of the container (never touches buttons)
            const topOffset = height * 0.35;
            const usableHeight = height * 0.55;
            const priceToY = (p)=>{
                const norm = (p - effectiveMin) / (effectiveMax - effectiveMin);
                return topOffset + (1 - norm) * usableHeight;
            };
            // 1. Draw Faint Grid Lines (horizontal)
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.035)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            for(let i = 1; i <= 3; i++){
                const gy = topOffset + i / 4 * usableHeight;
                ctx.moveTo(0, gy);
                ctx.lineTo(width, gy);
            }
            ctx.stroke();
            // 2. Dashed Gold Reference Line for Latest Price
            const latestPrice = candles[candles.length - 2]?.close || candles[candles.length - 1].close;
            const refY = priceToY(latestPrice);
            ctx.save();
            ctx.strokeStyle = 'rgba(245, 184, 0, 0.35)';
            ctx.lineWidth = 1.2;
            ctx.setLineDash([
                4,
                4
            ]);
            ctx.beginPath();
            ctx.moveTo(0, refY);
            ctx.lineTo(width - 120, refY);
            ctx.stroke();
            ctx.restore();
            // 3. Batch Draw All Candlestick Wicks (Single Draw Call for 0 lag)
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            for(let i = 0; i < candles.length; i++){
                const x = i * spacing - scrollX + spacing / 2;
                if (x < -spacing || x > width + spacing) continue;
                const highY = priceToY(candles[i].high);
                const lowY = priceToY(candles[i].low);
                ctx.moveTo(x, highY);
                ctx.lineTo(x, lowY);
            }
            ctx.stroke();
            // 4. Batch Draw All Candle Bodies (Clean glass rounded cards)
            const maPoints = [];
            for(let i = 0; i < candles.length; i++){
                const x = i * spacing - scrollX + spacing / 2;
                if (x < -spacing || x > width + spacing) continue;
                const c = candles[i];
                const openY = priceToY(c.open);
                const closeY = priceToY(c.close);
                const bodyTop = Math.min(openY, closeY);
                const bodyHeight = Math.max(Math.abs(closeY - openY), 4);
                const bodyLeft = x - candleWidth / 2;
                ctx.fillStyle = c.isBullish ? 'rgba(255, 255, 255, 0.08)' : 'rgba(255, 255, 255, 0.04)';
                ctx.strokeStyle = c.isBullish ? 'rgba(255, 255, 255, 0.35)' : 'rgba(255, 255, 255, 0.18)';
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.roundRect(bodyLeft, bodyTop, candleWidth, bodyHeight, 3);
                ctx.fill();
                ctx.stroke();
                // Calculate moving average point (4-period smooth MA)
                const startIdx = Math.max(0, i - 3);
                let sum = 0;
                let count = 0;
                for(let j = startIdx; j <= i; j++){
                    sum += (candles[j].close + candles[j].open) / 2;
                    count++;
                }
                maPoints.push({
                    x,
                    y: priceToY(sum / count)
                });
            }
            // 5. Draw Smooth Glowing Gold Moving Average Line
            if (maPoints.length > 2) {
                ctx.save();
                // Soft gold outer tint
                ctx.strokeStyle = 'rgba(245, 184, 0, 0.2)';
                ctx.lineWidth = 6;
                ctx.beginPath();
                ctx.moveTo(maPoints[0].x, maPoints[0].y);
                for(let i = 1; i < maPoints.length; i++){
                    const xc = (maPoints[i].x + maPoints[i - 1].x) / 2;
                    const yc = (maPoints[i].y + maPoints[i - 1].y) / 2;
                    ctx.quadraticCurveTo(maPoints[i - 1].x, maPoints[i - 1].y, xc, yc);
                }
                ctx.stroke();
                // Crisp gold core
                ctx.strokeStyle = '#F5B800';
                ctx.lineWidth = 2.5;
                ctx.lineCap = 'round';
                ctx.lineJoin = 'round';
                ctx.beginPath();
                ctx.moveTo(maPoints[0].x, maPoints[0].y);
                for(let i = 1; i < maPoints.length; i++){
                    const xc = (maPoints[i].x + maPoints[i - 1].x) / 2;
                    const yc = (maPoints[i].y + maPoints[i - 1].y) / 2;
                    ctx.quadraticCurveTo(maPoints[i - 1].x, maPoints[i - 1].y, xc, yc);
                }
                ctx.stroke();
                ctx.restore();
            }
            if (!prefersReducedMotion) {
                animationId = requestAnimationFrame(draw);
            }
        };
        animationId = requestAnimationFrame(draw);
        return ()=>{
            cancelAnimationFrame(animationId);
            window.removeEventListener('resize', resize);
        };
    }, [
        prefersReducedMotion
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$marketing$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: containerRef,
        className: "absolute inset-x-0 bottom-0 h-[170px] sm:h-[200px] md:h-[230px] pointer-events-none select-none z-0 overflow-hidden",
        "aria-hidden": "true",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$marketing$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-bg-0 to-transparent pointer-events-none z-10"
            }, void 0, false, {
                fileName: "[project]/marketing/src/components/hero/CandlestickHeroChart.tsx",
                lineNumber: 266,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$marketing$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
                ref: canvasRef,
                className: "w-full h-full block"
            }, void 0, false, {
                fileName: "[project]/marketing/src/components/hero/CandlestickHeroChart.tsx",
                lineNumber: 269,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$marketing$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute right-4 sm:right-8 bottom-[28%] flex items-center gap-1.5 px-3 py-1 rounded-full border border-accent/50 bg-bg-0/90 shadow-gold-glow backdrop-blur-md z-20",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$marketing$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "w-1.5 h-1.5 rounded-full bg-accent animate-pulse"
                    }, void 0, false, {
                        fileName: "[project]/marketing/src/components/hero/CandlestickHeroChart.tsx",
                        lineNumber: 273,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$marketing$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "font-mono text-xs font-semibold text-accent tracking-wider",
                        children: [
                            "APX ",
                            currentPrice
                        ]
                    }, void 0, true, {
                        fileName: "[project]/marketing/src/components/hero/CandlestickHeroChart.tsx",
                        lineNumber: 274,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/marketing/src/components/hero/CandlestickHeroChart.tsx",
                lineNumber: 272,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/marketing/src/components/hero/CandlestickHeroChart.tsx",
        lineNumber: 260,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=marketing_src_fb7e011e._.js.map
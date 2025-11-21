module.exports = [
"[project]/Downloads/candidate-management-system/hooks/use-auth.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useAuth",
    ()=>useAuth
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$candidate$2d$management$2d$system$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/candidate-management-system/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
function useAuth() {
    const [auth, setAuth] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$candidate$2d$management$2d$system$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        token: null,
        email: null,
        role: null,
        isLoading: true,
        error: null
    });
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$candidate$2d$management$2d$system$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const stored = localStorage.getItem("auth");
        if (stored) {
            try {
                const parsed = JSON.parse(stored);
                setAuth((prev)=>({
                        ...prev,
                        ...parsed,
                        isLoading: false
                    }));
            } catch  {
                setAuth((prev)=>({
                        ...prev,
                        isLoading: false
                    }));
            }
        } else {
            setAuth((prev)=>({
                    ...prev,
                    isLoading: false
                }));
        }
    }, []);
    const login = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$candidate$2d$management$2d$system$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(async (email, password)=>{
        setAuth((prev)=>({
                ...prev,
                isLoading: true,
                error: null
            }));
        try {
            const res = await fetch("/api/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email,
                    password
                })
            });
            if (!res.ok) {
                throw new Error("Login failed");
            }
            const data = await res.json();
            const newAuth = {
                token: data.token,
                email: data.email,
                role: data.role,
                isLoading: false,
                error: null
            };
            setAuth(newAuth);
            localStorage.setItem("auth", JSON.stringify(newAuth));
            return data;
        } catch (error) {
            setAuth((prev)=>({
                    ...prev,
                    isLoading: false,
                    error: error.message
                }));
            throw error;
        }
    }, []);
    const register = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$candidate$2d$management$2d$system$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(async (email, password)=>{
        setAuth((prev)=>({
                ...prev,
                isLoading: true,
                error: null
            }));
        try {
            const res = await fetch("/api/auth/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email,
                    password
                })
            });
            if (!res.ok) {
                throw new Error("Registration failed");
            }
            const data = await res.json();
            const newAuth = {
                token: data.token,
                email: data.email,
                role: "user",
                isLoading: false,
                error: null
            };
            setAuth(newAuth);
            localStorage.setItem("auth", JSON.stringify(newAuth));
            return data;
        } catch (error) {
            setAuth((prev)=>({
                    ...prev,
                    isLoading: false,
                    error: error.message
                }));
            throw error;
        }
    }, []);
    const logout = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$candidate$2d$management$2d$system$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(()=>{
        setAuth({
            token: null,
            email: null,
            role: null,
            isLoading: false,
            error: null
        });
        localStorage.removeItem("auth");
    }, []);
    return {
        ...auth,
        login,
        register,
        logout
    };
}
}),
"[project]/Downloads/candidate-management-system/app/page.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Home
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$candidate$2d$management$2d$system$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/candidate-management-system/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$candidate$2d$management$2d$system$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/candidate-management-system/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$candidate$2d$management$2d$system$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/candidate-management-system/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$candidate$2d$management$2d$system$2f$hooks$2f$use$2d$auth$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/candidate-management-system/hooks/use-auth.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
function Home() {
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$candidate$2d$management$2d$system$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const { token, isLoading } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$candidate$2d$management$2d$system$2f$hooks$2f$use$2d$auth$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useAuth"])();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$candidate$2d$management$2d$system$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!isLoading) {
            if (token) {
                router.push("/dashboard");
            } else {
                router.push("/login");
            }
        }
    }, [
        token,
        isLoading,
        router
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$candidate$2d$management$2d$system$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex items-center justify-center min-h-screen",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$candidate$2d$management$2d$system$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            children: "Loading..."
        }, void 0, false, {
            fileName: "[project]/Downloads/candidate-management-system/app/page.tsx",
            lineNumber: 23,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/Downloads/candidate-management-system/app/page.tsx",
        lineNumber: 22,
        columnNumber: 5
    }, this);
}
}),
"[project]/Downloads/candidate-management-system/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

module.exports = __turbopack_context__.r("[project]/Downloads/candidate-management-system/node_modules/next/dist/server/route-modules/app-page/module.compiled.js [app-ssr] (ecmascript)").vendored['react-ssr'].ReactJsxDevRuntime; //# sourceMappingURL=react-jsx-dev-runtime.js.map
}),
];

//# sourceMappingURL=Downloads_candidate-management-system_8b386193._.js.map
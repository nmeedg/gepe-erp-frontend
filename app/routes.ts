import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
    index("routes/home.tsx"),
    route("auth/login", "./routes/login.tsx"),
    route("dashboard", "./routes/dashboardLayout.tsx", [
        index("./dashboard/HomePage.tsx"),
        route("comptes","./dashboard/financial/compte.tsx"),
        route("recettes","./dashboard/financial/recette.tsx"),
        route("depenses","./dashboard/financial/depense.tsx"),
    ]),
] satisfies RouteConfig;
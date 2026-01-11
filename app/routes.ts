import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
    index("routes/home.tsx"),
    route("analytics", "routes/analytics.tsx"),
    route("orders", "routes/orders.ts"),
] satisfies RouteConfig;

/**
 * Rotas da Aplicação
 */

export const ROUTES = {
    // Públicas
    HOME: "/",
    NEWS: "/news",
    NEWS_DETAIL: (id: string | number) => `/news/${id}`,
    LIVE: "/live",
    RAFFLES: "/raffles",
    RAFFLE_DETAIL: (id: string | number) => `/raffles/${id}`,
    ABOUT: "/about",
    HOST: (slug: string) => `/host/${slug}`,

    // Auth
    LOGIN: "/auth/login",
    REGISTER: "/auth/register",
    PROFILE: "/profile",

    // Admin
    ADMIN: "/admin",
    ADMIN_NEWS: "/admin/news",
    ADMIN_LIVES: "/admin/lives",
    ADMIN_RAFFLES: "/admin/raffles",
    ADMIN_SCHEDULE: "/admin/schedule",
    ADMIN_TEAM: "/admin/team",
    ADMIN_ADS: "/admin/ads",
    ADMIN_SETTINGS: "/admin/settings",
} as const;

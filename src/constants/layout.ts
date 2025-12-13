/**
 * Constantes de Layout da Aplicação
 * Centraliza valores de altura, largura e outros valores de layout
 */

export const LAYOUT = {
    // Heights
    HEADER: {
        MOBILE: 70,
        DESKTOP: 120,
    },
    PLAYER: {
        MINI: 70,
        DESKTOP_BAR: 50,
        EXPANDED: "100vh",
    },
    NAVIGATION: {
        MOBILE: 70,
    },
    FOOTER: {
        MOBILE: 140, // Navigation (70) + MiniPlayer (70)
    },

    // Breakpoints (alinhados com Mantine)
    BREAKPOINTS: {
        XS: 576,
        SM: 768,
        MD: 992,
        LG: 1200,
        XL: 1408,
    },

    // Z-Index
    Z_INDEX: {
        HEADER: 100,
        PLAYER_EXPANDED: 200,
        MODAL: 300,
        NOTIFICATION: 400,
    },

    // Spacing
    SPACING: {
        XS: 4,
        SM: 8,
        MD: 16,
        LG: 24,
        XL: 32,
    },

    // Container
    CONTAINER: {
        MAX_WIDTH: 1200,
    },
} as const;

export type LayoutConstants = typeof LAYOUT;

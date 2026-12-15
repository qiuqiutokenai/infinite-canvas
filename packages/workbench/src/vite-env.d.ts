/// <reference types="vite/client" />

interface ImportMetaEnv {
    readonly VITE_APP_TITLE?: string;
    readonly VITE_APP_DESCRIPTION?: string;
    readonly VITE_APP_ICON?: string;
    readonly VITE_APP_LOGO?: string;
    readonly VITE_CHANNEL_SPONSOR_TITLE?: string;
    readonly VITE_CHANNEL_SPONSORS?: string;
}

declare const __APP_VERSION__: string;
declare const __APP_RELEASES__: import("@workbench/lib/release").ReleaseInfo[];

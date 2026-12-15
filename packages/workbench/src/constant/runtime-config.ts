// 运行时配置。优先级：window.__RUNTIME_CONFIG__（容器启动时由环境变量生成）> 构建时的 VITE_ 变量 > 调用方默认值。
// 因此同一份镜像可以用 docker run -e 更换标题和接入点，自定义构建也可以在构建时注入。

import type { RuntimeConfig } from "@infinite-canvas/shared/runtime";

declare global {
    interface Window {
        __RUNTIME_CONFIG__?: RuntimeConfig;
    }
}

const runtime: RuntimeConfig = (typeof window !== "undefined" && window.__RUNTIME_CONFIG__) || {};

export function readRuntimeValue(key: keyof RuntimeConfig, buildTime: string | undefined): string {
    const value = runtime[key];
    if (typeof value === "string" && value.trim()) return value.trim();
    if (typeof buildTime === "string" && buildTime.trim()) return buildTime.trim();
    return "";
}

export const appTitle = readRuntimeValue("APP_TITLE", import.meta.env.VITE_APP_TITLE) || "无限画布";
export const appDescription = readRuntimeValue("APP_DESCRIPTION", import.meta.env.VITE_APP_DESCRIPTION) || appTitle;
export const channelSponsorTitle = readRuntimeValue("CHANNEL_SPONSOR_TITLE", import.meta.env.VITE_CHANNEL_SPONSOR_TITLE) || "接入点";

const defaultLogo = "/logo.png";

function brandAsset(value: string) {
    if (value.startsWith("/") && !value.startsWith("//") && !value.includes("\\") && !value.includes("..")) return value;
    try {
        const url = new URL(value);
        return url.protocol === "http:" || url.protocol === "https:" ? value : "";
    } catch {
        return "";
    }
}

const configuredIcon = brandAsset(readRuntimeValue("APP_ICON", import.meta.env.VITE_APP_ICON));
const configuredLogo = brandAsset(readRuntimeValue("APP_LOGO", import.meta.env.VITE_APP_LOGO));
export const appIcon = configuredIcon || configuredLogo || defaultLogo;
export const appLogo = configuredLogo || configuredIcon || defaultLogo;

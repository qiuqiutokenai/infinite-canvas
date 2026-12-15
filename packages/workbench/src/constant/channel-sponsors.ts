import { readRuntimeValue } from "@workbench/constant/runtime-config";

export type ChannelSponsor = {
    id: string;
    name: string;
    description: string;
    baseUrl: string;
    website: string;
    logo: string;
};

function text(value: unknown) {
    return typeof value === "string" ? value.trim() : "";
}

function httpUrl(value: string) {
    try {
        const url = new URL(value);
        return url.protocol === "http:" || url.protocol === "https:" ? value : "";
    } catch {
        return "";
    }
}

function logoUrl(value: string) {
    if (value.startsWith("/") && !value.startsWith("//") && !value.includes("\\") && !value.includes("..")) return value;
    return httpUrl(value);
}

function parseSponsors(raw: string): ChannelSponsor[] {
    if (!raw) return [];
    let data: unknown;
    try {
        data = JSON.parse(raw);
    } catch {
        console.error("[channels] CHANNEL_SPONSORS 不是合法 JSON");
        return [];
    }
    if (!Array.isArray(data)) return [];
    const sponsors: ChannelSponsor[] = [];
    for (const item of data) {
        if (!item || typeof item !== "object") continue;
        const row = item as Record<string, unknown>;
        const name = text(row.name);
        const baseUrl = httpUrl(text(row.baseUrl));
        if (!name || !baseUrl) continue;
        sponsors.push({
            id: text(row.id) || baseUrl,
            name,
            description: text(row.description),
            baseUrl,
            website: httpUrl(text(row.website)),
            logo: logoUrl(text(row.logo)),
        });
    }
    return sponsors;
}

export const channelSponsors = parseSponsors(readRuntimeValue("CHANNEL_SPONSORS", import.meta.env.VITE_CHANNEL_SPONSORS));

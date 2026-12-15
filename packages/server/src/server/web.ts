import express from "express";
import path from "node:path";

function runtimeConfigScript() {
    const id = (name: string) => (process.env[name] ?? "").replace(/[^A-Za-z0-9-]/g, "");
    const text = (name: string) => (process.env[name] ?? process.env[`VITE_${name}`] ?? "").trim();
    return `window.__RUNTIME_CONFIG__ = ${JSON.stringify({
        ANALYTICS_GA4_ID: id("ANALYTICS_GA4_ID"),
        ANALYTICS_BAIDU_ID: id("ANALYTICS_BAIDU_ID"),
        APP_TITLE: text("APP_TITLE"),
        APP_DESCRIPTION: text("APP_DESCRIPTION"),
        APP_ICON: text("APP_ICON"),
        APP_LOGO: text("APP_LOGO"),
        CHANNEL_SPONSOR_TITLE: text("CHANNEL_SPONSOR_TITLE"),
        CHANNEL_SPONSORS: text("CHANNEL_SPONSORS"),
    })};\n`;
}

const runtimeKeys = ["ANALYTICS_GA4_ID", "ANALYTICS_BAIDU_ID", "APP_TITLE", "APP_DESCRIPTION", "APP_ICON", "APP_LOGO", "CHANNEL_SPONSOR_TITLE", "CHANNEL_SPONSORS"];

export function createStaticWeb(directory: string) {
    const router = express.Router();
    router.get("/config.js", (_req, res, next) => {
        if (!runtimeKeys.some((name) => (process.env[name] ?? process.env[`VITE_${name}`] ?? "").trim())) return next();
        res.type("application/javascript").set("Cache-Control", "no-store").send(runtimeConfigScript());
    });
    router.use(express.static(directory));
    router.get("/{*path}", (req, res, next) => {
        if (path.extname(req.path)) return next();
        res.sendFile("index.html", { root: directory });
    });
    return router;
}

// 统计 ID 只从运行时配置或构建变量读取。脚本地址在 analytics.ts 中固定拼接，不接受任意地址。

import { readRuntimeValue } from "@workbench/constant/runtime-config";

export const ANALYTICS_GA4_ID = readRuntimeValue("ANALYTICS_GA4_ID", import.meta.env.VITE_ANALYTICS_GA4_ID);
export const ANALYTICS_BAIDU_ID = readRuntimeValue("ANALYTICS_BAIDU_ID", import.meta.env.VITE_ANALYTICS_BAIDU_ID);

export type StorageMode = "browser" | "server";

export type RuntimeConfig = {
    /**
     * Google Analytics 4 的衡量 ID。
     */
    ANALYTICS_GA4_ID?: string;
    /**
     * 百度统计站点 ID。
     */
    ANALYTICS_BAIDU_ID?: string;
    /**
     * 浏览器标题和侧栏品牌名。
     */
    APP_TITLE?: string;
    /**
     * 页面说明。缺省时与标题相同。
     */
    APP_DESCRIPTION?: string;
    /**
     * 浏览器标签图标。站内路径或以 http(s) 开头的图片地址。
     */
    APP_ICON?: string;
    /**
     * 首页左上角品牌图标。站内路径或以 http(s) 开头的图片地址。
     */
    APP_LOGO?: string;
    /**
     * 新建渠道时接入点区域的标题。
     */
    CHANNEL_SPONSOR_TITLE?: string;
    /**
     * 渠道接入点 JSON 数组。每项包含 name、baseUrl，以及可选的 id、description、website、logo。
     */
    CHANNEL_SPONSORS?: string;
};

export type ChannelSponsor = {
    id: string;
    name: string;
    description: string;
    baseUrl: string;
    website: string;
    logo: string;
};

// 接入点与 CC Switch 文档中的网关一致：https://docs.qiuqiutoken.net/clients/cc-switch/
export const channelSponsors: ChannelSponsor[] = [
    { id: "qiuqiu-direct", name: "球球Token 直连", description: "优先级 1 · 直连服务器", baseUrl: "https://api.qiuqiutoken.net", website: "https://qiuqiutoken.net/", logo: "/sponsors/qiuqiutoken.png" },
    { id: "qiuqiu-cdn", name: "球球Token CDN", description: "优先级 2 · CDN，最稳定", baseUrl: "https://api2.qiuqiutoken.net", website: "https://qiuqiutoken.net/", logo: "/sponsors/qiuqiutoken.png" },
    { id: "qiuqiu-bgp", name: "球球Token 中国BGP", description: "优先级 3 · 中国 BGP 中转", baseUrl: "https://api.qiuqiutoken.jiawuyu.com", website: "https://qiuqiutoken.net/", logo: "/sponsors/qiuqiutoken.png" },
    { id: "qiuqiu-bgp-cdn", name: "球球Token 国内BGP CDN", description: "优先级 4 · 国内 BGP 中转 CDN", baseUrl: "https://api2.qiuqiutoken.jiawuyu.com", website: "https://qiuqiutoken.net/", logo: "/sponsors/qiuqiutoken.png" },
];

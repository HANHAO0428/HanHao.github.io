module.exports = {
  // 网站基础信息
  title: "我的技术博客",
  description: "专注Python/嵌入式技术教程，从入门到实战",
  base: "/",
  head: [
    ["link", { rel: "icon", href: "/favicon.ico" }],
    ["meta", { name: "viewport", content: "width=device-width, initial-scale=1.0" }],
    ["script", { src: "https://busuanzi.ibruce.info/busuanzi/2.3/busuanzi.pure.mini.js" }]
  ],
  
  // 指定主题
  theme: "@vuepress/default",
  
  // 主题配置
  themeConfig: {
    nav: [
      { text: "首页", link: "/" },
      { 
        text: "Python教程", 
        items: [
          { text: "基础入门", link: "/python/basic/" },
          { text: "进阶实战", link: "/python/advance/" },
          { text: "爬虫教程", link: "/python/spider/" }
        ]
      },
      { text: "工具资源", link: "/tools/" },
      { text: "关于我", link: "/about/" }
    ],

    sidebar: {
      "/python/basic/": [
        {
          text: "Python基础",
          children: [
            "/python/basic/var.md",
            "/python/basic/func.md",
            "/python/basic/list.md"
          ]
        }
      ]
    },

    sidebarDepth: 2,
    lastUpdated: "最后更新时间",
    editLink: {
      text: "在GitHub上编辑此页",
      pattern: "https://github.com/HANHAO0428/HanHao.github.io/edit/main/docs/:path"
    }
  }
};
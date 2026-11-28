import { defineConfig } from 'vitepress';

export default defineConfig({
  lang: 'zh-CN',
  title: 'EastStar 文档',
  description: 'EastStar 中文文档',
  srcExclude: ['README.md'],
  themeConfig: {
    socialLinks: [{ icon: 'github', link: 'https://github.com/superwfox/EastStar' }]
  }
});

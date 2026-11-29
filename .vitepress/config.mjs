import { defineConfig } from 'vitepress';
import container from 'markdown-it-container';

export default defineConfig({
  lang: 'zh-CN',
  title: 'EastStar 文档',
  description: 'EastStar 中文文档',
  srcExclude: ['README.md'],

  markdown: {
    config: (md) => {
      md.use(container, 'steps');

      md.use(container, 'success', {
        render(tokens, idx) {
          if (tokens[idx].nesting === 1) {
            const title = tokens[idx].info
              .trim()
              .slice('success'.length)
              .trim() || '成功';

            return `<div class="custom-block success">
              <p class="custom-block-title">${md.utils.escapeHtml(title)}</p>\n`;
          }

          return '</div>\n';
        }
      });
    }
  },

  themeConfig: {
    socialLinks: [
      {
        icon: 'github',
        link: 'https://github.com/superwfox/EastStar'
      }
    ]
  }
});
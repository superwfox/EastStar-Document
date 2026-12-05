import { defineConfig } from 'vitepress';
import container from 'markdown-it-container';
import { apiReferencePlugin, apiSidebar } from './api-reference.mjs';

function isInsideSwitch(tokens) {
  let depth = 0;
  for (let i = tokens.length - 1; i >= 0; i--) {
    if (tokens[i].type === 'container_switch_close') depth--;
    else if (tokens[i].type === 'container_switch_open') {
      depth++;
      if (depth > 0) return true;
    }
  }
  return false;
}

function eaststarSwitchPlugin(md) {
  md.use(container, 'switch', {
    render(tokens, idx) {
      return tokens[idx].nesting === 1 ? '<SwitchGroup>\n' : '</SwitchGroup>\n';
    }
  });

  md.use(container, 'item', {
    render(tokens, idx) {
      if (tokens[idx].nesting === 1) {
        const label = tokens[idx].info.trim().slice('item'.length).trim() || '选项';
        return `<SwitchItem label="${md.utils.escapeHtml(label)}">\n`;
      }
      return '</SwitchItem>\n';
    }
  });

  md.block.ruler.before('paragraph', 'eaststar_switch_tab', (state, startLine, endLine, silent) => {
    if (!isInsideSwitch(state.tokens)) return false;
    const start = state.bMarks[startLine] + state.tShift[startLine];
    const max = state.eMarks[startLine];
    const line = state.src.slice(start, max);
    if (!line.startsWith('@tab')) return false;
    if (line.length > 4 && !/\s/.test(line[4])) return false;
    if (silent) return true;

    const token = state.push('eaststar_switch_tab', '', 0);
    token.info = line.slice(4).trim() || '选项';
    token.map = [startLine, startLine + 1];
    state.line = startLine + 1;
    return true;
  });

  md.core.ruler.after('block', 'eaststar_switch_tab_close', (state) => {
    const out = [];
    const stack = [];
    for (const token of state.tokens) {
      if (token.type === 'container_switch_open') {
        stack.push(false);
        out.push(token);
      } else if (token.type === 'eaststar_switch_tab') {
        if (stack.length && stack[stack.length - 1]) {
          out.push(new state.Token('eaststar_switch_tab_close', '', -1));
        }
        if (stack.length) stack[stack.length - 1] = true;
        const open = new state.Token('eaststar_switch_tab_open', '', 1);
        open.info = token.info;
        out.push(open);
      } else if (token.type === 'container_switch_close') {
        if (stack.pop()) {
          out.push(new state.Token('eaststar_switch_tab_close', '', -1));
        }
        out.push(token);
      } else {
        out.push(token);
      }
    }
    state.tokens = out;
  });

  md.renderer.rules.eaststar_switch_tab_open = (tokens, idx) =>
    `<SwitchItem label="${md.utils.escapeHtml(tokens[idx].info)}">\n`;
  md.renderer.rules.eaststar_switch_tab_close = () => '</SwitchItem>\n';
}

export default defineConfig({
  lang: 'zh-CN',
  title: 'EastStar 文档',
  description: 'EastStar 中文文档',
  srcExclude: ['README.md'],
  head: [
    ['link', { rel: 'icon', type: 'image/webp', href: '/favicon.webp' }]
  ],

  markdown: {
    config: (md) => {
      md.use(container, 'steps');
      md.use(eaststarSwitchPlugin);
      md.use(apiReferencePlugin);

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
    logo: { src: '/favicon.webp', alt: '' },
    siteTitle: 'EastStar 文档<small>（返回主页）</small>',
    outline: { label: '要点速览：' },
    sidebar: { '/development/': apiSidebar },
    socialLinks: [
      {
        icon: 'github',
        link: 'https://github.com/superwfox/EastStar'
      }
    ]
  }
});

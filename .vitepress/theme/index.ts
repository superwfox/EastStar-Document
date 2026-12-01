import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import { useData } from 'vitepress'
import { h } from 'vue'
import PixelBanner from './components/PixelBanner.vue'
import EastStarBadge from './components/EastStarBadge.vue'
import SwitchGroup from './components/SwitchGroup.vue'
import SwitchItem from './components/SwitchItem.vue'
import './steps.css'
import './style.css'

export default {
  extends: DefaultTheme,

  enhanceApp({ app }) {
    app.component('SwitchGroup', SwitchGroup)
    app.component('SwitchItem', SwitchItem)
  },

  Layout() {
    const { frontmatter } = useData()

    return h(DefaultTheme.Layout, null, {
      'home-hero-before': () =>
        frontmatter.value.banner && frontmatter.value.metalBadge
          ? h(EastStarBadge, { key: frontmatter.value.banner, src: frontmatter.value.banner })
          : frontmatter.value.banner
          ? h(PixelBanner, {
              key: frontmatter.value.banner,
              src: frontmatter.value.banner,
              alt: 'EastStar',
              contained: Boolean(frontmatter.value.hero)
            })
          : null
    })
  }
} satisfies Theme

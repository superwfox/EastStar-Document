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

    const renderBanner = () => {
      const { banner, metalBadge, hero } = frontmatter.value
      if (!banner) return null
      return metalBadge
        ? h(EastStarBadge, { key: banner, src: banner })
        : h(PixelBanner, { key: banner, src: banner, alt: 'EastStar', contained: Boolean(hero) })
    }

    return h(DefaultTheme.Layout, null, {
      'home-hero-before': renderBanner,
      'doc-before': renderBanner
    })
  }
} satisfies Theme

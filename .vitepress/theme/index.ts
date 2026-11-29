import DefaultTheme from 'vitepress/theme'
import { useData } from 'vitepress'
import { h } from 'vue'
import PixelBanner from './components/PixelBanner.vue'
import './steps.css'

export default {
  extends: DefaultTheme,

  Layout() {
    const { frontmatter } = useData()

    return h(DefaultTheme.Layout, null, {
      'home-hero-before': () =>
        frontmatter.value.banner
          ? h(PixelBanner, {
              src: frontmatter.value.banner,
              alt: 'EastStar'
            })
          : null
    })
  }
}
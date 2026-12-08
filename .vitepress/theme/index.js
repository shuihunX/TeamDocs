// 沿用默认主题，叠加自定义布局与样式
import "./sidebarClick.js"
import DefaultTheme from 'vitepress/theme'
import Layout from './Layout.vue'
import FilePreview from './FilePreview.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('FilePreview', FilePreview)
  },
}

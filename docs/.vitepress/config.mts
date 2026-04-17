import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "棠煌纪元",
  description: "一个融入了中国文化元素的新维度冒险模组",
  head: [['link', {rel: 'icon', href: '/favicon.ico'}]],
  themeConfig: {
    socialLinks: [
      { icon: 'github', link: 'https://github.com/SAEpoch' }
    ]
  }
})

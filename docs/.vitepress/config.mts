import {defineConfig} from 'vitepress'
import {MCMOD} from './theme/components/icons'

// https://vitepress.dev/reference/site-config
export default defineConfig({
    title: "棠煌纪元",
    description: "一个融入了中国文化元素的新维度冒险模组",
    head: [['link', {rel: 'icon', href: '/favicon.ico'}]],
    themeConfig: {
        socialLinks: [
            {
                icon: {svg: MCMOD},
                link: 'https://www.mcmod.cn/class/22415.html',
                ariaLabel: 'MCMOD'
            },
            {
                icon: 'curseforge',
                link: 'https://www.curseforge.com/minecraft/mc-mods/splendour-ablaze-epoch',
                ariaLabel: 'CurseForge'
            },
            {icon: 'github', link: 'https://github.com/SAEpoch'}
        ]
    }
})

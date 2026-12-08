import { defineConfig } from "vitepress"
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { GIT_BASE, MATERIAL_GROUP, MATERIAL_NAME, PROJECT_MATERIAL_NAME } from "./constants.js"
import { gitLastUpdatedDevPlugin } from "./plugins/gitLastUpdatedDev.js"
import { docHtmlPlugin } from "./plugins/docHtml.js"
import { aiSearchPlugin } from "./plugins/aiSearch.js"
import { wordCloudPlugin } from "../词云/wordCloud.js"
import { buildDocSidebar, buildDocCatalog, writeHtmlSourcePages } from "./docSidebar.js"
import { docMaterialsPlugin, loadMaterialSidebar } from "./docMaterials.js"
import { loadProjectMaterialSidebar, projectMaterialCatalog, projectMaterialsPlugin } from "./projectMaterials.js"
import { MATERIAL_SOURCE_DIR, MATERIAL_SOURCE_ENV } from "./materialSource.js"

const root = fileURLToPath(new URL("..", import.meta.url))
const projectsDir = fileURLToPath(new URL("../项目资料/各项目仓库", import.meta.url))
const siteBase = "/TeamDocs/"
const materialBase = `/${MATERIAL_GROUP}/${MATERIAL_NAME}`
const materialItems = await loadMaterialSidebar(root)

async function projectSidebarItem(name) {
  const link = `/项目资料/各项目仓库/${name}/`
  const item = { text: name, link }
  const groups = []

  const docDir = path.join(projectsDir, name, "前端仓库文档")
  if (fs.existsSync(docDir)) {
    writeHtmlSourcePages(docDir)
    const docs = buildDocSidebar(docDir, `/项目资料/各项目仓库/${name}/前端仓库文档`)
    if (docs.length) {
      groups.push({
        text: "前端仓库文档",
        collapsed: true,
        items: docs,
      })
    }
  }

  // 项目下有「其它资料」时，和前端仓库文档一样列入左侧菜单
  const materials = await loadProjectMaterialSidebar(root, name)
  if (materials.length) {
    groups.push({
      text: PROJECT_MATERIAL_NAME,
      collapsed: true,
      items: materials,
    })
  }

  if (!groups.length) return item
  item.collapsed = true
  item.items = groups
  return item
}

const projectNames = [
  "2021-终端电商",
  "202203-运架梁",
  "202302-综合展示",
  "202307-盾构施工",
  "202403-人员考试",
  "202403-构件厂",
  "202409-调度报表",
  "202504-漳汕2标",
  "202505-考试服务",
  "202508-物资管理",
  "202510-智能建造平台",
  "202606-微信小程序",
]
const projectSidebarItems = [{ text: "仓库地址", link: "/项目资料/各项目仓库/" }]
for (const name of projectNames) projectSidebarItems.push(await projectSidebarItem(name))

export default defineConfig({
  // 开发与构建都挂在 /TeamDocs/ 下
  base: siteBase,
  title: "TeamDocs",
  description: "研发组知识库 / 团队文档",
  lang: "zh-CN",
  cleanUrls: true,
  srcExclude: ["其它资料/202412-文档资料/_file/**"],
  lastUpdated: true,
  head: [["link", { rel: "icon", href: "/favicon.svg" }]],
  vite: {
    plugins: [
      gitLastUpdatedDevPlugin(root),
      docHtmlPlugin(root),
      docMaterialsPlugin(root),
      projectMaterialsPlugin(root),
      aiSearchPlugin(root),
      wordCloudPlugin(root),
    ],
    // host: true 监听 0.0.0.0，启动时打印局域网 IP
    server: {
      host: true,
    },
    preview: {
      host: true,
    },
  },
  // 文档中写 {{GIT_BASE}}，构建时替换为 constants.js 中的地址
  markdown: {
    config(md) {
      const render = md.render.bind(md)
      md.render = (src, env) => {
        let content = src.replaceAll("{{GIT_BASE}}", GIT_BASE)
        const rel = (env?.relativePath || "").replaceAll("\\", "/")
        if (rel === `${MATERIAL_GROUP}/${MATERIAL_NAME}/index.md` && !fs.existsSync(MATERIAL_SOURCE_DIR)) {
          const note = `> 本机未找到原件，预览、词云和正文搜索暂不可用。请把文件夹放在仓库上一级的 \`${MATERIAL_NAME}\`，或在项目根目录 \`.env.local\` 中设置 \`${MATERIAL_SOURCE_ENV}\`。当前查找的是 \`${MATERIAL_SOURCE_DIR}\`。`
          content = content.replace("打开站点时按这些文件生成预览页。", `打开站点时按这些文件生成预览页。\n\n${note}`)
        }
        const matched = rel.match(/^项目资料\/各项目仓库\/([^/]+)\/index\.md$/)
        if (matched) {
          const name = matched[1]
          const parts = []
          const catalog = buildDocCatalog(
            path.join(projectsDir, name, "前端仓库文档"),
            `/项目资料/各项目仓库/${name}/前端仓库文档`,
            siteBase,
          )
          if (catalog) parts.push(catalog)
          const materials = projectMaterialCatalog(name, siteBase)
          if (materials) parts.push(materials)
          if (parts.length) content = `${content.replace(/\s+$/, "")}\n\n${parts.join("\n\n")}`
        }
        return render(content, env)
      }
    },
  },
  themeConfig: {
    logo: "/logo.svg",
    siteTitle: "TeamDocs",
    nav: [
      { text: "项目资料", link: "/项目资料/公共入口" },
      {
        text: MATERIAL_GROUP,
        activeMatch: `${materialBase}/`,
        items: [{ text: MATERIAL_NAME, link: `${materialBase}/` }],
      },
      {
        text: "词云",
        activeMatch: "/词云/",
        items: [
          { text: "项目资料", link: "/词云/" },
          { text: MATERIAL_NAME, link: "/词云/202412-文档资料" },
        ],
      },
      { text: "开发约定", link: "/开发约定/" },
      { text: "开始使用", link: "/开始使用/" },
    ],
    sidebar: {
      [`${materialBase}/`]: [
        {
          text: MATERIAL_NAME,
          collapsed: false,
          items: [{ text: "概览", link: `${materialBase}/` }, ...materialItems],
        },
      ],
      "/项目资料/": [
        {
          text: "项目资料",
          collapsed: false,
          items: [
            { text: "公共入口", link: "/项目资料/公共入口" },
            { text: "各文档类仓库", link: "/项目资料/各文档类仓库/" },
          ],
        },
        {
          text: "各项目仓库",
          collapsed: false,
          items: projectSidebarItems,
        },
      ],
      "/开发约定/": [
        {
          text: "开发约定",
          collapsed: false,
          items: [
            { text: "概览", link: "/开发约定/" },
            { text: "参考内容", link: "/开发约定/参考内容" },
          ],
        },
      ],
      "/开始使用/": [
        {
          text: "开始使用",
          collapsed: false,
          items: [
            { text: "概览", link: "/开始使用/" },
            { text: "本地运行", link: "/开始使用/本地运行" },
            { text: "同步文档", link: "/开始使用/同步文档" },
            { text: "搜索与词云", link: "/开始使用/搜索与词云" },
            { text: "其它资料", link: "/开始使用/其它资料" },
            { text: "各类文档", link: "/开始使用/各类文档" },
            { text: "侧边栏与页面导航", link: "/开始使用/侧边栏与页面导航" },
            { text: "如何贡献", link: "/开始使用/如何贡献" },
          ],
        },
      ],
    },
    // 本地全文搜索（构建时索引，无需 Algolia）
    search: {
      provider: "local",
      options: {
        translations: {
          button: {
            buttonText: "搜索",
            buttonAriaLabel: "搜索文档",
          },
          modal: {
            displayDetails: "显示详细列表",
            noResultsText: "无法找到相关结果",
            resetButtonTitle: "清除查询条件",
            footer: {
              selectText: "选择",
              navigateText: "切换",
              closeText: "关闭",
            },
          },
        },
      },
    },
    outline: {
      level: "deep",
      label: "页面导航",
    },
    docFooter: {
      prev: "上一页",
      next: "下一页",
    },
    lastUpdated: {
      text: "更新日期",
      formatOptions: {
        forceLocale: true,
        dateStyle: "long",
      },
    },
    socialLinks: [],
    footer: {
      message: "仅供参考，以实际为准。",
    },
  },
})

// 在站点路由之前接到点击，才能拦住侧栏文件夹名称的跳转
let sidebarClickHandler = null

export function setSidebarClickHandler(handler) {
  sidebarClickHandler = handler
}

if (typeof window !== "undefined") {
  window.addEventListener(
    "click",
    (event) => {
      sidebarClickHandler?.(event)
    },
    true,
  )
}

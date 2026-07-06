import type { App, Component } from 'vue'

export type SFCWithInstall<T> = T & { install: (app: App) => void }

export function withInstall<T extends Component>(comp: T): SFCWithInstall<T> {
  ;(comp as SFCWithInstall<T>).install = (app: App) => {
    const name = (comp as { name?: string }).name
    if (name) app.component(name, comp)
  }
  return comp as SFCWithInstall<T>
}
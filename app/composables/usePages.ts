/**
 * Composable that returns all page routes by scanning the pages directory.
 * Automatically picks up new pages when they are added (via Vite's import.meta.glob).
 */
export function usePages(): { path: string; name: string }[] {
  // Glob all Vue files in pages – keys are relative to this file (app/composables)
  const pageModules = import.meta.glob<unknown>('../pages/**/*.vue', { eager: false })

  const pages = Object.keys(pageModules)
    .map((key) => {
      // key is e.g. "../pages/index.vue" or "../pages/lightbox.vue" or "../pages/foo/bar.vue"
      const match = key.match(/\.\.\/pages\/(.+)\.vue$/)
      const filePath = match?.[1]
      if (!filePath) return null
      const path = filePath === 'index' ? '/' : `/${filePath}`
      const name = path === '/' ? 'Home' : formatPageName(filePath)
      return { path, name }
    })
    .filter((p): p is { path: string; name: string } => p !== null)
    .filter((p) => p.path !== '/')
    .sort((a, b) => a.name.localeCompare(b.name))

  return pages
}

function formatPageName(filePath: string): string {
  const segment = filePath.split('/').pop() ?? filePath
  return segment
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase())
}

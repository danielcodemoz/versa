// Exact public web pages; desktop HTML entry points and other assets stay unchanged.
const publicPages = new Map([['/editor', '/editor.html'], ['/pro', '/pro.html'], ['/windows', '/windows.html']])
export function rewriteFriendlyRequest(url: string): string {
  const queryIndex = url.indexOf('?')
  const path = queryIndex === -1 ? url : url.slice(0, queryIndex)
  const query = queryIndex === -1 ? '' : url.slice(queryIndex)
  return (publicPages.get(path) ?? path) + query
}

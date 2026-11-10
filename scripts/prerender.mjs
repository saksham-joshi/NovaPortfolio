import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { build } from 'vite'

const distDir = path.resolve('dist')
const ssrDir = path.resolve('dist-ssr')

// Both bundles must agree on this date, or the homepage stats will not hydrate cleanly
process.env.VITE_BUILD_TIME = new Date().toISOString()

await build()
await build({ build: { ssr: 'src/entry-server.tsx', outDir: ssrDir } })

const { PRERENDER_PATHS, renderPage } = await import(
  pathToFileURL(path.join(ssrDir, 'entry-server.js')).href
)
const template = await readFile(path.join(distDir, 'index.html'), 'utf8')

for (const route of PRERENDER_PATHS) {
  const file = path.join(distDir, route.slice(1), 'index.html')
  await mkdir(path.dirname(file), { recursive: true })
  await writeFile(file, renderPage(template, route))
}

await rm(ssrDir, { recursive: true, force: true })
console.log(`Prerendered ${PRERENDER_PATHS.length} routes`)

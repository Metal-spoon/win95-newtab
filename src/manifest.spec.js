import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const srcDir = import.meta.dirname
const manifest = JSON.parse(readFileSync(resolve(srcDir, 'manifest.json'), 'utf8'))

const filePaths = [
  ...Object.values(manifest.icons),
  ...Object.values(manifest.chrome_url_overrides)
]
const allPaths = [
  ...filePaths,
  ...manifest.web_accessible_resources.flatMap(({ resources }) => resources)
]

describe('manifest', () => {
  // The Chrome Web Store compares paths literally with the files in the zip,
  // so "./assets/icon.png" doesn't match "assets/icon.png"
  it.each(allPaths)('uses a path relative to the extension root: %s', (path) => {
    expect(path).not.toMatch(/^\.?\//)
  })

  it.each(filePaths)('points to a file that exists: %s', (path) => {
    expect(existsSync(resolve(srcDir, path))).toBe(true)
  })
})

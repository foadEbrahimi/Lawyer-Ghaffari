import { copyFileSync, existsSync } from 'node:fs'

// OpenNext reads the manifest from the standalone server during cache bundling.
const source = '.next/server/pages-manifest.json'
const target = '.next/standalone/.next/server/pages-manifest.json'

if (!existsSync(target)) {
  copyFileSync(source, target)
  console.log('Copied Next.js pages manifest into the standalone server.')
}

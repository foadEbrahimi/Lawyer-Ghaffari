const { createHash } = require('node:crypto')
const fs = require('node:fs')
const { createRequire } = require('node:module')
const fromProject = createRequire(require.resolve('../package.json'))
const version = fromProject('next/package.json').version
console.log('Node', process.version, process.platform, process.arch, 'Next', version)
if (process.platform !== 'win32' || process.arch !== 'x64') {
  console.error('This helper requires Node.js for Windows x64.')
  process.exit(1)
}
for (const name of ['@next/swc-win32-x64-msvc', 'lightningcss', '@tailwindcss/oxide']) {
  try {
    if (name.startsWith('@next/') && version === '16.4.6') {
      const file = fromProject.resolve(name)
      const hash = createHash('sha256').update(fs.readFileSync(file)).digest('hex')
      if (hash !== 'd56048f1d21f0a307b93f024a5f1eaf2f7011669a12cb736714b1d2070033aca')
        throw new Error('SWC file differs from the npm 16.4.6 x64 binary: ' + file)
      console.log('SWC checksum OK')
    }
    fromProject(name)
    console.log(name, 'OK')
  } catch (error) {
    console.error(name, error.message)
    process.exitCode = 1
  }
}
if (process.exitCode) console.error('Check the Microsoft Visual C++ x64 runtime and Windows security history. Save the output above.')

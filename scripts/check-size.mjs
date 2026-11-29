import { readdir, stat } from 'node:fs/promises'
import { join } from 'node:path'

const LIMIT = 25 * 1024 * 1024 // size limit at 25 MB
const dir = process.argv[2] ?? 'dist'
const files = []
for (const entry of await readdir(dir, { recursive: true, withFileTypes: true }))
  if (entry.isFile()) {
    const path = join(entry.parentPath ?? entry.path, entry.name)
    files.push({ path, size: (await stat(path)).size })
  }

files.sort((a, b) => b.size - a.size)
const mib = n => `${(n / 1048576).toFixed(1)} MiB`
const tooBig = files.filter(f => f.size >= LIMIT)
console.log(
  `${files.length} files in ${dir}; largest: ${files
    .slice(0, 3)
    .map(f => `${f.path} (${mib(f.size)})`)
    .join(', ')}`,
)
if (tooBig.length) {
  console.error(
    `\nToo Big ! Some file over Cloudflare Pages' 25 MiB per-file limit:\n${tooBig.map(f => `  ${f.path}  ${mib(f.size)}`).join('\n')}`,
  )
  process.exit(1)
}
console.log('Good! every file is under 25 MiB')

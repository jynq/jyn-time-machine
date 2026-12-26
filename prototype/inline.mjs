import { readFileSync, readdirSync, writeFileSync } from 'node:fs'

const files = readdirSync('dist/assets')
const read = (ending) => readFileSync(`dist/assets/${files.find((file) => file.endsWith(ending))}`, 'utf8')
const page = readFileSync('dist/index.html', 'utf8')
  .replace(/<script type="module"[^>]*><\/script>/, '')
  .replace(/<link rel="stylesheet"[^>]*>/, () => `<style>${read('.css')}</style>`)
  .replace('</body>', () => `<script type="module">${read('.js').replaceAll('</script', '<\\/script')}</script></body>`)
writeFileSync('dist/prototype.html', page)

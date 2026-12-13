// A new path bypasses prior workers that ignore query parameters. The complete
// UI and JS ship together even if background worker updates are unavailable.
import { readFileSync, writeFileSync } from 'node:fs'
const read = (path) => readFileSync(path, 'utf8')
const js = read('game.js')
const css = read('style.css')
if (/<\/script/i.test(js) || /<\/style/i.test(css)) throw Error('Unsafe inline content')
const page = read('index.html')
  .replace('<html lang="tr">', '<html lang="tr" data-quick>')
  .replace('<link rel="stylesheet" href="style.css" />', () => '<style>' + css + '</style>')
  .replace('<script defer src="game.js"></script>', '')
  .replace('</body>', () => '<script>' + js + '</script></body>')
if (!page.includes(js) || !page.includes(css)) throw Error('Release not bundled')
writeFileSync('vardiya28.html', page)

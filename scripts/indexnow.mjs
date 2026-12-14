// Tell Bing (which powers ChatGPT search and Copilot), Yandex and other IndexNow engines
// about every page in the live sitemap. Run after a deploy:  node scripts/indexnow.mjs
const HOST = 'www.wyori.app'
const KEY = '0210e7072f0234806b1fe52a96a059bf' // must match public/0210e7072f0234806b1fe52a96a059bf.txt

const xml = await (await fetch(`https://${HOST}/sitemap.xml`)).text()
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
})
console.log(`IndexNow: submitted ${urlList.length} URLs -> HTTP ${res.status} ${res.statusText}`)
if (!res.ok && res.status !== 202) process.exit(1)

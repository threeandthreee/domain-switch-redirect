let newHostLookup = {
  '3and3.dev': '3and3.us',
  'www.3and3.dev': 'www.3and3.us',
  'blog.3and3.dev': 'blog.3and3.us',
  'comics.3and3.dev': 'comics.3and3.us',
  'racing.3and3.dev': 'raceswild.3and3.us',
  'raceswild.3and3.dev': 'raceswild.3and3.us',
  'vod-sync.3and3.dev': 'vodsync.3and3.us',
  'ladx-gfx.3and3.dev': 'ladx-gfx.3and3.us',
  'la-menu.3and3.dev': 'la-menu.3and3.us'
} 

document.addEventListener('DOMContentLoaded', () => {
  let {hostname, pathname, search} = window.location
  hostname = newHostLookup[hostname]
  if (!hostname) return
  let url = `${hostname}${pathname}${search}`
  let el = document.getElementById('redirect')
  el.href = `https://${url}`
  el.text = url
})
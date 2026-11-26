const picks = document.querySelectorAll('.film-option');
const image = document.getElementById('film-image');
const caption = document.getElementById('film-label');
const credit = document.getElementById('film-credit');

for (const pick of picks) {
  pick.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    for (const option of picks) option.removeAttribute('aria-current');
    pick.setAttribute('aria-current', 'true');
    image.src = pick.href;
    image.alt = pick.dataset.alt;
    caption.textContent = pick.dataset.title;
    credit.href = pick.dataset.source;
  });
}

function secureLink(entry) {
  if (!entry || typeof entry.label !== 'string' || !entry.label.trim()) return null;
  try {
    const link = new URL(entry.url);
    if (link.protocol !== 'https:') return null;
    const anchor = document.createElement('a');
    anchor.href = link.href;
    anchor.textContent = entry.label.trim();
    return anchor;
  } catch {
    return null;
  }
}

async function loadDownloads() {
  try {
    const response = await fetch('./releases.json', {cache: 'no-cache'});
    if (!response.ok) throw new Error('Release information unavailable');
    const data = await response.json();
    const regions = [...document.querySelectorAll('[data-platform]')];
    if (!regions.every(region => Array.isArray(data.platforms?.[region.dataset.platform]))) {
      throw new Error('Invalid release manifest');
    }
    let available = false;
    for (const region of regions) {
      const links = data.platforms[region.dataset.platform].map(secureLink).filter(Boolean);
      if (!links.length) continue;
      region.replaceChildren(...links);
      available = true;
    }
    if (available) {
      document.querySelector('.actions .primary').textContent = '获取桌面版';
      if (typeof data.version === 'string' && data.version.trim()) {
        const version = document.getElementById('release-version');
        version.textContent = '当前桌面版本 ' + data.version.trim();
        version.hidden = false;
      }
    }
  } catch {
    for (const region of document.querySelectorAll('[data-platform]')) region.textContent = '状态待核对';
    document.getElementById('manifest-error').hidden = false;
  }
}

loadDownloads();

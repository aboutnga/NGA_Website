const instagramHosts = new Set(['www.instagram.com', 'instagram.com']);

function safeUrl(value, allowedHost) {
  if (typeof value !== 'string') return null;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password && allowedHost(url.hostname)
      ? url.href
      : null;
  } catch {
    return null;
  }
}

function isMediaHost(host) {
  return ['cdninstagram.com', 'fbcdn.net'].some((domain) => host === domain || host.endsWith(`.${domain}`));
}

export async function onRequestGet({ env }) {
  const token = env.NGA_INSTAGRAM_ACCESS_TOKEN;
  const unavailable = () => Response.json(
    { items: [] },
    { status: 503, headers: { 'Cache-Control': 'no-store' } },
  );
  if (!token) return unavailable();

  const endpoint = new URL('https://graph.instagram.com/me/media');
  endpoint.searchParams.set('fields', 'caption,media_type,media_url,thumbnail_url,permalink,timestamp');
  endpoint.searchParams.set('limit', '12');

  try {
    const response = await fetch(endpoint, {
      headers: { Authorization: `Bearer ${token}` },
      signal: AbortSignal.timeout(5000),
      redirect: 'error',
    });
    if (!response.ok) return unavailable();

    const { data } = await response.json();
    if (!Array.isArray(data)) return unavailable();

    const items = data.flatMap((post) => {
      const url = safeUrl(post?.permalink, (host) => instagramHosts.has(host));
      const thumbnail = safeUrl(post?.media_type === 'VIDEO' ? post.thumbnail_url : post?.media_url, isMediaHost);
      if (!url || !thumbnail) return [];
      const caption = typeof post.caption === 'string' ? post.caption.trim() : '';
      const title = caption.split(/\r?\n/, 1)[0] || 'View NGA post on Instagram';
      return [{ url, thumbnail, title: title.length > 110 ? `${title.slice(0, 107)}…` : title, timestamp: post.timestamp }];
    }).sort((a, b) => (Date.parse(b.timestamp) || 0) - (Date.parse(a.timestamp) || 0)).slice(0, 6);

    return items.length
      ? Response.json({ items }, { headers: { 'Cache-Control': 'public, max-age=300, s-maxage=300' } })
      : unavailable();
  } catch {
    return unavailable();
  }
}

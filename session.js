// Lightweight login-session check. Protected by the Cloudflare Access middleware,
// so reaching this handler proves the Access session cookie is still valid.
// ?reauth=1 is opened in a popup after the session expired: Access shows its login page,
// then redirects back here and this page notifies the Drill Studio tab and closes itself.
const headers = { 'cache-control': 'no-store' };

export async function onRequestGet(context) {
  const url = new URL(context.request.url);
  const payload = context.data?.cloudflareAccess?.JWT?.payload || {};
  if (url.searchParams.has('reauth')) {
    const html = `<!doctype html><meta charset="utf-8"><title>Pongbot login</title><body style="font-family:system-ui;background:#07111f;color:#eef5ff;padding:24px"><p>Login refreshed. You can close this window and return to the Drill Studio.</p><script>try{if(window.opener){window.opener.postMessage({type:'pongbot-reauth-ok'},location.origin);setTimeout(()=>window.close(),300)}}catch(e){}</script></body>`;
    return new Response(html, { headers: { ...headers, 'content-type': 'text/html;charset=UTF-8' } });
  }
  return new Response(JSON.stringify({
    ok: true,
    email: String(payload.email || ''),
    expiresAt: payload.exp ? new Date(payload.exp * 1000).toISOString() : null
  }), { headers: { ...headers, 'content-type': 'application/json;charset=UTF-8' } });
}

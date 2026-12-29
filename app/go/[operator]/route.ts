import { type NextRequest, NextResponse } from 'next/server'

import { AFFILIATE_PROGRAMS, getAffiliateDestination, operatorBySlug } from '@/config/operators'

// Affiliation interstitial — fires GA4 via dataLayer before redirecting.
// Page is noindex, no-store, serves HTML with short JS delay then location.replace().
export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ operator: string }> }
) {
  const { operator: slug } = await params
  const op = operatorBySlug.get(slug)

  if (!op) {
    return new NextResponse('Casino non trouvé', { status: 404 })
  }

  // Resolve destination through AFFILIATE_PROGRAMS: tracker URL if the deal is
  // active, fallback registration URL otherwise (with a server-side warning log
  // to monitor how many clicks still miss commission tracking).
  const dest = getAffiliateDestination(slug)
  if (!dest) {
    return new NextResponse("Programme d'affiliation non configuré", { status: 500 })
  }
  const program = AFFILIATE_PROGRAMS[slug]
  const network = program?.network ?? 'unknown'
  const programStatus = program?.status ?? 'none'

  const html = `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<meta http-equiv="refresh" content="0;url=${dest}">
<title>Redirection — ${op.name}</title>
<style>
  body{font-family:-apple-system,sans-serif;display:flex;align-items:center;justify-content:center;
    min-height:100vh;margin:0;background:#FAFBFC;color:#3E424A}
  .box{text-align:center;padding:40px 24px}
  .name{font-size:18px;font-weight:700;color:#0B0D0F;margin-bottom:6px}
  .sub{font-size:14px;opacity:.7}
</style>
</head>
<body>
<div class="box">
  <div class="name">${op.name}</div>
  <div class="sub">Redirection en cours…</div>
</div>
<script>
(function(){
  // Push affiliate_click to dataLayer — GTM picks this up before redirect.
  // network + program_status let GA4 segment active trackers vs fallbacks.
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: 'affiliate_click',
    operator: '${op.slug}',
    operator_name: '${op.name}',
    network: '${network}',
    program_status: '${programStatus}',
    placement: 'go_redirect',
    destination: '${dest}'
  });
  setTimeout(function(){ window.location.replace('${dest}'); }, 200);
})();
</script>
</body>
</html>`

  return new NextResponse(html, {
    status: 200,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'X-Robots-Tag': 'noindex, nofollow',
      'Cache-Control': 'no-store, no-cache, must-revalidate',
    },
  })
}

const CANONICAL_HOST = "www.easytag.pro";
const ALIAS_HOSTS = new Set(["easytag.pro", "easytag-pro.vercel.app"]);

const MAP = {
  "/it": "/",
  "/index": "/",
  "/shop/index": "/shop",
  "/en/index": "/en",
  "/en/shop/index": "/en/shop",
  "/en/chi-siamo": "/en/about",
  "/en/contatti": "/en/contact",
  "/en/datalayer-architettura": "/en/datalayer-architecture",
  "/en/tag-google-analytics-4": "/en/google-analytics-4",
  "/en/tag-nativo-google-ads": "/en/google-ads",
  "/en/shop/tracking-click-telefono": "/en/shop/phone-click-tracking",
  "/en/shop/tracking-social-6in1": "/en/shop/social-tracking",
  "/en/shop/contatti-3in1": "/en/shop/contact-links",
  "/en/shop/supporto-5-ore": "/en/shop/support-5-hours",
  "/en/shop/supporto-10-ore": "/en/shop/support-10-hours",
  "/en/shop/supporto-20-ore": "/en/shop/support-20-hours",
  "/en/shop/tracker-ecommerce": "/en/shop/ecommerce-tracker",
  "/en/shop/tag-email": "/en/shop/email-tag",
  "/en/shop/tag-facebook": "/en/shop/facebook-tag",
  "/en/shop/tag-instagram": "/en/shop/instagram-tag",
  "/en/shop/tag-linkedin": "/en/shop/linkedin-tag",
  "/tracking-click-telefono": "/shop/tracking-click-telefono",
  "/tracking-social-6in1": "/shop/tracking-social-6in1",
  "/contatti-3in1": "/shop/contatti-3in1",
  "/supporto-5-ore": "/shop/supporto-5-ore",
  "/supporto-10-ore": "/shop/supporto-10-ore",
  "/supporto-20-ore": "/shop/supporto-20-ore",
  "/tracker-ecommerce": "/shop/tracker-ecommerce",
  "/dynamic-remarketing": "/shop/dynamic-remarketing",
  "/tag-email": "/shop/tag-email",
  "/tag-facebook": "/shop/tag-facebook",
  "/tag-instagram": "/shop/tag-instagram",
  "/tag-linkedin": "/shop/tag-linkedin",
  "/consent-mode-v2": "/shop/consent-mode-v2",
};

export function canonicalPath(pathname) {
  let path = pathname || "/";
  if (path.length > 1 && path.endsWith("/")) path = path.slice(0, -1);
  if (path.endsWith(".html")) path = path.slice(0, -5) || "/";
  if (path.length > 1 && path.endsWith("/")) path = path.slice(0, -1);
  if (MAP[path]) path = MAP[path];
  return path || "/";
}

export default function middleware(request) {
  const current = new URL(request.url);
  if (
    current.pathname.startsWith("/assets/") ||
    current.pathname.startsWith("/api/") ||
    current.pathname.startsWith("/deliverables/") ||
    current.pathname.startsWith("/automation/")
  ) {
    return;
  }
  if (/\.(?!html$)[a-z0-9]+$/i.test(current.pathname)) return;

  const path = canonicalPath(current.pathname);
  const target = new URL(current.href);
  target.hash = "";
  target.pathname = path;
  if (ALIAS_HOSTS.has(current.hostname)) {
    target.protocol = "https:";
    target.hostname = CANONICAL_HOST;
    target.port = "";
  }
  if (target.pathname === current.pathname && target.hostname === current.hostname && target.protocol === current.protocol) {
    return;
  }
  return new Response(null, {
    status: 301,
    headers: { Location: target.toString(), "Cache-Control": "public, max-age=86400" },
  });
}

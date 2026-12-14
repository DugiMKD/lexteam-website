// lexteam.mk on Cloudflare Workers. Files in dist/ are served directly
// (html_handling "none", so /page.html stays /page.html as in canonicals and
// sitemap). This script only runs when no file matches the URL:
//   /folder/      -> /folder/index.html
//   /page         -> 301 to /page.html (old Netlify-style links)
//   anything else -> 404.html with status 404
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const get = (path) => env.ASSETS.fetch(new URL(path, url.origin));
    if (url.pathname.endsWith("/")) {
      const r = await get(url.pathname + "index.html");
      if (r.ok) return r;
    } else if (!/\.[a-z0-9]+$/i.test(url.pathname)) {
      const r = await get(url.pathname + ".html");
      if (r.ok) return Response.redirect(url.origin + url.pathname + ".html" + url.search, 301);
      const d = await get(url.pathname + "/index.html");
      if (d.ok) return Response.redirect(url.origin + url.pathname + "/" + url.search, 301);
    }
    const nf = await get("/404.html");
    return new Response(nf.body, { status: 404, headers: nf.headers });
  }
};

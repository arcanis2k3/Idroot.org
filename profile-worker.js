export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const match = url.pathname.match(/^\/profile\/(\d{6,12})\/?$/i);
    if (!match) return env.ASSETS.fetch(request);

    const backend = String(env.PROFILE_BACKEND || "https://dashboard.idroot.org").replace(/\/$/, "");
    const upstream = await fetch(`${backend}/profile/${match[1]}`, {
      headers: { accept: "text/html" },
      redirect: "manual",
    });
    const headers = new Headers(upstream.headers);
    headers.set("cache-control", "public, max-age=60");
    headers.delete("set-cookie");
    return new Response(upstream.body, { status: upstream.status, headers });
  },
};

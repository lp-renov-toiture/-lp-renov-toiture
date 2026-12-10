export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const canonicalHost = "lprenovtoiture-80.com";

    // Keep every public URL on the HTTPS apex domain.
    if (url.hostname !== canonicalHost || url.protocol !== "https:") {
      url.protocol = "https:";
      url.hostname = canonicalHost;
      return Response.redirect(url.toString(), 301);
    }

    // The homepage has one canonical URL: / (not /index.html).
    if (url.pathname === "/index.html") {
      url.pathname = "/";
      return Response.redirect(url.toString(), 301);
    }

    return env.ASSETS.fetch(request);
  },
};

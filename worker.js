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

    // Keep / as the public canonical URL while serving the homepage asset.
    if (url.pathname === "/index.html") {
      url.pathname = "/";
      return Response.redirect(url.toString(), 301);
    }
    if (url.pathname === "/") {
      const assetUrl = new URL(request.url);
      assetUrl.pathname = "/index.html";
      return env.ASSETS.fetch(new Request(assetUrl, request));
    }

    return env.ASSETS.fetch(request);
  },
};

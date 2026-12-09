export function resolveSiteHref(href) {
  if (
    typeof window !== "undefined" &&
    [
      "/about.html",
      "/services.html",
      "/resources.html",
      "/contact.html",
      "/industries.html",
      "/clients.html",
      "/blog.html",
    ].includes(window.location.pathname) &&
    href.startsWith("#")
  ) {
    return `/${href}`;
  }

  if (
    typeof window !== "undefined" &&
    window.location.pathname.startsWith("/blog/") &&
    href.startsWith("#")
  ) {
    return `/${href}`;
  }

  return href;
}

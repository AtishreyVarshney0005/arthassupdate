export function resolveSiteHref(href) {
  const pathname = typeof window !== "undefined"
    ? window.location.pathname.replace(/\/+$/, "")
    : "";

  if (
    [
      "/about",
      "/about.html",
      "/services",
      "/services.html",
      "/resources",
      "/resources.html",
      "/contact",
      "/contact.html",
      "/industries",
      "/industries.html",
      "/clients",
      "/clients.html",
      "/blog",
      "/blog.html",
    ].includes(pathname) &&
    href.startsWith("#")
  ) {
    return `/${href}`;
  }

  if (
    pathname.startsWith("/blog/") &&
    href.startsWith("#")
  ) {
    return `/${href}`;
  }

  return href;
}
